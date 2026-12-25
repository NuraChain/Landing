# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **The wallet's App Store listing**, behind both Apple tiles: one app for iPhone, iPad and a Mac
  with an Apple chip. The whitepaper said neither was out and is at revision 1.4, PDFs
  regenerated; the three articles that list the wallet's platforms name them.
- **An address per language.** `/en/blog/x`, `/fa/blog/x` and eight more, with `hreflang` between
  them and a sitemap that lists all 700. Every language used to be negotiated behind one
  address, and Googlebot sends no `Accept-Language` - so it was served English every time and
  the other nine languages were in no index. The old addresses redirect to the reader's own.
- **Titles and descriptions in ten languages** for the home page and the blog, which were
  English in all of them.
- **Three articles to read next** at the foot of every post. Twenty-five of the fifty were
  linked from a numbered page of the index and nowhere else; every one is linked from another
  article now, and a test holds it.
- **Structured data**: the publisher's own accounts, which is what separates this NURA from an
  unrelated project under the same ticker, the wallet as an application, and a picture on every
  article.
- **The Baziche cluster**: seventeen articles in all ten languages on baziche.com, the games
  site built on NuraChain - what it is, its games (Hokm, Backgammon, Ludo, Chess), play with
  friends, turn-based play, leaderboards and seasons, four on what sets it apart, Diamonds and
  the shop, and an honest one on earning from it. Persian heads and bodies lead with «بازیچه».
  Every fact was read on 10 December 2026 from the site's own interface and public catalogue;
  paid tables and markets, which the live catalogue has switched off, are not described.

### Changed

- **Responses are compressed.** The bundle crosses the wire at 129 KB instead of 455, and an
  article at about a fifth of its size.
- **A long headline keeps its end.** " — Nura Chain" is added to a title only where the whole of
  it still fits a search result.
- **Every package to its latest release.** Two are majors: anime.js 5, whose changed defaults
  the hero and the section reveals do not depend on, and happy-dom 21, which the suite alone
  uses. TypeScript stays at `^6.0.3`, because the AzerothJS compiler and typescript-eslint do
  not accept 7 yet.
- **The image runs Node 26.15.1 LTS on Debian trixie**, up from Node 24.12.0 on bookworm.

### Fixed

- **Total transactions shows a number.** The browser asked the explorer directly, which sends no
  CORS header, so every browser refused the answer and the tile was an em-dash from the day it
  was written. The server asks once a minute and relays it, as it already did for the price.
- **Page two of the blog named page one as its canonical**, which tells a crawler to drop it and
  the articles only it lists. Each page is its own now, and a page past the end is `noindex`.
- **Persian and Arabic dates read in order.** They were pinned left to right, so "۱۹ آذر ۱۴۰۵"
  came out month, year, day on every article, card and the whitepaper.
- `/index.html` answered an empty page titled like the home page; it redirects to it.
- Ten strings in the articles of 23 October used the quote style the lint config refuses, so CI
  was red on `main`.
- **One TypeScript in the lockfile.** Both halves carried a nested 7.0.2 that their own
  `^6.0.3` range refuses; they share the hoisted 6.0.3 now.
- **`cross-spawn` to 7.1.2**, past three injection advisories on Windows. It is a
  development dependency and was never in the image.

## [1.8.6] - 2026-10-24

### Removed

- The systemd service scripts and their `service:*` npm entries. The `Dockerfile` is the
  deploy path.

## [1.8.5] - 2026-10-23

### Added

- **The news batch of 23 October 2026**: ten topical articles in all ten languages, each
  opening on the answer, with a Key facts list, question-shaped headings and its primary
  source.
- **BTC and ETH on the bridge**, priced as bitcoin and ethereum, beside the redeployed BNB
  and USDT.

### Changed

- **The bridge tokens point at the redeployed contracts.** The BNB and USDT addresses the site
  listed no longer had code on the chain, so TVL read nothing. Whitepaper 7.4, 9 and 10, the
  ERC-20 post and what-is-nura-chain name all four assets.
- **Tokenomics drops the locked portion**: liquidity 50%, community 20%, public sale 10%,
  treasury 10%, airdrop 10%. The one-year lock and the 65% vote rule go with it. Whitepaper
  5.1, 5.2 and 6 restated in every language; now at revision 1.3, PDFs regenerated.
- **The server logs errors only by default.** Per-request lines, the boot line and warnings
  return with `AZEROTH_LOG=info`.

