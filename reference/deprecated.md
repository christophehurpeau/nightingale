> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/nightingale/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/nightingale/llms-full.txt.

# Deprecated packages

These packages only re-export something else. Import the replacement from `nightingale`, unless the table names another package.

| Package | Replacement |
| - | - |
| `nightingale-browser-console` | `BrowserConsoleHandler` |
| `nightingale-browser-console-formatter` | `new BrowserConsoleFormatter(theme)`, then its `format` method |
| `nightingale-console` | `ConsoleHandler` |
| `nightingale-debug` | `createFindDebugLevel` |
| `nightingale-formatter` | the same names: `formatObject`, `formatRecordToString`, `levelToStyles`... |
| `nightingale-html-formatter` | `HTMLFormatter` |
| `nightingale-json-formatter` | `JSONFormatter` |
| `nightingale-markdown-formatter` | `MarkdownFormatter` |
| `nightingale-raw-formatter` | `RawFormatter` |
| `nightingale-react-native-console` | `ReactNativeConsoleHandler` from `nightingale-app-react-native` |
| `nightingale-string` | `StringHandler` |

Two packages are not deprecated but are aliases too, without types. Prefer the export of `nightingale`:

| Package | Same as |
| - | - |
| `nightingale-ansi-formatter` | `ANSIFormatter.format` |
| `nightingale-console-output` | `consoleOutput` |

The default export of the other formatter packages is the function itself: replace `ansiFormatter(record)` with `ANSIFormatter.format(record)`.
