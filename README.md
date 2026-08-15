# Signals of Interest

A JSON Feed of things I like from across the web.

Live feed: <https://signals.just-be.dev/feed.json>

## What this is

Signals of Interest is a small Cloudflare Worker that publishes a [JSON Feed 1.1](https://www.jsonfeed.org/version/1.1/) document. 

## Development

Install dependencies:

```sh
mise install
```

Run the local Alchemy dev server:

```sh
mise run dev
```

Check the project:

```sh
mise run check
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
