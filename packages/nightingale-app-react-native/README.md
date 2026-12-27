<h1 align="center">
  nightingale-app-react-native
</h1>

<p align="center">
  React Native and Expo logger for application
</p>

<p align="center">
  <a href="https://npmjs.org/package/nightingale-app-react-native"><img src="https://img.shields.io/npm/v/nightingale-app-react-native.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/nightingale-app-react-native"><img src="https://img.shields.io/npm/dw/nightingale-app-react-native.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/nightingale-app-react-native"><img src="https://img.shields.io/node/v/nightingale-app-react-native.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/nightingale-app-react-native"><img src="https://img.shields.io/npm/types/nightingale-app-react-native.svg?style=flat-square" alt="types"></a>
</p>

## Install

```sh
npm install nightingale-app-react-native
```

## Usage

```ts
import { appLogger } from "nightingale-app-react-native";

appLogger.info("hello");

const logger = appLogger.child("services:mail");
logger.debug("started");
```

## Documentation

[React Native and Expo](https://christophehurpeau.github.io/nightingale/guide/react-native.html)
