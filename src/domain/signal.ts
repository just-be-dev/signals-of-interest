import * as Schema from "effect/Schema";

export const SignalSource = Schema.Literals([
  "manual",
  "bookmark",
  "twitter-like",
]);

export type SignalSource = Schema.Schema.Type<typeof SignalSource>;

export const Signal = Schema.Struct({
  id: Schema.String,
  source: SignalSource,
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  externalUrl: Schema.optionalKey(Schema.String),
  contentText: Schema.String,
  summary: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  publishedAt: Schema.String,
  modifiedAt: Schema.optionalKey(Schema.String),
});

export interface Signal extends Schema.Schema.Type<typeof Signal> {}
