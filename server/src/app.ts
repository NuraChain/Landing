import { App, HttpError, NotFoundError, edge, json, pipeline, rateLimit, redirect, requestId, securityHeaders, text, type EdgeMiddleware, type ErrorObserver, type RequestObserver, type WebHandler } from '@azerothjs/http';
import { compressResponse, staticFiles } from '@azerothjs/http/node';
import { feature, manifestOf, register } from '@azerothjs/http/api';
import { mountPages, type KitOptions } from '@azerothjs/kit';
import { array } from '@azerothjs/schema';

import { pageCount, toCards, toDetail } from './blog/present.ts';
import type { SiteContent } from './content.ts';
import { createTransactionsGateway, type TransactionsGateway } from './explorer/transactions.ts';
import { createPriceGateway, type PriceGateway } from './market/price.ts';
import { buildLlmsTxt } from './seo/llms.ts';
import { buildSitemap } from './seo/sitemap.ts';
import {
    chainTransactions,
    nuraPrice,
    pageQuery,
    postDetail,
    postPage,
    POST_LOCALES,
    readQuery,
    tagCount,
    whitepaperDetail
} from './schemas.ts';
import { PDF_ROUTE, toWhitepaper } from './whitepaper/content.ts';

/** How many posts a blog index page holds when the caller does not say. */
const DEFAULT_LIMIT = 10;

/** How many posts an article offers at its foot. */
const NEXT_COUNT = 3;

/** The language a reader gets when they ask for none - the same default the site falls to. */
const DEFAULT_LOCALE = 'en';

/**
 * The languages the site is published in, each under a url of its own.
 *
 * `POST_LOCALES` rather than a second list: the blog already declares the ten the site speaks,
 * and `tests/blog-locales.spec.ts` pins it equal to the application's own `LOCALES`.
 *
 * `routing: 'prefix'` is what makes nine of the ten findable. The site used to negotiate every
 * language behind one address, and Googlebot sends no `Accept-Language` - so it was served
 * English every time and the other nine were in no index at all. Now `/fa/blog` and `/en/blog`
 * are two pages, the kit writes the `hreflang` set between them, and a bare `/blog` is a 302 to
 * the reader's own: the `locale` cookie their choice wrote, then `Accept-Language` in
 * preference order, then English. The route table, the loaders and every `Link` stay written
 * without the prefix.
 */
export const LOCALES: NonNullable<KitOptions['locales']> = {
    supported: POST_LOCALES,
    default: DEFAULT_LOCALE,
    routing: 'prefix'
};

/**
 * Everything the api reads: the content, already off disk, and where two live figures come from.
 *
 * `SiteContent` is the blog AND the whitepaper, in one object - see content.ts for why the two
 * are never passed loose.
 */
export interface ApiDeps extends SiteContent
{
    /**
     * Where the NURA price comes from. Defaults to the live swap.
     *
     * Injected by the suite, which is what keeps the promise made in CLAUDE.md: no spec binds
     * a port or reaches the network, so a red build is always a real change rather than the
     * swap having a bad afternoon.
     */
    market?: PriceGateway;

    /** Where the transaction total comes from. Defaults to the live explorer; injected likewise. */
    explorer?: TransactionsGateway;
}

/**
 * The whole API, declared once.
 *
 * A route's name keys this object, the served manifest, the browser's typed client and the
 * OpenAPI operation, so a route is named in exactly one place.
 *
 * A factory rather than a module constant so the content can be handed in: every spec builds
 * the app over a blog of its own choosing, which is what lets one describe a two-post site
 * without writing twenty markdown files.
 */