## [1.8.4] - 2026-10-14

### Changed

- **`server/.env.example` states `NODE_ENV=production`**, with a comment saying why the line
  records the mode rather than switching it: every way the process starts declares NODE_ENV in
  the environment first, and the file never overwrites a variable already set.

## [1.8.3] - 2026-10-14

### Added

- **A `Dockerfile`.** `docker build` builds both bundles in one stage and ships the server
  half's production dependencies, the built output and the content in another, running the
  same process `npm start` does as an unprivileged user, with a health check on
  `/api/healthz`. Configuration is the environment, `TRUST_PROXY` and `SITE_URL` included.

## [1.8.2] - 2026-10-04

### Added

- **`/llms.txt`** - the site described for a language model: the whitepaper and every
  published post, newest first, each with an absolute address, its English summary and its
  date. Generated from the store on request, like the sitemap, so publishing is listing.
  `robots.txt` now says in words that answer-engine crawlers are welcome.
- **`npm run icons`** derives the whole icon set from one master, `public/icon.png`:
  `favicon.ico` (16, 32 and 48), the PNG favicons, the apple-touch-icon, a 192px icon and a
  maskable pair for Android, all wired into the shell head and the manifest.

### Fixed

- **Every icon is a full opaque square.** The hand-exported favicons and apple-touch-icon
  carried a rounded corner in an alpha channel, which shows as a notch inside the mask iOS and
  Android cut for themselves. `tests/head.spec.ts` now reads each file's header: the declared
  size is the real size, and none has an alpha channel for a corner to hide in.

## [1.8.0] - 2026-09-19

### Changed

- **AzerothJS to 2.1.0**, every pin in lockstep - the compiled-output contract is v4 and
  needs one version on both sides. TypeScript settles at `^6.0.3`, which is the range the
  compiler's peer declares and the version the install had resolved all along.
- **Development runs the production page mount.** `azeroth dev` starts the server half alone
  and the kit runs vite inside it, so one origin serves the pages, the api, the PDFs and the
  HMR socket over the same route table a deploy uses. Guards as status, locale negotiation,
  real 404s and the manifest splice are things you can see in dev now rather than after a
  deploy. There is no second port and no proxy block.
- **The reader's language is negotiated on the server.** The site shipped one
  `<html lang="en">` for every visitor and corrected it after hydration from localStorage, so
  a Persian reader got a left-to-right page labelled English on first paint - mislabelled for
  a crawler, announced wrongly by a screen reader, and laid out backwards until a script
  caught up. The kit now decides per request (the reader's cookie, then `Accept-Language` in
  preference order, then English) and stamps `lang` and `dir` before the first byte. Every
  negotiated answer carries `Vary: accept-language, cookie`.
- **Pages get their data from route loaders and the browser hydrates the result.** A page used
  to fetch inside an `effect`, which never runs on a server, so a server-rendered route served
  a correct `<title>` over a loading skeleton and the server patched the article back in with
  a second markdown parser. A loader now runs before the render and reaches this app's own api
  in process; the result rides the handoff, and the browser draws it without asking again.
- **Each page declares its own `<head>`.** The server used to rewrite the finished document by
  string surgery, which reached a crawler and did nothing for a reader clicking between pages -
  the title in a tab belonged to whichever page they landed on first. One helper over the
  framework's `useHead` now serves all five routes, on both sides.
- **Numbers and dates go through the framework's locale-bound formatters**, which follow the
  locale signal and cache per (locale, options) rather than constructing an `Intl` formatter
  on every call.
- **The header's desktop layout starts at `lg`.** Its full nav measures 861px and was shown
  from 48rem, so tablet portrait scrolled sideways by 93px. A tablet in portrait keeps the
  drawer.

### Added

- **`npm run qa:browser`** - the behaviour contract in Chromium and Firefox: the document
  served with JavaScript disabled, the negotiated language, hydration with no console error
  and no refetch, real 404s, the head following a client-side navigation, and the language
  switch writing its cookie. `qa:visual` gains `--browser all` and runs six viewports from
  320 to 1920.
- **A native touch layer.** The page paints into the notch (`viewport-fit=cover`) with the
  safe-area insets applied to `body`, the drawer and the toast rail; controls lose the grey
  tap flash, the double-tap zoom delay and long-press selection, and the document no longer
  chains its overscroll into pull-to-refresh. Text stays selectable.
