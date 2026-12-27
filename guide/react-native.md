> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/nightingale/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/nightingale/llms-full.txt.

# React Native and Expo

```sh
npm install nightingale-app-react-native
```

```ts
import { appLogger } from "nightingale-app-react-native";

appLogger.info("hello");

const logger = appLogger.child("services:mail");
logger.debug("started");
```

Importing the package configures logging:

| Loggers | Development | `NODE_ENV=production` |
| - | - | - |
| `app` and its children | `DEBUG` | no handler |
| all others | `INFO` | no handler |

In production, nothing is logged until you add a handler, for example [Sentry](https://christophehurpeau.github.io/nightingale/guide/errors.md#sentry).

On Android and iOS, the stack of `metadata.error` is symbolicated before the record is printed. That is asynchronous, so an error can appear after records logged later.

## Change the levels

Call `configure` in place of the default setup. `ReactNativeConsoleHandlerForPlatform` is `BrowserConsoleHandler` on the web and `ReactNativeConsoleHandler` elsewhere.

```ts
import {
  Level,
  ReactNativeConsoleHandlerForPlatform,
  configure,
} from "nightingale-app-react-native";

configure([
  { handlers: [new ReactNativeConsoleHandlerForPlatform(Level.WARN)] },
]);
```

`configure` then prints `nightingale: warning: config overridden`, because it replaces the default setup.

## Unhandled errors

```ts
import {
  appLogger,
  listenReactNativeUnhandledErrors,
} from "nightingale-app-react-native";
import { Platform } from "react-native";

if (Platform.OS !== "web") {
  listenReactNativeUnhandledErrors(appLogger);
}
```

It logs unhandled promise rejections as `error`, and uncaught errors as `fatal` when React Native reports them as fatal, `error` otherwise. The global handler that was set before is still called.

It needs the Hermes engine and throws `Only Hermes is supported.` without it, which includes the web.

`logger.inspectValue()` and `logger.inspectVar()` throw on React Native.
