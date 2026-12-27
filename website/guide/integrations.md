---
title: Web requests, Slack and winston
description: Add HTTP request information to records, send records to Slack and reuse a winston transport.
sources:
  - packages/nightingale-web-processor/src/index.ts
  - packages/nightingale-slack/src/index.ts
  - packages/nightingale-slack/src/createBody.ts
  - packages/nightingale-slack/src/SlackConfig.ts
  - packages/nightingale-winston-adapter/src/index.ts
  - packages/nightingale-level-names/lib/index.js
---

# Web requests, Slack and winston

## Web requests

`nightingale-web-processor` adds the request to each record logged with a `request` context:

```sh
npm install nightingale nightingale-web-processor
```

```ts
import { createServer } from "node:http";
import { ConsoleHandler, Level, Logger, configure } from "nightingale";
import webProcessor from "nightingale-web-processor";

configure([
  {
    processors: [webProcessor],
    handlers: [new ConsoleHandler(Level.INFO)],
  },
]);

const appLogger = new Logger("app");

createServer((request, response) => {
  const logger = appLogger.context({ request });
  logger.info("request received");
  response.end("ok");
}).listen(3000);
```

`url`, `method`, `server` (the `Host` header) and `ip` are added to `extra`. `ip` is the `x-forwarded-for` header when there is one: a client can forge it unless your proxy sets it.

`request` must be the Node.js `IncomingMessage`. With Koa, that is `ctx.req`:

```js
app.use((ctx, next) => {
  ctx.logger = appLogger.context({ request: ctx.req });
  return next();
});
```

## Slack

`nightingale-slack` posts each record to an [incoming webhook](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/). It runs on Node.js only.

```sh
npm install nightingale nightingale-slack
```

```ts
import { ConsoleHandler, Level, configure } from "nightingale";
import type { Handler } from "nightingale-types";
import { SlackHandler } from "nightingale-slack";

const handlers: Handler[] = [new ConsoleHandler(Level.INFO)];

if (process.env.SLACK_WEBHOOK_URL) {
  handlers.push(
    new SlackHandler(
      {
        webhookUrl: process.env.SLACK_WEBHOOK_URL,
        username: "app",
        iconEmoji: ":bird:",
      },
      Level.ERROR,
    ),
  );
}

configure([{ handlers }]);
```

`channel` and `iconUrl` are the other options. The message contains the metadata, `extra` and the context, so check what you log before you send it to a channel.

There is one request per record, without batching or retry. A network failure is printed with `console.error`, a refusal by Slack is ignored. A process that calls `process.exit()` just after logging can lose the message.

## Winston transports

`nightingale-winston-adapter` sends records to a transport with the winston 2 signature, `log(level, message, metadata, callback)`. The transports of winston 3 have another signature, `log(info, callback)`, and need a wrapper.

```sh
npm install nightingale nightingale-winston-adapter
```

```ts
import { Level, configure } from "nightingale";
import { WinstonAdapterHandler } from "nightingale-winston-adapter";
import type { WinstonTransportType } from "nightingale-winston-adapter";

declare const transport: WinstonTransportType;

configure([{ handlers: [new WinstonAdapterHandler(transport, Level.INFO)] }]);
```

`level` is the number of the level. The metadata given to the transport is `{ level_name, key, metadata, extra, context }`, where `level_name` is a lower case name such as `"warn"`. An error passed to the callback is printed with `console.warn`.