- **A tooltip on the chain card's copy button**, the site's most repeated icon-only control.
- **`tests/ssr.spec.ts`** drives the real server over the real renderer in a node environment
  and pins the page contract; `tests/loaders.spec.ts` covers the route data layer's edges.

### Fixed

- **A component-level `cleanup` block runs on the server** in 2.1.0, when the string render
  disposes the component's scope. Two components cleared a timer through `window` there, which
  was a 500 on every server-rendered request.
- **A soft 404 is a real one.** A slug nobody published throws `notFound()` from the loader,
  decided by the same lookup that fetches the post.
- The app registered `/assets` itself, which the kit now owns - a `Route conflict` at boot.
- Two QA-harness defects that were hiding evidence: the page walk outran a smooth-scrolled
  page, so every full-page screenshot was a hero, a footer and a thousand pixels of
  background; and the accessibility audit ran before the reveals finished, which produced a
  phantom contrast failure at the narrowest viewport.

### Removed

- `server/src/seo/pages.ts` and the renderer wrapper around it. `seo/article.ts` stays for
  `npm run whitepaper:pdf` alone.
- The locale half of the pre-paint script, and the `nura.locale` storage key it read. A choice
  saved under it is replayed into the cookie once, after boot.

## [1.7.2] - 2026-09-10

### Added

- **The pre-paint script's own locale resolution is under test.** `index.html` re-implements
  the `navigator.languages` walk that settles a first-time visitor's language, and only its
  three lists were ever checked against the store's - the walk itself, the half that decides
  what the first frame says, ran in no spec. It now resolves every locale the store supports
  to the direction the store assigns it, and falls back to English for an unmatched or absent
  `navigator.languages`. It runs in a `vm` rather than against the suite's own document, so a
  spec resolving Persian cannot leave the next one mirrored.

### Changed

- TypeScript to 7.0 and Vite to 8.2, with seven other npm packages; `actions/checkout`,
  `actions/setup-node` and `actions/upload-artifact` to v7 (Dependabot groups).

## [1.7.1] - 2026-09-01

### Added

- **Nura Wallet can be asked from any browser, not only its own.** It is a Tauri application,
  so outside its in-app browser there is nothing to inject a provider into and the page could
  not reach it at all. `lib/nura-link.ts` carries the same `wallet_addEthereumChain` request
  over `nurawallet://dapp?request=<base64url>`; the answer comes back in a FRESH tab as a
  `#nura=` fragment, is handed sideways to the tab that is waiting, and the fragment is wiped.
  The request sent is the same `ADD_CHAIN_PARAMS` the extension path and the chain card use,
  so no two of the three can drift.
- **The picker offers Nura Wallet as a button whether or not anything announced it**, marked
  "Open app" rather than "Detected". Reachable and installed are one question for an extension
  and two for an application - nothing on the web can tell whether an app exists until it
  either answers or does not.
- **A deep link nothing answers is its own outcome.** `unanswered` is not a wallet refusing,
  it is a wallet that was never there, so it says so and sends the reader to the builds
  instead of to the values they cannot use yet.

### Fixed

- **Nura Wallet was the one wallet the picker could never detect.** `NURA_RDNS` was
  `io.nurawallet`, the Tauri BUNDLE identifier, and the wallet announces `net.nurachain.wallet`.
  Every announcement it made was dropped by the roster gate, and a wrong rdns has no symptom
  other than silence - which is why both names are now written down beside each other.
- **A broken-image glyph sat beside Nura Wallet in the picker.** `installed(rdns)?.icon !== null`
  is true for a wallet that never announced, so an `<img src="">` was drawn where the neutral
  mark belonged.

## [1.7.0] - 2026-08-30

### Added

- **The add-chain button asks WHICH wallet.** With more than one extension installed it went
  to whichever provider won the `window.ethereum` race, which is not a choice anybody made.
  The providers are collected in `lib/wallets.ts` and offered in a picker; the chain is then
  added to the wallet that was picked.
- **A refusal now says which wallet refused, and with what.** "Could not add" was the whole
  report for every failure; the wallet's own name and code travel with it.
- **Toasts can carry a technical detail** under the message, for exactly that case.
- **The network icon travels with the add-chain request**, so a wallet that shows a chain
  mark beside a balance has one to show.

### Fixed

