import { access } from "fs/promises";
import { TIMEOUT_FLOOR_MS } from "@happier-dev/protocol";
import { delay } from "@/utils/time";

// Eric, 2026-12-09: timeouts are at least 60 s. The default was 10 s.
export async function awaitFileExist(file: string, timeout: number = TIMEOUT_FLOOR_MS) {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
        try {
            await access(file);
            return true;
        } catch (e) {
            await delay(1000);
        }
    }
    return false;
}