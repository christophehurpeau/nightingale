---
title: nightingale
description: Everything exported by the nightingale package, with configuration, handlers, formatters and styles.
sources:
  - packages/nightingale/src/index.ts
  - packages/nightingale/src/config.ts
  - packages/nightingale/src/debug/debug.ts
  - packages/nightingale/src/handlers/ConsoleHandler.ts
  - packages/nightingale/src/handlers/ConsoleCLIHandler.ts
  - packages/nightingale/src/handlers/BrowserConsoleHandler.ts
  - packages/nightingale/src/handlers/StringHandler.ts
  - packages/nightingale/src/loggers/LoggerCLI.ts
  - packages/nightingale/src/formatters/ANSIFormatter.ts
  - packages/nightingale/src/formatter-utils/index.ts
  - packages/nightingale/src/formatter-utils/formatObject.ts
  - packages/nightingale/src/formatter-utils/formatRecordToString.ts
  - packages/nightingale/src/formatter-utils/formatStyles.ts
  - packages/nightingale/src/formatter-utils/levelToStyles.ts
  - packages/nightingale/src/formatter-utils/levelToSymbol.ts
  - packages/nightingale/src/formatter-utils/styleToHtmlStyle.ts
  - packages/nightingale/src/formatter-utils/styleToHexColor.ts
  - packages/nightingale/src/outputs/consoleOutput.ts
  - packages/nightingale/src/outputs/consoleOutput.target-node.ts
---

# nightingale

Also exports [`Logger`](./logger.md) and [`Level`](./levels-and-types.md#level), with `levels` as an alias of `Level`.

## Configuration

### configure

`configure(config: Config[]): void` replaces the configuration of all loggers. It prints a warning when there was already one.

| Field of `Config`         | Description                                              |
| ------------------------- | -------------------------------------------------------- |
| `key`, `keys`, `pattern`  | loggers concerned, all by default. Only one of the three |
| `handler`, `handlers`     | handlers to add. Only one of the two                     |
| `processor`, `processors` | processors to add. Only one of the two                   |
| `stop`                    | ignore the following entries for these loggers           |

### addConfig

`addConfig(config: Config, unshift = false): void` adds an entry at the end, or at the start with `true`.

### listenUnhandledErrors

`listenUnhandledErrors(logger?: Logger): void` logs `uncaughtException` and `unhandledRejection` as `error`. Node.js only. [The process no longer exits](../guide/errors.md#unhandled-errors) on them.

## Handlers

| Constructor                                     | Options                                                                                                               |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `new ConsoleHandler(minLevel, options?)`        | `formatter`: the `format` function of a formatter. `output`: function called with the formatted record and the record |
| `new BrowserConsoleHandler(minLevel, options?)` | `theme`: `"light"` or `"dark"`                                                                                        |
| `new ConsoleCLIHandler(minLevel, options?)`     | `json`, `noColor`                                                                                                     |
| `new StringHandler(minLevel)`                   | none. The text is in the property `string`                                                                            |

`ConsoleHandler` accepts `theme` for compatibility with `BrowserConsoleHandler` and ignores it.

### LoggerCLI

`new LoggerCLI(key, options?)`, with the options `displayName`, `processors`, `json` and `noColor`. See [Command line tools](../guide/cli.md).

### consoleOutput

`consoleOutput(param, record)` writes a formatted record: on Node.js, the first item of `param` to `stdout`, or `stderr` from the level `ERROR`. Elsewhere, all the items with `console.log` or `console.error`.

```ts
import { JSONFormatter, consoleOutput } from "nightingale";
import type { Handler } from "nightingale-types";

export const jsonHandler: Handler = {
  minLevel: 0,
  handle: (record) => {
    consoleOutput(JSONFormatter.format(record), record);
  },
};
```

### createFindDebugLevel

`createFindDebugLevel(debugValue?)` takes a [debug value](../guide/debug.md#values), a `RegExp` or a list of names, and returns `(minLevel, key) => Level`.

## Formatters

`RawFormatter`, `ANSIFormatter`, `MarkdownFormatter`, `HTMLFormatter` and `JSONFormatter` are objects of type `NightingaleFormatter`, compared in [Handlers and formatters](../guide/handlers.md#change-the-format). `BrowserConsoleFormatter` is a class: `new BrowserConsoleFormatter(theme = "light")`.

```ts
import { Level, RawFormatter } from "nightingale";

const [text] = RawFormatter.format({
  key: "app",
  level: Level.INFO,
  datetime: new Date(),
  message: "hello",
  metadata: { port: 3000 },
});
// app 10:57:49 → hello { port: 3_000 }
console.log(text);
```

### formatRecordToString

`formatRecordToString(record, style)` returns `[text]`: display name or key, local time, symbol, message, metadata, extra and context. `style(styles, value)` returns the styled value.

### formatObject

`formatObject(object, style?, objectStyles?, options?)` formats an object like the metadata of a record. An empty object gives an empty string.

```ts
import { formatObject } from "nightingale";

formatObject({ total: 1234567, tags: new Set(["a"]) });
// { total: 1_234_567, tags: Set [ "a" ] }
```

`options.padding` (two spaces by default) indents the lines, when a value contains a line break or more than 80 characters. `options.maxDepth` (10 by default) limits the nesting: each nested level counts for two, and what is deeper becomes `{Object...}` or `[Array...]`.

## Styles

A style is one of these names. A value can have several, as in `["red", "bold"]`.

- Colors: `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white`, `gray`, `dim`, `orange`
- Backgrounds: `bgBlack`, `bgRed`, `bgGreen`, `bgYellow`, `bgBlue`, `bgMagenta`, `bgCyan`, `bgWhite`
- Text: `bold`, `underline`
- Not in a terminal, where they throw: `italic`, `inverse`, `strikethrough`

| Export                       | Description                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| `formatStyles`               | styles by type of value. [Can be changed](../guide/handlers.md#change-the-colors-of-values) |
| `levelToStyles`              | styles of the message by level                                                              |
| `levelToSymbol`              | symbol before the message by level                                                          |
| `styleToHtmlStyleThemeLight` | CSS to `open` and `close` each style, for a light background                                |
| `styleToHtmlStyleThemeDark`  | the same for a dark background                                                              |
| `StyleToHtmlStyle`           | type of the two themes                                                                      |
| `styleToHexColor`            | hexadecimal value of `orange`, without `#`                                                  |
