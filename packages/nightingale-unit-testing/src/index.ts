import { ConsoleHandler, Level, Logger, configure } from "nightingale";
import { readMinLevel } from "./readMinLevel.ts";

export { configure, addConfig, levels, Level, Logger } from "nightingale";

const testMinLevel = readMinLevel(
  "NIGHTINGALE_TEST_MIN_LEVEL",
  () => process.env.NIGHTINGALE_TEST_MIN_LEVEL,
  process.env.NODE_ENV !== "production" ? Level.DEBUG : Level.INFO,
);

const libMinLevel = readMinLevel(
  "NIGHTINGALE_LIB_MIN_LEVEL",
  () => process.env.NIGHTINGALE_LIB_MIN_LEVEL,
  Level.INFO,
);

export const testLogger = new Logger("unit-testing");

configure([
  {
    pattern: /^unit-testing(:|$)/,
    handlers: [new ConsoleHandler(testMinLevel)],
    stop: true,
  },
  {
    handlers: [new ConsoleHandler(libMinLevel)],
  },
]);
