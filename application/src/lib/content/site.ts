/**
 * Every fact about Nura Chain that this site states, in one file.
 *
 * The point is that nothing below is scattered through markup: when the real tokenomics
 * and chain constants land, they land HERE and the whole site becomes correct in one
 * edit. Until then `PROVISIONAL` is true and the affected sections render a visible
 * warning, because a wrong chain ID or RPC endpoint is not a cosmetic bug - somebody
 * follows it and loses funds.
 *
 * Set `PROVISIONAL` to false only when every value marked below has been replaced with a
 * figure from the official announcement.
 */
export const PROVISIONAL = true;

export type PlatformId = 'ios' | 'android' | 'apk' | 'windows' | 'macos' | 'linux' | 'chrome';

export interface Download
{
    id: PlatformId;
    /** Shown as-is; a product name, not translated copy. */
    label: string;
    /** Null renders a disabled "coming soon" control rather than a dead link. */
    url: string | null;
    /** Architecture or store note, e.g. "App Store" or ".deb". */
    note: string;
}

/** Every build, and the page people land on when they want one this list does not cover. */
export const RELEASES_URL = 'https://github.com/NuraChain/Wallet/releases';

/**
 * Desktop and mobile builds link through `/releases/latest/download/<asset>`, GitHub's
 * redirect to whatever the newest release calls that file. Pinning `/download/v1.0.10/`
 * instead would freeze this page at one version and quietly serve a stale wallet after the
 * next tag - the worst kind of stale, because nothing here would look broken.
 *
 * This only works while asset names stay version-free, which is what v1.0.10 changed (its
 * predecessors embedded `1.0.8` in every filename). A release that reverts to versioned
 * names breaks all six links at once, so keep the naming and these strings in step.
 *
 * One build per platform, the mainstream architecture. Every other arch and format - arm64,
 * .rpm, .AppImage, the split APKs - lives behind the releases link rather than in a matrix
 * nobody reads.
 *
 * The store rows do not come from GitHub. The Chrome extension is distributed by the Web Store
 * and updates itself there. The url carries the listing's SLUG as well as its id -
 * the bare `/detail/<id>` form answers 301 to exactly this address, so linking it would cost
 * every visitor a redirect for nothing.
 */
const LATEST = `${ RELEASES_URL }/latest/download`;

/**
 * One App Store listing for both Apple rows, because it is one app: the store offers the
 * iPhone and iPad build to a Mac as well, and only to a Mac with an Apple chip. Checked against
 * the listing on 2026-12-26 - iOS 15, or macOS 12 on an M1 or later - so the macOS note says M1:
 * an Intel Mac opens the same page and is offered nothing to install.
 */
const APP_STORE_URL = 'https://apps.apple.com/us/app/nura-wallet/id6816536281';

export const DOWNLOADS: readonly Download[] =
[
    { id: 'ios', label: 'iOS', url: APP_STORE_URL, note: 'App Store' },
    {
        id: 'android',
        label: 'Android',
        url: 'https://play.google.com/store/apps/details?id=wallet.nurachain.net',
        note: 'Google Play'
    },
    { id: 'windows', label: 'Windows', url: `${ LATEST }/Nura-Wallet-Windows-x64-setup.exe`, note: '.exe · x64' },
    { id: 'macos', label: 'macOS', url: APP_STORE_URL, note: 'App Store · M1+' },
    { id: 'linux', label: 'Linux', url: `${ LATEST }/Nura-Wallet-Linux-amd64.deb`, note: '.deb · x64' },
    {
        id: 'chrome',
        label: 'Chrome',
        url: 'https://chromewebstore.google.com/detail/nura-wallet/bpcanahgbjafkgflkfbjejipmigakopg',
        note: 'Chrome Web Store'
    },
    {
        id: 'apk',
        label: 'Android APK',
        url: `${ LATEST }/Nura-Wallet-Android-universal.apk`,
        note: '.apk · universal'
    }
];

export interface ChainFact
{
    /** Key into `Strings['chain']`, so the label is translated and the value is not. */
    key: 'networkName' | 'chainId' | 'rpcUrl' | 'explorerUrl' | 'nativeToken' | 'blockTime';
    value: string;
    /** Whether a copy button is worth offering. Nobody copies a block time. */
    copyable: boolean;
    /**
     * Renders the value as a link as well as copyable text. Only for URLs a browser can
     * usefully open: the RPC endpoint answers POST from a wallet, so linking it would send
     * people to an error page and make them doubt a value that is actually correct.
     */
    link?: boolean;
}

/**
 * The chain as its owner states it, and as the node agrees: `eth_chainId` against RPC_URL
 * answered `0x3fc` when this was last checked, on 2026-08-30. These are the values a wallet
 * STORES and a reader pastes by hand, so a wrong one here is how somebody loses funds -
 * re-verify against the node rather than editing either of them from memory.
 */
