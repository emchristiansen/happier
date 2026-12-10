/**
 * Reads a provider's message stream ahead of its ordered consumer.
 *
 * The Agent SDK consumer handles each message in order and awaits durable transcript commits
 * between them (every tool-call boundary flushes the streamed transcript writer through the
 * server). When the server is slow, the consumer falls minutes behind the provider. A fact that
 * is true the moment the provider emits it, such as the `--replay-user-messages` acknowledgment
 * of a submitted prompt, must not wait for that backlog: Pending's custody timer would report the
 * prompt's outcome as uncertain and the server would re-offer it again and again while the
 * provider has already taken every copy.
 *
 * `observe` sees each message as it arrives, in provider order, before the ordered consumer can
 * see it. The consumer still receives every message in the same order, and a failure of the
 * source reaches the consumer after the messages read before it. Read-ahead is unbounded: the
 * provider already produced the messages, so holding them here costs memory only.
 */
export function readProviderIngressAhead<T>(
    source: AsyncIterable<T>,
    observe: (message: T) => void,
): AsyncIterableIterator<T> {
    const iterator = source[Symbol.asyncIterator]();
    const buffered: T[] = [];
    let failure: { error: unknown } | null = null;
    let ended = false;
    let closed = false;
    let wake: (() => void) | null = null;
    const notify = (): void => {
        const resolve = wake;
        wake = null;
        resolve?.();
    };

    void (async () => {
        try {
            while (!closed) {
                const step = await iterator.next();
                if (step.done || closed) break;
                let observeFailure: { error: unknown } | null = null;
                try {
                    observe(step.value);
                } catch (error) {
                    observeFailure = { error };
                }
                // The message is delivered even when observing it failed; the failure then ends
                // the stream after it, as a source failure would.
                buffered.push(step.value);
                notify();
                if (observeFailure) {
                    failure = observeFailure;
                    break;
                }
            }
        } catch (error) {
            failure = { error };
        } finally {
            ended = true;
            notify();
        }
    })();

    const readAhead: AsyncIterableIterator<T> = {
        async next(): Promise<IteratorResult<T>> {
            for (;;) {
                if (buffered.length > 0) return { value: buffered.shift()!, done: false };
                if (failure) {
                    const { error } = failure;
                    failure = null;
                    closed = true;
                    throw error;
                }
                if (ended || closed) return { value: undefined, done: true };
                await new Promise<void>((resolve) => { wake = resolve; });
            }
        },
        async return(): Promise<IteratorResult<T>> {
            // The consumer stopped early. Close the source without waiting: its pending read may
            // be waiting on the provider, and the runtime's own cleanup closes the query.
            closed = true;
            buffered.length = 0;
            notify();
            void Promise.resolve(iterator.return?.()).catch(() => {});
            return { value: undefined, done: true };
        },
        [Symbol.asyncIterator]() {
            return readAhead;
        },
    };
    return readAhead;
}
