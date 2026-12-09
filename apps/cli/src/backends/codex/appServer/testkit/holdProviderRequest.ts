import { createServer, type ServerResponse } from 'node:http';
import { once } from 'node:events';
import { createDeferred } from '@/testkit/async/deferred';

/** A fake provider calls this endpoint when it reaches the RPC the test controls. */
export async function holdProviderRequest() {
    const entered = createDeferred<URL>();
    const responses = new Set<ServerResponse>();
    let released = false;
    const server = createServer((request, response) => {
        entered.resolve(new URL(request.url!, 'http://localhost'));
        if (released) return void response.end();
        responses.add(response);
        response.once('close', () => responses.delete(response));
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('Expected a TCP listener');
    const release = () => {
        released = true;
        for (const response of responses) response.end();
    };
    return {
        url: `http://127.0.0.1:${address.port}`,
        firstRequest: entered.promise,
        release,
        async close() {
            release();
            const closed = once(server, 'close');
            server.close();
            server.closeAllConnections();
            await closed;
        },
    };
}
