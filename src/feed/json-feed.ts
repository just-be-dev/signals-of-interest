import * as Effect from "effect/Effect";

import type { Signal } from "../domain/signal.ts";

const JSON_FEED_VERSION = "https://jsonfeed.org/version/1.1";

export interface JsonFeedAuthor {
  readonly name?: string;
  readonly url?: string;
  readonly avatar?: string;
}

export interface JsonFeedItem {
  readonly id: string;
  readonly url?: string;
  readonly external_url?: string;
  readonly title?: string;
  readonly content_text: string;
  readonly summary?: string;
  readonly date_published?: string;
  readonly date_modified?: string;
  readonly tags?: ReadonlyArray<string>;
  readonly _signals: {
    readonly source: Signal["source"];
  };
}

export interface JsonFeed {
  readonly version: typeof JSON_FEED_VERSION;
  readonly title: string;
  readonly home_page_url: string;
  readonly feed_url: string;
  readonly description: string;
  readonly user_comment: string;
  readonly authors: ReadonlyArray<JsonFeedAuthor>;
  readonly language: "en";
  readonly items: ReadonlyArray<JsonFeedItem>;
}

export interface FeedMetadata {
  readonly title: string;
  readonly homePageUrl: string;
  readonly feedUrl: string;
  readonly description: string;
  readonly author: JsonFeedAuthor;
}

export const defaultFeedMetadata: FeedMetadata = {
  title: "Signals of Interest",
  homePageUrl: "https://signals.just-be.dev/",
  feedUrl: "https://signals.just-be.dev/feed.json",
  description: "Things Justin likes from across the web.",
  author: {
    name: "Justin Beals",
    url: "https://just-be.dev/",
  },
};

export const buildJsonFeed = Effect.fn("JsonFeed.build")(function* (
  signals: ReadonlyArray<Signal>,
  metadata: FeedMetadata = defaultFeedMetadata,
) {
  return {
    version: JSON_FEED_VERSION,
    title: metadata.title,
    home_page_url: metadata.homePageUrl,
    feed_url: metadata.feedUrl,
    description: metadata.description,
    user_comment:
      "This is a JSON Feed for Signals of Interest. Add this URL to a feed reader that supports JSON Feed.",
    authors: [metadata.author],
    language: "en",
    items: signals.map(toJsonFeedItem),
  } satisfies JsonFeed;
});

const toJsonFeedItem = (signal: Signal): JsonFeedItem => ({
  id: signal.id,
  ...(signal.url === undefined ? {} : { url: signal.url }),
  ...(signal.externalUrl === undefined
    ? {}
    : { external_url: signal.externalUrl }),
  ...(signal.title === undefined ? {} : { title: signal.title }),
  content_text: signal.contentText,
  ...(signal.summary === undefined ? {} : { summary: signal.summary }),
  date_published: signal.publishedAt,
  ...(signal.modifiedAt === undefined
    ? {}
    : { date_modified: signal.modifiedAt }),
  ...(signal.tags === undefined ? {} : { tags: signal.tags }),
  _signals: {
    source: signal.source,
  },
});
