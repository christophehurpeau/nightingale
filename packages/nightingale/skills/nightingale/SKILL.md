---
name: nightingale
description: Logging with nightingale in Node.js, browser and React Native code. Covers creating loggers, metadata, errors and context, configuring handlers and levels, processors, and the Sentry, Slack, web request, CLI and test packages. Load when adding or changing a log call, creating a logger, setting up or debugging the logging of an application ("logs do not show", "log printed twice"), reporting errors to Sentry, or asserting on logs in a test.
sources:
  - packages/nightingale/src/index.ts
  - packages/nightingale/src/config.ts
  - packages/nightingale/src/handlers/ConsoleHandler.ts
  - packages/nightingale/src/handlers/StringHandler.ts
  - packages/nightingale/src/handlers/defaultFormatter.target-node.ts
  - packages/nightingale/src/formatters/JSONFormatter.ts
  - packages/nightingale/src/loggers/LoggerCLI.ts
  - packages/nightingale/src/debug/debug.ts
  - packages/nightingale-logger/src/index.ts
  - packages/nightingale-types/src/index.ts
  - packages/nightingale-app-console/src/index.ts
  - packages/nightingale-app-console/src/setup.target-node.ts
  - packages/nightingale-app-react-native/src/index.ts
  - packages/nightingale-sentry/src/index.ts
  - packages/nightingale-slack/src/index.ts
  - packages/nightingale-web-processor/src/index.ts
  - packages/nightingale-unit-testing/src/index.ts
---

# nightingale

## Which package

- Application with its own setup: `nightingale`.
- Application with the default setup: `nightingale-app-console` (Node.js and browser) or `nightingale-app-react-native`. They configure logging when imported: do not also call `configure`, use `addConfig`.
- Library: `nightingale-logger` only. Never call `configure` in a library.
- Types of handlers and processors: `nightingale-types`.
- Slack messages, winston 2 transports: `nightingale-slack`, `nightingale-winston-adapter`. See https://christophehurpeau.github.io/nightingale/guide/integrations.html

Every other `nightingale-*-formatter`, `nightingale-console`, `nightingale-browser-console`, `nightingale-debug` and `nightingale-string` package is an old alias: import from `nightingale`.

## Log

```ts
import { Logger } from "nightingale-logger";

const logger = new Logger("app:orders");

export async function createOrder(userId: string): Promise<void> {
  const orderLogger = logger.context({ userId });
  const start = orderLogger.time();

  try {
    await Promise.resolve();
    orderLogger.infoSuccessTimeEnd(start, "order created", { items: 2 });
  } catch (error) {
    orderLogger.error("could not create the order", { error });
    throw error;
  }
}
```

- Key parts are separated by `:`. A `.` throws outside production.
- With a default setup, only the keys `app` and `app:...` get the application level: create loggers with `appLogger.child("orders")`.
- Constant message, variable parts in the metadata. A caught value goes in the `error` key, whatever its type.
- `child()` does not inherit the context. `context()` replaces the context instead of merging it.
- `inspectValue` and `inspectVar` throw in browsers and React Native.
- `timeEnd` and `time("message")` log at `DEBUG`, `wrap`, `enter` and `exit` at `TRACE`.

## Configure

In its own module, imported first by the entry point: a record logged before `configure` is lost.

```ts
import { ConsoleHandler, Level, configure } from "nightingale";

configure([
  {
    pattern: /^app(:|$)/,
    handlers: [new ConsoleHandler(Level.DEBUG)],
    stop: true,
  },
  { handlers: [new ConsoleHandler(Level.INFO)] },
]);
```

- The handlers of all matching entries add up, in order. `stop: true` is what prevents a record from being printed twice.
- `key: "app"` matches this key only. Use a pattern for the children.
- In a browser, use `BrowserConsoleHandler`.

Add a handler to an existing setup with `true` as second argument, so that it comes before the entries that have `stop: true`:

```ts
import * as Sentry from "@sentry/node";
import { Level, addConfig, appLogger } from "nightingale-app-console";
import { SentryHandler } from "nightingale-sentry";

addConfig({ handlers: [new SentryHandler(Sentry, Level.ERROR)] }, true);

appLogger.info("ready");
```

Enrich records in a processor by assigning `record.extra`:

```ts
import { configure } from "nightingale";
import type { LogRecord, Metadata } from "nightingale-types";

function addUserId<T extends Metadata>(
  record: LogRecord<T>,
  context?: Record<string, unknown>,
): void {
  record.extra = { ...record.extra, userId: context?.userId };
}

configure([{ processors: [addUserId] }]);
```

For HTTP requests, use the default export of `nightingale-web-processor` as the processor, and log with `logger.context({ request })`, where `request` is the Node.js `IncomingMessage` (`ctx.req` with Koa).

## Common mistakes

### Critical: metadata that JSON cannot represent

Outside a terminal, `ConsoleHandler` prints JSON. A `bigint` or a circular object then throws from the log call, in production only.

```ts
import { Logger } from "nightingale-logger";

const logger = new Logger("app");
declare const total: bigint;

// Wrong
logger.info("paid", { total });
// Correct
logger.info("paid", { total: String(total) });
```

### High: expecting the context in production logs

The JSON output has no context. Copy the fields you need into `record.extra` with a processor, as above, or put them in the metadata.

### High: errors that never reach Sentry

`SentryHandler` sends only the records that have an `error`.

```ts
import { Logger } from "nightingale-logger";

const logger = new Logger("app");

// Wrong: nothing is sent
logger.error("payment failed");
// Correct
logger.error(new Error("payment failed"), { orderId: 12 });
```

### High: relying on a crash after an uncaught exception

`listenUnhandledErrors()`, which `nightingale-app-console` calls when it is imported on Node.js, logs the error and keeps the process alive. Add `process.on("uncaughtException", () => process.exit(1))` when it must stop.

### High: importing nightingale-app-console only for its effect

Bundlers drop `import "nightingale-app-console"`, and an import of `addConfig` alone. Import and use `appLogger` from it.

### Medium: using DEBUG to show more logs on Node.js

`DEBUG=app:*` has no effect on `new ConsoleHandler(Level.INFO)`. Set `handler.minLevel = Level.ALL` after creating it: the level given to the constructor still applies without `DEBUG`. With `nightingale-app-console`, set `NIGHTINGALE_APP_MIN_LEVEL` or `NIGHTINGALE_LIB_MIN_LEVEL` to a number (`100` for debug), never to a name.

### Medium: passing an interface as metadata

```ts
import { Logger } from "nightingale-logger";

interface Order {
  id: string;
}

declare const order: Order;
const logger = new Logger("app");

// Wrong, does not compile: logger.info("created", order);
logger.info("created", { order });
```

### Medium: reusing a metadata object that has a context

`logger.info("x", { context: {...} })` sets the context of one record, and deletes `context` from the object. Pass a new object each time.

## Command line tools

`new LoggerCLI("name", { json })` prints without `configure`, at every level. Its `child()` and `context()` return a plain `Logger` that is not configured: create another `LoggerCLI`.

## Tests

Assert with a `StringHandler`. Spying on `console.log` does not see `ConsoleHandler` on Node.js.

```ts
import { Level, Logger, StringHandler, configure } from "nightingale";
import { expect, test } from "vitest";

test("logs the order", () => {
  const stringHandler = new StringHandler(Level.INFO);
  configure([{ handlers: [stringHandler] }]);

  new Logger("app").info("order created", { orderId: 12 });

  expect(stringHandler.string).toContain("→ order created { orderId: 12 }");
});
```

To see the logs of a test run, import `nightingale-unit-testing` in the setup file.
