<h1 align="center">
  nightingale-slack
</h1>

<p align="center">
  Slack handler for nightingale
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale-slack"><img src="https://img.shields.io/npm/v/nightingale-slack.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale-slack"><img src="https://img.shields.io/npm/dw/nightingale-slack.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale-slack"><img src="https://img.shields.io/node/v/nightingale-slack.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale-slack"><img src="https://img.shields.io/npm/types/nightingale-slack.svg?style=flat-square" alt="types"></a>
  <a href="https://codecov.io/gh/christophehurpeau/nightingale"><img src="https://img.shields.io/codecov/c/github/christophehurpeau/nightingale/main.svg?style=flat-square"></a>
</p>

## Install

```sh
npm install nightingale nightingale-slack
```

## Usage

```ts
import { Level, configure } from "nightingale";
import { SlackHandler } from "nightingale-slack";

declare const webhookUrl: string;

configure([{ handlers: [new SlackHandler({ webhookUrl }, Level.ERROR)] }]);
```

## Documentation

[Slack](https://christophehurpeau.github.io/nightingale/guide/integrations.html#slack)
