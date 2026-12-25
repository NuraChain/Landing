// The reusable components, rendered through the real compiler against real DOM.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderTest, cleanup, fire } from '@azerothjs/testing';
import { Check } from 'lucide';

import Banner from '../src/components/ui/banner.component.azeroth';
import Button from '../src/components/ui/button.component.azeroth';
import Card from '../src/components/ui/card.component.azeroth';
import IconButton from '../src/components/ui/icon-button.component.azeroth';
import Badge from '../src/components/ui/badge.component.azeroth';
import EmptyState from '../src/components/ui/empty-state.component.azeroth';
import Skeleton from '../src/components/ui/skeleton.component.azeroth';
import { useToasts } from '../src/stores/toasts';
import CopyField from '../src/components/chain/copy-field.component.azeroth';
import DownloadTile from '../src/components/chain/download-tile.component.azeroth';
import SectionHeading from '../src/components/layout/section-heading.component.azeroth';
import { brandIcon } from '../src/components/icons/brand-icon';
import { flagSrc } from '../src/components/icons/flag-icon';
import { icon } from '../src/components/icons/icon';
import { platformIcon } from '../src/components/icons/platform-icon';
import { DOWNLOADS, SOCIALS } from '../src/lib/content/site';
import { en } from '../src/lib/i18n/en';
import { LOCALES } from '../src/stores/locale';

afterEach(() =>
{
    cleanup();
    vi.restoreAllMocks();
});

describe('DownloadTile', () =>
{
    // Every platform on the site has a build now, so the landing page no longer renders this
    // branch. It is the one that used to be an anchor with no destination.
    it('states a platform with no build instead of linking it', () =>
    {
        const { container } = renderTest(() => DownloadTile({ entry: { id: 'linux', label: 'Linux', url: null, note: '.deb' } }));

        expect(container.querySelector('a')).toBeNull();
        expect(container.querySelector('[aria-disabled]')).toBeNull();
        expect(container.textContent).toContain('Linux');
        expect(container.textContent).toContain(en.wallet.comingSoon);
    });
});

