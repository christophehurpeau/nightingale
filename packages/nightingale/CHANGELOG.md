# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [19.0.1](https://github.com/christophehurpeau/nightingale/compare/v19.0.0...v19.0.1) (2026-12-27)

### Bug Fixes

* declare the side effects of the packages that configure logging ([#1435](https://github.com/christophehurpeau/nightingale/issues/1435))
* ignore the invalid level variables, and read them without process ([#1444](https://github.com/christophehurpeau/nightingale/issues/1444))
* **nightingale-logger:** do not change the metadata passed ([#1440](https://github.com/christophehurpeau/nightingale/issues/1440))
* **nightingale:** apply DEBUG to ConsoleHandler ([#1433](https://github.com/christophehurpeau/nightingale/issues/1433))
* **nightingale:** close the group of LoggerCLI when the function throws ([#1442](https://github.com/christophehurpeau/nightingale/issues/1442))
* **nightingale:** do not match other keys with the same start in debug values ([#1438](https://github.com/christophehurpeau/nightingale/issues/1438))
* **nightingale:** escape the text of the record in HTMLFormatter ([#1436](https://github.com/christophehurpeau/nightingale/issues/1436))
* **nightingale:** format bigint and circular metadata in JSONFormatter ([#1434](https://github.com/christophehurpeau/nightingale/issues/1434))
* **nightingale:** never fail on the DEBUG variable ([#1439](https://github.com/christophehurpeau/nightingale/issues/1439))

Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types


## [19.0.0](https://github.com/christophehurpeau/nightingale/compare/v18.3.0...v19.0.0) (2026-12-25)

### ⚠ BREAKING CHANGES

* **deps:** drop Node 22, engines.node is now ^24.24.0 || >=26.15.0

### Miscellaneous Chores

* **deps:** update @pob/root to 30.0.0 ([#1427](https://github.com/christophehurpeau/nightingale/issues/1427))

Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types


## [18.3.0](https://github.com/christophehurpeau/nightingale/compare/v18.2.0...v18.3.0) (2026-12-20)

### Features

* **deps:** update dependency ansi-styles to v7 ([#1352](https://github.com/christophehurpeau/nightingale/issues/1352))

### Bug Fixes

* add explicit extensions to type-only relative imports ([#1384](https://github.com/christophehurpeau/nightingale/issues/1384))

Version bump for dependency: nightingale-logger


## [18.2.0](https://github.com/christophehurpeau/nightingale/compare/v18.1.0...v18.2.0) (2026-06-12)

### Features

* update nightingale-app-react-native package and deprecate nightingale-react-native-console

### Bug Fixes

* cleanup LoggerCLIString
* **deps:** update dependency @types/node to >=22.19.1 ([#1280](https://github.com/christophehurpeau/nightingale/issues/1280))
* **deps:** update dependency @types/node to v24.10.4 ([#1269](https://github.com/christophehurpeau/nightingale/issues/1269))

Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types


## [18.1.0](https://github.com/christophehurpeau/nightingale/compare/v18.0.0...v18.1.0) (2025-11-18)

### Features

* **deps:** update dependency @types/node to v22.19.1 ([#1277](https://github.com/christophehurpeau/nightingale/issues/1277))
* use JSONCLIFormatter

Version bump for dependency: nightingale-logger


## [18.0.0](https://github.com/christophehurpeau/nightingale/compare/v17.0.1...v18.0.0) (2025-11-15)

### ⚠ BREAKING CHANGES

* drop node 20

### Features

* update dependencies

### Bug Fixes

* **deps:** update dependency ansi-styles to ^6.2.3 ([#1272](https://github.com/christophehurpeau/nightingale/issues/1272))

Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types


## [17.0.1](https://github.com/christophehurpeau/nightingale/compare/v17.0.0...v17.0.1) (2025-10-22)

### Bug Fixes

* move getDebugString to web only file ([621066e](https://github.com/christophehurpeau/nightingale/commit/621066ed0ee7e287fd78eba652809e1c8159594c))

## [17.0.0](https://github.com/christophehurpeau/nightingale/compare/v16.2.0...v17.0.0) (2025-10-20)

### ⚠ BREAKING CHANGES

* harmonize formatter return type

### Features

* add export for react-native ([4098304](https://github.com/christophehurpeau/nightingale/commit/4098304ff9b6665930b7316fe05e0baf0b2e3fe5))
* add LoggerCLIString and noColor option ([9778654](https://github.com/christophehurpeau/nightingale/commit/9778654497fc132146cacd02c2fb37b542f459fc))
* harmonize formatter return type ([62771db](https://github.com/christophehurpeau/nightingale/commit/62771db963ee6a48de0a05a41aa4f5f09ac14d19))

Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types


## [16.2.0](https://github.com/christophehurpeau/nightingale/compare/v16.1.0...v16.2.0) (2025-03-30)

### Features

* improve format object and allow overriding styles ([f9e787c](https://github.com/christophehurpeau/nightingale/commit/f9e787c13bc0c3eeb57a70dfc31ca95ab40ce56b)), closes [#284](https://github.com/christophehurpeau/nightingale/issues/284)

## [16.1.0](https://github.com/christophehurpeau/nightingale/compare/v16.0.0...v16.1.0) (2025-03-30)

### Features

* support async in logger cli group ([e27d763](https://github.com/christophehurpeau/nightingale/commit/e27d7638538690b73f45a286cc4c5bdba759f159))

## [16.0.0](https://github.com/christophehurpeau/nightingale/compare/v15.0.0...v16.0.0) (2025-03-30)

### ⚠ BREAKING CHANGES

* drop node 18

### Features

* add LoggerCLI ([f13942b](https://github.com/christophehurpeau/nightingale/commit/f13942baf4ec5582dadda8aafb719ee59ca92398))
* drop node 18 ([1b11a55](https://github.com/christophehurpeau/nightingale/commit/1b11a55dd24c9435be50519a748316079f554414))

Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types


## [15.0.0](https://github.com/christophehurpeau/nightingale/compare/v14.2.1...v15.0.0) (2023-12-25)


### ⚠ BREAKING CHANGES

* update babel and drop browser modern version

### Features

* update babel and drop browser modern version ([5c76abc](https://github.com/christophehurpeau/nightingale/commit/5c76abc8bfb595a617fc4c8b795dae7e674ea664))

Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types
Version bump for dependency: nightingale-string


## [14.2.1](https://github.com/christophehurpeau/nightingale/compare/v14.2.0...v14.2.1) (2023-11-05)

Note: no notable changes

Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types
Version bump for dependency: nightingale-string


## [14.2.0](https://github.com/christophehurpeau/nightingale/compare/v14.1.0...v14.2.0) (2023-11-04)


### Features

* **nightingale:** improve unhandled error display ([a56473e](https://github.com/christophehurpeau/nightingale/commit/a56473e2eb09267c19f12ba7a3d89bccec21d3c5))
Version bump for dependency: nightingale-levels
Version bump for dependency: nightingale-logger
Version bump for dependency: nightingale-types
Version bump for dependency: nightingale-string


## [14.1.0](https://github.com/christophehurpeau/nightingale/compare/v14.0.2...v14.1.0) (2023-07-27)

**Note:** Version bump only for package nightingale





## [14.0.2](https://github.com/christophehurpeau/nightingale/compare/v14.0.1...v14.0.2) (2023-06-30)


### Bug Fixes

* typo types for typescript exports ([1eb20e4](https://github.com/christophehurpeau/nightingale/commit/1eb20e47ea18a3d015146da4efe58c32df066e97))



## [14.0.1](https://github.com/christophehurpeau/nightingale/compare/v14.0.0...v14.0.1) (2023-06-30)


### Bug Fixes

* add missing type in exports for latest typescript ([8897fd6](https://github.com/christophehurpeau/nightingale/commit/8897fd6fcbd25975482fd1549277b73ed725e53c))



## [14.0.0](https://github.com/christophehurpeau/nightingale/compare/v13.0.0...v14.0.0) (2023-06-30)


### ⚠ BREAKING CHANGES

* **deps:** require node 18 
* requires node 18

### Features

* requires node 18 ([4452b11](https://github.com/christophehurpeau/nightingale/commit/4452b116188e58c293be85e462e04922f7ad51f0))


### Miscellaneous Chores

* **deps:** update dependency @pob/root to v8 ([#760](https://github.com/christophehurpeau/nightingale/issues/760)) ([22dc3cc](https://github.com/christophehurpeau/nightingale/commit/22dc3cceabdfd465d04ee36fec8fdac31febab69))



# [13.0.0](https://github.com/christophehurpeau/nightingale/compare/v12.1.4...v13.0.0) (2022-11-19)


### Code Refactoring

* drop node 14 and cjs ([9a8ca06](https://github.com/christophehurpeau/nightingale/commit/9a8ca064449ddc0d69e26543e21c2d522536c50a))


### Features

* build for node 16 ([30ae3e9](https://github.com/christophehurpeau/nightingale/commit/30ae3e9c455dbad793c2f704b9d860069dc80c32))


### BREAKING CHANGES

* dropped node 14 and cjs
* drop node 14





## [12.1.4](https://github.com/christophehurpeau/nightingale/compare/v12.1.3...v12.1.4) (2022-02-05)


### Bug Fixes

* better browser support when global is not defined ([194c252](https://github.com/christophehurpeau/nightingale/commit/194c25226d5aa8e7eda7cbdb899c921341f82d71))
* cjs build ([2e24ac5](https://github.com/christophehurpeau/nightingale/commit/2e24ac5753ee386c5be9ca56796194ee598f10ff))





## [12.1.3](https://github.com/christophehurpeau/nightingale/compare/v12.1.2...v12.1.3) (2022-01-15)

**Note:** Version bump only for package nightingale





## [12.1.2](https://github.com/christophehurpeau/nightingale/compare/v12.1.1...v12.1.2) (2022-01-02)


### Bug Fixes

* main esm for jest which supports esm but not exports ([98789fa](https://github.com/christophehurpeau/nightingale/commit/98789fa490e723840fccc443584189b6905d871b))





## [12.1.1](https://github.com/christophehurpeau/nightingale/compare/v12.1.0...v12.1.1) (2022-01-01)


### Bug Fixes

* properly configure package type ([2e0cbf5](https://github.com/christophehurpeau/nightingale/commit/2e0cbf555bd3b9fa3c3851025452937f64408aa8))





# [12.1.0](https://github.com/christophehurpeau/nightingale/compare/v12.0.1...v12.1.0) (2021-12-15)

**Note:** Version bump only for package nightingale





## [12.0.1](https://github.com/christophehurpeau/nightingale/compare/v12.0.0...v12.0.1) (2021-12-12)

**Note:** Version bump only for package nightingale





# [12.0.0](https://github.com/christophehurpeau/nightingale/compare/v11.9.0...v12.0.0) (2021-12-11)


### Bug Fixes

* missed legacy pob-babel ([82a38fa](https://github.com/christophehurpeau/nightingale/commit/82a38fa9743cfac3347386800070fea44d533321))


### Build System

* node 14 and remove dev builds ([432ecd1](https://github.com/christophehurpeau/nightingale/commit/432ecd1faafd0419f57dea00fce560e4cccc207f))


### Features

* drop default exports ([8878e49](https://github.com/christophehurpeau/nightingale/commit/8878e492b94852fcb892fd6d12c02c15c31b38b9))


### BREAKING CHANGES

* use named imports instead of default exports
* requires node 14





# [11.9.0](https://github.com/christophehurpeau/nightingale/compare/v11.8.1...v11.9.0) (2021-11-28)

**Note:** Version bump only for package nightingale





## [11.8.1](https://github.com/christophehurpeau/nightingale/compare/v11.8.0...v11.8.1) (2021-11-28)

**Note:** Version bump only for package nightingale





# [11.8.0](https://github.com/christophehurpeau/nightingale/compare/v11.7.4...v11.8.0) (2021-11-27)

**Note:** Version bump only for package nightingale





## [11.7.4](https://github.com/christophehurpeau/nightingale/compare/v11.7.3...v11.7.4) (2021-11-27)


### Bug Fixes

* build all packages ([dbb4785](https://github.com/christophehurpeau/nightingale/commit/dbb4785cbb8c75942935c4a5935df32fd2e93690))





## [11.7.2](https://github.com/christophehurpeau/nightingale/compare/v11.7.1...v11.7.2) (2021-11-27)

**Note:** Version bump only for package nightingale





## [11.7.1](https://github.com/christophehurpeau/nightingale/compare/v11.7.0...v11.7.1) (2021-06-29)


### Bug Fixes

* update pob-babel to bring back webpack 4 support ([4887431](https://github.com/christophehurpeau/nightingale/commit/4887431b3b272496511f879af022638723b9056e))





# [11.7.0](https://github.com/christophehurpeau/nightingale/compare/v11.6.0...v11.7.0) (2021-03-29)

**Note:** Version bump only for package nightingale





# [11.6.0](https://github.com/christophehurpeau/nightingale/compare/v11.5.4...v11.6.0) (2021-03-21)


### Features

* update dependencies and browserlist config ([81d2340](https://github.com/christophehurpeau/nightingale/commit/81d234069412c746ebc99faed778092790f332ca))





## [11.5.2](https://github.com/christophehurpeau/nightingale/compare/v11.5.1...v11.5.2) (2021-02-14)

**Note:** Version bump only for package nightingale





## [11.5.1](https://github.com/christophehurpeau/nightingale/compare/v11.5.0...v11.5.1) (2021-02-06)


### Bug Fixes

* listenUnhandledErrors default logger name ([05c389a](https://github.com/christophehurpeau/nightingale/commit/05c389ab1634c93987d45f109a3309784198baea))





# [11.5.0](https://github.com/christophehurpeau/nightingale/compare/v11.4.0...v11.5.0) (2021-02-06)


### Features

* better support unhandled errors ([b666145](https://github.com/christophehurpeau/nightingale/commit/b666145eefa5ce090a4134bf0dcb968eb6a2062d))





# [11.4.0](https://github.com/christophehurpeau/nightingale/compare/v11.3.0...v11.4.0) (2021-02-06)


### Features

* add initial support for react-native ([188e5a0](https://github.com/christophehurpeau/nightingale/commit/188e5a0cb0d28d0165903ebc61ee8bd7e4aa6cdd))





# [11.3.0](https://github.com/christophehurpeau/nightingale/compare/v11.2.0...v11.3.0) (2021-02-06)

**Note:** Version bump only for package nightingale





# [11.2.0](https://github.com/christophehurpeau/nightingale/compare/v11.1.1...v11.2.0) (2021-02-04)


### Bug Fixes

* missing "browser" in package.json ([cce81cb](https://github.com/christophehurpeau/nightingale/commit/cce81cb3f8f52f18049f0a2f49944920ee027fad))


### Features

* prefer named exports and deprecate some default exports ([4697828](https://github.com/christophehurpeau/nightingale/commit/4697828a3a22b95a978e90001046337f8efd7d0c))





## [11.1.1](https://github.com/christophehurpeau/nightingale/compare/v11.1.0...v11.1.1) (2021-01-31)

**Note:** Version bump only for package nightingale





# [11.1.0](https://github.com/christophehurpeau/nightingale/compare/v11.0.5...v11.1.0) (2021-01-31)

**Note:** Version bump only for package nightingale





## [11.0.5](https://github.com/christophehurpeau/nightingale/compare/v11.0.4...v11.0.5) (2021-01-18)


### Bug Fixes

* update pob-babel for better support ([44119b7](https://github.com/christophehurpeau/nightingale/commit/44119b72437e0572757a118985c7a205cb9d2e0a))





## [11.0.3](https://github.com/christophehurpeau/nightingale/compare/v11.0.2...v11.0.3) (2021-01-18)


### Bug Fixes

* import browser path ([d4469d4](https://github.com/christophehurpeau/nightingale/commit/d4469d400db56a8dc22838ae6308fdd607375566))





## [11.0.1](https://github.com/christophehurpeau/nightingale/compare/v11.0.0...v11.0.1) (2021-01-18)


### Bug Fixes

* bring back support for webpack 4 ([9134da3](https://github.com/christophehurpeau/nightingale/commit/9134da3b85fb46da826c4f59631942373b51f592))





# [11.0.0](https://github.com/christophehurpeau/nightingale/compare/v10.0.1...v11.0.0) (2020-12-12)


### Bug Fixes

* update devdeps and fix lerna config ([79e97dd](https://github.com/christophehurpeau/nightingale/commit/79e97dd8ad0750a2e5871d9fdeee49de1668bf77))


### Code Refactoring

* use yarn 2, requires node 12 ([73a85dd](https://github.com/christophehurpeau/nightingale/commit/73a85ddc37dbfe53b80fd6feea6cbd31874ea771))


### BREAKING CHANGES

* drop support for node 10





## [10.0.1](https://github.com/christophehurpeau/nightingale/compare/v10.0.0...v10.0.1) (2020-05-23)

**Note:** Version bump only for package nightingale





# 10.0.0 (2020-05-23)


### Bug Fixes

* main path ([1b54053](https://github.com/christophehurpeau/nightingale/commit/1b54053))
* missing property stop ([fff57a0](https://github.com/christophehurpeau/nightingale/commit/fff57a0))
* node 4 ([6dc83a8](https://github.com/christophehurpeau/nightingale/commit/6dc83a8))
* replace process.exit by throw new Error ([defb009](https://github.com/christophehurpeau/nightingale/commit/defb009))
* strict check config keys ([220033d](https://github.com/christophehurpeau/nightingale/commit/220033d))
* update dependencies and deprecate Record for LogRecord ([2d0a758](https://github.com/christophehurpeau/nightingale/commit/2d0a758))


### Code Refactoring

* use typescript ([2e465c6](https://github.com/christophehurpeau/nightingale/commit/2e465c6))


### Features

* drop node 6 ([e09773c](https://github.com/christophehurpeau/nightingale/commit/e09773c))
* lerna, rollup ([08f73b6](https://github.com/christophehurpeau/nightingale/commit/08f73b6))
* pob update ([8eb74d9](https://github.com/christophehurpeau/nightingale/commit/8eb74d9))
* pob upgrade ([3c98d35](https://github.com/christophehurpeau/nightingale/commit/3c98d35))
* update dependencies ([08e82b5](https://github.com/christophehurpeau/nightingale/commit/08e82b5))
* update dependencies ([e2e8ef5](https://github.com/christophehurpeau/nightingale/commit/e2e8ef5))
* update dependencies ([a185796](https://github.com/christophehurpeau/nightingale/commit/a185796))


### BREAKING CHANGES

* requires node 10
* node 6 no longer supported
* node 4 is no longer supported
* remove deprecated dot support
* can throw errors in dev mode





## [9.2.3](https://github.com/christophehurpeau/nightingale/compare/nightingale@9.2.2...nightingale@9.2.3) (2019-05-01)

**Note:** Version bump only for package nightingale





## [9.2.2](https://github.com/christophehurpeau/nightingale/compare/nightingale@9.2.1...nightingale@9.2.2) (2019-04-05)

**Note:** Version bump only for package nightingale





## [9.2.1](https://github.com/christophehurpeau/nightingale/compare/nightingale@9.2.0...nightingale@9.2.1) (2019-04-05)

**Note:** Version bump only for package nightingale





# [9.2.0](https://github.com/christophehurpeau/nightingale/compare/nightingale@9.1.0...nightingale@9.2.0) (2019-04-05)


### Features

* update dependencies ([e2e8ef5](https://github.com/christophehurpeau/nightingale/commit/e2e8ef5))





# [9.1.0](https://github.com/christophehurpeau/nightingale/compare/nightingale@9.0.1...nightingale@9.1.0) (2019-02-24)


### Bug Fixes

* update dependencies and deprecate Record for LogRecord ([2d0a758](https://github.com/christophehurpeau/nightingale/commit/2d0a758))


### Features

* update dependencies ([a185796](https://github.com/christophehurpeau/nightingale/commit/a185796))





## [9.0.1](https://github.com/christophehurpeau/nightingale/compare/nightingale@9.0.0...nightingale@9.0.1) (2018-12-03)

**Note:** Version bump only for package nightingale





# [9.0.0](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.8...nightingale@9.0.0) (2018-12-03)


### Features

* drop node 6 ([e09773c](https://github.com/christophehurpeau/nightingale/commit/e09773c))


### BREAKING CHANGES

* node 6 no longer supported





<a name="8.0.8"></a>
## [8.0.8](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.7...nightingale@8.0.8) (2018-06-28)

**Note:** Version bump only for package nightingale





<a name="8.0.7"></a>
## [8.0.7](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.6...nightingale@8.0.7) (2018-06-17)

**Note:** Version bump only for package nightingale





<a name="8.0.6"></a>
## [8.0.6](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.5...nightingale@8.0.6) (2018-06-17)

**Note:** Version bump only for package nightingale





<a name="8.0.5"></a>
## [8.0.5](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.4...nightingale@8.0.5) (2018-05-27)

**Note:** Version bump only for package nightingale





<a name="8.0.4"></a>
## [8.0.4](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.3...nightingale@8.0.4) (2018-05-26)

**Note:** Version bump only for package nightingale





<a name="8.0.3"></a>
## [8.0.3](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.2...nightingale@8.0.3) (2018-05-26)

**Note:** Version bump only for package nightingale





<a name="8.0.2"></a>
## [8.0.2](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.1...nightingale@8.0.2) (2018-05-10)


### Bug Fixes

* main path ([1b54053](https://github.com/christophehurpeau/nightingale/commit/1b54053))





<a name="8.0.1"></a>
## [8.0.1](https://github.com/christophehurpeau/nightingale/compare/nightingale@8.0.0...nightingale@8.0.1) (2018-04-22)

**Note:** Version bump only for package nightingale





<a name="8.0.0"></a>
# [8.0.0](https://github.com/christophehurpeau/nightingale/compare/nightingale@7.0.0...nightingale@8.0.0) (2018-04-21)


### Code Refactoring

* use typescript ([2e465c6](https://github.com/christophehurpeau/nightingale/commit/2e465c6))


### BREAKING CHANGES

* node 4 is no longer supported





<a name="7.0.0"></a>
# 7.0.0 (2018-03-18)


### Bug Fixes

* missing property stop ([fff57a0](https://github.com/christophehurpeau/nightingale/commit/fff57a0))
* node 4 ([6dc83a8](https://github.com/christophehurpeau/nightingale/commit/6dc83a8))
* replace process.exit by throw new Error ([defb009](https://github.com/christophehurpeau/nightingale/commit/defb009))
* strict check config keys ([220033d](https://github.com/christophehurpeau/nightingale/commit/220033d))


### Features

* lerna, rollup ([08f73b6](https://github.com/christophehurpeau/nightingale/commit/08f73b6))
* pob upgrade ([3c98d35](https://github.com/christophehurpeau/nightingale/commit/3c98d35))


### BREAKING CHANGES

* remove deprecated dot support
* can throw errors in dev mode




    <a name="6.2.1"></a>
## [6.2.1](https://github.com/nightingalejs/nightingale/compare/v6.2.0...v6.2.1) (2017-04-01)


### Bug Fixes

* node 4 ([2c4b903](https://github.com/nightingalejs/nightingale/commit/2c4b903))


<a name="6.2.0"></a>
# [6.2.0](https://github.com/nightingalejs/nightingale/compare/v6.1.1...v6.2.0) (2017-04-01)


<a name="6.1.1"></a>
## [6.1.1](https://github.com/nightingalejs/nightingale/compare/v6.1.0...v6.1.1) (2017-03-06)


<a name="6.1.0"></a>
# [6.1.0](https://github.com/nightingalejs/nightingale/compare/v6.0.3...v6.1.0) (2017-02-28)


### Features

* pob upgrade ([7621128](https://github.com/nightingalejs/nightingale/commit/7621128))


<a name="6.0.3"></a>
## [6.0.3](https://github.com/nightingalejs/nightingale/compare/v6.0.2...v6.0.3) (2017-01-05)


### Bug Fixes

* missing property stop ([47e0984](https://github.com/nightingalejs/nightingale/commit/47e0984))


<a name="6.0.2"></a>
## [6.0.2](https://github.com/nightingalejs/nightingale/compare/v6.0.0...v6.0.2) (2017-01-05)


### Bug Fixes

* replace process.exit by throw new Error ([d6862d2](https://github.com/nightingalejs/nightingale/commit/d6862d2))
* strict check config keys ([ffac7b7](https://github.com/nightingalejs/nightingale/commit/ffac7b7))


### BREAKING CHANGES

* can throw errors in dev mode


nr publish### v6.0.1

- [`c554afd`](https://github.com/nightingalejs/nightingale/commit/c554afdee412d925ff270dba88106da215645cc2) docs: add link to nightingale-app-console (Christophe Hurpeau)
- [`c802ba2`](https://github.com/nightingalejs/nightingale/commit/c802ba2fd0db20d71fe06e9c86d65f2e52788a56) fix: replace process.exit by throw new Error (Christophe Hurpeau)


### v6.0.0

- [`f6643b4`](https://github.com/nightingalejs/nightingale/commit/f6643b4ff1b434fb2887eeade74e4601906bdbfd) chore(package): nightingale-logger@3.0.0 (Christophe Hurpeau)

### v6.0.0-rc.1

- [`8252742`](https://github.com/nightingalejs/nightingale/commit/8252742515356b21d56cccf6303584a189684db5) chore(package): update dependencies (Christophe Hurpeau)

### v6.0.0-beta.2

- [`bc84211`](https://github.com/nightingalejs/nightingale/commit/bc84211e09786070960533f56a563ad7462cf370) chore(package): nightingale-logger@^3.0.0-beta.3 (Christophe Hurpeau)

### v6.0.0-beta.1

- [`1a5f8a2`](https://github.com/nightingalejs/nightingale/commit/1a5f8a23d2c5f2805827339d69994f5b24f82d5d) update dependencies (Christophe Hurpeau)
- [`bdf0507`](https://github.com/nightingalejs/nightingale/commit/bdf0507dab2352317e92f7661dda7f95fd052cbe) breaking: nightingale-logger@3 (beta) and remove nightingale-debug (Christophe Hurpeau)
- [`ebb1b98`](https://github.com/nightingalejs/nightingale/commit/ebb1b98109b69cd131382c3916cfe80ddb418073) chore: pob update (Christophe Hurpeau)
- [`47a2917`](https://github.com/nightingalejs/nightingale/commit/47a2917a6739a41f2202a6371862ca3d84b2f871) refactor: build (Christophe Hurpeau)

### v5.0.0



### v5.0.0-beta.2

- [`078c60c`](https://github.com/nightingalejs/nightingale/commit/078c60cea13d71c051d033e84a09ba857fb976af) nightingale-logger 1.6 or 2.0 (Christophe Hurpeau)

### v5.0.0-beta.1

- [`d3c49f7`](https://github.com/nightingalejs/nightingale/commit/d3c49f79d7ff7333e2a2ea9e8612bb933b2c0874) breaking: remove minimatch, configure refacto, getConfigForLoggerRecord (Christophe Hurpeau)

### v4.10.0

- [`32b1dcd`](https://github.com/nightingalejs/nightingale/commit/32b1dcdc30233260d03ff639d117a1ad89d2f660) docs(readme): formatter (Christophe Hurpeau)
- [`f33d301`](https://github.com/nightingalejs/nightingale/commit/f33d3017abf8335deebdc6f0be0f5094f28d4c80) update dependencies (Christophe Hurpeau)

### v4.9.0

- [`3e1db31`](https://github.com/nightingalejs/nightingale/commit/3e1db31b00a2a85f69a322f90c34184eaf6e06b0) update dependencies (Christophe Hurpeau)

### v4.8.0

- [`a645c25`](https://github.com/nightingalejs/nightingale/commit/a645c25e51740c9b6a000b401d19e92f3a8cf9f2) add logger.time() in example (Christophe Hurpeau)
- [`9eb9b9d`](https://github.com/nightingalejs/nightingale/commit/9eb9b9d9915b456f0cf1af6b98bc3ae716404cc6) upgrade pob and update dependencies (Christophe Hurpeau)

### v4.7.1

- [`63b6986`](https://github.com/nightingalejs/nightingale/commit/63b6986715a74b1a4695d969fc2f7d1403d95a46) listenUnhandledErrors logger name (Christophe Hurpeau)

### v4.7.0

- [`29f819d`](https://github.com/nightingalejs/nightingale/commit/29f819d57113e092c0e587a3d84374e459a01e22) listenUnhandledErrors (Christophe Hurpeau)

### v4.6.0

- [`aa0a783`](https://github.com/nightingalejs/nightingale/commit/aa0a78376d07f6a5ab3b34232bfed1e7ae67c3c2) config: function addConfig (Christophe Hurpeau)

### v4.5.0

- [`cbe90a8`](https://github.com/nightingalejs/nightingale/commit/cbe90a8b997deb9d0301f45723f149f24c699400) pob (Christophe Hurpeau)
- [`0d5a533`](https://github.com/nightingalejs/nightingale/commit/0d5a533212aa811c3a56b390ac20044755a84686) add badge travisci (Christophe Hurpeau)

### v4.4.0

- [`48b16cf`](https://github.com/nightingalejs/nightingale/commit/48b16cf6278427a74efb46c8bd371614bcf26887) update dependencies (Christophe Hurpeau)


### v4.3.1

- [`23fe946`](https://github.com/nightingalejs/nightingale/commit/23fe946813b42d4a8e44496e4de07919e99a4650) fix configure `pattern` and `handler` (Christophe Hurpeau)

### v4.3.0

You can use context to add data to each log.

```js
import Logger from 'nightingale';
const loggerMyService = new Logger('app.myService');

export function someAction(arg1) {
const logger = loggerMyService.context({ arg1 });
logger.info('starting');
// do stuff
logger.info('done');
}
```

- [`9ce737f`](https://github.com/nightingalejs/nightingale/commit/9ce737f7e10c819c22108f52f0768be4cbc24cfc) nightingale-logger, context and child (Christophe Hurpeau)
- [`f642e84`](https://github.com/nightingalejs/nightingale/commit/f642e8484bab9fdd48d06ea0bb0d2685552b2fc2) eslint dependencies (Christophe Hurpeau)

### v4.2.0

- [`563f196`](https://github.com/nightingalejs/nightingale/commit/563f19664df31908c79accb59f5093db2c0ce717) nightingale-logger@1.1.0, nightingale-json-formatter@1.1.0 (Christophe Hurpeau)

### v4.1.0

- [`025cf6a`](https://github.com/nightingalejs/nightingale/commit/025cf6ad56070e22b92f36fc5b9f5b75713190e2) nightingale-logger (Christophe Hurpeau)

### v4.0.0

- [`44bec38`](https://github.com/nightingalejs/nightingale/commit/44bec38b7f5dcd1ab2afeaee87d0a4c78db6fd29) nightingale v4 (Christophe Hurpeau)

### v3.0.5

- [`d207afe`](https://github.com/christophehurpeau/nightingale/commit/d207afe89c1759f451626285370b7e155f6040e7) springbokjs-library@15 (Christophe Hurpeau)
- [`21cd404`](https://github.com/christophehurpeau/nightingale/commit/21cd4041004597a9f0f0d2cd9fe62886b3ab2896) fix browser main field in package.json (Christophe Hurpeau)
- [`b4cfcdb`](https://github.com/christophehurpeau/nightingale/commit/b4cfcdb935d2f528240a2dd5a4b736cc19f140ac) build (Christophe Hurpeau)

### v3.0.4

- [`aea18e7`](https://github.com/christophehurpeau/nightingale/commit/aea18e71c21cf655d03ab22e92348491c65551d6) fix minLevel when is set to LogLevel.ALL (Christophe Hurpeau)

### v3.0.3

- [`3af8094`](https://github.com/christophehurpeau/nightingale/commit/3af80947085d2fe4e7ed7301821110debd743a53) fix when contextStyles is undefined (Christophe Hurpeau)

### v3.0.2

- [`2a26228`](https://github.com/christophehurpeau/nightingale/commit/2a2622876c4b4dc8d4fa5fddbb86a16a080f5c86) fix debugFromLocalStorage in browser (Christophe Hurpeau)

### v3.0.1

- [`9bd710a`](https://github.com/christophehurpeau/nightingale/commit/9bd710a84875a3c44b51f3134ea02650bd57d04c) fix previous commit :/ (Christophe Hurpeau)

### v3.0.0

```
import { ConsoleLogger, LogLevel } from 'nightingale';
const logger = new ConsoleLogger('app', LogLevel.INFO);
```

If `DEBUG=app`, logger's min level stayed at `INFO`. Now, it display all log !

- [`54e293d`](https://github.com/christophehurpeau/nightingale/commit/54e293da0f159a28e844b6d3aaf1300c8e473c2c) browser localStorage.DEBUG, minLevel is now ignored if the logger`s name is in the debug (Christophe Hurpeau)


### v2.3.0

- [`15e77f3`](https://github.com/christophehurpeau/nightingale/commit/15e77f38c6aede090e9dca2d5ceadeeff322dc20) upgrade dependencies, lint (Christophe Hurpeau)

### v2.2.0

- [`b5f09be`](https://github.com/christophehurpeau/nightingale/commit/b5f09beeaba6007c53501bd69eaf9bfe842528f3) upgrade dependencies, jsdoc, lint, coveralls (Christophe Hurpeau)

### v2.1.2

- [`70ebab9`](https://github.com/christophehurpeau/nightingale/commit/70ebab975c074ea27e082a6e1748ee1e7c75c4da) use alouette only in node (Christophe Hurpeau)

### v2.1.1

- [`c4159ba`](https://github.com/christophehurpeau/nightingale/commit/c4159bace53c3948f024b99fd0985b0934d93361) jspm config (Christophe Hurpeau)

### v2.1.0

- [`267e2b3`](https://github.com/christophehurpeau/nightingale/commit/267e2b3a5b894f12d147f8595f3e4a5ab931310d) use alouette (Christophe Hurpeau)

### v2.0.0

- [`a7d6473`](https://github.com/christophehurpeau/nightingale/commit/a7d6473e9f482066eeb23d3745daf0de3727b19f) browser output and update springbokjs-library (Christophe Hurpeau)

### v1.2.0

- [`84a8f79`](https://github.com/christophehurpeau/nightingale/commit/84a8f79ed312f8e654a36e222bc4d9881fa32d7c) DEBUG=* and DEBUG=app where name = app.something (Christophe Hurpeau)

### v1.1.1

- [`3fe9483`](https://github.com/christophehurpeau/nightingale/commit/3fe9483ce70a4e29a04a1cc43855afa24bd2e4c1) Update README.md (Christophe Hurpeau)
- [`a9828e6`](https://github.com/christophehurpeau/nightingale/commit/a9828e681e2d2e7f3e7a581836c9efa15ed7e637) rename inspect to inspectValue (Christophe Hurpeau)
- [`c079ed7`](https://github.com/christophehurpeau/nightingale/commit/c079ed7273b21dcde4001fdbb008917975e5fb5f) fix when styles is undefined (Christophe Hurpeau)

### v1.1.0

- [`91d87c1`](https://github.com/christophehurpeau/nightingale/commit/91d87c1d13e50fbb5a9ce61885f55dd4d3075d25) update dependencies, use process.env.DEBUG and add doc (Christophe Hurpeau)

### v1.0.1

- [`8f68ef0`](https://github.com/christophehurpeau/nightingale/commit/8f68ef08058b9dcb6413e3884b2576c427bec19f) fix min level in Handler (Christophe Hurpeau)
