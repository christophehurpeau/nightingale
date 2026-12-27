---
title: Loggers and levels
description: Create loggers, choose a level, pass metadata and errors, and use children, context and timing.
sources:
  - packages/nightingale-logger/src/index.ts
  - packages/nightingale-logger/src/inspectValue.target-node.ts
  - packages/nightingale-levels/src/index.ts
  - packages/nightingale/src/formatter-utils/levelToSymbol.ts
---

# Loggers and levels

## Create a logger

```ts
import { Logger } from "nightingale";

const logger = new Logger("app:mail");
const named = new Logger("app:mail", "Mail");
```

The key selects the [configuration](./configuration.md). Separate its parts with `:`. A key that contains `.` throws, except when `NODE_ENV` is `production`. The optional second argument is printed in place of the key.

## Levels

| Level       | Number | Method                                    | Use                                              |
| ----------- | ------ | ----------------------------------------- | ------------------------------------------------ |
| `ALL`       | 0      |                                           | minimum level of a handler that takes everything |
| `TRACE`     | 10     | `trace`                                   | trace information                                |
| `DEBUG`     | 100    | `debug`                                   | detailed debug information                       |
| `INFO`      | 200    | `info`, `log`                             | interesting events                               |
| `NOTICE`    | 250    | `notice`                                  | normal but significant events                    |
| `WARN`      | 300    | `warn`                                    | exceptional events that are not errors           |
| `ERROR`     | 400    | `error`                                   | runtime errors to monitor                        |
| `CRITICAL`  | 500    | `critical`                                | a component is unavailable                       |
| `FATAL`     | 550    | `fatal`, `alert`                          | action must be taken immediately                 |
| `EMERGENCY` | 600    | `log(message, metadata, Level.EMERGENCY)` | the system is unusable                           |

`WARNING` is an alias of `WARN`, `ALERT` an alias of `FATAL`.

Logging at `FATAL` does not stop the process.

## Message, metadata and errors

```ts
import { Logger } from "nightingale";

const logger = new Logger("app");

logger.info("order created", { orderId: 12, total: 30 });

try {
  JSON.parse("{");
} catch (error) {
  logger.error("invalid payload", { error });
}

logger.error(new Error("connection lost"), { host: "db1" });
```

Keep the message constant and put the variable parts in the metadata. Put an error in the `error` key: this is where the [Sentry handler](./errors.md#sentry) and the React Native handler look for it. An error passed as the message is copied there, and the message becomes `Error: connection lost`.

A value typed with an `interface` is rejected as metadata by TypeScript. Wrap or spread it: `{ order }` or `{ ...order }`.

The third argument styles metadata values in colored outputs:

```ts
import { Logger } from "nightingale";

const logger = new Logger("app");

logger.success("listening", { port: 3000 }, { port: ["yellow", "bold"] });
```

`success` and `fail` log at `INFO` with a `✔` or `✖` symbol. `debugSuccess` and `debugFail` do the same at `DEBUG`.

## Children

```ts
import { Logger } from "nightingale";

const appLogger = new Logger("app");
const mailLogger = appLogger.child("mail", "Mail");

mailLogger.info("sent"); // key: app:mail
```

A child shares only the key prefix. It does not inherit the context or the display name.

## Context

Context is attached to every record of a logger, for example to follow a request:

```ts
import { Logger } from "nightingale";

const logger = new Logger("app:orders");

export function createOrder(userId: string): void {
  const orderLogger = logger.context({ userId });

  orderLogger.info("starting");
  orderLogger.extendsContext({ step: "payment" });
  orderLogger.info("paying");
}
```

- `context()` returns a new `Logger` with the same key. It replaces the context of the original logger instead of merging it, and drops the display name.
- `setContext()` changes the logger itself, `getContextObject()` reads its context.
- `extendsContext()` mutates the context object, and throws when no context was set.

To use another context for one record, pass a `context` key in the metadata. It replaces the context of the logger, and is removed from the object you passed, so do not reuse or freeze that object:

```ts
import { Logger } from "nightingale";

const logger = new Logger("app");

logger.info("something happened", { orderId: 12, context: { userId: "u1" } });
```

Text formatters print the context. `JSONFormatter`, used by `ConsoleHandler` outside a terminal, does not: copy what you need with a [processor](./configuration.md#processors).

## Time an operation

```ts
import { Logger } from "nightingale";

const logger = new Logger("app");

const start = logger.time("importing");
// do the import
logger.timeEnd(start, "imported", { rows: 200 });
```

`time` returns a timestamp to pass to `timeEnd`, and logs only when it receives a message. `timeEnd` adds `readableTime` (`"1s and 250ms"`) and `timeMs` to the metadata. Both log at `DEBUG`: use `infoTime`, `infoTimeEnd` or `infoSuccessTimeEnd` for `INFO`.

## Trace a function

```ts
import { Logger } from "nightingale";

const logger = new Logger("app");

function refresh(): void {
  logger.wrap(refresh, { source: "cron" }, () => {
    // do the work
  });
}
```

`wrap` logs `enter` and `exit` at `TRACE`, with the name of the function. The callback is synchronous: its result is not returned, a promise is not awaited, and `exit` is not logged when it throws. For other cases, call `enter` and `exit` yourself.

TypeScript accepts only functions whose parameters are absent or `unknown`.

## Inspect a value

```ts
import { Logger } from "nightingale";

const logger = new Logger("app");

logger.inspectValue({ a: { b: 1 } });
logger.inspectVar("config", { port: 3000 });
```

They log the result of `util.inspect` at `DEBUG`. They work only on Node.js, and the value is inspected even when no handler takes the record.

## Extend Logger

```ts
import { Logger } from "nightingale";

class AuditLogger extends Logger {
  login(userId: string): void {
    this.info("login", { userId });
  }
}

const logger = new AuditLogger("app:audit");
logger.login("u1");
```

`child()` and `context()` return a plain `Logger`, not an instance of the subclass.
