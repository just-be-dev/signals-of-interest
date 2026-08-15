import { describe, expect, test } from "bun:test";
import * as Effect from "effect/Effect";

import type { Signal } from "../src/domain/signal.ts";
import { buildJsonFeed } from "../src/feed/json-feed.ts";
import { handleRequest } from "../src/worker.ts";

const signal: Signal = {
  id: "bookmark:https://example.com/post",
  source: "bookmark",
  title: "A useful post",
  externalUrl: "https://example.com/post",
  contentText: "Saved because it explains the tradeoff clearly.",
  summary: "A useful post about tradeoffs.",
  tags: ["engineering", "writing"],
  publishedAt: "2026-08-15T12:00:00Z",
};

describe("JSON Feed", () => {
  test("builds a valid JSON Feed 1.1 document", async () => {
    const feed = await Effect.runPromise(buildJsonFeed([signal]));

    expect(feed.version).toBe("https://jsonfeed.org/version/1.1");
    expect(feed.title).toBe("Signals of Interest");
    expect(feed.feed_url).toBe("https://signals.just-be.dev/feed.json");
    expect(feed.items).toHaveLength(1);
    expect(feed.items[0]).toMatchObject({
      id: signal.id,
      external_url: signal.externalUrl,
      content_text: signal.contentText,
      date_published: signal.publishedAt,
      _signals: { source: "bookmark" },
    });
  });

  test("serves the feed at root and /feed.json", async () => {
    const root = await Effect.runPromise(
      handleRequest(new Request("https://signals.just-be.dev/")),
    );
    const feed = await Effect.runPromise(
      handleRequest(new Request("https://signals.just-be.dev/feed.json")),
    );

    expect(root.status).toBe(200);
    expect(feed.status).toBe(200);
    expect(feed.headers.get("content-type")).toBe(
      "application/feed+json; charset=utf-8",
    );

    const body = await feed.json();
    expect(body).toMatchObject({
      version: "https://jsonfeed.org/version/1.1",
      title: "Signals of Interest",
      items: [],
    });
  });

  test("returns 404 for unknown paths", async () => {
    const response = await Effect.runPromise(
      handleRequest(new Request("https://signals.just-be.dev/missing")),
    );

    expect(response.status).toBe(404);
    expect(await response.text()).toBe("Not found\n");
  });
});
