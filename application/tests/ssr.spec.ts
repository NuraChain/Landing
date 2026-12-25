// @vitest-environment node

// The pages as a SERVER renders them: no window, no document, no localStorage.
//
// Two things are worth driving in process here, and neither is visible to any other spec.
//
// The first is that these components can render server-side AT ALL. Every other spec runs
// under happy-dom, where `window` exists - so a component that reached for it outside an
// effect passed the whole suite and threw on the first production request. Since AzerothJS
// 2.1.0 a component owns its own scope and its bare `cleanup` blocks run when a string render
// disposes, which is exactly where `window.clearTimeout` blew up.
//
// The second is the page CONTRACT: the route's loader runs before the render, so the document
// a crawler and a reader with no JavaScript receive holds the real article, the reader's own
// language, and a real 404 for a slug nobody published. All of that used to be patched into
// the markup afterwards by the server half, or not to exist.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, it, expect } from 'vitest';

import { buildApp } from '../../server/src/app.ts';
import { BlogContent, type LoadedPost } from '../../server/src/blog/content.ts';
import { chapter, post, translation, whitepaper } from '../../server/tests/support/fixtures.ts';
import { renderPage, routes } from '../src/entry.server.ts';
import { INDEXABLE } from '../src/lib/head.ts';
import { LOCALES } from '../src/stores/locale.ts';

/** The real shell, so the spec sees the same splice points production does. */
const SHELL = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');

/**
 * The whole server, over an inline blog, with the REAL renderer.
 *
 * `shell` rather than `clientDir`: there is no build in a test run, and the kit takes the
 * document as text for exactly this. Everything else is what production mounts - the same
 * route table, the same renderer, the same head writer, the same negotiation.
 */
const HELLO = post({ slug: 'hello', tags: ['release'] }, [
    // The link is written the way every article writes one: rooted, with no language in it.
    translation('en', { title: 'Hello there', summary: 'A first post.', body: '## First section\n\nThe opening paragraph. See [the list](/blog).' }),
    translation('fa', { title: 'سلام', summary: 'نوشته اول.', body: '## بخش اول\n\nپاراگراف آغازین. [فهرست](/blog).' })
]);

const site = (posts: LoadedPost[] = [HELLO]): ReturnType<typeof buildApp> => buildApp({
    store: new BlogContent(posts),
    whitepaper: whitepaper({}, [chapter('en', { title: 'Nura Chain Whitepaper' })]),
    // Reachable and always down: no spec reaches the network, and the live tiles are not what
    // any of this is about.
    market: { read: () => Promise.reject(new Error('No price source in this test.')) },
    explorer: { read: () => Promise.reject(new Error('No explorer in this test.')) },
    dev: false,
    pages: { routes, renderer: renderPage, shell: SHELL }
});

interface Served
{
    status: number;
    html: string;
    headers: Headers;
}

const visit = async (path: string, headers: Record<string, string> = {}, app = site()): Promise<Served> =>
{
    const response = await app.handle(new Request(`http://local${ path }`, {
        headers: { accept: 'text/html', ...headers }
    }));

    return { status: response.status, html: await response.text(), headers: response.headers };
};

/** The `href` of the canonical a document declares. Matched on attributes: the head runtime marks its tags. */
const canonicalOf = (html: string): string | undefined =>
    /<link[^>]*rel="canonical"[^>]*href="([^"]*)"/u.exec(html)?.[1];

const titleOf = (html: string): string | undefined => /<title[^>]*>([^<]*)<\/title>/u.exec(html)?.[1];

/** Every hreflang the document carries, as language -> address. */
const alternatesOf = (html: string): Map<string, string> => new Map(
    [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/gu)].map(([, tag, href]) => [tag!, href!]));

