import { afterEach, describe, expect, it, vi } from "vitest";

import { createPolarClient } from "./polarClient";

const config = { accessToken: "token", webhookSecret: null, baseUrl: "https://polar.example.test" };

function jsonResponse(body: unknown): Response {
    return new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
}

describe("createPolarClient timeouts", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("gives user-facing checkout and portal requests the 60 s floor", async () => {
        const timeout = vi.spyOn(AbortSignal, "timeout");
        const fetchImpl = vi.fn(async (url: string | URL | Request) => String(url).endsWith("/v1/checkouts/")
            ? jsonResponse({ url: "https://polar.example.test/checkout/1" })
            : jsonResponse({ customer_portal_url: "https://polar.example.test/portal/1" }));
        const client = createPolarClient(config, fetchImpl as unknown as typeof fetch);

        await client.createCheckout({ accountId: "a", productId: "p", successUrl: "https://example.test/done" });
        await client.createCustomerSession("a");

        expect(timeout.mock.calls.map(([ms]) => ms)).toEqual([60_000, 60_000]);
    });

    it("keeps reads done while answering a webhook within Polar's 10 s delivery limit", async () => {
        const timeout = vi.spyOn(AbortSignal, "timeout");
        const fetchImpl = vi.fn(async () => jsonResponse({ items: [], pagination: { total_count: 0, max_page: 1 } }));
        const client = createPolarClient(config, fetchImpl as unknown as typeof fetch);

        await client.listSubscriptionsForRef("a");
        await client.listOrdersForRef("a");

        expect(timeout.mock.calls.map(([ms]) => ms)).toEqual([10_000, 10_000]);
    });
});
