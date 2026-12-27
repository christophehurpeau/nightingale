---
title: Tests
description: Show logs in a test run and assert on what the code logs.
sources:
  - packages/nightingale-unit-testing/src/index.ts
  - packages/nightingale/src/handlers/StringHandler.ts
  - packages/nightingale/src/handlers/defaultFormatter.target-node.ts
  - packages/nightingale/src/outputs/consoleOutput.target-node.ts
---

# Tests

Without configuration, tested code logs nothing, except records above `ERROR`.

## Show logs

```sh
npm install --save-dev nightingale-unit-testing
```

Import it in the setup file of the test runner (`setupFiles` in Vitest and Jest):

```ts
import "nightingale-unit-testing";
```

| Loggers                       | Minimum level                                 | Environment variable         |
| ----------------------------- | --------------------------------------------- | ---------------------------- |
| `testLogger` and its children | `DEBUG`, or `INFO` when `NODE_ENV=production` | `NIGHTINGALE_TEST_MIN_LEVEL` |
| all others                    | `INFO`                                        | `NIGHTINGALE_LIB_MIN_LEVEL`  |

```sh
# everything, in the text format
NIGHTINGALE_LIB_MIN_LEVEL=0 NIGHTINGALE_CONSOLE_FORMATTER=ansi npm test
# errors only
NIGHTINGALE_LIB_MIN_LEVEL=400 npm test
```

The variables take the [number of a level](./loggers.md#levels).

To print something from a test:

```ts
import { testLogger } from "nightingale-unit-testing";

testLogger.inspectValue({ hello: "world" });
```

The package runs on Node.js only.

## Assert on logs

`StringHandler` keeps the records as text, one per line, in `string`:

```ts
import { Level, Logger, StringHandler, configure } from "nightingale";
import { expect, test } from "vitest";

test("logs the order", () => {
  const stringHandler = new StringHandler(Level.INFO);
  configure([{ handlers: [stringHandler] }]);

  new Logger("app").info("order created", { orderId: 12 });

  expect(stringHandler.string).toContain("→ order created { orderId: 12 }");
});
```

Each line starts with the key and the time, so use `toContain` rather than an exact match. The string cannot be reset: create a handler in each test. `configure` prints a warning from the second call.

Spying on `console.log` does not work with `ConsoleHandler` on Node.js, which writes to `process.stdout`. It works with `LoggerCLI` in text mode.
