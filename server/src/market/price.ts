// What one NURA is worth, read from the swap.
//
// Most of what the site shows about the chain is read straight from the browser: the RPC sends
// `Access-Control-Allow-Origin: *`, so `lib/network.ts` talks to it directly and this process
// never sees a block height. The swap is different. Its market API sends NO
// `Access-Control-Allow-Origin` at all and adds `cross-origin-resource-policy: same-origin`,
// so a fetch from nurachain.net is refused by every browser. The explorer is the same, and
// `explorer/transactions.ts` is the same answer to it.
//
// Proxying is the difference between a tile that works today and a TODO waiting on somebody
// else's CORS config. It costs one memo on this side and nothing on the wire: the browser was
// already going to make a request, and now it makes it to an origin that answers.
import { createRelay, UPSTREAM_TIMEOUT_MS, type Relay, type RelayOptions } from '../relay.ts';
import type { NuraPrice } from '../schemas.ts';

/**
 * The swap's token list, which is where its own header reads the price it displays.
 *
 * Deliberately this endpoint and not `/market/pools`: the pool reserves would let this file
 * compute a price itself, and then the site and the swap could disagree about the value of
 * the same coin at the same moment - two implementations of one ratio, drifting the first
 * time either rounds differently or one of them learns about a second pool. The swap owns
 * the number; this reads it.
 */
const TOKENS_URL = 'https://swap.nurachain.net/api/market/tokens';

/**
 * The wrapped coin, not a bridged asset.
 *
 * WNURA is NURA at 1:1, and it is the symbol the swap's own price tile looks up. The other
 * two entries in that list are `anchored: true` bridged assets whose prices come from an
 * external feed - they are not this chain's coin and must never be read as it.
 */
const SYMBOL = 'WNURA';

/**
 * Guards against a list that is not the small fixed one this reads. The swap ships three
 * tokens; a reply with thousands is a different service answering, not a busy day.
 */
const MAX_TOKENS = 100;

interface MarketToken
{
    symbol?: unknown;
    priceUsd?: unknown;
}

/**
 * A thin pool can move a long way in the quarter of an hour a relay keeps answering for, which
 * is why the reading carries its own timestamp and the tile its own caveat.
 */
export type PriceGateway = Relay<NuraPrice>;

/** Reads the swap's price for NURA. */
export function createPriceGateway(options: RelayOptions = {}): PriceGateway
{
    const call = options.fetch ?? globalThis.fetch;
    const now = options.now ?? Date.now;

    return createRelay(async () =>
    {
        const response = await call(TOKENS_URL, {
            headers: { accept: 'application/json' },
            signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
        });

        if (!response.ok)
        {
            throw new Error(`The swap answered ${ response.status }`);
        }

        const body = await response.json() as MarketToken[];

        if (!Array.isArray(body) || body.length > MAX_TOKENS)
        {
            throw new Error('The swap did not answer with a token list');
        }

        const token = body.find((entry) => entry.symbol === SYMBOL);

        if (token === undefined)
        {
            throw new Error(`The swap listed no ${ SYMBOL }`);
        }

        const usd = token.priceUsd;

        // Zero is rejected along with the rest. The swap answers 0 for a token it cannot
        // price - its own header treats that as "show nothing" - so passing it through
        // would put a confident "$0.00" under a coin that simply has no quote right now.
        if (typeof usd !== 'number' || !Number.isFinite(usd) || usd <= 0)
        {
            throw new Error(`The swap returned no usable price for ${ SYMBOL }`);
        }

        return { usd, at: new Date(now()).toISOString() };
    }, now);
}
