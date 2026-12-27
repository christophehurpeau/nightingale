<h1 align="center">
  nightingale-web-processor
</h1>

<p align="center">
  Nightingale web processor
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale-web-processor"><img src="https://img.shields.io/npm/v/nightingale-web-processor.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale-web-processor"><img src="https://img.shields.io/npm/dw/nightingale-web-processor.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale-web-processor"><img src="https://img.shields.io/node/v/nightingale-web-processor.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale-web-processor"><img src="https://img.shields.io/npm/types/nightingale-web-processor.svg?style=flat-square" alt="types"></a>
</p>

## Install

```sh
npm install nightingale nightingale-web-processor
```

## Usage

```ts
import { createServer } from "node:http";
import { ConsoleHandler, Level, Logger, configure } from "nightingale";
import webProcessor from "nightingale-web-processor";

configure([
  { processors: [webProcessor], handlers: [new ConsoleHandler(Level.INFO)] },
]);

const appLogger = new Logger("app");

createServer((request, response) => {
  appLogger.context({ request }).info("request received");
  response.end("ok");
}).listen(3000);
```

## Documentation

[Web requests](https://christophehurpeau.github.io/nightingale/guide/integrations.html#web-requests)
