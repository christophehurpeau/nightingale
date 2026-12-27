import type { BrowserConsoleFormatter } from "nightingale";

export default function createBrowserConsoleFormatter(
  theme?: "dark" | "light",
): BrowserConsoleFormatter["format"];
