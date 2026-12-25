// One figure read from a sibling service, held for everybody.
//
// Two of the site's live figures sit behind services that refuse a browser on another origin:
// they send no `Access-Control-Allow-Origin` and an explicit `cross-origin-resource-policy:
// same-origin`. This process reads them instead and relays one number each. What the two share
// is everything except WHICH number - how long a reading is good for, what happens when the
// source goes quiet, and that a crowd arriving at once is one request - so it lives here once.

/** Matches the browser-side memo in `lib/network.ts`, so neither layer re-caches the other. */
const TTL_MS = 60_000;

/**
 * How long a good reading keeps answering after its source stops responding.
 *
 * Well past the TTL, because the failure this covers is a restart or a blip on a sibling
 * service, and a figure from four minutes ago is a far better answer than an em-dash. Bounded
 * because it stops being true eventually.
 */
const GRACE_MS = 15 * 60_000;

/** A hung upstream must not hold this server's request open behind it. */
export const UPSTREAM_TIMEOUT_MS = 5_000;

export interface Relay<T>
{
    /** The current reading, from the memo when it is warm and from the source when it is not. */
    read: () => Promise<T>;
}

export interface RelayOptions
{
    /** Injected by the suite so no spec reaches the network. Defaults to the global. */
    fetch?: typeof globalThis.fetch;
    /** Injected by the suite so cache expiry can be tested without waiting a minute. */
    now?: () => number;
}

/**
 * A one-minute memo over a read that is allowed to fail for a while.
 *
 * A factory rather than a module-level memo, and that is not a style preference: both halves
 * of this repository lean on module singletons, `npm run test:shuffle` is the gate that
 * catches them, and a cache shared across specs would make the first file to run decide what
 * every later one sees. One relay per app instance means one cache per app instance.
 */
export function createRelay<T>(readUpstream: () => Promise<T>, now: () => number = Date.now): Relay<T>
{
    let cached: { at: number; value: T } | null = null;
    let inFlight: Promise<T> | null = null;

    return {
        read: () =>
        {
            if (cached !== null && now() - cached.at < TTL_MS)
            {
                return Promise.resolve(cached.value);
            }

            inFlight ??= readUpstream()
                .then((value) =>
                {
                    cached = { at: now(), value };

                    return value;
                })
                .catch((error: unknown) =>
                {
                    // A stale-but-recent reading beats nothing. Note the cache is NOT refreshed
                    // here: the grace window runs from the last SUCCESS, so a source that stays
                    // down expires rather than being kept alive by its own failures.
                    if (cached !== null && now() - cached.at < GRACE_MS)
                    {
                        return cached.value;
                    }

                    throw error;
                })
                .finally(() =>
                {
                    inFlight = null;
                });

            return inFlight;
        }
    };
}
