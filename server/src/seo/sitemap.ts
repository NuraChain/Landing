/**
 * The sitemap, generated from the store rather than written by hand.
 *
 * A static file would be a second list of posts to keep in step with the first, and the failure
 * is silent in the direction that matters: a post published and not added here is simply never
 * crawled. Reading the store means publishing IS listing, with nothing to remember.
 */
import type { SiteContent } from '../content.ts';
import { POST_LOCALES, type PostLocale } from '../schemas.ts';
import { localizedUrl } from './address.ts';

/**
 * How many rows one store read pulls back while walking the posts.
 *
 * The whole table would fit in one query today, but "today" is the assumption that turns into a
 * truncated sitemap later - the same way the dashboard's old hard `limit: 200` made the 201st
 * post invisible. Paging costs one extra query per 500 posts and cannot silently cut off.
 */
const CHUNK = 500;

/**
 * The static routes worth crawling.
 *
 * `/about` is deliberately absent while it still renders the starter template: the page
 * serves itself `noindex`, and a sitemap is a request TO index. Listing a url and then telling the
 * crawler to drop it is a contradiction reported as a sitemap error rather than quietly
 * obeyed. Both come back together the day the page has real copy.
 *
 * `/whitepaper` is not here either, but for the opposite reason: it carries a `lastmod` read
 * from the content, so it is emitted below beside the posts rather than as a dateless constant.
 */
const STATIC: ReadonlyArray<{ path: string; priority: string; frequency: string }> = [
    { path: '/', priority: '1.0', frequency: 'weekly' },
    { path: '/blog', priority: '0.8', frequency: 'daily' }
];

/**
 * Escapes a url for XML text.
 *
 * Slugs are `[a-z0-9-]` by schema so none of this can currently fire, but a sitemap is served
 * to a parser that rejects the whole document on one stray character - and the cost of being
 * wrong is every url in it going uncrawled, not just the offending one.
 */
function xml(value: string): string
{
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&apos;');
}

interface Entry
{
    path: string;
    /** The languages this page is written in; each is an address of its own. */
    locales: readonly PostLocale[];
    lastmod?: string;
    changefreq: string;
    priority: string;
}

/** One `<url>` per language the page is written in. */
const entry = (item: Entry, siteUrl: string): string[] =>
{
    const lastmod = item.lastmod === undefined ? '' : `\n        <lastmod>${ xml(item.lastmod) }</lastmod>`;

    return item.locales.map((locale) => `    <url>
        <loc>${ xml(localizedUrl(siteUrl, locale, item.path)) }</loc>${ lastmod }
        <changefreq>${ item.changefreq }</changefreq>
        <priority>${ item.priority }</priority>
    </url>`);
};

/**
 * The whole sitemap as one document.
 *
 * Only PUBLISHED posts: `store.list` cannot reach a draft at all, so
 * there is no arrangement of this function that leaks one to a crawler.
 *
 * Every language of a page is a url of its own and is listed as one, in the languages the page
 * is actually WRITTEN in: a fallback is served under `/tr/` with a canonical pointing at the
 * translation that exists, and a sitemap must not ask for an address its own page disowns.
 *
 * No `xhtml:link` alternates. The kit writes the `hreflang` set into every document, the two
 * places are equivalent to a crawler, and a second copy here is a second thing to be wrong.
 */
export function buildSitemap(content: SiteContent, siteUrl: string): string
{
    const { store, whitepaper } = content;
    const entries: string[] = STATIC.flatMap((route) => entry({
        path: route.path,
        locales: POST_LOCALES,
        changefreq: route.frequency,
        priority: route.priority
    }, siteUrl));

    // The document of record for the network, second only to the home page. Its `lastmod` is
    // the head's `updatedAt`, so a revision that forgets to bump it goes uncrawled - the same
    // deal every post makes.
    entries.push(...entry({
        path: '/whitepaper',
        locales: whitepaper.translations.map((row) => row.locale),
        lastmod: whitepaper.updatedAt,
        changefreq: 'monthly',
        priority: '0.9'
    }, siteUrl));

    for (let offset = 0; ; offset += CHUNK)
    {
        const { rows, total } = store.list({ limit: CHUNK, offset });

        for (const { post, translations } of rows)
        {
            entries.push(...entry({
                path: `/blog/${ post.slug }`,
                locales: translations.map((row) => row.locale),
                // The post's own last edit, in any language: a translation landing IS a change
                // to what this url serves, and `updatedAt` already moves when one does -
                // it is declared per article, so a revision that forgets it goes uncrawled.
                lastmod: post.updatedAt,
                changefreq: 'monthly',
                priority: '0.7'
            }, siteUrl));
        }

        if (rows.length === 0 || offset + CHUNK >= total)
        {
            break;
        }
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ entries.join('\n') }
</urlset>
`;
}
