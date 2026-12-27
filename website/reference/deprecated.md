---
title: Deprecated packages
description: Old packages that only re-export something else, with their replacement.
sources:
  - packages/nightingale-ansi-formatter/lib/index.js
  - packages/nightingale-browser-console/lib/index.js
  - packages/nightingale-browser-console-formatter/lib/index.js
  - packages/nightingale-console/lib/index.js
  - packages/nightingale-console-output/lib/index.js
  - packages/nightingale-debug/lib/index.js
  - packages/nightingale-formatter/lib/index.js
  - packages/nightingale-html-formatter/lib/index.js
  - packages/nightingale-json-formatter/lib/index.js
  - packages/nightingale-markdown-formatter/lib/index.js
  - packages/nightingale-raw-formatter/lib/index.js
  - packages/nightingale-react-native-console/lib/index.js
  - packages/nightingale-string/lib/index.js
---

# Deprecated packages

These packages only re-export something else. Import the replacement from `nightingale`, unless the table names another package.

| Package                                 | Replacement                                                                |
| --------------------------------------- | -------------------------------------------------------------------------- |
| `nightingale-browser-console`           | `BrowserConsoleHandler`                                                    |
| `nightingale-browser-console-formatter` | `new BrowserConsoleFormatter(theme)`, then its `format` method             |
| `nightingale-console`                   | `ConsoleHandler`                                                           |
| `nightingale-debug`                     | `createFindDebugLevel`                                                     |
| `nightingale-formatter`                 | the same names: `formatObject`, `formatRecordToString`, `levelToStyles`... |
| `nightingale-html-formatter`            | `HTMLFormatter`                                                            |
| `nightingale-json-formatter`            | `JSONFormatter`                                                            |
| `nightingale-markdown-formatter`        | `MarkdownFormatter`                                                        |
| `nightingale-raw-formatter`             | `RawFormatter`                                                             |
| `nightingale-react-native-console`      | `ReactNativeConsoleHandler` from `nightingale-app-react-native`            |
| `nightingale-string`                    | `StringHandler`                                                            |

Two packages are not deprecated but are aliases too, without types. Prefer the export of `nightingale`:

| Package                      | Same as                |
| ---------------------------- | ---------------------- |
| `nightingale-ansi-formatter` | `ANSIFormatter.format` |
| `nightingale-console-output` | `consoleOutput`        |

The default export of the other formatter packages is the function itself: replace `ansiFormatter(record)` with `ANSIFormatter.format(record)`.
