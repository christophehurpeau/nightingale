---
title: Configuration
description: Route logger keys to handlers with configure and addConfig, and enrich records with processors.
sources:
  - packages/nightingale/src/config.ts
  - packages/nightingale-logger/src/index.ts
  - packages/nightingale-app-console/src/index.ts
  - packages/nightingale-types/src/index.ts
---

# Configuration

`configure` takes a list of entries. Each one says which loggers it applies to and what to do with their records.

```ts
import { ConsoleHandler, Level, Logger, configure } from "nightingale";

configure([
  // the server logs everything, and nothing below applies to it
  {
    key: "app:server",
    handlers: [new ConsoleHandler(Level.ALL)],
    stop: true,
  },
  // the rest of the application
  {
    pattern: /^app(:|$)/,
    handlers: [new ConsoleHandler(Level.INFO)],
    stop: true,
  },
  // libraries
  { handlers: [new ConsoleHandler(Level.WARN)] },
]);

new Logger("app:server").debug("displayed");
new Logger("app:controllers").debug("not displayed");
new Logger("mylib").info("not displayed");
```

## Matching rules

| Field     | Applies to                                 |
| --------- | ------------------------------------------ |
| `key`     | this exact key, not its children           |
| `keys`    | these exact keys                           |
| `pattern` | the keys that match the regular expression |
| none      | all loggers                                |

`key`, `keys` and `pattern` are exclusive, like `handler` and `handlers`, and `processor` and `processors`. Mixing them throws. To include children, use a pattern such as `/^app(:|$)/`.

Entries are read in order and **their handlers add up**. When two matching entries log to the console, the record is printed twice. `stop: true` ignores the entries after a match, and is what separates "the application" from "everything else".

Handlers run in order. A handler that returns `false` prevents the next ones from receiving the record.

## Add a configuration

`configure` replaces the whole configuration, and prints a warning when there was one. To complete an existing setup, use `addConfig`:

```ts
import { Level, addConfig } from "nightingale";
import type { Handler } from "nightingale-types";

declare const reportHandler: Handler;

addConfig({ handlers: [reportHandler] }, true);
```

The second argument puts the entry first instead of last. Pass `true` for a handler that must see all records: after an entry with `stop: true`, as in `nightingale-app-console` and `nightingale-app-react-native`, a last entry never receives the application logs.

The configuration is global (`globalThis`): several copies of the packages in one process share it. It can change at any time, and the next log call uses it.

## Processors

A processor receives each record before the handlers, with the context of the logger, and can add to it:

```ts
import { ConsoleHandler, Level, configure } from "nightingale";
import type { LogRecord, Metadata } from "nightingale-types";

function addRequestId<T extends Metadata>(
  record: LogRecord<T>,
  context?: Record<string, unknown>,
): void {
  if (context?.requestId) {
    record.extra = { ...record.extra, requestId: context.requestId };
  }
}

configure([
  { processors: [addRequestId] },
  { handlers: [new ConsoleHandler(Level.INFO)] },
]);
```

Processors change `record.extra`, which every formatter prints. All the processors of the matching entries run, even when they come after the entry that has the handlers. They do not run when no handler takes the record. The return value is ignored: a processor cannot filter.

`nightingale-web-processor` adds the information of an HTTP request: see [Web requests](./integrations.md#web-requests).
