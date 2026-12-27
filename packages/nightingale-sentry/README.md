<h1 align="center">
  nightingale-sentry
</h1>

<p align="center">
  Sentry handler for nightingale
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale-sentry"><img src="https://img.shields.io/npm/v/nightingale-sentry.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale-sentry"><img src="https://img.shields.io/npm/dw/nightingale-sentry.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale-sentry"><img src="https://img.shields.io/node/v/nightingale-sentry.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale-sentry"><img src="https://img.shields.io/npm/types/nightingale-sentry.svg?style=flat-square" alt="types"></a>
</p>

## Install

```sh
npm install nightingale nightingale-sentry @sentry/node
```

## Usage

```ts
import * as Sentry from "@sentry/node";
import { Level, Logger, configure } from "nightingale";
import { SentryHandler } from "nightingale-sentry";

Sentry.init({ dsn: process.env.SENTRY_DSN });

configure([{ handlers: [new SentryHandler(Sentry, Level.ERROR)] }]);

new Logger("app").error(new Error("connection lost"));
```

## Documentation

[Error reporting and Sentry](https://christophehurpeau.github.io/nightingale/guide/errors.html#sentry): other SDKs, what is sent, breadcrumbs, user and tags.
