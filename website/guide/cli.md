---
title: Command line tools
description: Print readable or JSON output from a command line tool with LoggerCLI.
sources:
  - packages/nightingale/src/loggers/LoggerCLI.ts
  - packages/nightingale/src/handlers/ConsoleCLIHandler.ts
  - packages/nightingale/src/formatters/JSONFormatter.ts
  - packages/nightingale/src/outputs/cliConsoleOutput.ts
---

# Command line tools

`LoggerCLI` is a logger with its own console handler. It works without `configure`, and ignores it.

```ts
import { LoggerCLI } from "nightingale";

const logger = new LoggerCLI("build", {
  json: process.argv.includes("--json"),
});

const files = await logger.group("compile", async () => {
  logger.info("compiling");
  return ["index.js"];
});

logger.success("done", { count: files.length });
logger.infoJsonOnly("files", { files });
logger.separator();
```

| Option        | Effect                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------ |
| `json`        | one JSON object per line, with `key`, `time`, `message`, and the metadata at the top level |
| `noColor`     | text without colors. By default, true when `NO_COLOR` is `1` or `true`                     |
| `displayName` | printed in place of the key                                                                |
| `processors`  | [processors](./configuration.md#processors) for this logger                                |

- Colors are kept when the output is piped. Pass `noColor: !process.stdout.isTTY` to remove them.
- All levels are printed, `debug` and `trace` included.
- `group` indents the output of the function and returns its result, or a promise of it. With `json`, it only runs the function.
- `logJsonOnly`, `debugJsonOnly`, `infoJsonOnly`, `noticeJsonOnly` and `warnJsonOnly` log only with `json`, for details that would clutter the text output.
- `separator` prints an empty line, with `json` too.
- `child()` and `context()` return a plain `Logger`, which needs `configure`. Create another `LoggerCLI` instead.
- In JSON, metadata named `key`, `time` or `message` replaces the field of the record.

To give the same output to loggers of the application, use `ConsoleCLIHandler`:

```ts
import { ConsoleCLIHandler, Level, configure } from "nightingale";

configure([{ handlers: [new ConsoleCLIHandler(Level.INFO, { json: false })] }]);
```
