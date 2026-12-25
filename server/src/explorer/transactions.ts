// How many transactions the chain has ever processed, read from the explorer's index.
//
// The browser cannot ask for it: the explorer sends no `Access-Control-Allow-Origin`, so the
// tile sat on an em-dash in every browser from the day it was written. Nor can the browser work
// it out - counting it over the RPC is one call per block, on a chain that seals 28,800 a day.
// The explorer already holds the total, so this asks it once a minute and relays the number.
import { createRelay, UPSTREAM_TIMEOUT_MS, type Relay, type RelayOptions } from '../relay.ts';
import type { ChainTransactions } from '../schemas.ts';

const STATS_URL = 'https://explorer.nurachain.net/api/stats';

/** The one field this reads; the reply carries the chain head and the gas price as well. */
interface ExplorerStats
{
    indexed?: { transactions?: unknown };
}

export type TransactionsGateway = Relay<ChainTransactions>;

export function createTransactionsGateway(options: RelayOptions = {}): TransactionsGateway
{
    const call = options.fetch ?? globalThis.fetch;

    return createRelay(async () =>
    {
        const response = await call(STATS_URL, {
            headers: { accept: 'application/json' },
            signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
        });

        if (!response.ok)
        {
            throw new Error(`The explorer answered ${ response.status }`);
        }

        const body = await response.json() as ExplorerStats | null;
        const total = body?.indexed?.transactions;

        // Zero is a real answer here, unlike for a price: a chain that has just started has
        // processed none, and that is not the same as not knowing.
        if (typeof total !== 'number' || !Number.isSafeInteger(total) || total < 0)
        {
            throw new Error('The explorer returned no transaction total');
        }

        return { total };
    }, options.now);
}
