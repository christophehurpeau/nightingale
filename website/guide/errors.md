---
title: Error reporting and Sentry
description: Log errors, catch unhandled ones, send them to Sentry and read stack traces with source maps.
sources:
  - packages/nightingale-sentry/src/index.ts
  - packages/nightingale/src/index.ts
  - packages/nightingale-logger/src/index.ts
  - packages/nightingale-app-console/src/index.ts
  - packages/nightingale-app-react-native/src/index.ts
---

# Error reporting and Sentry

Log an error with the `error` metadata key, or as the message:

```ts
import { Logger } from "nightingale";

const logger = new Logger("app");

try {
  JSON.parse("{");
} catch (error) {
  logger.error("invalid payload", { error });
}
```

## Unhandled errors

On Node.js:

```ts
import { Logger, listenUnhandledErrors } from "nightingale";

listenUnhandledErrors(new Logger("app"));
```

It logs `uncaughtException` and `unhandledRejection` with the metadata `unhandled: true`. Without an argument it uses its own logger, `nightingale:listenUnhandledErrors`.

Node.js no longer exits on these errors once they have a listener: **the process continues** after an uncaught exception. To stop it, add your own listener:

```ts
import { Logger, listenUnhandledErrors } from "nightingale";

listenUnhandledErrors(new Logger("app"));

process.on("uncaughtException", () => {
  process.exit(1);
});
```

`nightingale-app-console` calls `listenUnhandledErrors` when it is imported on Node.js. In React Native, use [`listenReactNativeUnhandledErrors`](./react-native.md#unhandled-errors).

## Sentry

```sh
npm install nightingale nightingale-sentry @sentry/node
```

```ts
import * as Sentry from "@sentry/node";
import { ConsoleHandler, Level, configure } from "nightingale";
import { SentryHandler } from "nightingale-sentry";

Sentry.init({ dsn: process.env.SENTRY_DSN });

configure([
  {
    handlers: [
      new ConsoleHandler(Level.INFO),
      new SentryHandler(Sentry, Level.ERROR),
    ],
  },
]);
```

Any Sentry SDK works: `@sentry/browser`, `@sentry/react`, `@sentry/react-native`. The handler uses the instance you pass, and needs `@sentry/core` 10.57 or later. To keep the bundle small, pass only the methods it requires:

```ts
import { addBreadcrumb, captureException, captureMessage } from "@sentry/node";
import { Level } from "nightingale";
import { SentryHandler } from "nightingale-sentry";

export const sentryHandler = new SentryHandler(
  { addBreadcrumb, captureException, captureMessage },
  Level.ERROR,
);
```

### What is sent

By default, a record is sent when it has `metadata.error` and not `metadata.unhandled: true`:

- `logger.error("payment failed")` sends **nothing**: there is no error in it.
- `logger.info("retrying", { error })` is sent when the minimum level of the handler is `INFO`.
- The errors logged by `listenUnhandledErrors` are not sent, because the Sentry SDK captures them itself.

The event has a `loggerKey` tag. The message, the other metadata and `extra` go to the extra data. The context is not sent.

### Options

```ts
import * as Sentry from "@sentry/node";
import { Level } from "nightingale";
import { SentryHandler } from "nightingale-sentry";

export const sentryHandler = new SentryHandler(Sentry, Level.INFO, {
  // also report errors logged without an Error object
  shouldSendAsException: (record) =>
    record.level >= Level.ERROR && record.metadata?.unhandled !== true,
  // the rest becomes breadcrumbs
  shouldSendAsBreadcrumb: () => true,
  getBreadcrumbCategory: (record) => record.key,
  getUser: ({ context }) =>
    typeof context?.userId === "string" ? { id: context.userId } : undefined,
  getTags: ({ level }) => ({ logLevel: String(level) }),
});
```

`shouldSendAsBreadcrumb` is called only for the records that are not sent as exceptions. `getBreadcrumbType` sets the type of the breadcrumb. When `shouldSendAsException` accepts a record without an error, its message is sent as the exception.

The minimum level of the handler also applies to breadcrumbs, so lower it to `INFO` to get some.

### With a default setup

After `nightingale-app-console` or `nightingale-app-react-native`, add the handler first. The entry of the application has `stop: true`, so a last entry would miss its logs:

```ts
import * as Sentry from "@sentry/node";
import { Level, addConfig, appLogger } from "nightingale-app-console";
import { SentryHandler } from "nightingale-sentry";

addConfig({ handlers: [new SentryHandler(Sentry, Level.ERROR)] }, true);

appLogger.info("ready");
```

## Readable stack traces

- Node.js: run with `node --enable-source-maps`.
- Browser, in development: generate source maps, for example with the [`devtool`](https://webpack.js.org/configuration/devtool/) option of webpack.
- Browser, in production: upload the source maps to Sentry when you build, and do not publish them (`hidden-source-map` in webpack).
- React Native: errors are symbolicated in development. In production, [upload the source maps to Sentry](https://docs.expo.dev/guides/using-sentry/).

![Error in a terminal with source maps](https://static.hurpeau.com/images/npm/nightingale/screenshot-errors-with-source-maps.png)