// eslint-disable-next-line @typescript-eslint/explicit-function-return-type -- the route literal IS the type; naming it would erase per-route inference
export function createApi(deps: ApiDeps)
{
    const { store, whitepaper } = deps;
    const market = deps.market ?? createPriceGateway();
    const explorer = deps.explorer ?? createTransactionsGateway();

    return {
        blog: feature('/blog', (routes) => ({
            /**
             * The blog index, newest first.
             *
             * Drafts are never included on this path at all - not filtered out downstream, but
             * absent from the query - so there is no arrangement of parameters that reaches one.
             */
            list: routes.get('/', { query: pageQuery, output: postPage }, ({ query }) =>
            {
                const limit = query.limit ?? DEFAULT_LIMIT;
                const page = query.page ?? 1;
                const { rows, total } = store.list({ limit, offset: (page - 1) * limit, tag: query.tag });

                return {
                    rows: toCards(rows, query.locale ?? DEFAULT_LOCALE),
                    total,
                    page,
                    pages: pageCount(total, limit)
                };
            }),

            /**
             * Every tag in use, most used first.
             *
             * Declared BEFORE the `/:slug` route below. The router prefers a static segment to a
             * parameter, so the order is belt and braces rather than the guarantee - the
             * guarantee is the test that asks for /api/blog/tags and expects tags.
             */
            tags: routes.get('/tags', { output: array(tagCount) }, () => store.tags()),

            one: routes.get('/:slug', { query: readQuery, output: postDetail }, ({ params, query }) =>
            {
                const stored = store.bySlug(params.slug);

                if (stored === null)
                {
                    throw new NotFoundError('No such post.');
                }

                const detail = toDetail(
                    stored,
                    query.locale ?? DEFAULT_LOCALE,
                    store.next(params.slug, NEXT_COUNT)
                );

                // A post that resolved to no language at all is a 404 rather than a blank page:
                // there is nothing to render, and saying "not found" is the honest answer.
                if (detail === null)
                {
                    throw new NotFoundError('No such post.');
                }

                return detail;
            })
        })),

        /**
         * The whitepaper, in the reader's language or the nearest the document holds.
         *
         * Read-only and unguarded, like a post. One document, so there is no list and no slug -
         * the locale is the only thing a caller chooses, and the same fallback policy a post
         * follows decides what they get. The response names the PDF in the language served.
         */
        whitepaper: feature('/whitepaper', (routes) => ({
            read: routes.get('/', { query: readQuery, output: whitepaperDetail }, ({ query }) =>
            {
                const detail = toWhitepaper(whitepaper, query.locale ?? DEFAULT_LOCALE);

                // The loader refuses to start without every language, so this is unreachable
                // in a booted process - but an empty document is a 404, not a blank page.
                if (detail === null)
                {
                    throw new NotFoundError('No whitepaper.');
                }

                return detail;
            })
        })),

        /**
         * What the chain's own coin is worth, relayed from the swap.
         *
         * Unguarded and read-only, like the blog: it states a public fact and changes nothing.
         *
         * The browser cannot fetch it for itself - see the header of `market/price.ts` for why
         * the swap's API is unreachable cross-origin. It is deliberately the whole feature: a proxy for one number, not a market data
         * service. Pools, volume and the token list all stay where they already live.
         */
        market: feature('/market', (routes) => ({
            price: routes.get('/price', { output: nuraPrice }, async () =>
            {
                try
                {
                    return await market.read();
                }
                catch
                {
                    /*
                     * 503 rather than an empty 200, so the browser's reader rejects and the
                     * tile can say "we asked and got nothing" instead of rendering a null as
                     * a price. `expose` because the message is about a third party being
                     * down, not about this process - there is nothing here to leak.
                     *
                     * The upstream error is not chained on purpose: it would put the swap's
                     * status line into a public response body, and the caller can do exactly
                     * nothing differently for a 500 there versus a timeout.
                     */
                    throw new HttpError(503, 'The swap did not answer.', {
                        code: 'price-unavailable',
                        expose: true
                    });
                }
            })
        })),

        /**
         * How many transactions the chain has processed, relayed from the explorer.
         *
         * The same shape as the price, for the same reason, and a 503 for the same reason too.
         * One number: the explorer's blocks, addresses and search stay where they live.
         */
        explorer: feature('/explorer', (routes) => ({
            transactions: routes.get('/transactions', { output: chainTransactions }, async () =>
            {
                try
                {
                    return await explorer.read();
                }
                catch
                {
                    throw new HttpError(503, 'The explorer did not answer.', {
                        code: 'transactions-unavailable',
                        expose: true
                    });
                }
            })
        }))

    };
}

export type Api = ReturnType<typeof createApi>;

/**
 * The canonical origin, used for every absolute url the site emits about itself.
 *
 * A default rather than a required option so a test and a dev boot need not supply one; a
 * deployment sets SITE_URL. Getting it wrong costs canonical tags and a sitemap pointing at
 * the wrong host, which is why it is one constant and not a value each call site invents.
 */
