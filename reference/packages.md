> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/nightingale/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/nightingale/llms-full.txt.

# Other packages

## nightingale-app-console

| Export | Description |
| - | - |
| `appLogger`, `logger` | the same `Logger`, with the key `app` |
| `configure`, `addConfig`, `Level`, `levels` | from [`nightingale`](https://christophehurpeau.github.io/nightingale/reference/nightingale.md) |

Guide: [With the default setup](https://christophehurpeau.github.io/nightingale/guide/getting-started.md#with-the-default-setup).

## nightingale-app-react-native

| Export | Description |
| - | - |
| `appLogger` | `Logger` with the key `app` |
| `ReactNativeConsoleHandler` | `new ReactNativeConsoleHandler(minLevel)`, for Android and iOS |
| `ReactNativeConsoleHandlerForPlatform` | `BrowserConsoleHandler` on the web, `ReactNativeConsoleHandler` elsewhere |
| `listenReactNativeUnhandledErrors(logger?)` | logs unhandled rejections and uncaught errors, needs Hermes |
| `configure`, `addConfig`, `Level` | from [`nightingale`](https://christophehurpeau.github.io/nightingale/reference/nightingale.md) |

Guide: [React Native and Expo](https://christophehurpeau.github.io/nightingale/guide/react-native.md).

## nightingale-sentry

`new SentryHandler(Sentry, minLevel, options?)`

| Field of `Options` | Default | Result |
| - | - | - |
| `shouldSendAsException` | `metadata.error` is set and `metadata.unhandled` is not `true` | send with `captureException` |
| `shouldSendAsBreadcrumb` | `false` | send with `addBreadcrumb` |
| `getUser` | `undefined` | user of the exception |
| `getTags` | `{}` | tags of the exception, added to `loggerKey` |
| `getBreadcrumbCategory` | `undefined` | category of the breadcrumb |
| `getBreadcrumbType` | `undefined` | type of the breadcrumb |

Each option is a function that receives the record.

| Type | Description |
| - | - |
| `SentryRequiredMethods` | the first argument: `addBreadcrumb`, `captureException` and `captureMessage` |
| `MetadataWithError` | metadata with an optional `error` |

`TRACE` and `DEBUG` become the Sentry level `debug`, `NOTICE` becomes `log`, and `CRITICAL` and above `fatal`.

Guide: [Sentry](https://christophehurpeau.github.io/nightingale/guide/errors.md#sentry).

## nightingale-slack

`new SlackHandler(slackConfig, minLevel)`

| Field of `SlackConfig` | Description |
| - | - |
| `webhookUrl` | URL of the webhook, required |
| `channel` | channel to post to |
| `username` | name of the sender |
| `iconUrl`, `iconEmoji` | icon of the sender |

`createBody(record, slackConfig)` returns the body of the request, to send it yourself.

Guide: [Slack](https://christophehurpeau.github.io/nightingale/guide/integrations.md#slack).

## nightingale-web-processor

The default export is a processor. `ContextWithOptionalRequest` is the type of the context it reads: `{ request?: IncomingMessage }`.

Guide: [Web requests](https://christophehurpeau.github.io/nightingale/guide/integrations.md#web-requests).

## nightingale-winston-adapter

`new WinstonAdapterHandler(transport, minLevel)`

`WinstonTransportType` is the type of the transport, an object with `log(level, message, metadata, callback)`. `LogCallback` is the type of its callback, `(error) => void`.

Guide: [Winston transports](https://christophehurpeau.github.io/nightingale/guide/integrations.md#winston-transports).

## nightingale-unit-testing

| Export | Description |
| - | - |
| `testLogger` | `Logger` with the key `unit-testing` |
| `configure`, `addConfig`, `Level`, `levels`, `Logger` | from [`nightingale`](https://christophehurpeau.github.io/nightingale/reference/nightingale.md) |

Guide: [Tests](https://christophehurpeau.github.io/nightingale/guide/testing.md).
