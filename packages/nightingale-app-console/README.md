<h1 align="center">
  nightingale-app-console
</h1>

<p align="center">
  nightingale default config and logger for app
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale-app-console"><img src="https://img.shields.io/npm/v/nightingale-app-console.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale-app-console"><img src="https://img.shields.io/npm/dw/nightingale-app-console.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale-app-console"><img src="https://img.shields.io/node/v/nightingale-app-console.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale-app-console"><img src="https://img.shields.io/npm/types/nightingale-app-console.svg?style=flat-square" alt="types"></a>
</p>

## Install

```sh
npm install nightingale-app-console
```

## Usage

```ts
import { appLogger } from "nightingale-app-console";

appLogger.info("hello");

const logger = appLogger.child("services:mail");
logger.debug("started");
```

## Documentation

[Default setup and levels](https://christophehurpeau.github.io/nightingale/guide/getting-started.html#with-the-default-setup)