export const DEFAULT_SITE_URL = 'https://nurachain.net';

/** `Omit` over a union keeps only the keys every arm shares; this keeps each arm whole. */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

/**
 * The client this process serves pages for: the built directory in production, or the shell
 * html as TEXT where nothing is built (the kit's dev session, a spec). Exactly one of the two,
 * which is what `KitOptions` itself demands - a plain `Omit` over that union would collapse it
 * into a shape that satisfies neither arm.
 */
export type PagesOptions = DistributiveOmit<KitOptions, 'manifest'>;

export interface RegisterOptions
{
    /** Canonical origin, no trailing slash. Defaults to {@link DEFAULT_SITE_URL}. */
    siteUrl?: string;

    /**
     * The directory holding the whitepaper PDFs, one per language; omit to serve none.
     *
     * A directory rather than the files, because `staticFiles` does the serving - and omitted by
     * the suite, which describes its whitepaper inline and never reads a disk. `main.ts` passes
     * `PDF_DIR` after checking every language's file is actually there.
     */
    pdfDir?: string;
}

/**
 * Every route that is NOT a page: the api and its manifest, the sitemap, llms.txt, the PDFs.
 *
 * The kit's dev session registers this on the App it serves and `buildApp` on the production
 * one, so the two cannot drift - a route added here exists in both. Everything here sits ahead
 * of any page mount for the reason `mountPages` documents: its `/*path` fallback matches every
 * path, and the first match wins.
 */
export function registerApi(app: App, api: Api, content: SiteContent, options: RegisterOptions = {}): void
{
    app.get('/api/healthz', () => json({ ok: true, at: new Date().toISOString() }));

    register(app, api);

    // The typed client's runtime half. A served page embeds it too, so hydration costs no round
    // trip; this endpoint is what a page without the splice falls back to.
    app.get('/api/_manifest', () => json(manifestOf(api)));

    // The built shell is a file under the client directory, so the asset fallback would answer
    // this with an empty page titled like the home page, at a 200 - a duplicate waiting to be
    // indexed. Permanent, because the answer depends on nobody.
    app.get('/index.html', () => redirect('/', 301));

    const siteUrl = (options.siteUrl ?? DEFAULT_SITE_URL).replace(/\/+$/, '');

    /*
     * Generated per request rather than written to a file at build.
     *
     * The store is read once at boot, so a sitemap built from it lists exactly what this process
     * serves - where a `sitemap.xml` committed under public/ would go stale in the silent
     * direction, the first time a post landed without it. Reading the store means publishing IS
     * listing.
     */
    app.get('/sitemap.xml', () => text(buildSitemap(content, siteUrl), {
        headers: {
            'content-type': 'application/xml; charset=utf-8',
            // Crawlers re-read this often; an hour keeps it fresh without regenerating per hit.
            'cache-control': 'public, max-age=3600'
        }
    }));

    /*
     * The same list for a language model, one line of description per address - see
     * seo/llms.ts. Generated from the store for the reason the sitemap is, and cached for the
     * same hour.
     */
    app.get('/llms.txt', () => text(buildLlmsTxt(content, siteUrl), {
        headers: {
            'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'public, max-age=3600'
        }
    }));

    /*
     * The whitepaper downloads, under the same prefix as the page that describes them.
     *
     * The kit claims `/whitepaper` by name and everything else through `/*path`, and this
     * pattern is more specific than the fallback without colliding with the page. The default
     * cache policy - revalidate every time - is the right one here, because a regenerated PDF
     * keeps its name.
     */
    if (options.pdfDir !== undefined)
    {
        app.get(`${ PDF_ROUTE }/*path`, staticFiles(options.pdfDir));
    }
}

export interface AppOptions extends ApiDeps, RegisterOptions
{
    dev: boolean;
    observe?: RequestObserver;
    onError?: ErrorObserver;

    /**
     * A prebuilt api, when the caller already holds one.
     *
     * `main.ts` builds the ONE api whose price memo serves the process and hands it here in
     * production and to the kit's dev session in development. The suite leaves it out and this
     * function builds its own over the content it was given.
     */
    api?: Api;

