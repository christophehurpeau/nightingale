# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [19.0.1](https://github.com/christophehurpeau/nightingale/compare/v19.0.0...v19.0.1) (2026-12-27)

### Bug Fixes

* add the missing types of the deprecated packages ([#1443](https://github.com/christophehurpeau/nightingale/issues/1443))
* declare the side effects of the packages that configure logging ([#1435](https://github.com/christophehurpeau/nightingale/issues/1435))
* ignore the invalid level variables, and read them without process ([#1444](https://github.com/christophehurpeau/nightingale/issues/1444))
* **nightingale-logger:** accept functions with typed parameters in enter, exit and wrap ([#1441](https://github.com/christophehurpeau/nightingale/issues/1441))
* **nightingale-logger:** do not change the metadata passed ([#1440](https://github.com/christophehurpeau/nightingale/issues/1440))
* **nightingale-sentry:** send the breadcrumb timestamps in seconds ([#1437](https://github.com/christophehurpeau/nightingale/issues/1437))
* **nightingale:** apply DEBUG to ConsoleHandler ([#1433](https://github.com/christophehurpeau/nightingale/issues/1433))
* **nightingale:** close the group of LoggerCLI when the function throws ([#1442](https://github.com/christophehurpeau/nightingale/issues/1442))
* **nightingale:** do not match other keys with the same start in debug values ([#1438](https://github.com/christophehurpeau/nightingale/issues/1438))
* **nightingale:** escape the text of the record in HTMLFormatter ([#1436](https://github.com/christophehurpeau/nightingale/issues/1436))
* **nightingale:** format bigint and circular metadata in JSONFormatter ([#1434](https://github.com/christophehurpeau/nightingale/issues/1434))
* **nightingale:** never fail on the DEBUG variable ([#1439](https://github.com/christophehurpeau/nightingale/issues/1439))

## [19.0.0](https://github.com/christophehurpeau/nightingale/compare/v18.3.0...v19.0.0) (2026-12-25)

### ⚠ BREAKING CHANGES

* **deps:** drop Node 22, engines.node is now ^24.24.0 || >=26.15.0

### Features

* **deps:** update sentry-javascript monorepo to v11.28.0 ([#1420](https://github.com/christophehurpeau/nightingale/issues/1420))
* **deps:** update sentry-javascript monorepo to v11.29.0 ([#1428](https://github.com/christophehurpeau/nightingale/issues/1428))

### Bug Fixes

* **deps:** refresh parse5 ([#1425](https://github.com/christophehurpeau/nightingale/issues/1425))

### Miscellaneous Chores

* **deps:** update @pob/root to 30.0.0 ([#1427](https://github.com/christophehurpeau/nightingale/issues/1427))

## [18.3.0](https://github.com/christophehurpeau/nightingale/compare/v18.2.0...v18.3.0) (2026-12-20)

### Features

* **deps:** update dependency ansi-styles to v7 ([#1352](https://github.com/christophehurpeau/nightingale/issues/1352))
* **deps:** update sentry-javascript monorepo to v11 ([#1364](https://github.com/christophehurpeau/nightingale/issues/1364))
* **deps:** update sentry-javascript monorepo to v11.12.0 ([#1393](https://github.com/christophehurpeau/nightingale/issues/1393))
* **deps:** update sentry-javascript monorepo to v11.21.0 ([#1395](https://github.com/christophehurpeau/nightingale/issues/1395))
* **deps:** update sentry-javascript monorepo to v11.24.0 ([#1406](https://github.com/christophehurpeau/nightingale/issues/1406))
* **deps:** update sentry-javascript monorepo to v11.27.0 ([#1413](https://github.com/christophehurpeau/nightingale/issues/1413))

### Bug Fixes

* add explicit extensions to type-only relative imports ([#1384](https://github.com/christophehurpeau/nightingale/issues/1384))
* **deps:** refresh brace-expansion, metro, handlebars, shell-quote and source-map-js ([#1371](https://github.com/christophehurpeau/nightingale/issues/1371))
* **deps:** update cross-spawn, ws and terser ([#1405](https://github.com/christophehurpeau/nightingale/issues/1405))
* **deps:** update sentry to 11.11.0 to resolve glob advisory ([#1388](https://github.com/christophehurpeau/nightingale/issues/1388))
* properly type log with ExtendedTimeMetadata

## [18.2.0](https://github.com/christophehurpeau/nightingale/compare/v18.1.0...v18.2.0) (2026-06-12)

### Features

* **deps:** update sentry-javascript monorepo to >=10.57.0 ([#1276](https://github.com/christophehurpeau/nightingale/issues/1276))
* update nightingale-app-react-native package and deprecate nightingale-react-native-console

### Bug Fixes

* cast error stack to string for compatibility with React Native versions
* cleanup LoggerCLIString
* **deps:** update dependency @types/node to >=22.19.1 ([#1280](https://github.com/christophehurpeau/nightingale/issues/1280))
* **deps:** update dependency @types/node to v24.10.4 ([#1269](https://github.com/christophehurpeau/nightingale/issues/1269))

## [18.1.0](https://github.com/christophehurpeau/nightingale/compare/v18.0.0...v18.1.0) (2025-11-18)

### Features

* **deps:** update dependency @types/node to v22.19.1 ([#1277](https://github.com/christophehurpeau/nightingale/issues/1277))
* use JSONCLIFormatter

## [18.0.0](https://github.com/christophehurpeau/nightingale/compare/v17.0.1...v18.0.0) (2025-11-15)

### ⚠ BREAKING CHANGES

* drop node 20

### Features

* **deps:** update dependency @sentry/node to v7.120.4 ([#1246](https://github.com/christophehurpeau/nightingale/issues/1246))
* update dependencies
* update sentry

### Bug Fixes

* **deps:** update dependency ansi-styles to ^6.2.3 ([#1272](https://github.com/christophehurpeau/nightingale/issues/1272))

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
* **deps:** update dependency @sentry/node to v7.108.0 ([#899](https://github.com/christophehurpeau/nightingale/issues/899)) ([e750b4d](https://github.com/christophehurpeau/nightingale/commit/e750b4de5503a03443c0cb25069ad3fa3b662d85))
* **deps:** update dependency @sentry/node to v7.109.0 ([#952](https://github.com/christophehurpeau/nightingale/issues/952)) ([12082c3](https://github.com/christophehurpeau/nightingale/commit/12082c3785fc0d2fa8c25e18af2d92e4983e9f2b))
* **deps:** update dependency @sentry/node to v7.110.0 ([#966](https://github.com/christophehurpeau/nightingale/issues/966)) ([df14f07](https://github.com/christophehurpeau/nightingale/commit/df14f076d3d737a4accdff1bbb20c0123b376065))
* **deps:** update dependency @sentry/node to v7.120.2 ([#967](https://github.com/christophehurpeau/nightingale/issues/967)) ([9356203](https://github.com/christophehurpeau/nightingale/commit/9356203117346ab83bc73becb1f606c924348bcb))
* **deps:** update dependency @sentry/node to v7.91.0 ([#877](https://github.com/christophehurpeau/nightingale/issues/877)) ([072156e](https://github.com/christophehurpeau/nightingale/commit/072156e9d28d1e684108a25a21e49bc60c68b608))
* **deps:** update sentry ([dbbf42f](https://github.com/christophehurpeau/nightingale/commit/dbbf42fe7d52b4cb8de378bf284924cee33e68d6))
* drop node 18 ([1b11a55](https://github.com/christophehurpeau/nightingale/commit/1b11a55dd24c9435be50519a748316079f554414))

### Bug Fixes

* **deps:** update dependency @sentry/node to v7.120.3 ([#1115](https://github.com/christophehurpeau/nightingale/issues/1115)) ([75a5915](https://github.com/christophehurpeau/nightingale/commit/75a5915d8da047857769e83d94e6e2c0f664019b))
* fix lib exports ([5b562b2](https://github.com/christophehurpeau/nightingale/commit/5b562b245aac1aa86b728a9433f3c9d28c62fe04))

## [15.0.0](https://github.com/christophehurpeau/nightingale/compare/v14.2.1...v15.0.0) (2023-12-25)


### ⚠ BREAKING CHANGES

* update babel and drop browser modern version

### Features

* **deps:** update dependency @sentry/node to v7.82.0 ([#859](https://github.com/christophehurpeau/nightingale/issues/859)) ([f61b54c](https://github.com/christophehurpeau/nightingale/commit/f61b54c72f5438fb37d5c3d44e010956c9e265a8))
* update babel and drop browser modern version ([5c76abc](https://github.com/christophehurpeau/nightingale/commit/5c76abc8bfb595a617fc4c8b795dae7e674ea664))


### Bug Fixes

* remove unused dependency @sentry/node ([82b190b](https://github.com/christophehurpeau/nightingale/commit/82b190ba3659308874f24ca759961dc9a84b8964))


## [14.2.1](https://github.com/christophehurpeau/nightingale/compare/v14.2.0...v14.2.1) (2023-11-05)


### Bug Fixes

* update plugin-conventional-version ([fa7476e](https://github.com/christophehurpeau/nightingale/commit/fa7476e051bd2d7edf9047f75b0d70570a35b8cb))


## [14.2.0](https://github.com/christophehurpeau/nightingale/compare/v14.1.0...v14.2.0) (2023-11-04)


### Features

* **deps:** update dependency @sentry/node to v7.77.0 ([#785](https://github.com/christophehurpeau/nightingale/issues/785)) ([ebcbe5b](https://github.com/christophehurpeau/nightingale/commit/ebcbe5b2a6f489ea5aeb27fc2071d2736dedac68))
* nightingale-app-react-native add listenReactNativeUnhandledErrors ([88d2b0c](https://github.com/christophehurpeau/nightingale/commit/88d2b0c03873c994ba0e002601762264c741734f))
* **nightingale:** improve unhandled error display ([a56473e](https://github.com/christophehurpeau/nightingale/commit/a56473e2eb09267c19f12ba7a3d89bccec21d3c5))

### Bug Fixes

* **nightingale-formatter:** fix duplicate name and message in error stack ([bf4faf6](https://github.com/christophehurpeau/nightingale/commit/bf4faf655afd80ae0040f8627ad1bff1ff558f90))
* **nightingale-react-native-console:** fix stack log ([edcc9b5](https://github.com/christophehurpeau/nightingale/commit/edcc9b593655bee8edb743c6214b34590f0ff118))
* update plugin-conventional-version ([9b108ff](https://github.com/christophehurpeau/nightingale/commit/9b108ffe8f8c66c7c78bc739d346b3277651fdfd))

## [14.1.0](https://github.com/christophehurpeau/nightingale/compare/v14.0.2...v14.1.0) (2023-07-27)


### Features

* **deps:** update dependency @sentry/node to v7.57.0 ([#766](https://github.com/christophehurpeau/nightingale/issues/766)) ([0a393a8](https://github.com/christophehurpeau/nightingale/commit/0a393a860f4bef32b758c116af78731ee4586d13))
* **deps:** update dependency @sentry/node to v7.60.0 ([#778](https://github.com/christophehurpeau/nightingale/issues/778)) ([cf9ea88](https://github.com/christophehurpeau/nightingale/commit/cf9ea88f5517223922419a438040849e06757990))


### Bug Fixes

* **nightingale-slack:** remove dependency request ([9ed95ee](https://github.com/christophehurpeau/nightingale/commit/9ed95eefd8df40864e6790306b33b666fa65b392))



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

* **deps:** update dependency @sentry/node to v7.20.0 ([#625](https://github.com/christophehurpeau/nightingale/issues/625)) ([9a12c64](https://github.com/christophehurpeau/nightingale/commit/9a12c64abb775014dfa9c2075dd8145736f38059))
* **deps:** update dependency @sentry/node to v7.31.1 ([#627](https://github.com/christophehurpeau/nightingale/issues/627)) ([f83e11f](https://github.com/christophehurpeau/nightingale/commit/f83e11ffd640996407da26336db23476375bbbe3))
* **deps:** update dependency @sentry/node to v7.32.1 ([#648](https://github.com/christophehurpeau/nightingale/issues/648)) ([452952f](https://github.com/christophehurpeau/nightingale/commit/452952f0d64f5c957209d9fd231372c06efd5ea0))
* **deps:** update dependency @sentry/node to v7.34.0 ([#654](https://github.com/christophehurpeau/nightingale/issues/654)) ([b21c3ba](https://github.com/christophehurpeau/nightingale/commit/b21c3ba0a358c3dbc31e4d57bdeae98aef504aeb))
* **deps:** update dependency @sentry/node to v7.35.0 ([#659](https://github.com/christophehurpeau/nightingale/issues/659)) ([f1da643](https://github.com/christophehurpeau/nightingale/commit/f1da643e3c88951371d11f54188331eba7921973))
* **deps:** update dependency @sentry/node to v7.36.0 ([#660](https://github.com/christophehurpeau/nightingale/issues/660)) ([9fca112](https://github.com/christophehurpeau/nightingale/commit/9fca1125754ec1dade940425e9eab5db41420fe6))
* **deps:** update dependency @sentry/node to v7.37.0 ([#666](https://github.com/christophehurpeau/nightingale/issues/666)) ([46920f2](https://github.com/christophehurpeau/nightingale/commit/46920f2a953252590922c882df97b806ed234e9e))
* **deps:** update dependency @sentry/node to v7.39.0 ([#678](https://github.com/christophehurpeau/nightingale/issues/678)) ([7e60ec4](https://github.com/christophehurpeau/nightingale/commit/7e60ec435d2ce779f453bcf0a3a2678501ce6afa))
* **deps:** update dependency @sentry/node to v7.41.0 ([#681](https://github.com/christophehurpeau/nightingale/issues/681)) ([9ad5055](https://github.com/christophehurpeau/nightingale/commit/9ad5055c338bac494ccba679a548555a2966ac4b))
* **deps:** update dependency @sentry/node to v7.43.0 ([#697](https://github.com/christophehurpeau/nightingale/issues/697)) ([fe3fd73](https://github.com/christophehurpeau/nightingale/commit/fe3fd73c116c50a95507b72af5a17bbafe4cde05))
* **deps:** update dependency @sentry/node to v7.48.0 ([#717](https://github.com/christophehurpeau/nightingale/issues/717)) ([ef248a4](https://github.com/christophehurpeau/nightingale/commit/ef248a4e2af8bb7f7e33c67c6d383c414de89e3b))
* **deps:** update dependency @sentry/node to v7.51.0 ([#725](https://github.com/christophehurpeau/nightingale/issues/725)) ([42c243d](https://github.com/christophehurpeau/nightingale/commit/42c243d33673f31ff2c5cc1094b1e49e7b6047bd))
* **deps:** update dependency @sentry/node to v7.53.1 ([#740](https://github.com/christophehurpeau/nightingale/issues/740)) ([664a2e0](https://github.com/christophehurpeau/nightingale/commit/664a2e0b60db68b869bb08fd4d8dc46798a5a2dc))
* **deps:** update dependency @sentry/node to v7.55.0 ([#755](https://github.com/christophehurpeau/nightingale/issues/755)) ([53b8bef](https://github.com/christophehurpeau/nightingale/commit/53b8befefd3710e856c88617d92a6df36e9d43d7))
* **deps:** update dependency @sentry/node to v7.56.0 ([#758](https://github.com/christophehurpeau/nightingale/issues/758)) ([cd68ae4](https://github.com/christophehurpeau/nightingale/commit/cd68ae402fd0cec89e43d9ffeac10627732c8d35))
* **nightingale-sentry:** add message in additional data ([4349dc9](https://github.com/christophehurpeau/nightingale/commit/4349dc9bd6cad2070a976033c62e77d5e99113f7))
* requires node 18 ([4452b11](https://github.com/christophehurpeau/nightingale/commit/4452b116188e58c293be85e462e04922f7ad51f0))


### Miscellaneous Chores

* **deps:** update dependency @pob/root to v8 ([#760](https://github.com/christophehurpeau/nightingale/issues/760)) ([22dc3cc](https://github.com/christophehurpeau/nightingale/commit/22dc3cceabdfd465d04ee36fec8fdac31febab69))



# [13.0.0](https://github.com/christophehurpeau/nightingale/compare/v12.1.4...v13.0.0) (2022-11-19)


### Bug Fixes

* fix eslint ([479f77d](https://github.com/christophehurpeau/nightingale/commit/479f77dd9b0c4ebc8befdcf955bd5a631baece6a))
* fix node global declaration ([ab5100b](https://github.com/christophehurpeau/nightingale/commit/ab5100b9d63718b18c4f97c9a8d73907be325fe8))
* **nightingale-logger:** add explicit error message when trying to extends undefined context ([1346bd5](https://github.com/christophehurpeau/nightingale/commit/1346bd5a70ca3df9e87c5a84154bd4b6d58217b4))


### Code Refactoring

* drop node 14 and cjs ([9a8ca06](https://github.com/christophehurpeau/nightingale/commit/9a8ca064449ddc0d69e26543e21c2d522536c50a))


### Features

* build for node 16 ([30ae3e9](https://github.com/christophehurpeau/nightingale/commit/30ae3e9c455dbad793c2f704b9d860069dc80c32))
* **nightingale-sentry:** update to v7 ([0188b65](https://github.com/christophehurpeau/nightingale/commit/0188b65014dcc4a492d9b868e86fb08ee0954b87))
* update ansi-styles ([74636db](https://github.com/christophehurpeau/nightingale/commit/74636dbbf890c3f12757b7bc38955c494829fd01))


### BREAKING CHANGES

* dropped node 14 and cjs
* **nightingale-sentry:** remove deprecated token passed in constructor. Use Sentry object instead and init in the app.
* drop node 14





## [12.1.4](https://github.com/christophehurpeau/nightingale/compare/v12.1.3...v12.1.4) (2022-02-05)


### Bug Fixes

* better browser support when global is not defined ([194c252](https://github.com/christophehurpeau/nightingale/commit/194c25226d5aa8e7eda7cbdb899c921341f82d71))
* cjs build ([2e24ac5](https://github.com/christophehurpeau/nightingale/commit/2e24ac5753ee386c5be9ca56796194ee598f10ff))





## [12.1.3](https://github.com/christophehurpeau/nightingale/compare/v12.1.2...v12.1.3) (2022-01-15)


### Bug Fixes

* **nightingale-app-react-native:** remove ReactNativeConsoleHandler export to better support web ([74864ab](https://github.com/christophehurpeau/nightingale/commit/74864ab8db13f514eeb2343ca6ab457a06b40147))





## [12.1.2](https://github.com/christophehurpeau/nightingale/compare/v12.1.1...v12.1.2) (2022-01-02)


### Bug Fixes

* main esm for jest which supports esm but not exports ([98789fa](https://github.com/christophehurpeau/nightingale/commit/98789fa490e723840fccc443584189b6905d871b))





## [12.1.1](https://github.com/christophehurpeau/nightingale/compare/v12.1.0...v12.1.1) (2022-01-01)


### Bug Fixes

* **nightingale-unit-testing:** configure pattern ([dea0df3](https://github.com/christophehurpeau/nightingale/commit/dea0df302b268325da5b7e1ae4acc3af84bf0d68))
* properly configure package type ([2e0cbf5](https://github.com/christophehurpeau/nightingale/commit/2e0cbf555bd3b9fa3c3851025452937f64408aa8))





# [12.1.0](https://github.com/christophehurpeau/nightingale/compare/v12.0.1...v12.1.0) (2021-12-15)


### Features

* add nightingale-unit-testing ([d5ac010](https://github.com/christophehurpeau/nightingale/commit/d5ac01093d9d7e02cc62f0437f6bb03981853a3d))





## [12.0.1](https://github.com/christophehurpeau/nightingale/compare/v12.0.0...v12.0.1) (2021-12-12)

**Note:** Version bump only for package nightingale-monorepo





# [12.0.0](https://github.com/christophehurpeau/nightingale/compare/v11.9.0...v12.0.0) (2021-12-11)


### Bug Fixes

* **nightingale-html-formatter:** use html light theme ([821cc7e](https://github.com/christophehurpeau/nightingale/commit/821cc7e05050b4a8fa48b555288518d4d12abee1))
* fix import and order of plugin-run in rollup.config.mjs ([97b2c53](https://github.com/christophehurpeau/nightingale/commit/97b2c537d5e9ca7a52c2bc1eb66d889a009d6f44))
* missed legacy pob-babel ([82a38fa](https://github.com/christophehurpeau/nightingale/commit/82a38fa9743cfac3347386800070fea44d533321))
* typings ([2715620](https://github.com/christophehurpeau/nightingale/commit/271562032469125cf1ccb493db37117e60a0e54f))


### Build System

* node 14 and remove dev builds ([432ecd1](https://github.com/christophehurpeau/nightingale/commit/432ecd1faafd0419f57dea00fce560e4cccc207f))


### Features

* export SentryHandler as named export ([dae462e](https://github.com/christophehurpeau/nightingale/commit/dae462e9cd3ac9dd1593b98d46d2a768daf51049))
* **nightingale-formatter:** remove deprecated styleToHtmlStyle export ([24e7391](https://github.com/christophehurpeau/nightingale/commit/24e73919fe1bdcd746deefab4f07506a6d83f567))
* drop default exports ([8878e49](https://github.com/christophehurpeau/nightingale/commit/8878e492b94852fcb892fd6d12c02c15c31b38b9))


### BREAKING CHANGES

* requires to import SentryHandler as named import
* **nightingale-formatter:** removed deprecated styleToHtmlStyle export
* use named imports instead of default exports
* requires node 14





# [11.9.0](https://github.com/christophehurpeau/nightingale/compare/v11.8.1...v11.9.0) (2021-11-28)


### Features

* **nightingale-react-native-console:** parse stack trace using react-native tools ([79c0c9e](https://github.com/christophehurpeau/nightingale/commit/79c0c9ee956af5459527926cbaf33995ea3ac088)), closes [#242](https://github.com/christophehurpeau/nightingale/issues/242)


### Reverts

* Revert "ci: remove forced git message when versionning" ([e025994](https://github.com/christophehurpeau/nightingale/commit/e02599478c3155709ff494acc84eb0c4116bd5a1))





## [11.8.1](https://github.com/christophehurpeau/nightingale/compare/v11.8.0...v11.8.1) (2021-11-28)


### Bug Fixes

* **nightingale-logger:** fix build ([fe7e3c9](https://github.com/christophehurpeau/nightingale/commit/fe7e3c9ef54a6c6957b244112af5f5438ed1950b))





# [11.8.0](https://github.com/christophehurpeau/nightingale/compare/v11.7.4...v11.8.0) (2021-11-27)


### Features

* **nightingale-logger:** support passing Error to any of the basic methods ([c1fda3e](https://github.com/christophehurpeau/nightingale/commit/c1fda3e5686f4c86f96d2cb2581239d2394bcf39))





## [11.7.4](https://github.com/christophehurpeau/nightingale/compare/v11.7.3...v11.7.4) (2021-11-27)


### Bug Fixes

* build all packages ([dbb4785](https://github.com/christophehurpeau/nightingale/commit/dbb4785cbb8c75942935c4a5935df32fd2e93690))





## [11.7.3](https://github.com/christophehurpeau/nightingale/compare/v11.7.2...v11.7.3) (2021-11-27)


### Bug Fixes

* **nightingale-react-native-console:** always use console.log ([ad93004](https://github.com/christophehurpeau/nightingale/commit/ad93004db380994a0e378d57a67e64414e02b9bf)), closes [#241](https://github.com/christophehurpeau/nightingale/issues/241)





## [11.7.2](https://github.com/christophehurpeau/nightingale/compare/v11.7.1...v11.7.2) (2021-11-27)


### Bug Fixes

* support formatting symbol and bigint ([f4205b0](https://github.com/christophehurpeau/nightingale/commit/f4205b0add9d570e470f93ac525db1adbfacf1db))





## [11.7.1](https://github.com/christophehurpeau/nightingale/compare/v11.7.0...v11.7.1) (2021-06-29)


### Bug Fixes

* update pob-babel to bring back webpack 4 support ([4887431](https://github.com/christophehurpeau/nightingale/commit/4887431b3b272496511f879af022638723b9056e))
* **nightingale-app-react-native:** add react-native-web as optional peer dependency ([0092538](https://github.com/christophehurpeau/nightingale/commit/0092538689a2e3ca8cea9c1422f8140f4c9e8c9c))





# [11.7.0](https://github.com/christophehurpeau/nightingale/compare/v11.6.0...v11.7.0) (2021-03-29)


### Features

* **nightingale-app-react-native:** support expo web ([5e4e080](https://github.com/christophehurpeau/nightingale/commit/5e4e080d1995055c5ff262bc52a43321fe09e4aa))





# [11.6.0](https://github.com/christophehurpeau/nightingale/compare/v11.5.4...v11.6.0) (2021-03-21)


### Bug Fixes

* **nightingale-app-console:** fix default lib and app min levels ([7f335c2](https://github.com/christophehurpeau/nightingale/commit/7f335c236630ca30f38d41e04d877728f2f88e2c))


### Features

* update dependencies and browserlist config ([81d2340](https://github.com/christophehurpeau/nightingale/commit/81d234069412c746ebc99faed778092790f332ca))





## [11.5.4](https://github.com/christophehurpeau/nightingale/compare/v11.5.3...v11.5.4) (2021-02-14)

**Note:** Version bump only for package nightingale-monorepo





## [11.5.3](https://github.com/christophehurpeau/nightingale/compare/v11.5.2...v11.5.3) (2021-02-14)


### Bug Fixes

* **nightingale-sentry:** compatibility with sentry-expo ([3ab3262](https://github.com/christophehurpeau/nightingale/commit/3ab3262054bfce3645945d54a2373a19c4455e9e))





## [11.5.2](https://github.com/christophehurpeau/nightingale/compare/v11.5.1...v11.5.2) (2021-02-14)

**Note:** Version bump only for package nightingale-monorepo





## [11.5.1](https://github.com/christophehurpeau/nightingale/compare/v11.5.0...v11.5.1) (2021-02-06)


### Bug Fixes

* listenUnhandledErrors default logger name ([05c389a](https://github.com/christophehurpeau/nightingale/commit/05c389ab1634c93987d45f109a3309784198baea))





# [11.5.0](https://github.com/christophehurpeau/nightingale/compare/v11.4.0...v11.5.0) (2021-02-06)


### Features

* better support unhandled errors ([b666145](https://github.com/christophehurpeau/nightingale/commit/b666145eefa5ce090a4134bf0dcb968eb6a2062d))
* **nightingale-sentry:** sentry v6, support browser, add breadcrumbs ([dae9b69](https://github.com/christophehurpeau/nightingale/commit/dae9b6926f7b888c547db287cba92b930d02b12e))





# [11.4.0](https://github.com/christophehurpeau/nightingale/compare/v11.3.0...v11.4.0) (2021-02-06)


### Features

* add initial support for react-native ([188e5a0](https://github.com/christophehurpeau/nightingale/commit/188e5a0cb0d28d0165903ebc61ee8bd7e4aa6cdd))





# [11.3.0](https://github.com/christophehurpeau/nightingale/compare/v11.2.0...v11.3.0) (2021-02-06)


### Features

* **nightingale-ansi-formatter:** build for browser usage ([3582d40](https://github.com/christophehurpeau/nightingale/commit/3582d4035f04c0c42e79de4e249f2aa76512816c))





# [11.2.0](https://github.com/christophehurpeau/nightingale/compare/v11.1.1...v11.2.0) (2021-02-04)


### Bug Fixes

* missing "browser" in package.json ([cce81cb](https://github.com/christophehurpeau/nightingale/commit/cce81cb3f8f52f18049f0a2f49944920ee027fad))


### Features

* prefer named exports and deprecate some default exports ([4697828](https://github.com/christophehurpeau/nightingale/commit/4697828a3a22b95a978e90001046337f8efd7d0c))





## [11.1.1](https://github.com/christophehurpeau/nightingale/compare/v11.1.0...v11.1.1) (2021-01-31)


### Bug Fixes

* use currentcolor instead of initial to format html ([53182bc](https://github.com/christophehurpeau/nightingale/commit/53182bc3f2f51335085e290ae605cfbdbb02624a))





# [11.1.0](https://github.com/christophehurpeau/nightingale/compare/v11.0.5...v11.1.0) (2021-01-31)


### Bug Fixes

* lint ([27a92c9](https://github.com/christophehurpeau/nightingale/commit/27a92c9419f91741aaeece59ca89edb5e6783b5d))
* **nightingale-app-console:** remove unused @types/source-map-support ([b39a24b](https://github.com/christophehurpeau/nightingale/commit/b39a24bdd7b9cc203ed6d3569d9bdde03a4f914e))


### Features

* add dark theme for browser logger ([b1d214e](https://github.com/christophehurpeau/nightingale/commit/b1d214e912a20ccc759735aa2d1c388e8cd62431))
* **nightingale-app-console:** export ConsoleHandler, fix sideEffect, add env ([643c049](https://github.com/christophehurpeau/nightingale/commit/643c049bac05de4ecaee0458b5dd3c84f1b128a7))
* **nightingale-browser-console-formatter:** createBrowserConsoleFormatter using theme ([c1bcb08](https://github.com/christophehurpeau/nightingale/commit/c1bcb083c30dd5b71c7d78cd5ac83e62b8fa8ef3))
* **nightingale-formatter:** create dark theme for html ([b0ae0cd](https://github.com/christophehurpeau/nightingale/commit/b0ae0cdc32e702fb2f9d5eb4cc8da93bbec759b2))





## [11.0.5](https://github.com/christophehurpeau/nightingale/compare/v11.0.4...v11.0.5) (2021-01-18)


### Bug Fixes

* update pob-babel for better support ([44119b7](https://github.com/christophehurpeau/nightingale/commit/44119b72437e0572757a118985c7a205cb9d2e0a))





## [11.0.4](https://github.com/christophehurpeau/nightingale/compare/v11.0.3...v11.0.4) (2021-01-18)


### Bug Fixes

* nightingale-app-console has side effects ([54d752c](https://github.com/christophehurpeau/nightingale/commit/54d752cb11f4855bba4efa8724ad211d660b6103))





## [11.0.3](https://github.com/christophehurpeau/nightingale/compare/v11.0.2...v11.0.3) (2021-01-18)


### Bug Fixes

* import browser path ([d4469d4](https://github.com/christophehurpeau/nightingale/commit/d4469d400db56a8dc22838ae6308fdd607375566))





## [11.0.2](https://github.com/christophehurpeau/nightingale/compare/v11.0.1...v11.0.2) (2021-01-18)


### Bug Fixes

* remove installation of source-map-support ([196c631](https://github.com/christophehurpeau/nightingale/commit/196c631f885360f562b7f3e8ec15248f3322d290))





## [11.0.1](https://github.com/christophehurpeau/nightingale/compare/v11.0.0...v11.0.1) (2021-01-18)


### Bug Fixes

* bring back support for webpack 4 ([9134da3](https://github.com/christophehurpeau/nightingale/commit/9134da3b85fb46da826c4f59631942373b51f592))





# [11.0.0](https://github.com/christophehurpeau/nightingale/compare/v10.0.1...v11.0.0) (2020-12-12)


### Bug Fixes

* add missing def files ([a6c0b82](https://github.com/christophehurpeau/nightingale/commit/a6c0b82277c4f9e31f983b6fd9a307535200fcbd))
* update devdeps and fix lerna config ([79e97dd](https://github.com/christophehurpeau/nightingale/commit/79e97dd8ad0750a2e5871d9fdeee49de1668bf77))
* use fork version of typedoc plugin lerna packages ([2724934](https://github.com/christophehurpeau/nightingale/commit/27249349a080870c3089093d474562912676681d))


### Code Refactoring

* use yarn 2, requires node 12 ([73a85dd](https://github.com/christophehurpeau/nightingale/commit/73a85ddc37dbfe53b80fd6feea6cbd31874ea771))


### Features

* remove deprecated type Record ([d6c9527](https://github.com/christophehurpeau/nightingale/commit/d6c95275bbdc1707e25a90a8813422f4410bfbd9))


### BREAKING CHANGES

* drop support for node 10
* removed deprecated type Record, use LogRecord instead





## [10.0.1](https://github.com/christophehurpeau/nightingale/compare/v10.0.0...v10.0.1) (2020-05-23)


### Bug Fixes

* **deps:** update dependency ansi-styles to v4 ([#39](https://github.com/christophehurpeau/nightingale/issues/39)) ([c3e7598](https://github.com/christophehurpeau/nightingale/commit/c3e75987fe9fa0cd178046bb6db7f3e3c7d0fda5))





# 10.0.0 (2020-05-23)


### Bug Fixes

* ainsi-styles@3.0 ([e061ecc](https://github.com/christophehurpeau/nightingale/commit/e061ecc))
* colors works on firefox black background or chrome white background ([45d6652](https://github.com/christophehurpeau/nightingale/commit/45d6652))
* console.log args ([e047f07](https://github.com/christophehurpeau/nightingale/commit/e047f07))
* dependency nightingale-ansi-formatter ([b2742d2](https://github.com/christophehurpeau/nightingale/commit/b2742d2))
* eslint errors ([d7a0f9c](https://github.com/christophehurpeau/nightingale/commit/d7a0f9c))
* eslint errors ([c3feb87](https://github.com/christophehurpeau/nightingale/commit/c3feb87))
* fix ([dc7fdb4](https://github.com/christophehurpeau/nightingale/commit/dc7fdb4))
* getConfigForLoggerRecord key can be undefined ([260658b](https://github.com/christophehurpeau/nightingale/commit/260658b))
* key replace all dot not just the first one ([00d4a50](https://github.com/christophehurpeau/nightingale/commit/00d4a50))
* logger key warning ([a8097d7](https://github.com/christophehurpeau/nightingale/commit/a8097d7))
* main path ([1b54053](https://github.com/christophehurpeau/nightingale/commit/1b54053))
* metadata for enter function ([a6529b2](https://github.com/christophehurpeau/nightingale/commit/a6529b2))
* metadata is optional (flow) ([cd07211](https://github.com/christophehurpeau/nightingale/commit/cd07211))
* missing declaration files ([594be78](https://github.com/christophehurpeau/nightingale/commit/594be78))
* missing property stop ([fff57a0](https://github.com/christophehurpeau/nightingale/commit/fff57a0))
* nightingale-browser-console-formatter@^1.3.2 ([846e850](https://github.com/christophehurpeau/nightingale/commit/846e850))
* nightingale-console undefined minLevel ([2c47bfb](https://github.com/christophehurpeau/nightingale/commit/2c47bfb))
* nightingale-logger condition init getconfig ([031941c](https://github.com/christophehurpeau/nightingale/commit/031941c))
* node 4 ([a66b546](https://github.com/christophehurpeau/nightingale/commit/a66b546))
* node 4 ([ea3eb11](https://github.com/christophehurpeau/nightingale/commit/ea3eb11))
* node 4 ([6dc83a8](https://github.com/christophehurpeau/nightingale/commit/6dc83a8))
* node 6 ([0ce089c](https://github.com/christophehurpeau/nightingale/commit/0ce089c))
* node 6.10 ([0579514](https://github.com/christophehurpeau/nightingale/commit/0579514))
* node 6.10 ([5d48e54](https://github.com/christophehurpeau/nightingale/commit/5d48e54))
* node 6.10 ([6e546f7](https://github.com/christophehurpeau/nightingale/commit/6e546f7))
* node 6.10 ([9cc902b](https://github.com/christophehurpeau/nightingale/commit/9cc902b))
* package.json engine ([6f87d26](https://github.com/christophehurpeau/nightingale/commit/6f87d26))
* pob-babel@18.1.5 ([43b8ec3](https://github.com/christophehurpeau/nightingale/commit/43b8ec3))
* replace process.exit by throw new Error ([defb009](https://github.com/christophehurpeau/nightingale/commit/defb009))
* show error with stack ([c03ddc7](https://github.com/christophehurpeau/nightingale/commit/c03ddc7))
* show error with toString instead of stack ([7914652](https://github.com/christophehurpeau/nightingale/commit/7914652))
* strict check config keys ([220033d](https://github.com/christophehurpeau/nightingale/commit/220033d))
* support Map, WeakMap, Set, WeakSet ([475ccb9](https://github.com/christophehurpeau/nightingale/commit/475ccb9))
* update dependencies and deprecate Record for LogRecord ([2d0a758](https://github.com/christophehurpeau/nightingale/commit/2d0a758))
* use BrowserConsole in app-console for browser builds ([1b9c938](https://github.com/christophehurpeau/nightingale/commit/1b9c938))
* warn without key ([c9118b3](https://github.com/christophehurpeau/nightingale/commit/c9118b3))
* webpack and browser ([28adb12](https://github.com/christophehurpeau/nightingale/commit/28adb12))


### Code Refactoring

* use typescript ([2e465c6](https://github.com/christophehurpeau/nightingale/commit/2e465c6))


### Features

* add notice level ([861cdad](https://github.com/christophehurpeau/nightingale/commit/861cdad))
* add process.env.NIGHTINGALE_CONSOLE_FORMATTER to bring back old behavior ([c622606](https://github.com/christophehurpeau/nightingale/commit/c622606))
* add support for node 4 ([969b2cb](https://github.com/christophehurpeau/nightingale/commit/969b2cb))
* add user and tags ([84c351e](https://github.com/christophehurpeau/nightingale/commit/84c351e))
* better display strings: transforms \n into real new line ([884263d](https://github.com/christophehurpeau/nightingale/commit/884263d))
* createBody ([9d58283](https://github.com/christophehurpeau/nightingale/commit/9d58283))
* drop node 6 ([e09773c](https://github.com/christophehurpeau/nightingale/commit/e09773c))
* improve json formatter to support map and error ([dd3b21c](https://github.com/christophehurpeau/nightingale/commit/dd3b21c))
* improve not dot error message ([16710a6](https://github.com/christophehurpeau/nightingale/commit/16710a6))
* node 4 ([71b4b02](https://github.com/christophehurpeau/nightingale/commit/71b4b02))
* pob update ([8eb74d9](https://github.com/christophehurpeau/nightingale/commit/8eb74d9))
* update dependencies ([08e82b5](https://github.com/christophehurpeau/nightingale/commit/08e82b5))
* **nightingale-console:** add options and json when not tty ([c8baf84](https://github.com/christophehurpeau/nightingale/commit/c8baf84))
* lerna, rollup ([08f73b6](https://github.com/christophehurpeau/nightingale/commit/08f73b6))
* pob upgrade ([cc29b7c](https://github.com/christophehurpeau/nightingale/commit/cc29b7c))
* pob upgrade ([2cdf53a](https://github.com/christophehurpeau/nightingale/commit/2cdf53a))
* pob upgrade ([51434cc](https://github.com/christophehurpeau/nightingale/commit/51434cc))
* pob upgrade ([dc7aaca](https://github.com/christophehurpeau/nightingale/commit/dc7aaca))
* pob upgrade ([5b4f01f](https://github.com/christophehurpeau/nightingale/commit/5b4f01f))
* pob upgrade ([e9090d1](https://github.com/christophehurpeau/nightingale/commit/e9090d1))
* pob upgrade ([bb56cf0](https://github.com/christophehurpeau/nightingale/commit/bb56cf0))
* pob upgrade ([f94104c](https://github.com/christophehurpeau/nightingale/commit/f94104c))
* pob upgrade ([3e5e914](https://github.com/christophehurpeau/nightingale/commit/3e5e914))
* pob upgrade ([bec05ca](https://github.com/christophehurpeau/nightingale/commit/bec05ca))
* pob upgrade ([79af44c](https://github.com/christophehurpeau/nightingale/commit/79af44c))
* pob upgrade ([abad541](https://github.com/christophehurpeau/nightingale/commit/abad541))
* pob upgrade ([c98c563](https://github.com/christophehurpeau/nightingale/commit/c98c563))
* pob upgrade ([9889b2d](https://github.com/christophehurpeau/nightingale/commit/9889b2d))
* pob upgrade ([77267e7](https://github.com/christophehurpeau/nightingale/commit/77267e7))
* pob upgrade ([e36a4ad](https://github.com/christophehurpeau/nightingale/commit/e36a4ad))
* pob upgrade ([8e76f33](https://github.com/christophehurpeau/nightingale/commit/8e76f33))
* pob upgrade ([8d10bc9](https://github.com/christophehurpeau/nightingale/commit/8d10bc9))
* pob upgrade ([3c98d35](https://github.com/christophehurpeau/nightingale/commit/3c98d35))
* pob upgrade ([df0f6d8](https://github.com/christophehurpeau/nightingale/commit/df0f6d8))
* pob upgrade ([bce2e16](https://github.com/christophehurpeau/nightingale/commit/bce2e16))
* pob upgrade, support node 4 and browser ([cb7d420](https://github.com/christophehurpeau/nightingale/commit/cb7d420))
* support node 4 ([406e9fb](https://github.com/christophehurpeau/nightingale/commit/406e9fb))
* support node 4 ([efee51e](https://github.com/christophehurpeau/nightingale/commit/efee51e))
* support node 4 ([4fdaa84](https://github.com/christophehurpeau/nightingale/commit/4fdaa84))
* support node 4 ([97743f9](https://github.com/christophehurpeau/nightingale/commit/97743f9))
* update dependencies ([e2e8ef5](https://github.com/christophehurpeau/nightingale/commit/e2e8ef5))
* update dependencies ([a185796](https://github.com/christophehurpeau/nightingale/commit/a185796))
* update dependencies ([e848866](https://github.com/christophehurpeau/nightingale/commit/e848866))
* update dependencies ([76b5391](https://github.com/christophehurpeau/nightingale/commit/76b5391))
* update nightingale-sentry to use @sentry/node ([53b5b22](https://github.com/christophehurpeau/nightingale/commit/53b5b22))
* **logger:** add a method to get the context of the logger ([0846714](https://github.com/christophehurpeau/nightingale/commit/0846714))
* **nightingale-app-console:** export app logger with name `appLoggger` ([d86bf5c](https://github.com/christophehurpeau/nightingale/commit/d86bf5c))
* use nightingale-debug ([a26f99c](https://github.com/christophehurpeau/nightingale/commit/a26f99c))
* use nightingale-debug ([eecbcf2](https://github.com/christophehurpeau/nightingale/commit/eecbcf2))
* warn dot in key add key and diplayname ([7a5967c](https://github.com/christophehurpeau/nightingale/commit/7a5967c))


### BREAKING CHANGES

* requires node 10
* **nightingale-console:** output json by default when process.stdout.isTty is false
* node 6 no longer supported
* node 4 is no longer supported
* remove deprecated dot support
* can throw errors in dev mode
