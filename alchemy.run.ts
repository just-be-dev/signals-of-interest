import * as Alchemy from "alchemy";
import * as Cloudflare from "alchemy/Cloudflare";
import * as Effect from "effect/Effect";

export const Worker = Cloudflare.Worker("SignalsWorker", {
  main: "./src/worker.ts",
  domain: {
    name: "signals.just-be.dev",
  },
  routes: [
    {
      pattern: "signals.just-be.dev/*",
      zoneName: "just-be.dev",
    },
  ],
});

export default Alchemy.Stack(
  "SignalsOfInterest",
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    const worker = yield* Worker;

    return {
      url: worker.url,
      feedUrl: "https://signals.just-be.dev/feed.json",
    };
  }),
);