- **The network and native currency names were placeholders, and wallets store them.**
  `Nura Mainnet` and `Nura Coin` are `Nura Chain` and `Nura`, checked against the node's own
  `eth_chainId` (`0x3fc`) on 2026-08-30. The blog's ten translations follow the same names.
- **Wallets that refuse until connected.** Some answer an add with "unauthorised" until a
  connection exists, so the flow connects first and then adds.
- **A switch that refuses no longer ends the attempt** - whatever it refused with, the chain
  is added.
- **A failed add sends the reader to the manual values**, which were always the fallback.
- **An open network panel was buried by the page around it.** The section reveal leaves an
  inline `translate` on every section and every tile, and each of those is a stacking
  context - so neither the price note nor the TVL breakdown could paint past its own tile.
  Two tiles across, the price note sat UNDER the tile in the row below; four across, the
  wallet section drew its border through both panels and swallowed the explorer links inside
  them, which were visible and unclickable. Section and tile are lifted while a panel is
  open, and only then.
- **The breakdown's rows wrapped mid-address in Persian.** A quarter of `max-w-4xl` is 213px
  and a label-and-value row does not fit that in every language. Both panels are now at least
  18rem wide, anchored to the tile edge that keeps them inside the container, and they match
  each other's shape.

## [1.6.6] - 2026-08-29

### Fixed

- **The add-chain button did nothing at all when no wallet was installed.** It answered that
  case with `location.hash = '#chain'` and nothing else - and assigning a hash the document
  already carries fires no navigation and moves no scroll. Since the button is rendered
  inside the chain section as well as in the hero, pressing it there was a literal no-op:
  no movement, no label change, no message. It now says a wallet was not found and scrolls
  to the manual values, which were always the intended fallback.
- **Declining a wallet prompt was reported as a failure.** A `4001` was folded into the same
  `failed` outcome as a wallet that could not do the job, so somebody who pressed cancel was
  told "Could not add" - their own decision handed back as a malfunction. Declining is its
  own outcome now, and the button simply returns to rest.
- **Every other outcome was near-silent too.** Success, failure and the missing wallet all
  report through the toast store the shell already mounts, rather than a label that changes
  for 2.6 seconds and is easy to miss.
- The hero's word masks carry an explicit height, so a reveal clips to a stated box rather
  than to whatever line box it inherits.

### Added

- `addChain.noWallet` in all ten locales - the message shown when nothing on the machine can
  be asked.

## [1.6.5] - 2026-08-29

### Added

- **Theme and language, inside the mobile drawer.** The scrim sits above the header, so
  while the drawer was open the bar's own two controls were behind it - visible and
  unreachable. Below `md` the bar gives them up and the drawer carries them as labelled
  rows, each stating its current value; from `md` up nothing changes.
- **A head of its own for `/` and `/about`.** The kit calls a renderer only for a
  `render: 'server'` route, so both landing pages were served the shell verbatim: one
  shared title and description, no canonical, no Open Graph, no structured data. Each now
  carries its own, plus `WebSite` and `Organization` JSON-LD on the home page. The bodies
  are still the browser's to render - only the head moved.
- **Binance Wallet.** `window.BinanceChain` was never collected, so a visitor with only
  Binance installed reached the `no-provider` path and the add-chain button simply jumped
  down the page.
- **Three repository skills** - `tailwindcss`, `i18n-rtl-ltr` and `accessibility-audit`.
  The latter two were already named in CLAUDE.md as things to load before layout and
  review work, and neither existed.

### Fixed

- **The drawer left the page frozen when a phone was rotated.** Landscape crosses the `md`
  breakpoint, so `md:hidden` stopped painting the drawer and its scrim - but the state
  stayed open, and with it the scroll lock and the focus trap. The page looked entirely
  normal and would not scroll, with nothing on screen to explain it and no Escape key to
  reach for. Crossing the breakpoint now closes it.
- **The drawer clipped its own contents on a short viewport.** It is `inset-y-0` with no
  overflow of its own, so anything past the fold was unreachable - 571px of content in a
  430px panel. It scrolls now, with `overscroll-contain` so the page behind does not take
  over at the ends.
- **A wallet that announces late, or only under its own global, was never found.** EIP-6963
  discovery ran only when `window.ethereum` was absent, and then spent a timeout before any
  prompt could open; it now listens from load. MetaMask's nested error codes are read
  properly too - a `4001` buried inside a `-32603` was being treated as a generic failure
  and re-prompting somebody who had just declined.