describe('server rendering', () =>
{
    it('renders every server route without touching a browser global', async () =>
    {
        // Every row is exercised, so a page added as 'server' cannot skip this check.
        const paths = routes.filter((route) => route.render === 'server')
            .map((route) => `/en${ route.path === '/' ? '' : route.path.replace(':slug', 'hello') }`);

        expect(paths.length).toBe(5);

        for (const path of paths)
        {
            const served = await visit(path);

            expect(served.status, path).toBe(200);
            expect(served.html, path).toContain('<main id="main">');
        }
    });

    it('puts the ARTICLE in the document, not a loading skeleton', async () =>
    {
        // The whole point of the loader. Before it, `/blog/hello` served a correct <title>
        // over an empty frame and the server half patched the body in behind the renderer's
        // back; now the page's own Markdown component renders it, on both sides.
        const served = await visit('/en/blog/hello');

        expect(served.html).toContain('Hello there');
        expect(served.html).toContain('<h2');
        expect(served.html).toContain('First section');
        expect(served.html).toContain('The opening paragraph.');
    });

    it('carries the loader handoff, so the browser does not fetch it again', async () =>
    {
        const served = await visit('/en/blog/hello');

        expect(served.html).toContain('Hello there');
        // The seed the hydrating client adopts. Without it the page refetches everything it
        // was just sent, which is the round trip this whole phase removes.
        expect(served.html).toMatch(/application\/json[^>]*>\s*\{/u);
    });

    it('lists the blog index with its cards and its tags', async () =>
    {
        const served = await visit('/en/blog');

        expect(served.status).toBe(200);
        expect(served.html).toContain('Hello there');
        expect(served.html).toContain('release');
    });

    it('answers a real 404 for a slug nobody published', async () =>
    {
        // A soft 404 - the not-found page at status 200 - is a page a crawler indexes as real
        // content, so every mistyped link became a duplicate of the home page in the index.
        // The loader throws `notFound()` and the kit answers the status.
        const served = await visit('/en/blog/never-written');

        expect(served.status).toBe(404);
    });

    it('answers a real 404 for a url no route matches', async () =>
    {
        expect((await visit('/nope')).status).toBe(404);
        expect((await visit('/fa/nope')).status).toBe(404);
    });

    it('serves the whitepaper as the document, not as a frame', async () =>
    {
        const served = await visit('/en/whitepaper');

        expect(served.status).toBe(200);
        expect(served.html).toContain('Nura Chain Whitepaper');
        expect(served.html).toContain('Introduction');
    });
});

describe('one address per language', () =>
{
    it('serves the language the url names, whatever the browser asks for', async () =>
    {
        // What makes nine languages findable: Googlebot sends no `Accept-Language` at all, so
        // an address that has to be negotiated is an English page to it, every time.
        for (const headers of [{}, { 'accept-language': 'tr' }, { cookie: 'locale=ru' }])
        {
            const served = await visit('/fa/blog/hello', headers);

            expect(served.status).toBe(200);
            expect(served.html).toContain('<html lang="fa" dir="rtl"');
            expect(served.html).toContain('پاراگراف آغازین.');
        }
    });

    it('sends a bare address to the reader\'s own language, and never permanently', async () =>
    {
        // 302, because the answer depends on who asked. The old addresses keep working through
        // this: every link shared before the languages had urls lands on the right page.
        const asked = async (path: string, headers: Record<string, string>): Promise<[number, string | null]> =>
        {
            const { status, headers: sent } = await visit(path, headers);

            return [status, sent.get('location')];
        };

        expect(await asked('/blog/hello', { 'accept-language': 'fa-IR,fa;q=0.9' })).toEqual([302, '/fa/blog/hello']);
        expect(await asked('/', { 'accept-language': 'fa-IR', cookie: 'locale=tr' })).toEqual([302, '/tr']);
        expect(await asked('/blog?page=2', {})).toEqual([302, '/en/blog?page=2']);
    });

    it('names every language of a page from every one of them, itself included', async () =>
    {
        // The set has to be RECIPROCAL or a crawler ignores it. The kit writes it; what is
        // pinned is that this site's configuration makes it do so.
        for (const from of ['en', 'fa', 'zh'])
        {
            const links = alternatesOf((await visit(`/${ from }/blog/hello`)).html);

            expect([...links.keys()].sort()).toEqual([...LOCALES, 'x-default'].sort());
            expect(links.get('fa')).toBe('http://local/fa/blog/hello');
            expect(links.get('x-default')).toBe('http://local/blog/hello');
        }
    });

    it('declares each language its own canonical, and a fallback the original\'s', async () =>
    {
        expect(canonicalOf((await visit('/fa/blog/hello')).html)).toBe('https://nurachain.net/fa/blog/hello');
        expect(canonicalOf((await visit('/fa')).html)).toBe('https://nurachain.net/fa');

        // No Turkish translation, so this is the English article at a second address. Indexed
        // under both it would compete with itself.
        expect(canonicalOf((await visit('/tr/blog/hello')).html)).toBe('https://nurachain.net/en/blog/hello');
    });

    it('links to its own language, so a crawler never walks through a redirect', async () =>
    {
        for (const path of ['/fa', '/fa/blog', '/fa/blog/hello', '/fa/whitepaper'])
        {
            const { html } = await visit(path);
            const internal = [...html.slice(html.indexOf('<body')).matchAll(/<a\b[^>]*href="(\/[^"]*)"/gu)]
                .map((match) => match[1]!)
                // The one internal address that is a file rather than a page.
                .filter((href) => !href.endsWith('.pdf'));

            expect(internal.length, path).toBeGreaterThan(0);
            expect(internal.filter((href) => !/^\/fa(?:[/?#]|$)/u.test(href)), path).toEqual([]);
        }
    });
});

describe('the language a document is served in', () =>
{
    it('renders the page, its interface AND its article in the reader\'s language', async () =>
    {
        const served = await visit('/fa/blog/hello');

        expect(served.html).toContain('<html lang="fa" dir="rtl"');
        // The article itself, not only the chrome: the loader asked the api for Persian.
        expect(served.html).toContain('سلام');
        expect(served.html).toContain('پاراگراف آغازین.');
    });

    it('never pins a Persian date left to right', async () =>
    {
        // `dir="ltr"` is for addresses, hashes and ids. A date comes out of Intl in the
        // reader's own words, and pinned it reads month, year, day.
        for (const path of ['/fa/blog', '/fa/blog/hello', '/fa/whitepaper'])
        {
            const { html } = await visit(path);

            expect(html, path).toMatch(/[۰-۹]{4}/u);
            expect([...html.matchAll(/<bdi[^>]*dir="ltr"[^>]*>([^<]*\p{Script=Arabic}[^<]*)</gu)].map((match) => match[1]), path).toEqual([]);
        }
    });

    it('titles the home page and the blog in that language too', async () =>
    {
        // These two were English in every language: a Persian result with an English headline.
        for (const path of ['', '/blog'])
        {
            expect(titleOf((await visit(`/fa${ path }`)).html), path).toContain('نورا چین');
        }
    });

    it('falls back to a translation the post HAS, and says so', async () =>
    {
        // Turkish is a language the site speaks and this post does not, so the reader gets the
        // post's default with the notice beside it - the fallback policy, end to end.
        const served = await visit('/tr/blog/hello');

        expect(served.html).toContain('<html lang="tr"');
        expect(served.html).toContain('Hello there');
    });

    it('tells shared caches what the answer depends on', async () =>
    {
        // The redirect depends on the reader. The page behind it depends on nothing but its url,
        // so a shared cache may hold all ten languages at once.
        expect((await visit('/blog/hello')).headers.get('vary')).toBe('accept-language, cookie');
        expect((await visit('/en/blog/hello')).headers.get('vary')).toBeNull();
    });
});

describe('the head a crawler reads', () =>
{
    it('gives each page one title, one description and one robots directive', async () =>
    {
        for (const path of ['/en', '/en/about', '/en/blog', '/en/blog/hello', '/en/whitepaper'])
        {
            const { html } = await visit(path);

            // `<title`, never `<title>`: the kit stamps the shell's own title text onto the
            // tag (`data-azeroth-title-base`) so the client can restore it when the page is
            // left, so the served tag carries an attribute.
            expect([...html.matchAll(/<title[\s>]/gu)], path).toHaveLength(1);
            expect([...html.matchAll(/name="description"/gu)], path).toHaveLength(1);
            // Two robots directives resolve to the MOST RESTRICTIVE, so a duplicate is how a
            // page ends up silently de-indexed by /about's noindex.
            expect([...html.matchAll(/name="robots"/gu)], path).toHaveLength(1);
        }
    });

    it('titles the landing pages apart from each other', async () =>
    {
        // Both used to be served the shell verbatim, so the site's two most important
        // addresses each declared themselves a duplicate of the other.
        const home = await visit('/en');
        const about = await visit('/en/about');

        expect(titleOf(home.html)).toBeTruthy();
        expect(titleOf(home.html)).not.toBe(titleOf(about.html));
    });

    it('keeps /about out of the index and leaves every other page in it', async () =>
    {
        /*
         * Read as the DIRECTIVE, never as a substring of the document: the shell carries a
         * comment explaining this very rule, and the word "noindex" appears in it. A test
         * that greps the page passes or fails on prose.
         */
        const directive = (html: string): string | undefined =>
            /<meta\s+name="robots"[^>]*content="([^"]*)"/u.exec(html)?.[1];

        expect(directive((await visit('/en/about')).html)).toBe('noindex, follow');

        for (const path of ['/en', '/en/blog', '/en/blog/hello', '/en/whitepaper'])
        {
            expect(directive((await visit(path)).html), path).toBe(INDEXABLE);
        }

        // A page past the end of the list is an empty box at a 200.
        expect(directive((await visit('/en/blog?page=99')).html)).toBe('noindex, follow');
    });

    it('names the post in its title and its canonical', async () =>
    {
        const { html } = await visit('/en/blog/hello');

        expect(titleOf(html)).toBe('Hello there — Nura Chain');
        expect(canonicalOf(html)).toBe('https://nurachain.net/en/blog/hello');
    });

    it('gives each page of the index a canonical and a title of its own', async () =>
    {
        // Page two holds articles page one does not. Naming page one as its canonical tells a
        // crawler to drop it, and with it the only list that links those articles.
        const app = site(Array.from({ length: 12 }, (_, at) => post({ slug: `post-${ at }`, tags: ['release'] })));
        const [first, second, filtered] = await Promise.all(
            ['/en/blog', '/en/blog?page=2', '/en/blog?tag=release'].map((path) => visit(path, {}, app)));

        expect(canonicalOf(first!.html)).toBe('https://nurachain.net/en/blog');
        expect(canonicalOf(second!.html)).toBe('https://nurachain.net/en/blog?page=2');
        expect(titleOf(second!.html)).not.toBe(titleOf(first!.html));
        // A filter repeats what the index already lists, so it names the index.
        expect(canonicalOf(filtered!.html)).toBe('https://nurachain.net/en/blog');
    });

    it('describes the site, its publisher and the wallet in JSON-LD that parses', async () =>
    {
        const { html } = await visit('/fa');
        const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gu)]
            .map((match) => JSON.parse(match[1]!) as Record<string, unknown>);

        expect(blocks.map((block) => block['@type'])).toEqual(['WebSite', 'Organization', 'SoftwareApplication']);
        expect(blocks[0]!.inLanguage).toBe('fa');
        // Only systems with a published build: a "coming soon" tile is not an operating system.
        expect(blocks[2]!.operatingSystem).toBe('iOS, Android, Windows, macOS, Linux, Chrome');
    });

    it('ends an article on links to others, with their titles, in the document', async () =>
    {
        const app = site([
            post({ slug: 'first', publishedAt: '2026-01-01T00:00:00.000Z' }, [translation('en', { title: 'The first one' })]),
            post({ slug: 'second', publishedAt: '2026-01-02T00:00:00.000Z' }, [translation('en', { title: 'The second one' })])
        ]);
        const { html } = await visit('/en/blog/second', {}, app);

        expect(html).toMatch(/<a[^>]*href="\/en\/blog\/first"/u);
        expect(html).toContain('The first one');
    });
});
