<h1 align="center">
  nightingale-unit-testing
</h1>

<p align="center">
  nightingale default config for unit testing
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale-unit-testing"><img src="https://img.shields.io/npm/v/nightingale-unit-testing.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale-unit-testing"><img src="https://img.shields.io/npm/dw/nightingale-unit-testing.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale-unit-testing"><img src="https://img.shields.io/node/v/nightingale-unit-testing.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale-unit-testing"><img src="https://img.shields.io/npm/types/nightingale-unit-testing.svg?style=flat-square" alt="types"></a>
</p>

## Install

```sh
npm install --save-dev nightingale-unit-testing
```

## Usage

```ts
// in the setup file of the test runner
import "nightingale-unit-testing";
```

```ts
// in a test
import { testLogger } from "nightingale-unit-testing";

testLogger.inspectValue({ hello: "world" });
```

## Documentation

[Tests](https://christophehurpeau.github.io/nightingale/guide/testing.html): choose the levels, assert on logs.
