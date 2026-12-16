import { AbortedExeption } from "./aborted";
import { backoff } from "./backoff";
import { keepAlive, shutdownSignal } from "../process/shutdown";
import { debug, warn } from "../logging/log";

export async function forever(
    name: string,
    callback: () => Promise<void>
) {
    void keepAlive(name, async () => {
        try {
            // Each iteration is retried on its own: its failures grow the delay, and its success ends them, so the
            // next failure (however much later) starts again from the shortest delay.
            while (!shutdownSignal.aborted) {
                await backoff(callback, shutdownSignal);
            }
        } catch (error) {
            // On shutdown, backoff() can abort while waiting between retries. That's not an error
            // we want to surface as an unhandled rejection.
            if (!AbortedExeption.isAborted(error)) {
                throw error;
            }
        }
    }).catch((error) => {
        // These tasks are background "keepAlive" loops; they must never take down the server
        // due to an unhandled promise rejection.
        if (AbortedExeption.isAborted(error)) return;
        if (shutdownSignal.aborted) {
            debug({ module: "forever", name, error }, "Forever loop error during shutdown");
            return;
        }
        warn({ module: "forever", name, error }, "Forever loop error");
    });
}