    /**
     * The built client + SSR renderer (production); omit in dev - the kit's dev session mounts
     * the pages on an App of its own, over the same route table and renderer.
     *
     * `manifest` is not among the options a caller supplies: it is projected from the api this
     * function just registered, so the embedded copy and the served one cannot disagree.
     */
    pages?: PagesOptions;
}

export function buildApp(options: AppOptions): App
{
    const app = new App({ dev: options.dev, observe: options.observe, onError: options.onError });
    const api = options.api ?? createApi(options);

    registerApi(app, api, options, options);

    // Mounted LAST so nothing can shadow /api: the kit's asset fallback matches everything.
    // The kit also serves `/assets` itself, `public, max-age=31536000, immutable` - vite's
    // content-hashed names earn it - so nothing here registers that pattern: a second
    // registration of one pattern is a `Route conflict` at boot.
    if (options.pages !== undefined)
    {
        /*
         * Every page goes through the kit now, `/` and `/about` included.
         *
         * Those two used to be pulled OUT of this table and answered by a handler of their own,
         * because they were `render: 'client'` and the kit hands a client route the shell
         * verbatim - so they shared index.html's single title and had no head worth reading.
         * They are `render: 'server'` in `routes.ts` today, which means the kit renders them,
         * `withMeta` below writes their head like any other page, and the special case is gone
         * along with the shell cache it needed.
         */
        mountPages(app, {
            ...options.pages,
            manifest: manifestOf(api),
            locales: LOCALES
        });
    }

    return app;
}

/**
 * How much one client may ask for in a window.
 *
 * Generous per address on purpose: the limiter counts ASSETS as well as api calls, because it
 * wraps the whole app, and a cold page load is a dozen requests before the reader has done
 * anything. The number only means what it says once {@link createHandler} is keyed on the real
 * client - see the note there.
 */
export const RATE_LIMIT = { limit: 200, windowMs: 60_000 } as const;

/**
 * Compresses what is worth compressing, with gzip.
 *
 * Nothing in front of this process does it: Traefik passes bodies through as they come, so the
 * bundle crossed the wire at 442 KB where 127 KB says the same thing.
 *
 * GZIP, although every browser would take brotli and the framework prefers it. Its brotli runs
 * at the library's default quality, 11, which is built for compressing a file once: measured on
 * the bundle, 1.3 seconds of CPU per request against 10 ms, to save a further 20 KB. The offer
 * is therefore dropped from what the client sent and the framework negotiates over the rest, so
 * a refusal (`gzip;q=0`) still means one.
 */
const compress = (): EdgeMiddleware => edge((next) => ({
    handle: async (request) =>
    {
        const offered = (request.headers.get('accept-encoding') ?? '')
            .split(',')
            .filter((coding) => !/^\s*br\s*(?:;|$)/iu.test(coding))
            .join(',');

        return compressResponse(
            new Request(request.url, { headers: { 'accept-encoding': offered } }),
            await next.handle(request)
        );
    }
}));

export interface HandlerOptions
{
    /**
     * On behind a reverse proxy.
     *
     * This is the whole reason this function exists rather than the pipeline being inlined in
     * main.ts, where the flag was read, handed to the admin guard, and then NOT handed to the
     * limiter. `clientIp` falls back to the TCP peer without it, and behind a proxy the TCP
     * peer is the proxy for every visitor alive: one shared bucket, spent by whoever happened
     * to arrive first, and a site that "sometimes does not load" for everybody after them.
     *
     * Off by default, and off is the safe default rather than the convenient one: a server
     * reachable directly must not believe an `x-forwarded-for` its caller wrote itself.
     */
    trustProxy?: boolean;
}

/**
 * The app wrapped in the edges every request crosses on its way in.
 *
 * Exported so the suite can drive the composed handler rather than the bare app: the guards
 * that live out here - the limiter above all - are invisible to a spec that calls
 * `app.handle` directly, which is how the trust boundary came to be wrong without a test
 * noticing.
 */
export function createHandler(app: App, options: HandlerOptions = {}): WebHandler
{
    return pipeline(
        app,
        // Outermost, so it sees the finished response and nothing after it touches the body.
        compress(),
        requestId(),
        securityHeaders(),
        rateLimit({ ...RATE_LIMIT, trustProxy: options.trustProxy === true })
    );
}
