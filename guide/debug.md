> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/nightingale/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/nightingale/llms-full.txt.

# Debug filtering

A debug value names loggers. Their minimum level becomes `ALL`, whatever the level given to the console handler.

## In the browser

With `BrowserConsoleHandler`, set the value in `localStorage`, under the lower case key `debug`. It is read at each log call, so there is no need to reload:

```js
localStorage.setItem("debug", "app:*");
```

Or in the URL, where the name is case insensitive: `?DEBUG=app:*`. Without quotes, and with `,` not encoded as `%2C`.

When both are set, the values are joined. A regular expression is then ignored, because it cannot be combined.

## On Node.js

`ConsoleHandler` reads the `DEBUG` environment variable when `nightingale` is loaded, also in the setup of `nightingale-app-console`:

```sh
DEBUG=app:* node .
```

To change the level of all the loggers of `nightingale-app-console`, use its [environment variables](https://christophehurpeau.github.io/nightingale/guide/getting-started.md#with-the-default-setup).

## Values

| Value | Loggers |
| - | - |
| `*` | all |
| `app` | the key `app` only |
| `app:*` | `app` and its children |
| `app,mylib` | `app` and `mylib`, separated by `,` or spaces |
| `*,-app` | all except `app` |
| `*,-app:*` | all except `app` and its children |
| `/^app/` | the keys that match the regular expression |

- `*` has a meaning only alone or in a final `:*`. `app*` matches nothing else than the key `app*`.
- A regular expression has no flags and must be the whole value.
- The parts that are not valid, such as `express.*` meant for another tool, are ignored with a warning.

## In your own handler

`createFindDebugLevel` parses a value and returns a function that gives the minimum level for a key. It throws when the value is not valid:

```ts
import { Level, createFindDebugLevel } from "nightingale";
import type { Handler } from "nightingale-types";

const findDebugLevel = createFindDebugLevel(process.env.DEBUG);

export const handler: Handler = {
  minLevel: Level.ALL,
  isHandling: (level, key) => level >= findDebugLevel(Level.WARN, key),
  handle: (record) => {
    console.log(record.message);
  },
};
```