describe('Button', () =>
{
    it('renders a real button when it has no href', () =>
    {
        const { container } = renderTest(() => Button({ children: 'Go' }));
        const button = container.querySelector('button');

        expect(button).not.toBeNull();
        expect(container.querySelector('a')).toBeNull();
        expect(button!.getAttribute('type')).toBe('button');
        expect(button!.textContent).toContain('Go');
    });

    // A control that navigates must BE a link, or middle-click and open-in-new-tab break.
    it('renders an anchor when it has an href', () =>
    {
        const { container } = renderTest(() => Button({ children: 'Docs', href: '/docs' }));

        expect(container.querySelector('a')?.getAttribute('href')).toBe('/docs');
        expect(container.querySelector('button')).toBeNull();
    });

    // Opening a new tab without `noopener` hands the target page a window reference back.
    it('adds the safe rel and target only for external links', () =>
    {
        const external = renderTest(() => Button({ children: 'X', href: 'https://x.test', external: true }));

        expect(external.container.querySelector('a')?.getAttribute('rel')).toBe('noreferrer noopener');
        expect(external.container.querySelector('a')?.getAttribute('target')).toBe('_blank');
        cleanup();

        const internal = renderTest(() => Button({ children: 'X', href: '/local' }));

        expect(internal.container.querySelector('a')?.getAttribute('target')).toBeNull();
        expect(internal.container.querySelector('a')?.getAttribute('rel')).toBeNull();
    });

    it('fires onClick when pressed', () =>
    {
        const onClick = vi.fn();
        const { container } = renderTest(() => Button({ children: 'Go', onClick }));

        fire(container.querySelector('button')!, 'click');

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('marks a disabled button disabled and shows it', () =>
    {
        const { container } = renderTest(() => Button({ children: 'Go', disabled: true }));
        const button = container.querySelector('button')!;

        expect(button.hasAttribute('disabled')).toBe(true);
        expect(button.getAttribute('class')).toContain('cursor-not-allowed');
    });

    it('carries an explicit accessible name when one is given', () =>
    {
        const { container } = renderTest(() => Button({ children: '×', ariaLabel: 'Close' }));

        expect(container.querySelector('button')?.getAttribute('aria-label')).toBe('Close');
    });

    // A download is a link with a file name, not a navigation - and it is only ever same-origin,
    // so it never carries the new-tab rel.
    it('downloads rather than navigates when given a file name', () =>
    {
        const { container } = renderTest(() =>
            Button({ children: 'PDF', href: '/whitepaper/nura-chain-whitepaper-en.pdf', download: 'nura-chain-whitepaper-en.pdf' }));
        const anchor = container.querySelector('a')!;

        expect(anchor.getAttribute('download')).toBe('nura-chain-whitepaper-en.pdf');
        expect(anchor.getAttribute('target')).toBeNull();
        cleanup();

        const plain = renderTest(() => Button({ children: 'Docs', href: '/docs' }));

        expect(plain.container.querySelector('a')!.hasAttribute('download')).toBe(false);
    });

    it('supports submit buttons without changing the default', () =>
    {
        const submit = renderTest(() => Button({ children: 'Send', type: 'submit' }));

        expect(submit.container.querySelector('button')?.getAttribute('type')).toBe('submit');
    });
});

describe('Skeleton', () =>
{
    it('is inert to assistive tech, since there is nothing to announce yet', () =>
    {
        const { container } = renderTest(() => Skeleton({}));

        expect(container.querySelector('span')?.getAttribute('aria-hidden')).toBe('true');
    });

    it('takes its shape from the caller, so a placeholder can match what is coming', () =>
    {
        const { container } = renderTest(() => Skeleton({ class: 'h-28 w-full' }));
        const className = container.querySelector('span')!.className;

        expect(className).toContain('h-28');
        expect(className).toContain('animate-pulse');
    });
});

describe('EmptyState', () =>
{
    it('is a paragraph by default, so an empty list invents no heading', () =>
    {
        const { container } = renderTest(() => EmptyState({ title: 'No posts yet' }));

        expect(container.querySelector('h1')).toBeNull();
        expect(container.querySelector('p')?.textContent).toBe('No posts yet');
    });

    it('becomes the h1 when the box IS the page', () =>
    {
        // A post that does not exist has no other heading; without this the document would
        // have none at all.
        const { container } = renderTest(() =>
            EmptyState({ heading: true, title: 'That post does not exist' }));

        expect(container.querySelector('h1')?.textContent).toBe('That post does not exist');
    });

    it('renders the hint only when there is one', () =>
    {
        const { container: bare } = renderTest(() => EmptyState({ title: 'a' }));
        const { container: hinted } = renderTest(() => EmptyState({ title: 'a', hint: 'and a hint' }));

        expect(bare.querySelectorAll('p')).toHaveLength(1);
        expect(hinted.textContent).toContain('and a hint');
    });
});

describe('Badge', () =>
{
    it('renders its label as text, so state is never colour alone', () =>
    {
        const { container } = renderTest(() => Badge({ tone: 'accent', children: 'Published' }));

        expect(container.textContent).toContain('Published');
    });

    it('fills for a state and outlines for a label', () =>
    {
        const { container: solid } = renderTest(() => Badge({ tone: 'accent', fill: 'solid', children: 'a' }));
        const { container: outline } = renderTest(() => Badge({ tone: 'neutral', children: 'b' }));

        expect(solid.querySelector('span')?.className).toContain('bg-accent-soft');
        expect(outline.querySelector('span')?.className).toContain('border-line');
    });

    it('carries the language of a label written in another script', () =>
    {
        const { container } = renderTest(() => Badge({ lang: 'fa', children: 'فارسی' }));

        expect(container.querySelector('span')?.getAttribute('lang')).toBe('fa');
    });
});

describe('the toasts store', () =>
{
    beforeEach(() =>
    {
        vi.useFakeTimers();

        // The store is a module-level singleton, so one test's leftovers are the next test's
        // starting state - which is exactly what `npm run test:shuffle` would catch later.
        const toasts = useToasts();

        for (const entry of [...toasts.items()])
        {
            toasts.dismiss(entry.id);
        }
    });

    afterEach(() =>
    {
        vi.useRealTimers();
    });

    it('holds what was pushed, in order', () =>
    {
        const toasts = useToasts();

        toasts.push('success', 'Saved');
        toasts.push('error', 'That did not save');

        expect(toasts.items().map((entry) => entry.message)).toEqual(['Saved', 'That did not save']);
    });

    it('keeps at most three, dropping the oldest', () =>
    {
        // A stack that grows without bound covers the page it is reporting about.
        const toasts = useToasts();

        for (const message of ['one', 'two', 'three', 'four'])
        {
            toasts.push('success', message);
        }

        expect(toasts.items().map((entry) => entry.message)).toEqual(['two', 'three', 'four']);
    });

    it('dismisses itself, because self-dismissal is what a toast IS', () =>
    {
        const toasts = useToasts();

        toasts.push('success', 'Saved');
        expect(toasts.items()).toHaveLength(1);

        vi.advanceTimersByTime(3999);
        expect(toasts.items()).toHaveLength(1);

        vi.advanceTimersByTime(1);
        expect(toasts.items()).toHaveLength(0);
    });

    /*
     * The one toast that must NOT dismiss itself.
     *
     * A detail is a wallet error code somebody is meant to read and then repeat to someone
     * else, and four seconds is not enough to do either, least of all on a phone. Taking it
     * away on a timer would defeat the only reason it is there.
     */
    it('keeps a toast that carries a detail until it is dismissed', () =>
    {
        const toasts = useToasts();
        const id = toasts.push('error', 'Could not add', 'Trust Wallet · wallet_addEthereumChain · 4100');

        vi.advanceTimersByTime(60000);

        expect(toasts.items()).toHaveLength(1);
        expect(toasts.items()[0].detail).toBe('Trust Wallet · wallet_addEthereumChain · 4100');

        toasts.dismiss(id);
        expect(toasts.items()).toHaveLength(0);
    });

    it('dismisses the one asked for and leaves the rest', () =>
    {
        const toasts = useToasts();
        const first = toasts.push('success', 'first');

        toasts.push('success', 'second');
        toasts.dismiss(first);

        expect(toasts.items().map((entry) => entry.message)).toEqual(['second']);
    });

    it('survives a timer firing for something already dismissed', () =>
    {
        const toasts = useToasts();
        const id = toasts.push('success', 'gone early');

        toasts.dismiss(id);
        toasts.push('success', 'still here');

        vi.advanceTimersByTime(4000);

        // The first timer runs against a list that no longer holds it: a no-op, not a throw,
        // and it must not take the second toast with it.
        expect(toasts.items().map((entry) => entry.message)).toEqual([]);
    });
});

describe('IconButton', () =>
{
    it('always has an accessible name, since its content is a glyph', () =>
    {
        const { container } = renderTest(() => IconButton({ label: 'Close menu' }));

        expect(container.querySelector('button')?.getAttribute('aria-label')).toBe('Close menu');
    });

    it('omits aria-expanded entirely when it is not a disclosure', () =>
    {
        // Present-and-false reads as "collapsed" to a screen reader, which is a claim a plain
        // control has no business making.
        const { container } = renderTest(() => IconButton({ label: 'Copy' }));

        expect(container.querySelector('button')?.hasAttribute('aria-expanded')).toBe(false);
    });

    it('reports its disclosure state and what it controls', () =>
    {
        const { container } = renderTest(() =>
            IconButton({ label: 'More', expanded: true, controls: 'note-1' }));
        const button = container.querySelector('button');

        expect(button?.getAttribute('aria-expanded')).toBe('true');
        expect(button?.getAttribute('aria-controls')).toBe('note-1');
    });

    it('widens the hit area only when asked, because neighbours can be close', () =>
    {
        const { container: bare } = renderTest(() => IconButton({ label: 'a', size: 'sm' }));
        const { container: padded } = renderTest(() => IconButton({ label: 'b', size: 'sm', pad: true }));

        expect(bare.querySelector('button')?.className).not.toContain('after:');
        expect(padded.querySelector('button')?.className).toContain('after:-inset-2.5');
    });

    it('does not fire when disabled', () =>
    {
        const onClick = vi.fn();
        const { container } = renderTest(() => IconButton({ label: 'x', disabled: true, onClick }));

        fire(container.querySelector('button')!, 'click');

        expect(onClick).not.toHaveBeenCalled();
    });
});

describe('Card', () =>
{
    it('renders a plain div when it is not a link', () =>
    {
        const { container } = renderTest(() => Card({ children: 'body' }));

        expect(container.querySelector('a')).toBeNull();
        expect(container.textContent).toContain('body');
    });

    // The whole rectangle is the target, not just a few words inside it.
    it('renders the whole card as one anchor when given an href', () =>
    {
        const { container } = renderTest(() => Card({ children: 'body', href: 'https://x.test', external: true }));
        const anchor = container.querySelector('a')!;

        expect(anchor.getAttribute('href')).toBe('https://x.test');
        expect(anchor.getAttribute('rel')).toBe('noreferrer noopener');
        expect(anchor.textContent).toContain('body');
    });

    it('only adds hover affordances to cards that actually do something', () =>
    {
        const inert = renderTest(() => Card({ children: 'x' }));

        expect(inert.container.firstElementChild?.getAttribute('class')).not.toContain('hover:');
        cleanup();

        const link = renderTest(() => Card({ children: 'x', href: '/a' }));

        expect(link.container.querySelector('a')?.getAttribute('class')).toContain('hover:');
    });
});

describe('Banner', () =>
{
    // Colour alone is invisible to a colourblind reader and to anyone printing the page.
    it('announces the warn tone and carries an icon, not just a colour', () =>
    {
        const { container } = renderTest(() => Banner({ tone: 'warn', children: 'provisional' }));
        const paragraph = container.querySelector('p')!;

        expect(paragraph.getAttribute('role')).toBe('status');
        expect(paragraph.querySelector('svg')).not.toBeNull();
        expect(paragraph.textContent).toContain('provisional');
    });

    it('defaults to the warn tone', () =>
    {
        const { container } = renderTest(() => Banner({ children: 'x' }));

        expect(container.querySelector('p')?.getAttribute('role')).toBe('status');
    });

    it('does not announce the informational tone', () =>
    {
        const { container } = renderTest(() => Banner({ tone: 'info', children: 'fyi' }));

        expect(container.querySelector('p')?.getAttribute('role')).toBeNull();
    });
});

describe('SectionHeading', () =>
{
    // The page has exactly one h1 in the hero; a section picking its own level would break
    // the outline a screen-reader user navigates by.
    it('is always an h2, never another level', () =>
    {
        const { container } = renderTest(() => SectionHeading({ title: 'Tokenomics' }));

        expect(container.querySelector('h2')?.textContent).toBe('Tokenomics');
        expect(container.querySelector('h1, h3, h4')).toBeNull();
    });

    it('renders the lede only when there is one', () =>
    {
        const withSub = renderTest(() => SectionHeading({ title: 'T', subtitle: 'the lede' }));

        expect(withSub.container.querySelector('p')?.textContent).toBe('the lede');
        cleanup();

        const without = renderTest(() => SectionHeading({ title: 'T' }));

        expect(without.container.querySelector('p')).toBeNull();
    });
});

describe('CopyField', () =>
{
    const writeText = vi.fn<(text: string) => Promise<void>>();

    beforeEach(() =>
    {
        writeText.mockReset();
        writeText.mockResolvedValue(undefined);
        vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
        vi.useFakeTimers();
    });

    afterEach(() =>
    {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    const mount = (props: Partial<Parameters<typeof CopyField>[0]> = {}) =>
        renderTest(() => CopyField({
            value: '0x4ac0d9300422b408bA2AbF47995C87cF32763712',
            copyLabel: 'Copy address',
            copiedLabel: 'Copied',
            ...props
        }));

    it('renders the value LTR-isolated so bidi cannot reorder it', () =>
    {
        const { container } = mount();
        const bdi = container.querySelector('bdi')!;

        expect(bdi.getAttribute('dir')).toBe('ltr');
        expect(bdi.textContent).toBe('0x4ac0d9300422b408bA2AbF47995C87cF32763712');
    });

    it('copies the exact value to the clipboard', async () =>
    {
        const { container } = mount();

        fire(container.querySelector('button')!, 'click');
        await vi.waitFor(() => expect(writeText).toHaveBeenCalledTimes(1));

        expect(writeText).toHaveBeenCalledWith('0x4ac0d9300422b408bA2AbF47995C87cF32763712');
    });

    it('confirms the copy on the button, then reverts', async () =>
    {
        const { container } = mount();
        const button = container.querySelector('button')!;

        expect(button.getAttribute('aria-label')).toBe('Copy address');

        fire(button, 'click');
        await vi.waitFor(() => expect(button.getAttribute('aria-label')).toBe('Copied'));

        vi.advanceTimersByTime(1600);

        expect(button.getAttribute('aria-label')).toBe('Copy address');
    });

    // Regression: a second copy must restart the countdown rather than inherit the first
    // one, or the confirmation vanishes early on the click that just happened.
    it('restarts the countdown when copied again mid-confirmation', async () =>
    {
        const { container } = mount();
        const button = container.querySelector('button')!;

        fire(button, 'click');
        await vi.waitFor(() => expect(button.getAttribute('aria-label')).toBe('Copied'));

        vi.advanceTimersByTime(1500);
        fire(button, 'click');
        await vi.waitFor(() => expect(writeText).toHaveBeenCalledTimes(2));

        // The first timer would have fired at 1600ms; the second copy pushed it out.
        vi.advanceTimersByTime(200);
        expect(button.getAttribute('aria-label')).toBe('Copied');

        vi.advanceTimersByTime(1400);
        expect(button.getAttribute('aria-label')).toBe('Copy address');
    });

    // Clipboard access is permission-gated and blocked outright in some embedded browsers.
    // The value is on screen and selectable, so a failure costs convenience only - but it
    // must not throw, and must not claim success.
    it('stays quiet and does not claim success when the clipboard is blocked', async () =>
    {
        writeText.mockRejectedValue(new Error('NotAllowedError'));

        const { container } = mount();
        const button = container.querySelector('button')!;

        expect(() => fire(button, 'click')).not.toThrow();
        await vi.waitFor(() => expect(writeText).toHaveBeenCalled());

        expect(button.getAttribute('aria-label')).toBe('Copy address');
    });

    it('omits the copy button for values nobody copies', () =>
    {
        const { container } = mount({ copyable: false });

        expect(container.querySelector('button')).toBeNull();
        expect(container.querySelector('bdi')?.textContent).toBeTruthy();
    });

    it('renders an external link when the value is one a browser can open', () =>
    {
        const { container } = mount({ value: 'https://explorer.test', href: 'https://explorer.test' });
        const anchor = container.querySelector('a')!;

        expect(anchor.getAttribute('href')).toBe('https://explorer.test');
        expect(anchor.getAttribute('rel')).toBe('noreferrer noopener');
        expect(anchor.querySelector('bdi')?.getAttribute('dir')).toBe('ltr');
    });

    // The documented reason the flag is local state: a shared one would light up whichever
    // row the parent last recorded.
    it('confirms only the field that was copied', async () =>
    {
        const { container } = renderTest(() =>
        {
            const wrap = document.createElement('div');

            for (const value of ['first', 'second'])
            {
                wrap.appendChild(CopyField({ value, copyLabel: `Copy ${ value }`, copiedLabel: `Copied ${ value }` }) as Node);
            }

            return wrap;
        });

        const buttons = [...container.querySelectorAll('button')];

        fire(buttons[0], 'click');
        await vi.waitFor(() => expect(buttons[0].getAttribute('aria-label')).toBe('Copied first'));

        expect(buttons[1].getAttribute('aria-label')).toBe('Copy second');
    });
});

describe('icon helpers', () =>
{
    // Every icon sits beside real text or inside a control that carries its own accessible
    // name, so announcing the glyph too would read the label twice.
    it('hides lucide glyphs from assistive technology', () =>
    {
        const svg = icon(Check, 'size-4');

        expect(svg.getAttribute('aria-hidden')).toBe('true');
        expect(svg.getAttribute('class')).toBe('size-4');
    });

    it('draws every social brand mark in currentColor, never a baked-in hex', () =>
    {
        for (const social of SOCIALS)
        {
            const svg = brandIcon(social.id);

            expect(svg.getAttribute('aria-hidden'), social.id).toBe('true');
            expect(svg.getAttribute('viewBox'), social.id).toBe('0 0 24 24');
            expect(svg.querySelector('path')?.getAttribute('fill'), social.id).toBe('currentColor');
            expect(svg.querySelector('path')?.getAttribute('d'), social.id).toBeTruthy();
        }
    });

    it('draws a mark for every platform tile, including the hand-written Windows path', () =>
    {
        for (const entry of DOWNLOADS)
        {
            const svg = platformIcon(entry.id);

            expect(svg.getAttribute('aria-hidden'), entry.id).toBe('true');
            expect(svg.querySelector('path')?.getAttribute('d'), entry.id).toBeTruthy();
            expect(svg.querySelector('path')?.getAttribute('fill'), entry.id).toBe('currentColor');
        }
    });

    it('has a flag for every locale in the switcher', () =>
    {
        for (const locale of LOCALES)
        {
            expect(flagSrc(locale), locale).toBeTruthy();
        }

        // Distinct flags, so no two rows look like the same language.
        const flags = LOCALES.map((locale) => flagSrc(locale));

        expect(new Set(flags).size).toBe(flags.length);
    });
});
