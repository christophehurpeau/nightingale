---
title: Logger
description: Methods of the Logger class and types exported by nightingale-logger.
sources:
  - packages/nightingale-logger/src/index.ts
  - packages/nightingale-logger/src/inspectValue.ts
---

# Logger

Exported by `nightingale-logger`, `nightingale` and `nightingale-unit-testing`. See [Loggers and levels](../guide/loggers.md) for usage.

```ts
import { Logger } from "nightingale-logger";

const logger = new Logger("app:mail", "Mail");

logger.key; // "app:mail"
logger.displayName; // "Mail"
```

## Log methods

They take `(messageOrError, metadata?, metadataStyles?)`, where `metadataStyles` maps metadata keys to a list of [styles](./nightingale.md#styles).

| Method                   | Level      | Style               |
| ------------------------ | ---------- | ------------------- |
| `trace`                  | `TRACE`    |                     |
| `debug`                  | `DEBUG`    |                     |
| `debugSuccess`           | `DEBUG`    | `✔`, green          |
| `debugFail`              | `DEBUG`    | `✖`, red            |
| `info`                   | `INFO`     |                     |
| `infoSuccess`, `success` | `INFO`     | `✔`, green and bold |
| `infoFail`, `fail`       | `INFO`     | `✖`, red and bold   |
| `notice`                 | `NOTICE`   |                     |
| `warn`                   | `WARN`     |                     |
| `error`                  | `ERROR`    |                     |
| `critical`               | `CRITICAL` |                     |
| `fatal`, `alert`         | `FATAL`    |                     |

`infoSuccess`, `success` and `debugSuccess` take a string only, not an `Error`.

### log

`log(messageOrError, metadata?, level = Level.INFO, options?)` is the method behind the others. `options` has the type `Options`: `symbol`, `styles` and `metadataStyles`.

```ts
import { Level, Logger } from "nightingale-logger";

const logger = new Logger("app");

logger.log("deployed", { version: "1.2.0" }, Level.NOTICE, {
  symbol: "★",
  styles: ["cyan", "bold"],
  metadataStyles: { version: ["bold"] },
});
```

### addRecord

`addRecord(record)` sends a complete `LogRecord` to the processors and handlers of the logger. Use it to forward records that come from elsewhere.

## Children and context

| Method                        | Effect                                                             |
| ----------------------------- | ------------------------------------------------------------------ |
| `child(suffix, displayName?)` | new `Logger` with the key `<key>:<suffix>`, without context        |
| `context(context)`            | new `Logger` with the same key and this context                    |
| `setContext(context)`         | replaces the context of this logger                                |
| `extendsContext(context)`     | adds to the context object of this logger, throws if there is none |
| `getContextObject()`          | the context, or `undefined`                                        |

## Timing

| Method                                                                         | Effect                                                        |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `time(message?, metadata?, metadataStyles?, level = DEBUG)`                    | logs `message` if there is one, returns the current timestamp |
| `infoTime(message?, metadata?, metadataStyles?)`                               | the same at `INFO`                                            |
| `timeEnd(start, message, metadata?, metadataStyles?, level = DEBUG, options?)` | logs `message` with the metadata `readableTime` and `timeMs`  |
| `infoTimeEnd(start, message, metadata?, metadataStyles?)`                      | the same at `INFO`                                            |
| `infoSuccessTimeEnd(start, message, metadata?, metadataStyles?)`               | the same, with the style of `success`                         |

## Tracing and inspection

| Method                                                | Effect                                                                       |
| ----------------------------------------------------- | ---------------------------------------------------------------------------- |
| `enter(fn, metadata?, metadataStyles?)`               | logs `enter` at `TRACE` with the metadata `functionName`                     |
| `exit(fn, metadata?, metadataStyles?)`                | logs `exit` at `TRACE` with the metadata `functionName`                      |
| `wrap(fn, metadata?, metadataStyles?, callback)`      | `enter`, runs the synchronous callback, `exit`                               |
| `inspectValue(value, metadata?, metadataStyles?)`     | logs `util.inspect(value)` at `DEBUG`. Node.js only, throws elsewhere        |
| `inspectVar(name, value, metadata?, metadataStyles?)` | logs `name = util.inspect(value)` at `DEBUG`. Node.js only, throws elsewhere |

## Types

`nightingale-logger` exports these types, and `Level`. The types of records and handlers are in [`nightingale-types`](./levels-and-types.md#nightingale-types).

| Type                           | Description                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------ |
| `Config`                       | an entry of [`configure`](./nightingale.md#configure)                          |
| `ComputedConfigForKey`         | `{ handlers, processors }`, what applies to a key                              |
| `Options`                      | the last argument of `log` and `timeEnd`: `symbol`, `styles`, `metadataStyles` |
| `ExtendedTimeMetadata`         | metadata added by `timeEnd`: `readableTime`, `timeMs`                          |
| `ExtendedFunctionNameMetadata` | metadata added by `enter` and `exit`: `functionName`                           |

A subclass can override the protected method `getHandlersAndProcessors(level)` to use its own handlers in place of the global configuration. It receives the level of the record and must do the filtering:

```ts
import { Level, Logger } from "nightingale-logger";
import type { ComputedConfigForKey } from "nightingale-logger";
import type { Handler } from "nightingale-types";

export class IsolatedLogger extends Logger {
  private readonly handler: Handler = {
    minLevel: Level.INFO,
    handle: (record) => {
      console.log(record.message);
    },
  };

  protected override getHandlersAndProcessors(
    level: Level,
  ): ComputedConfigForKey {
    return {
      handlers: level >= this.handler.minLevel ? [this.handler] : [],
      processors: [],
    };
  }
}
```
