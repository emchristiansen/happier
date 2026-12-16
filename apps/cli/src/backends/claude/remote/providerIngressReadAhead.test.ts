import { describe, expect, it, vi } from 'vitest';

import { createDeferred } from '@/testkit/async/deferred';
import { readProviderIngressAhead } from './providerIngressReadAhead';

async function collect<T>(iterable: AsyncIterable<T>): Promise<T[]> {
    const values: T[] = [];
    for await (const value of iterable) values.push(value);
    return values;
}

describe('readProviderIngressAhead', () => {
    it('observes each message before the consumer asks for it and delivers all of them in order', async () => {
        const observed: number[] = [];
        async function* source() {
            yield 1;
            yield 2;
            yield 3;
        }
        const ingress = readProviderIngressAhead(source(), (value) => { observed.push(value); });
        await vi.waitFor(() => expect(observed).toEqual([1, 2, 3]));
        await expect(collect(ingress)).resolves.toEqual([1, 2, 3]);
    });

    it('delivers every message read before a source failure, then the failure', async () => {
        async function* source() {
            yield 'a';
            yield 'b';
            throw new Error('source failed');
        }
        const ingress = readProviderIngressAhead(source(), () => {});
        const delivered: string[] = [];
        await expect((async () => {
            for await (const value of ingress) delivered.push(value);
        })()).rejects.toThrow('source failed');
        expect(delivered).toEqual(['a', 'b']);
    });

    it('delivers the message whose observation failed, then ends with that failure', async () => {
        async function* source() {
            yield 'a';
            yield 'b';
            yield 'c';
        }
        const ingress = readProviderIngressAhead(source(), (value) => {
            if (value === 'b') throw new Error('observe failed');
        });
        const delivered: string[] = [];
        await expect((async () => {
            for await (const value of ingress) delivered.push(value);
        })()).rejects.toThrow('observe failed');
        expect(delivered).toEqual(['a', 'b']);
    });

    it('returns at once when the consumer stops while a read is still pending', async () => {
        const never = createDeferred<IteratorResult<string>>();
        const sourceReturn = vi.fn(async () => ({ value: undefined, done: true as const }));
        const source: AsyncIterable<string> = {
            [Symbol.asyncIterator]: () => ({
                next: () => never.promise,
                return: sourceReturn,
            }),
        };
        const ingress = readProviderIngressAhead(source, () => {});
        const pending = ingress.next();
        await expect(ingress.return!()).resolves.toEqual({ value: undefined, done: true });
        await expect(pending).resolves.toEqual({ value: undefined, done: true });
        expect(sourceReturn).toHaveBeenCalledTimes(1);
    });
});