- **The Android download pointed at a package id that is not published.**
- **A malformed blog address answered 500 instead of 404.** `/blog/%` - or any url whose
  slug carries a truncated percent-escape - threw a `URIError` from inside
  `decodeURIComponent`, taking the SSR render down with it. The slug lookup is now
  guarded, and an undecodable slug counts as the missing post it is: the soft-404 guard
  answers it with the same honest 404 as any other dead address.
- **Closed panels in the network section kept their links in the tab order.** The price
  note and TVL breakdown stay in the DOM while collapsed (a screen reader can read them,
  by design), but Tab could land on an invisible link - a focus ring that disappears.
  Their links now sit out of the tab order while closed (`tabindex="-1"`) and return when
  opened; both toggles also name their panel via `aria-controls`, matching the tokenomics
  disclosures.

### Removed

- **The `admin` string section from every locale table** (52 keys × ten languages). The
  dashboard it served was deleted in 1.6.0, but the copy stayed behind in the wire shape
  every visitor downloads. Also gone with it: the `Input` and `Field` components and the
  shared control classes they were written for - all dashboard-only, none referenced by
  shipped markup.
- **The unused `@azerothjs/schema` dependency** in the application workspace. Schemas live
  in the server half; the browser imports types only.

### Changed

- **The drawer reads as a list.** Every row carries an icon drawn from the vocabulary the
  sections already use, with a rule between rows; the download CTA and the two setting rows
  sit at the foot of the panel rather than floating mid-drawer.
- **The language picker's flags are fetched on intent, not on open.** Six of the ten are
  inlined into the bundle; the other four - `es` alone is 79KB of coat of arms - were only
  requested once the dialog rendered them, so the modal assembled itself in front of the
  reader. They now warm when a pointer or focus reaches the trigger, or when the drawer
  opens. Not on load: 111KB is not a toll for visitors who never open the picker.
- **`/about` is served `noindex` and is no longer in the sitemap.** It still renders the
  AzerothJS starter template - "You navigated here client-side", a list of `npm test`, and
  a link to the framework's repository. Indexed under this brand that competes with the
  home page for the site's own name. Both come back the day the page has real copy.
- Two notes corrected against the code they describe: `prefers-reduced-motion` is gated in
  JavaScript by `motionOk()` and not by any CSS rule, and the blog routes serve a crawler
  the real article rather than the loading frame `routes.ts` still described.
- README rewritten to match reality: it still documented the sqlite index, the `/admin`
  dashboard and the long-gone `admin:key` script.
- `.idea/` untracked (the folder was already gitignored; the files predated the ignore).
- postcss's transitive `nanoid` bumped past a high-severity advisory (lockfile only).

## [1.6.0] - 2026-08-23

### Added

- A **live price tile** in the network section. No exchange lists the coin, but Nura Swap
  runs a pool that quotes it, and the swap sends no `Access-Control-Allow-Origin`, so
  `GET /api/market/price` reads the WNURA quote server-side and relays one number. It
  memoises for the same minute the browser does, keeps answering with its last good reading
  for fifteen minutes after the swap goes quiet, refuses a zero, and answers 503 when it has
  nothing - never an empty 200, because the tile distinguishes "asked and got nothing" from
  "still asking". The tile names the thin liquidity and shows when the price was last read.
- A **ten-language SEO cluster**: ten articles, each in all ten locales, written from values
  verified against the live chain rather than from the constants file. `server/src/seo`
  rewrites the head per post - title, description, canonical, Open Graph, Twitter card and
  JSON-LD - where all ten would otherwise have shared `index.html`'s single title, and
  `/sitemap.xml` is generated from the posts, so publishing one IS listing it.
- **The post route serves the real article.** It was always `render: 'server'`, but the page
  fetched inside an `effect`, which never runs on a server - what a crawler indexed was a
  correct `<title>` over a loading skeleton. `seo/article.ts` renders the markdown into the
  same document, resolved through the same call the head uses, so a page cannot describe one
  article and print another.
- The **hero's choreography**, and `lib/motion.ts` as the one authority behind it: anime.js
  gated on `prefers-reduced-motion`, `onReady` for effects that run before their nodes
  attach, one-shot section reveals, scroll scrub, count-ups and the word-mask splitter.
  Blueprint grid, live status bar, headline rising out of per-word masks, scanline sweep,
  cursor crosshair, magnetic CTA and a scroll-reactive ticker of chain facts.
