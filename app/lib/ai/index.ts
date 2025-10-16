import { MockNanoBananaClient } from "./mockNanoBananaClient";
import type { NanoBananaImageClient } from "./types";

let clientInstance: NanoBananaImageClient | null = null;

export function getNanoBananaClient(): NanoBananaImageClient {
  if (!clientInstance) {
    clientInstance = new MockNanoBananaClient();
  }

  return clientInstance;
}
