// @vitest-environment node

// The pieces a page's head is built from.
//
// The head itself is asserted over a real server in `ssr.spec.ts` - that is what a crawler
// receives, and the only place the kit's splice, the shell's own tags and the page's
// declaration all meet. What is here is the two things that spec cannot see: the fallback
// description a document with no summary gets, and the fact that both halves of the
// repository agree on the origin every absolute url is built from.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, it, expect } from 'vitest';

import { DEFAULT_SITE_URL } from '../../server/src/app.ts';
import { localizedUrl } from '../../server/src/seo/address.ts';
import { SITE_URL } from '../src/lib/content/site';
import { excerpt, organization, pageUrl, siteTitle, SOCIAL_IMAGE } from '../src/lib/head';
import { ar } from '../src/lib/i18n/ar';
import { en } from '../src/lib/i18n/en';
import { es } from '../src/lib/i18n/es';
import { fa } from '../src/lib/i18n/fa';
import { fr } from '../src/lib/i18n/fr';
import { hi } from '../src/lib/i18n/hi';
import { pt } from '../src/lib/i18n/pt';
import { ru } from '../src/lib/i18n/ru';
import { tr } from '../src/lib/i18n/tr';
import { zh } from '../src/lib/i18n/zh';
import { LOCALES } from '../src/stores/locale';

describe('the origin the site names itself by', () =>
{
    it('is the same in both halves', () =>
    {
        /*
         * The application builds canonicals, Open Graph urls and JSON-LD from `SITE_URL`; the
         * server builds the sitemap from `DEFAULT_SITE_URL`. A drift between them is a site
         * whose sitemap lists addresses its own pages disown - which is invisible in both
         * halves and only shows up in a search console weeks later.
         */
        expect(SITE_URL).toBe(DEFAULT_SITE_URL);
    });

    it('carries no trailing slash, so every path can be appended', () =>
    {
        expect(SITE_URL.endsWith('/')).toBe(false);
    });
});

describe('the address of a page in a language', () =>
{
    it('is written the same way by the page and by the sitemap', () =>
    {
        // The page writes the canonical, the server writes the sitemap and /llms.txt. A drift
        // sends a crawler to addresses whose own pages say they are somebody else.
        for (const locale of LOCALES)
        {
            for (const path of ['/', '/blog', '/blog/hello', '/blog?page=2', '/whitepaper'])
            {
                expect(pageUrl(locale, path)).toBe(localizedUrl(DEFAULT_SITE_URL, locale, path));
            }
        }
    });

    it('gives the home page no trailing slash, because the kit redirects to none', () =>
    {
        expect(pageUrl('fa', '/')).toBe('https://nurachain.net/fa');
        expect(pageUrl('fa', '/blog')).toBe('https://nurachain.net/fa/blog');
    });
});

describe('a page title', () =>
{
    it('carries the site name where there is room for it', () =>
    {
        expect(siteTitle('Hello there')).toBe('Hello there — Nura Chain');
    });

    it('drops it from a headline that already says it, and from one a result would cut', () =>
    {
        expect(siteTitle('What Is Nura Chain?')).toBe('What Is Nura Chain?');

        const long = 'Glamsterdam Delayed: Why EIP-8037 Worries Security Teams';

        expect(siteTitle(long)).toBe(long);
    });

    it('is a real one, short enough to be shown whole, in every language', () =>
    {
        const titles = new Set<string>();

        for (const [locale, table] of Object.entries({ ar, en, es, fa, fr, hi, pt, ru, tr, zh }))
        {
            for (const title of [table.meta.homeTitle, table.meta.blogTitle])
            {
                expect([...title].length, `${ locale }: ${ title }`).toBeLessThanOrEqual(60);
                titles.add(title);
            }

            for (const description of [table.meta.homeDescription, table.meta.blogDescription])
            {
                expect([...description].length, `${ locale }: ${ description }`).toBeLessThanOrEqual(160);
                // A description copied from English into another table is the failure this
                // whole block was added for, and no type can see it.
                expect(locale === 'en' || description !== en.meta.homeDescription, locale).toBe(true);
                expect(locale === 'en' || description !== en.meta.blogDescription, locale).toBe(true);
            }
        }

        expect(titles.size).toBe(20);
    });

    it('says in English what the shell says', () =>
    {
        // `index.html` is what every path no page owns is served, so a change made in one and
        // not the other gives one page two descriptions depending on how it was reached.
        const shell = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');

        expect(shell).toContain(`<title>${ en.meta.homeTitle }</title>`);
        expect(shell).toContain(`<meta name="description" content="${ en.meta.homeDescription }"/>`);
    });
});

describe('the publisher', () =>
{
    it('is tied to its own accounts, all of them absolute', () =>
    {
        // Another project trades under the same ticker; these links are what tells a search
        // engine which one this is.
        const { sameAs } = organization() as { sameAs: string[] };

        expect(sameAs).toContain('https://github.com/NuraChain');
        expect(sameAs.every((url) => url.startsWith('https://'))).toBe(true);
    });
});

describe('the social card', () =>
{
    it('is the wide one, at the size every card layout is built from', () =>
    {
        // 1200x630: every layout in use lays out at ~1.91:1 and crops or letterboxes anything
        // else. The file itself is checked in `head.spec.ts`, which reads its pixels.
        expect(SOCIAL_IMAGE.width).toBe(1200);
        expect(SOCIAL_IMAGE.height).toBe(630);
        expect(SOCIAL_IMAGE.url).toBe(`${ SITE_URL }/og-image.png`);
        expect(SOCIAL_IMAGE.alt).not.toBe('');
    });
});

describe('a description for a document with no summary', () =>
{
    it('flattens markdown rather than emitting it into a search result', () =>
    {
        const body = '## A heading\n\nSome **bold** text with a [link](https://example.com) and `code`.';

        expect(excerpt(body)).toBe('A heading Some bold text with a link and code.');
    });

    it('drops fenced code entirely and cuts on a word boundary', () =>
    {
        const body = `\`\`\`bash\nnpm install everything\n\`\`\`\n\n${ 'word '.repeat(60) }`;
        const result = excerpt(body);

        expect(result).not.toContain('npm install');
        expect(result.length).toBeLessThanOrEqual(161);
        expect(result.endsWith('…')).toBe(true);
    });

    it('leaves a short body alone', () =>
    {
        expect(excerpt('Just a sentence.')).toBe('Just a sentence.');
    });
});