- **Lenis wheel smoothing** with a hash-link glide (`lib/smooth-scroll.ts`), and a **theme
  toggle that wipes circularly** from the button through the View Transitions API
  (`lib/theme-transition.ts`). Both fall back to native behaviour where the platform or the
  reader's preference asks for it.
- A **reusable UI layer** under `src/components/ui`: badge, banner, button, card, empty
  state, field, icon button, input, pagination, skeleton, toasts and tooltip, over shared
  variant and control helpers.
- A **roadmap section**, hidden while there are no milestones to put in it.
- **systemd service scripts** and their npm entries (`service:install`, `service:start`,
  `service:stop`, `service:restart`, `service:status`, `service:deploy`,
  `service:uninstall`).
- Specs for the pieces that had none: the composed edge pipeline, the theme transition -
  where every failure mode is silent, since a transition that never runs looks exactly like
  one that runs perfectly - and the blog cluster, which reads the repository on purpose,
  because that all ten articles load in all ten languages IS the assertion.

### Changed

- **The blog is served from the repository.** An article is a directory of markdown files
  beside a typed head; `blog/content.ts` reads the lot at boot and refuses to start if a
  declared translation has no file behind it, naming every missing path at once. A post is a
  commit. Dates are declared per article rather than taken from a clock, because `mtime`
  survives neither a clone nor a checkout and would redate the whole blog on a fresh deploy.
- **Hashed assets are served immutable for a year.** Vite writes content-addressed names, so
  those bytes cannot change, yet the kit was asking the browser to revalidate every one on
  every page view - a round trip per asset per visit, and a metered request per asset
  against the rate limiter. Registered before the page mount, whose `/*path` fallback would
  otherwise match first. Only `/assets`: `index.html`, the favicons and `robots.txt` keep
  stable names and must keep revalidating, or a deploy would never reach a returning reader.
- **The theme change no longer snaps under `prefers-reduced-motion`.** It cross-fades in
  200ms instead of sweeping. The preference is about movement, and a whole page flipping
  palettes in one frame is the harshest version of the change handed to the readers who
  asked for the gentlest.
- The top of the landing page is retuned: the header rail sits at `top-0` and the hero
  reclaims the 80px it occupies, so the grid and the scanline run to the top of the viewport
  behind the floating card; the explorer loses the rule that drew a second edge two pixels
  from its own, and closes the 160px gap to the chain table it is one thought with; the
  footer describes the chain rather than the wallet, in all ten languages.
- The four network tiles were drifting into two pairs - rounded against square, sentence
  case against the label face, one figure a size smaller from `lg` up. Square and uppercase
  now, with the figures sharing a baseline because each tile pushes its number to the bottom
  of a stretched row, not because the labels were given a magic minimum height.
- The allocation legend leads with the token count and shows the share at rest. A percentage
  of a supply the reader has to remember is a sum they do in their head, and half the table
  was behind a hover a touch screen does not have and a keyboard never makes.
- The hero's spec row is drawn as an engineering dimension - a datum rule, a hairline tick in
  the accent down the reading edge of each field, the value hung off it with no container -
  rather than three bordered cards boxing the blueprint grid out of its own hero. The
  figures step up to the second-largest type on the page, and the status strip is pinned
  `dir="ltr"` so the mainnet marker and the block height keep their edges in Persian and
  Arabic.
- The global `prefers-reduced-motion` block left `styles.css`: its blanket
  `animation-duration: 0.01ms !important` fought the anime.js timelines it could not see,
  and every JS entry point already gates on `motionOk()`. Declarative keyframes that are not
  behind that gate - the hero's caret, the toast and the drawer - are unguarded until the
  rule is restored per-rule.

### Removed

- **The admin dashboard, and the database under it.** Posts arrived through a seed script
  that read the repository, so sqlite held a second copy of files already in git, the
  dashboard existed to edit that copy, and the admin key existed to guard the dashboard.
  Gone: the whole admin module, 497 lines of sqlite store, the seed and key scripts, the
  dashboard components and route, `ADMIN_KEY` and `DB_PATH`, and the dashboard-only wire
  shapes. `node:sqlite` appears in no source file, and the deployment has no mutable state
  left to back up.
- **The high-contrast theme**, with its token block, its grid override, its glyph and its
  string in all ten locales. A visitor whose `localStorage` still names it needs no
  migration: both the store and the pre-paint script validate against the list and fall back
  to the OS preference.

### Fixed

