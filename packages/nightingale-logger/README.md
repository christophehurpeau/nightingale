<h1 align="center">
  nightingale-logger
</h1>

<p align="center">
  Logger for browser and node
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale-logger"><img src="https://img.shields.io/npm/v/nightingale-logger.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale-logger"><img src="https://img.shields.io/npm/dw/nightingale-logger.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale-logger"><img src="https://img.shields.io/node/v/nightingale-logger.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale-logger"><img src="https://img.shields.io/npm/types/nightingale-logger.svg?style=flat-square" alt="types"></a>
  <a href="https://codecov.io/gh/christophehurpeau/nightingale"><img src="https://img.shields.io/codecov/c/github/christophehurpeau/nightingale/main.svg?style=flat-square"></a>
</p>

## Install

```sh
npm install nightingale-logger
```

## Usage

```ts
import { Logger } from "nightingale-logger";

const logger = new Logger("mylib");

logger.info("cache warmed", { entries: 120 });
```

Nothing is printed until the application configures a handler with [nightingale](https://npmjs.org/package/nightingale).

## Documentation

[Loggers and levels](https://christophehurpeau.github.io/nightingale/guide/loggers.html) and [Logger reference](https://christophehurpeau.github.io/nightingale/reference/logger.html)
