/**
 * The absolute address of one page in one language: `https://nurachain.net/fa/blog/x`.
 *
 * The server's copy of `pageUrl` in `application/src/lib/head.ts`, which writes the canonical
 * each page declares. The sitemap and `/llms.txt` have to name the SAME address or a crawler is
 * sent to urls whose own pages disown them, so `application/tests/page-head.spec.ts` pins the
 * two equal.
 */
import type { PostLocale } from '../schemas.ts';

export const localizedUrl = (siteUrl: string, locale: PostLocale, path: string): string =>
    `${ siteUrl }/${ locale }${ path === '/' ? '' : path }`;
