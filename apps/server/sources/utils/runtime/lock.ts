/**
 * A one-permit lock that admits its waiters strictly in arrival order. A waiter keeps its place until
 * it is admitted: nothing removes it from the queue, and no clock decides whether it runs.
 */
export class AsyncLock {
    private permits: number = 1;
    private promiseResolverQueue: Array<() => void> = [];

    async inLock<T>(func: () => Promise<T> | T): Promise<T> {
        await this.lock();
        try {
            return await func();
        } finally {
            this.unlock();
        }
    }

    private async lock() {
        if (this.permits > 0) {
            this.permits = this.permits - 1;
            return;
        }
        await new Promise<void>((resolve) => {
            this.promiseResolverQueue.push(resolve);
        });
    }

    private unlock() {
        const next = this.promiseResolverQueue.shift();
        if (next) {
            // The permit passes straight to the oldest waiter, so a newcomer can never take it first.
            next();
            return;
        }
        this.permits += 1;
        if (this.permits > 1) {
            throw new Error('this.permits should never be > 1.');
        }
    }
}