- **The rate limiter keyed on the proxy rather than the reader.** `TRUST_PROXY` was read and
  handed to the admin guard but not to the limiter beside it, so behind anything terminating
  TLS every visitor shared one address - two hundred requests a minute stopped being a
  per-reader budget and became one bucket for the whole internet, spent by whoever arrived
  first. It presented as "the site sometimes does not load" and never reproduced for the
  person checking. The flag was also absent from `.env.example` altogether, which is how a
  deployment that followed the template never set it.
- **The hero's pointer readout was inside the reduced-motion gate**, so readers with the
  preference set had no listeners attached and a hero permanently reading `X 0000 · Y 0000` -
  the markup's placeholder, not a measurement. It tracks the pointer 1:1 with no travel of
  its own, which is direct manipulation rather than autonomous motion, and now sits outside
  the gate. The magnetic CTA, which eases and springs by itself, stays in.
- `/blog/<unknown>` answered 200 with the shell's generic title - a soft 404 a crawler
  indexes as real content. It is a real 404.
- A fenced code block is `overflow-x-auto`, so on a phone it became a scrollable region with
  no keyboard access (WCAG 2.1.1); inline `<code>` carried no direction pin, so its
  bidi-neutral edges reordered inside Persian and Arabic (`personal_*` rendering as
  `*personal_`); and the selected tag chip kept `--faint` on its count against an `--accent`
  fill, measuring 1.84:1 against a 4.5:1 floor.
- **The visual QA gate was green for reasons that were not true.** axe ran the moment
  `<main>` existed and judged a page still mid-entrance, reporting the primary CTA at 3.12:1
  in the three RTL scenarios - a blend of colours the site does not have, where the tokens
  behind it measure 8.77:1. The page now says when its entrance is over. And the harness
  never scrolled: every section below the hero reveals on an IntersectionObserver, and a
  `fullPage` screenshot stitches from the top, so the artifacts were a hero, a footer and
  several thousand pixels of black between them - with axe auditing those two pieces while
  reporting a clean page.
- `app.spec` summed "the first `.font-mono` in each row" to assert the token split totals
  100. Both cells in that row are mono, so it had only ever read the right one by position;
  reordering them turned it into a sum of 400,000,000-scale numbers reaching 1000. The cells
  are named `data-share` and `data-amount`, and the spec asserts both.
- `network-section.spec.ts` selected tiles by index into every `.font-mono` in the section,
  which also collects the breakdown amounts and the holder addresses, so inserting a tile
  shifted all of it and reported failures about unrelated tiles. Figures are selected by
  their own class and named through one order array.
- The systemd unit's entry is pinned absolutely, and the installer starts the service it
  just wrote.
- A merge dropped the motion import on the landing page.

## [1.5.0] - 2026-08-21

### Added

- A **server workspace**. The repository is now two npm workspaces: `application/` for the
  site and `server/` for an `@azerothjs/http` API over a `node:sqlite` index. Every wire
  shape is declared once in `server/src/schemas.ts`, and the browser's types are inferred
  from that declaration, so a field is defined in exactly one place.
- A **blog** in all ten languages, at `/blog` and `/blog/:slug`. A post carries any subset
  of the languages and names one of them as its fallback: a reader whose language is missing
  gets the post anyway, told plainly that it is not in their language, with the languages it
  does have offered beside it.
- Post bodies render from a strict markdown subset parsed into a tree, never through
  `innerHTML`. Headings level against the document's own shallowest heading, so a body
  written in `##` starts at `h2` rather than skipping a level beneath the page's `h1`.
- A **dashboard** at `/admin`, reached by typing the path - nothing links to it, and
  `robots.txt` disallows it. Sign in with a key (`npm run admin:key`) compared in constant
  time against a SHA-256 digest and exchanged for an httpOnly `__Host-` cookie; only session
  digests are stored. Production refuses to start without `ADMIN_KEY`; development starts
  with the dashboard disabled rather than unlocked.
- The post editor shows **all ten languages**, not only the ones written, because the
  question it exists to answer is what is still missing. Each language keeps its own draft,
  so switching tabs never discards unsent typing.

### Fixed

- Section links in the header and footer were bare `#anchor` hrefs, so from `/about` or
  `/blog` they pointed at nothing and left the visitor on a URL that had moved nowhere. They
  are rooted off the landing page and bare on it - a plain `/#chain` at home would reload the
  page it is already showing.