export const NETWORK_NAME = 'Nura Chain';
export const CHAIN_ID = 1020;
export const RPC_URL = 'https://rpc.nurachain.net';
export const EXPLORER_URL = 'https://explorer.nurachain.net';

/**
 * The origin the site names itself by, with no trailing slash.
 *
 * Every absolute url a page states about itself is built from it: the canonical link, the
 * Open Graph url, the social card and the JSON-LD. It has to be ABSOLUTE because those are
 * read off-site - by a crawler, by a link preview in a chat client - where a relative path
 * resolves against nothing.
 *
 * The server states the same origin as `DEFAULT_SITE_URL` (it builds the sitemap, which this
 * half never sees) and `tests/page-head.spec.ts` pins the two equal. A deployment served from
 * another host sets `SITE_URL` in the server's environment; this constant is the default both
 * halves agree on.
 */
export const SITE_URL = 'https://nurachain.net';

/**
 * Absolute, because a wallet draws this in its own network list with no page to resolve a
 * relative path against. It is the same `/icon.png` the header, the footer and the favicon
 * already use, so the mark beside the network is the one the reader saw on the site.
 */
export const ICON_URL = 'https://nurachain.net/icon.png';
// https, not http: the origin already 301s to TLS, so the plaintext hop bought nothing but
// a redirect that an on-path attacker can strip. This one is a link to a SWAP - the page
// where somebody connects a wallet and moves funds - so it is the last link on the site
// that should start in the clear. Verified 2026-08-20: https answers 200 directly.
export const SWAP_URL = 'https://swap.nurachain.net/';
export const NATIVE_TOKEN = 'Nura';

/** The ticker, which wallets show next to a balance. */
export const NATIVE_TOKEN_SYMBOL = 'NURA';

export const CHAIN: readonly ChainFact[] =
[
    { key: 'networkName', value: NETWORK_NAME, copyable: false },
    { key: 'chainId', value: String(CHAIN_ID), copyable: true },
    { key: 'rpcUrl', value: RPC_URL, copyable: true },
    { key: 'explorerUrl', value: EXPLORER_URL, copyable: true, link: true },
    { key: 'nativeToken', value: NATIVE_TOKEN, copyable: false },
    { key: 'blockTime', value: '3s', copyable: false }
];

/**
 * The EIP-3085 `wallet_addEthereumChain` request, built from the same constants the manual
 * card renders so the one-click path and the copy-paste path can never disagree. Wallets
 * insist on the hex form of the id; 18 decimals is the EVM convention.
 */
export const ADD_CHAIN_PARAMS =
{
    chainId: `0x${ CHAIN_ID.toString(16) }`,
    chainName: NETWORK_NAME,
    nativeCurrency: { name: NATIVE_TOKEN, symbol: NATIVE_TOKEN_SYMBOL, decimals: 18 },
    rpcUrls: [RPC_URL],
    blockExplorerUrls: [EXPLORER_URL],
    // EIP-3085's optional icon. Wallets that draw a mark beside a network use it and the
    // rest ignore the field, so there is nothing to lose by sending it.
    iconUrls: [ICON_URL]
} as const;

export interface Allocation
{
    /**
     * Key into `Strings['tokenomics']['allocations']`, so the label translates and the
     * percentage does not. These are ordinary words, not proper nouns, which is why they
     * translate at all - unlike the chain facts above, which stay Latin in every locale
     * because they are values someone pastes into a wallet.
     */
    key: 'liquidity' | 'community' | 'publicSale' | 'treasury' | 'airdrop';
    percent: number;
}

/**
 * Must sum to 100.
 *
 * Order is load-bearing twice over: it is the order segments appear in the bar, and each
 * row draws the hue at its own index in `HUES` (tokenomics.section). So a row inserted in
 * the middle repaints every row after it, and the palette is validated on ADJACENT pairs -
 * reordering can put two similar hues side by side. Re-run the check if this list moves.
 */
export const ALLOCATIONS: readonly Allocation[] =
[
    { key: 'liquidity', percent: 50 },
    { key: 'community', percent: 20 },
    { key: 'publicSale', percent: 10 },
    { key: 'treasury', percent: 10 },
    { key: 'airdrop', percent: 10 }
];

export interface BridgeToken
{
    /** The on-chain symbol. A ticker, not translated copy. */
    symbol: string;
    /** The ERC-20 on Nura that represents the bridged asset. */
    address: string;
    /** CoinGecko id, used to price a unit of it in USD. */
    priceId: string;
}

