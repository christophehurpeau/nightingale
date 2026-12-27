---
title: nightingale
description: What nightingale is, how to install it and the shortest useful example.
sources:
  - packages/nightingale/src/index.ts
  - packages/nightingale/src/config.ts
  - packages/nightingale-logger/src/index.ts
---

# nightingale

A logger for Node.js, browsers and React Native. Code logs through a `Logger` identified by a key. The application decides, in one place, which keys go to which handlers. A library can therefore log without choosing an output, and stays silent until the application configures one.

```sh
npm install nightingale
```

```ts
import { ConsoleHandler, Level, Logger, configure } from "nightingale";

configure([{ handlers: [new ConsoleHandler(Level.INFO)] }]);

const logger = new Logger("app");

logger.info("server started", { port: 3000 });
logger.error(new Error("connection lost"));
```

In a terminal:

```txt
app 10:57:49 → server started { port: 3_000 }
app 10:57:49 ✖ Error: connection lost {
  error: Error: connection lost
    at ...,
}
```

When the output is not a terminal, the same calls print one JSON object per line.

## Where to go

- [Getting started](./guide/getting-started.md): choose the package for an application or a library.
- [Loggers and levels](./guide/loggers.md): log methods, children, context, timing.
- [Configuration](./guide/configuration.md): route keys to handlers, add processors.
- [Error reporting and Sentry](./guide/errors.md)
- [Logger reference](./reference/logger.md)