- The active navigation entry announced `aria-current="page"` but rendered in the muted
  colour: `activeClass` appends, and two colour utilities of equal specificity were racing.
  The colour now hangs off the `aria-current` attribute, which outranks both and cannot drift
  from the signal a screen reader is given.
- The drawer and the language dialog trapped neither focus nor the keyboard. Both mount
  through a `Portal` at the end of `document.body`, so a Tab from the trigger walked the whole
  page underneath the scrim before reaching the panel covering it. One helper now moves focus
  in, traps it, returns it to the opener, closes on Escape and locks the page behind.
- On a phone the chain facts put the label and the value on one line, leaving about 118px for
  the value - enough to render `https://rpc.nu...` and stop, on the one section whose purpose
  is letting somebody add the chain by hand. The value takes its own line below `sm:`.
- The wallet section was `max-w-5xl` where every other section is `max-w-4xl`, so the page's
  left edge stepped out and back again as it scrolled past.
- The TVL breakdown toggle was 20px, under WCAG 2.5.8's 24px floor for a pointer.
- The CI determinism job ran a bare `npx vitest` from the repository root, which has no
  vitest configuration: it found the specs, loaded neither workspace's environment, and
  failed tests that were fine. It runs `npm run test:shuffle` through the workspace scripts.

## [1.4.0] - 2026-08-20

### Added

- Visual and accessibility QA harness (`npm run qa:visual`): three viewports by two
  text directions, asserting document direction, horizontal overflow and the axe
  WCAG 2.1 AA rule set, with a screenshot and a JSON report per scenario.
- `frontend-ui-ux` and `frontend-reviewer` agents, and a `CLAUDE.md` recording the
  design system, direction rules and QA workflow this repository actually uses.

### Fixed

- The `--faint` token failed WCAG AA for normal-size text in both the dark and light
  themes (3.56:1 at worst, against a 4.5:1 floor). Every caption, platform note and
  the copyright line were affected; the token now clears 4.5:1 on all three surfaces
  and stays visually dimmer than `--muted`.
- The AzerothJS link in the footer sits inside a line of prose and was distinguished
  by colour alone at 1.92:1 against the surrounding text. It is now underlined at
  rest rather than only on hover.

## [1.3.1] - 2026-08-20

### Added

- Test suite covering the wallet, stores, site constants, string tables and every component,
  run over real DOM through the compiler; plus CI for typecheck, lint, coverage, determinism
  and the production build.

### Fixed

- Chain values sit beside their labels in Persian and Arabic again, instead of at the far
  edge of the row.
- Outbound arrows point away from the card in right-to-left layouts rather than back into it.
- Persian and Arabic figures render in a face that actually carries their digits, and the
  copyright year follows the active locale.
- The about page keeps a container, and its file paths and commands no longer lose trailing
  characters to bidi.
- A truncated block height from the RPC is refused rather than parsed up to the first bad
  character, which used to render a plausible but wrong figure.

### Security

- The footer's swap link uses `https`. The origin already redirected to TLS, so the plaintext
  hop added nothing but a redirect an on-path attacker could strip - on the one link that
  leads to connecting a wallet.

## [1.3.0] - 2026-08-19

### Added

- Instagram link (`https://www.instagram.com/nura.chain/`) in the footer's social network row.
- Swap link (`http://swap.nurachain.net/`) in the footer's product column, translated across all ten languages.

### Fixed

- The last rule on the page now runs the full width of the viewport, like every other section rule.

## [1.2.0] - 2026-08-15

### Added

- TVL figure read live from the bridge tokens, priced in USD, with the total open for inspection.
- Public sale terms, the last allocation that had none.
- Airdrop replaces the validator slice, and each allocation slice explains itself.
- Network section that reads the chain instead of describing it.
- Language picker as a flag-marked modal; ten languages now supported.
- One-click add-to-wallet button, chain id 1020.

### Changed

- Total supply is confirmed, and the sale price rides on it.

## [1.1.1] - 2026-08-10

### Changed

- Copy describes the chain as open and decentralized.

## [1.1.0] - 2026-08-10

### Added

- Real download links, per-platform marks, and one uniform download grid.

## [1.0.0] - 2026-08-10

### Added

- Initial release of the Nura Wallet landing page.
- Bilingual (Persian/English) landing page with real chain data and a floating header.
- Built on AzerothJS 2.0.0-beta.2, adopting its control-flow and `For`-row contracts.
