---
title: Browser
description: Log to the browser console with colors, choose the theme and set up the bundler.
sources:
  - packages/nightingale/src/handlers/BrowserConsoleHandler.ts
  - packages/nightingale/src/handlers/ConsoleHandler.ts
  - packages/nightingale/src/handlers/ConsoleCLIHandler.ts
  - packages/nightingale/src/config.ts
  - packages/nightingale-app-console/src/index.ts
  - packages/nightingale-logger/src/inspectValue.ts
---

# Browser

```ts
import { BrowserConsoleHandler, Level, Logger, configure } from "nightingale";

configure([{ handlers: [new BrowserConsoleHandler(Level.INFO)] }]);

const logger = new Logger("app");
logger.info("page loaded");
```

![Browser console with nightingale logs](https://static.hurpeau.com/images/npm/nightingale/log_in_firefox.png)

[`nightingale-app-console`](./getting-started.md#with-the-default-setup) does this setup for you and uses `ConsoleHandler` on Node.js, which suits code that runs on both sides.

Records of level `ERROR` and above use `console.error`, the others `console.log`.

## Bundler

The packages read `process.env.NODE_ENV`, and `nightingale` also reads `process.env.DEBUG` when it is loaded. `nightingale-app-console` reads `process.env.NIGHTINGALE_APP_MIN_LEVEL` and `process.env.NIGHTINGALE_LIB_MIN_LEVEL`. The bundler must replace them, otherwise the page fails with `process is not defined`.

`vite build` replaces them. The Vite dev server replaces only `NODE_ENV` in dependencies, so define the others:

```js
// vite.config.js
export default {
  define: {
    "process.env.DEBUG": "undefined",
    // only with nightingale-app-console
    "process.env.NIGHTINGALE_APP_MIN_LEVEL": "undefined",
    "process.env.NIGHTINGALE_LIB_MIN_LEVEL": "undefined",
  },
};
```

With webpack, use `DefinePlugin` for the same names.

## Dark theme

The colors are made for a light console. For a dark one, set the theme in the handler:

```ts
import { BrowserConsoleHandler, Level, configure } from "nightingale";

configure([
  { handlers: [new BrowserConsoleHandler(Level.INFO, { theme: "dark" })] },
]);
```

Without the option, the handler reads `localStorage` when it is created:

```js
localStorage.setItem("NIGHTINGALE_THEME", "dark");
```

## Limits

- `logger.inspectValue()` and `logger.inspectVar()` throw outside Node.js.
- `listenUnhandledErrors()` uses `process.on` and works only on Node.js.

To show debug logs without a new build, see [Debug filtering](./debug.md).
