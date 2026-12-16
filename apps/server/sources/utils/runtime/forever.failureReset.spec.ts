import { afterEach, describe, expect, it, vi } from "vitest";

const delayMock = vi.hoisted(() => vi.fn(async (_ms: number, _signal?: AbortSignal) => {}));

vi.mock("./delay", () => ({ delay: delayMock }));
vi.mock("../logging/log", () => ({ warn: vi.fn(), debug: vi.fn(), log: vi.fn() }));

import { AbortedExeption } from "./aborted";
import { forever } from "./forever";

describe("forever", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        delayMock.mockClear();
    });

    it("starts again from the shortest delay after a successful iteration", async () => {
        // A random value of 0.5 draws no jitter, so each delay is the exponential step itself.
        vi.spyOn(Math, "random").mockReturnValue(0.5);
        const outcomes: Array<"fail" | "ok" | "stop"> = ["fail", "fail", "ok", "fail", "ok", "stop"];
        let finished!: () => void;
        const done = new Promise<void>((resolve) => {
            finished = resolve;
        });

        void forever("test-forever-failure-reset", async () => {
            const outcome = outcomes.shift() ?? "stop";
            if (outcome === "fail") throw new Error("transient");
            if (outcome === "stop") {
                finished();
                throw new AbortedExeption();
            }
        });
        await done;

        // Two failures grow the delay (250, 500); after the success the next failure waits 250 again.
        expect(delayMock.mock.calls.map(([ms]) => ms)).toEqual([250, 500, 250]);
    });
});
