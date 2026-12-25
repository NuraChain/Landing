// The transaction total, relayed from the explorer.
//
// The memo and the grace window are `relay.ts`'s, and `market-price.spec.ts` drives every edge
// of them with a stub clock. What is pinned here is what this relay adds: which field it reads,
// what it refuses, that it is wired to the memo at all, and the route's two answers.
import { describe, it, expect } from 'vitest';

import { createTransactionsGateway } from '../src/explorer/transactions.ts';
import { harness } from './support/fixtures.ts';

/** What the explorer answers with, trimmed. `blocks` is beside the total and far larger. */
const stats = (transactions: unknown): unknown => ({
    chain: { chainId: 1020 },
    head: 9878,
    indexed: { blocks: 9878, transactions, transfers: 5 },
    gasPrice: '45000000000000'
});

const answering = (body: unknown, status = 200): { fetch: typeof globalThis.fetch; urls: string[] } =>
{
    const urls: string[] = [];

    return {
        urls,
        fetch: ((input: string | URL | Request) =>
        {
            urls.push(String(input));

            return Promise.resolve(new Response(JSON.stringify(body), { status }));
        }) as typeof globalThis.fetch
    };
};

describe('the transactions gateway', () =>
{
    it('reads the indexed total, not the block count beside it', async () =>
    {
        const stub = answering(stats(22));

        expect(await createTransactionsGateway({ fetch: stub.fetch }).read()).toEqual({ total: 22 });
        expect(stub.urls).toEqual(['https://explorer.nurachain.net/api/stats']);
    });

    it('reports zero as a count, not as a failure', async () =>
    {
        expect(await createTransactionsGateway({ fetch: answering(stats(0)).fetch }).read()).toEqual({ total: 0 });
    });

    it.each([
        ['a missing total', stats(undefined)],
        ['a total that is text', stats('22')],
        ['a fraction', stats(1.5)],
        ['a negative total', stats(-1)],
        ['a reply with no index', { head: 9878 }],
        ['an empty reply', null]
    ])('refuses %s', async (_label, body) =>
    {
        await expect(createTransactionsGateway({ fetch: answering(body).fetch }).read()).rejects.toThrow('no transaction total');
    });

    it('refuses an error status even when the body parses', async () =>
    {
        await expect(createTransactionsGateway({ fetch: answering(stats(22), 502).fetch }).read()).rejects.toThrow('502');
    });

    it('asks once a minute, however many readers there are', async () =>
    {
        let at = 0;
        const stub = answering(stats(22));
        const gateway = createTransactionsGateway({ fetch: stub.fetch, now: () => at });

        await Promise.all([gateway.read(), gateway.read(), gateway.read()]);
        at = 59_000;
        await gateway.read();

        expect(stub.urls).toHaveLength(1);

        at = 61_000;
        await gateway.read();

        expect(stub.urls).toHaveLength(2);
    });
});

describe('GET /api/explorer/transactions', () =>
{
    it('serves the gateway`s reading', async () =>
    {
        const { get } = harness({ explorer: { read: () => Promise.resolve({ total: 22 }) } });
        const response = await get('/api/explorer/transactions');

        expect(response.status).toBe(200);
        expect(await response.json()).toEqual({ total: 22 });
    });

    it('answers 503 with nothing about the upstream when there is no total to give', async () =>
    {
        const { get } = harness({ explorer: { read: () => Promise.reject(new Error('ECONNREFUSED 10.0.0.4:4000')) } });
        const response = await get('/api/explorer/transactions');

        expect(response.status).toBe(503);
        expect(await response.text()).not.toContain('10.0.0.4');
    });
});
