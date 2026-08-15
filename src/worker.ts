import * as Effect from "effect/Effect";

import { buildJsonFeed } from "./feed/json-feed.ts";
import { signals } from "./signals.ts";

const feedHeaders = {
  "content-type": "application/feed+json; charset=utf-8",
  "cache-control": "public, max-age=300",
} satisfies HeadersInit;

const textHeaders = {
  "content-type": "text/plain; charset=utf-8",
} satisfies HeadersInit;

export const handleRequest = Effect.fn("Worker.handleRequest")(function* (
  request: Request,
) {
  const { pathname } = new URL(request.url);

  if (pathname === "/" || pathname === "/feed.json") {
    const feed = yield* buildJsonFeed(signals);
    return new Response(`${JSON.stringify(feed, null, 2)}\n`, {
      headers: feedHeaders,
    });
  }

  return new Response("Not found\n", {
    status: 404,
    headers: textHeaders,
  });
});

export default {
  fetch(request: Request): Promise<Response> {
    return Effect.runPromise(handleRequest(request));
  },
};
