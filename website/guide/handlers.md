---
title: Handlers and formatters
description: Choose a handler, change its format and write your own handler or formatter.
sources:
  - packages/nightingale/src/handlers/ConsoleHandler.ts
  - packages/nightingale/src/handlers/ConsoleCLIHandler.ts
  - packages/nightingale/src/handlers/BrowserConsoleHandler.ts
  - packages/nightingale/src/handlers/StringHandler.ts
  - packages/nightingale/src/handlers/defaultFormatter.target-node.ts
  - packages/nightingale/src/formatters/RawFormatter.ts
  - packages/nightingale/src/formatters/ANSIFormatter.ts
  - packages/nightingale/src/formatters/JSONFormatter.ts
  - packages/nightingale/src/formatters/HTMLFormatter.ts
  - packages/nightingale/src/formatters/MarkdownFormatter.ts
  - packages/nightingale/src/formatters/BrowserConsoleFormatter.ts
  - packages/nightingale/src/formatter-utils/formatRecordToString.ts
  - packages/nightingale/src/formatter-utils/formatStyles.ts
  - packages/nightingale/src/outputs/consoleOutput.target-node.ts
---

# Handlers and formatters

A handler receives records from its minimum level and does something with them. A formatter turns a record into text.

## Handlers

| Handler                                                         | Package                        | Output                                     |
| --------------------------------------------------------------- | ------------------------------ | ------------------------------------------ |
| `ConsoleHandler`                                                | `nightingale`                  | `stdout` and `stderr`: ANSI colors or JSON |
| [`BrowserConsoleHandler`](./browser.md)                         | `nightingale`                  | browser console, with colors               |
| [`ConsoleCLIHandler`](./cli.md)                                 | `nightingale`                  | console of a command line tool             |
| [`StringHandler`](./testing.md)                                 | `nightingale`                  | a string, for tests                        |
| [`ReactNativeConsoleHandler`](./react-native.md)                | `nightingale-app-react-native` | React Native console                       |
| [`SentryHandler`](./errors.md#sentry)                           | `nightingale-sentry`           | Sentry                                     |
| [`SlackHandler`](./integrations.md#slack)                       | `nightingale-slack`            | a Slack webhook                            |
| [`WinstonAdapterHandler`](./integrations.md#winston-transports) | `nightingale-winston-adapter`  | a winston transport                        |

They take the minimum level in their constructor.

## Change the format

```ts
import { ConsoleHandler, JSONFormatter, Level, configure } from "nightingale";

configure([
  {
    handlers: [
      new ConsoleHandler(Level.INFO, { formatter: JSONFormatter.format }),
    ],
  },
]);
```

| Formatter                 | Result                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------- |
| `RawFormatter`            | text without style                                                                 |
| `ANSIFormatter`           | text with ANSI colors                                                              |
| `MarkdownFormatter`       | text with Slack style marks: `*bold*`, `_italic_`, `~strikethrough~`               |
| `HTMLFormatter`           | text with `<span style="...">`                                                     |
| `JSONFormatter`           | JSON with `key`, `level` (a number), `datetime`, `message`, `metadata` and `extra` |
| `BrowserConsoleFormatter` | arguments of `console.log`, with `%c` marks                                        |

- `HTMLFormatter` does not escape the message or the values. Escape them before showing the result in a page.
- `JSONFormatter` leaves out the context, writes an `Error` as its message and stack, a `bigint` as a string and a circular reference as `"[Circular]"`.
- `ANSIFormatter` and `HTMLFormatter` throw on a style they do not know. `italic` and `strikethrough` are unknown to `ANSIFormatter`.

`format(record)` returns an array whose first item is the text. Only `BrowserConsoleFormatter` adds items.

## Change the colors of values

`formatStyles` maps a type of value to its styles, for all text formatters. Change it when the application starts:

```ts
import { formatStyles } from "nightingale";

formatStyles.bigint = ["green", "bold"];
formatStyles.number = ["green"];
```

## Write a handler

```ts
import { JSONFormatter, Level, configure } from "nightingale";
import type { Handler, LogRecord, Metadata } from "nightingale-types";

class HttpHandler implements Handler {
  readonly minLevel: Level;

  constructor(minLevel: Level) {
    this.minLevel = minLevel;
  }

  handle<T extends Metadata>(record: LogRecord<T>): void {
    fetch("https://logs.example.com", {
      method: "POST",
      body: JSONFormatter.format(record)[0],
    }).catch((error: unknown) => {
      console.error(error);
    });
  }
}

configure([{ handlers: [new HttpHandler(Level.ERROR)] }]);
```

- A record below `minLevel` never reaches the handler. Add `isHandling(level, key)` to filter further.
- `handle` is synchronous. An error it throws goes through the log call to the code that logs, so catch errors.
- Return `false` to stop the handlers that follow.
- To log to a file, write a handler with `RawFormatter` or `JSONFormatter`.

## Write a formatter

`formatRecordToString` builds the usual line and calls your function for each part that has a style:

```ts
import { ConsoleHandler, Level, formatRecordToString } from "nightingale";
import type { NightingaleFormatter } from "nightingale";

const upperCaseFormatter: NightingaleFormatter = {
  format: (record) =>
    formatRecordToString(record, (styles, value) =>
      styles?.includes("bold") ? value.toUpperCase() : value,
    ),
};

export const handler = new ConsoleHandler(Level.INFO, {
  formatter: upperCaseFormatter.format,
});
```
