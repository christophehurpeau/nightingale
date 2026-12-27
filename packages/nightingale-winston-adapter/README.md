<h1 align="center">
  nightingale-winston-adapter
</h1>

<p align="center">
  Winston adapter handler for nightingale
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale-winston-adapter"><img src="https://img.shields.io/npm/v/nightingale-winston-adapter.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale-winston-adapter"><img src="https://img.shields.io/npm/dw/nightingale-winston-adapter.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale-winston-adapter"><img src="https://img.shields.io/node/v/nightingale-winston-adapter.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale-winston-adapter"><img src="https://img.shields.io/npm/types/nightingale-winston-adapter.svg?style=flat-square" alt="types"></a>
</p>

## Install

```sh
npm install nightingale nightingale-winston-adapter
```

## Usage

```ts
import { Level, configure } from "nightingale";
import { WinstonAdapterHandler } from "nightingale-winston-adapter";
import type { WinstonTransportType } from "nightingale-winston-adapter";

// a transport with the winston 2 signature
declare const transport: WinstonTransportType;

configure([{ handlers: [new WinstonAdapterHandler(transport, Level.INFO)] }]);
```

## Documentation

[Winston transports](https://christophehurpeau.github.io/nightingale/guide/integrations.html#winston-transports)
