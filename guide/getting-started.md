> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/nightingale/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/nightingale/llms-full.txt.

# Getting started

The packages are ESM only. On Node.js they need `^24.24.0 || >=26.15.0`.

| You write | Install |
| - | - |
| an application, with your own setup | `nightingale` |
| an application, with defaults | `nightingale-app-console` |
| a React Native or Expo application | [`nightingale-app-react-native`](https://christophehurpeau.github.io/nightingale/guide/react-native.md) |
| a library | `nightingale-logger` |

## In an application

Put the configuration in its own module:

```ts
// configure-logger.ts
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

Import it first in the entry point, before any module that logs while loading:

```js
import "./configure-logger.ts";
import "./server.ts";
```

A `Logger` can be created before `configure()` runs: handlers are looked up at each log call. A record logged before is lost, except above `ERROR`, where `[nightingale] no logger for > error level.` is printed with its key and message.

See [Configuration](https://christophehurpeau.github.io/nightingale/guide/configuration.md) for the matching rules.

### Output on Node.js

`ConsoleHandler` prints colored text when `stdout` is a terminal and one JSON object per line otherwise. Set `NIGHTINGALE_CONSOLE_FORMATTER=ansi` to keep the text format, for example in CI. Records of level `ERROR` and above go to `stderr`, the others to `stdout`.

The JSON output does not contain the [context](https://christophehurpeau.github.io/nightingale/guide/loggers.md#context). It cannot represent a `bigint` or a circular reference: the log call then throws a `TypeError`.

## With the default setup

`nightingale-app-console` configures the console for Node.js and browsers, and exports a logger with the key `app`:

```sh
npm install nightingale-app-console
```

```ts
import { appLogger } from "nightingale-app-console";

appLogger.info("hello");

const logger = appLogger.child("services:mail");
logger.debug("started");
```

| Loggers | Minimum level | Environment variable |
| - | - | - |
| `app` and its children | `DEBUG`, or `INFO` when `NODE_ENV=production` | `NIGHTINGALE_APP_MIN_LEVEL` |
| all others | `INFO` | `NIGHTINGALE_LIB_MIN_LEVEL` |

The variables take the [number of a level](https://christophehurpeau.github.io/nightingale/guide/loggers.md#levels), not its name. A value that is not a number silences the loggers.

```sh
NIGHTINGALE_APP_MIN_LEVEL=0 node .
```

On Node.js, importing the package also sets `Error.stackTraceLimit` to `Infinity` and calls `listenUnhandledErrors(appLogger)`: **an uncaught exception is logged and the process continues**. See [Unhandled errors](https://christophehurpeau.github.io/nightingale/guide/errors.md#unhandled-errors).

Import `appLogger` (or its alias `logger`) and use it. The package is marked as free of side effects, so a bundler drops the default setup when you write only `import "nightingale-app-console"` or import only `addConfig`.

To add a handler to this setup, use [`addConfig`](https://christophehurpeau.github.io/nightingale/guide/configuration.md#add-a-configuration).

## In a library

Depend on `nightingale-logger` only, and leave the configuration to the application:

```sh
npm install nightingale-logger
```

```ts
import { Logger } from "nightingale-logger";

const logger = new Logger("mylib");

logger.info("cache warmed", { entries: 120 });
```

Use the package name as the key, so that the application can target it. Nothing is printed until the application configures a handler.