/**
 * The bridged assets whose value makes up TVL.
 *
 * All four are mint-and-burn ERC-20s on Nura, NOT vaults - they carry no `getBalance`, and
 * their own token balances are zero. So the figure that means "value bridged in" is
 * `totalSupply()`: a unit exists here only because a unit was locked on the origin chain,
 * which is the same way bridged TVL is counted elsewhere. `balanceOf(token)` would instead
 * count assets mistakenly sent to the contract itself, which is not TVL by any reading.
 *
 * The caveat that survives that reasoning: this measures the CLAIM minted on Nura, which
 * equals the collateral only while the bridge is solvent and 1:1. The custodian balance on
 * BNB Chain and Ethereum is the authoritative side, and this page cannot see it.
 *
 * Decimals are read on-chain rather than listed here, so a redeploy cannot silently move
 * the decimal point on a dollar figure. That redeploy happened: the addresses below replaced
 * a BNB and USDT pair that no longer has code on the chain (checked 2026-10-23). The pair
 * keeps its place at the head of the list, so the breakdown a returning reader knows does
 * not reshuffle; BTC and ETH arrived with the redeploy and follow it.
 */
export const BRIDGE_TOKENS: readonly BridgeToken[] =
[
    { symbol: 'BNB', address: '0x578fACf1f6d7de0E78D59f405C2A53f387d94E93', priceId: 'binancecoin' },
    { symbol: 'USDT', address: '0xeAF3361a86C22e9691283A30338b57cA95567207', priceId: 'tether' },
    { symbol: 'BTC', address: '0x5891B71b6e18fB8A7d770f65A9060F76C7d2a166', priceId: 'bitcoin' },
    { symbol: 'ETH', address: '0x4BEf1c404e6BdE102d9FCeca678BD7471f3Fd0ba', priceId: 'ethereum' }
];

/**
 * The account holding every bridged token counted in TVL, linked from the breakdown so the
 * figure is checkable rather than asserted.
 *
 * It is a NURA address, and the link points at the Nura explorer. Checked on 2026-08-14,
 * the same address on BNB Chain and on Ethereum has a zero balance, a zero nonce and no
 * code - it has never been used on either - so a BscScan link would send a visitor to an
 * empty page and read as an unbacked bridge. The custodian holding the origin-side
 * collateral is a different address, and this file does not know it yet.
 *
 * TODO(real-data): add the BNB Chain custodian once known; the origin side is what proves
 * the minted claim is backed, and only that address can show it.
 */
export const BRIDGE_HOLDER = '0x4ac0d9300422b408bA2AbF47995C87cF32763712';

/**
 * The same address on BNB Chain, for the BNB side of the bridge.
 *
 * Checked twice, 2026-08-14 and 2026-08-15: zero native balance, zero BEP-20 USDT, zero
 * nonce and no code, so as of writing this link opens an account BNB Chain has never seen
 * used. It ships because it was asked for; if the origin-side custodian turns out to be a
 * different address, this is the one line to change and the breakdown picks it up.
 */
export const BRIDGE_HOLDER_BSC_URL = `https://bscscan.com/address/${ BRIDGE_HOLDER }`;

/**
 * Raw numbers, never pre-formatted strings, so each locale groups them its own way -
 * Persian renders its own digits and separators off the same value.
 *
 * `total` is confirmed, and load-bearing beyond this file: the public sale note quotes
 * $0.00024 per NURA, which is $24,000 over the 10% of THIS number. Move it and that price
 * silently becomes wrong, so move the note with it.
 *
 * TODO(real-data): `circulating` has never been confirmed.
 */
export const SUPPLY =
{
    total: 1_000_000_000,
    circulating: 600_000_000
};

export type MilestoneStatus = 'done' | 'now' | 'next';

export interface Milestone
{
    /**
     * Keys this milestone's copy in every locale table (`roadmap.milestones[id]`), the same
     * way an allocation keys its label. A milestone added here without those ten lines does
     * not compile.
     */
    id: string;
    status: MilestoneStatus;
}

/**
 * The roadmap, in order.
 *
 * TODO(real-data): EMPTY, and the section renders nothing while it is - which is the point.
 * A roadmap is a set of promises about a live chain; inventing one to fill a gap on a page
 * would be the same class of mistake as inventing a chain id. Add the real milestones here
 * and the section appears; the header nav entry goes in at the same moment, because a link
 * to a hidden section is a dead click.
 */
export const ROADMAP: readonly Milestone[] = [];

export type SocialId = 'github' | 'telegram' | 'x' | 'discord' | 'youtube' | 'instagram';

export interface Social
{
    id: SocialId;
    label: string;
    url: string;
}

/** TODO(real-data): confirm every handle before launch. */
export const SOCIALS: readonly Social[] =
[
    { id: 'github', label: 'GitHub', url: 'https://github.com/NuraChain' },
    { id: 'telegram', label: 'Telegram', url: 'https://t.me/nurachain' },
    { id: 'x', label: 'X', url: 'https://x.com/nurachainnet' },
    { id: 'discord', label: 'Discord', url: 'https://discord.gg/8BMAXTdXQg' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/nura.chain/' }
];
