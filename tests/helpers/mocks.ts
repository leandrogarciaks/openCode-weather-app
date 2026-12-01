import { mock } from "bun:test";

const originalFetch = globalThis.fetch;
const originalPrompt = globalThis.prompt;

/** Sustituye fetch por un mock que recibe la URL solicitada como string. */
export function stubFetch(handler: (url: string) => Response | Promise<Response>): void {
  globalThis.fetch = mock(
    async (input: string | URL | Request) => handler(String(input)),
  ) as unknown as typeof fetch;
}

export function restoreFetch(): void {
  globalThis.fetch = originalFetch;
}

/** Responde a prompt() con las respuestas dadas, en orden; null simula EOF. */
export function stubPrompt(...answers: Array<string | null>): void {
  const queue = [...answers];
  globalThis.prompt = mock((_message?: string) => queue.shift() ?? null) as typeof prompt;
}

export function restorePrompt(): void {
  globalThis.prompt = originalPrompt;
}
