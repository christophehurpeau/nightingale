---
title: Levels and types
description: The Level enum, the level names and the types of records, handlers and processors.
sources:
  - packages/nightingale-levels/src/index.ts
  - packages/nightingale-types/src/index.ts
  - packages/nightingale-level-names/lib/index.js
  - packages/nightingale-level-names/lib/index.d.ts
  - packages/nightingale-logger/src/index.ts
---

# Levels and types

## Level

`Level` is an enum defined in `nightingale-levels`. `nightingale`, `nightingale-logger` and `nightingale-types` export it too, so an application rarely needs the package itself.

| Name              | Value |
| ----------------- | ----- |
| `ALL`             | 0     |
| `TRACE`           | 10    |
| `DEBUG`           | 100   |
| `INFO`            | 200   |
| `NOTICE`          | 250   |
| `WARN`, `WARNING` | 300   |
| `ERROR`           | 400   |
| `CRITICAL`        | 500   |
| `FATAL`, `ALERT`  | 550   |
| `EMERGENCY`       | 600   |

`ALL` is a minimum level for a handler, not a level to log with. [Loggers and levels](../guide/loggers.md#levels) says when to use the others.

## nightingale-level-names

A `Map` of the lower case names by level. Its default export is the only one:

```ts
import levelNames from "nightingale-level-names";
import { Level } from "nightingale-levels";

levelNames.get(Level.WARN); // "warn"
levelNames.get(Level.ALL); // undefined
```

`FATAL` and `ALERT` give `"fatal"`.

## nightingale-types

`nightingale` does not export these types: install `nightingale-types` to write a handler or a processor.

| Type                | Description                                                  |
| ------------------- | ------------------------------------------------------------ |
| `LogRecord<T>`      | a record, detailed below                                     |
| `Metadata`          | an object with string keys and an optional `context`         |
| `Styles`            | a list of [styles](./nightingale.md#styles), or `undefined`  |
| `MetadataStyles<T>` | styles by metadata key                                       |
| `Handler`           | `minLevel`, `handle` and an optional `isHandling`            |
| `Handle`            | `(record) => void \| false`. `false` stops the next handlers |
| `IsHandling`        | `(level, key) => boolean`                                    |
| `Processor`         | `(record, context?) => void`                                 |

`nightingale-types` also exports `Level`.

### LogRecord

| Field                                | Description                                  |
| ------------------------------------ | -------------------------------------------- |
| `level`                              | number of the level                          |
| `key`                                | key of the logger                            |
| `displayName`                        | display name of the logger, if any           |
| `datetime`                           | `Date` of the call                           |
| `message`                            | the message, or `Name: message` for an error |
| `metadata`                           | metadata of the call, without `context`      |
| `context`                            | context of the call or of the logger         |
| `extra`                              | object for the processors, empty at first    |
| `symbol`, `styles`, `metadataStyles` | presentation, for the formatters             |

`Handler` and `Processor` declare the record as `Readonly`. To write a processor that assigns a field, declare its parameter as `LogRecord<T>`, as in [Processors](../guide/configuration.md#processors).
