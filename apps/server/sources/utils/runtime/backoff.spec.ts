import { afterEach, describe, expect, it, vi } from "vitest";

const delayMock = vi.hoisted(() => vi.fn(async (_ms: number, _signal?: AbortSignal) => {}));

vi.mock("./delay", () => ({ delay: delayMock }));
vi.mock("../logging/log", () => ({ warn: vi.fn() }));

import { createBackoff } from "./backoff";

describe("createBackoff", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        delayMock.mockClear();
    });

    it("doubles the delay after each failure up to 60 s", async () => {
        // A random value of 0.5 draws no jitter, so each delay is the exponential step itself.
        vi.spyOn(Math, "random").mockReturnValue(0.5);
        let failures = 12;
        const backoff = createBackoff();

        await expect(backoff(async () => {
            if (failures > 0) {
                failures -= 1;
                throw new Error("transient");
            }
            return "done";
        })).resolves.toBe("done");

        expect(delayMock.mock.calls.map(([ms]) => ms)).toEqual([
            250, 500, 1_000, 2_000, 4_000, 8_000, 16_000, 32_000, 60_000, 60_000, 60_000, 60_000,
        ]);
    });

    it("spreads retries with jitter inside the bounds", async () => {
        vi.spyOn(Math, "random").mockReturnValue(0);
        const backoff = createBackoff({ minDelay: 1_000, maxDelay: 60_000, factor: 0.5 });
        let failures = 3;

        await backoff(async () => {
            if (failures > 0) {
                failures -= 1;
                throw new Error("transient");
            }
        });

        // Jitter of -50% is clamped at the minimum delay.
        expect(delayMock.mock.calls.map(([ms]) => ms)).toEqual([1_000, 1_000, 2_000]);
    });
});
