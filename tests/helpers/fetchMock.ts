import { mock } from "bun:test";

export type FetchHandler = (
  url: string,
  init?: RequestInit
) => Response | Promise<Response>;

export function mockFetch(handler: FetchHandler): ReturnType<typeof mock> {
  const fn = mock((url: unknown, init?: RequestInit) =>
    handler(String(url), init)
  );
  globalThis.fetch = fn as unknown as typeof fetch;
  return fn;
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}