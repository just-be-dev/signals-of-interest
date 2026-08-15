# Signals of Interest

A JSON Feed of things I like from across the web.

Live feed: <https://signals.just-be.dev/feed.json>

## What this is

Signals of Interest is a small Cloudflare Worker that publishes a [JSON Feed 1.1](https://www.jsonfeed.org/version/1.1/) document. Listener jobs can add signals from sources like bookmarks, Twitter likes, and other feeds of personal interest.

The feed currently serves an empty item list until listeners start writing signals.

## Stack

- TypeScript
- Bun
- mise
- Effect v4
- Alchemy for Cloudflare deployment
- Cloudflare Workers

## Feed routes

- `/feed.json` returns the JSON Feed.
- `/` also returns the JSON Feed.
- Unknown paths return `404`.

Responses use:

```text
content-type: application/feed+json; charset=utf-8
cache-control: public, max-age=300
```

## Signal model

Signals live in `src/signals.ts` and use the schema in `src/domain/signal.ts`.

```ts
{
  id: string;
  source: "manual" | "bookmark" | "twitter-like";
  title?: string;
  url?: string;
  externalUrl?: string;
  contentText: string;
  summary?: string;
  tags?: ReadonlyArray<string>;
  publishedAt: string;
  modifiedAt?: string;
}
```

`externalUrl` maps to JSON Feed's `external_url`, which is useful for linkblog-style items.

## Development

Install dependencies:

```sh
mise run install
```

Run the local Alchemy dev server:

```sh
mise run dev
```

Check the project:

```sh
mise run check
```

Equivalent Bun command:

```sh
bun run check
```

## Deployment

Preview the Alchemy plan:

```sh
bun run deploy:dry-run
```

Deploy production:

```sh
mise run deploy
```

The production Worker is configured for:

```text
signals.just-be.dev
signals.just-be.dev/*
```

The explicit route is required because `just-be.dev` also has a wildcard Worker route for `*.just-be.dev/*`.
