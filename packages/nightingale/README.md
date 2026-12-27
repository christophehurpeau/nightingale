<h1 align="center">
  nightingale
</h1>

<p align="center">
  Logger for browser and node
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale"><img src="https://img.shields.io/npm/v/nightingale.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale"><img src="https://img.shields.io/npm/dw/nightingale.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale"><img src="https://img.shields.io/node/v/nightingale.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale"><img src="https://img.shields.io/npm/types/nightingale.svg?style=flat-square" alt="types"></a>
  <a href="https://codecov.io/gh/christophehurpeau/nightingale"><img src="https://img.shields.io/codecov/c/github/christophehurpeau/nightingale/main.svg?style=flat-square"></a>
</p>

## Install

```sh
npm install nightingale
```

## Usage

```ts
import { ConsoleHandler, Level, Logger, configure } from "nightingale";

configure([{ handlers: [new ConsoleHandler(Level.INFO)] }]);

const logger = new Logger("app");

logger.info("server started", { port: 3000 });
logger.error(new Error("connection lost"));
```

In a library, depend on [nightingale-logger](https://npmjs.org/package/nightingale-logger) only: the application configures the handlers.

## Documentation

[Documentation of nightingale](https://christophehurpeau.github.io/nightingale/), with [getting started](https://christophehurpeau.github.io/nightingale/guide/getting-started.html), [configuration](https://christophehurpeau.github.io/nightingale/guide/configuration.html) and the [Logger reference](https://christophehurpeau.github.io/nightingale/reference/logger.html).
