import { Level } from "nightingale-levels";
import type {
  Handle,
  Handler,
  IsHandling,
  LogRecord,
  Metadata,
} from "nightingale-types";
import { createFindDebugLevel } from "../debug/debug.ts";
import type { NightingaleFormatter } from "../formatter-utils/index.ts";
import { consoleOutput } from "../outputs/consoleOutput.ts";
import { defaultFormatter } from "./defaultFormatter.ts";

const createHandle = (
  formatter = defaultFormatter,
  output = consoleOutput,
): Handle => {
  return <T extends Metadata>(record: LogRecord<T>): void => {
    output(formatter(record), record);
  };
};
const findDebugLevel = createFindDebugLevel(process.env.DEBUG);

export interface ConsoleHandlerOptions {
  formatter?: NightingaleFormatter["format"];
  output?: <T extends Metadata>(
    param: string[] | string,
    record: LogRecord<T>,
  ) => void;
  // compat with nightingale-app-console, not used yet
  theme?: "dark" | "light";
}

export class ConsoleHandler implements Handler {
  // the logger filters by minLevel before isHandling, which reads DEBUG
  minLevel: Level = Level.ALL;

  isHandling: IsHandling;

  handle: Handle;

  constructor(minLevel: Level, options: ConsoleHandlerOptions = {}) {
    this.isHandling = (level: Level, key: string) =>
      level >= findDebugLevel(minLevel, key);
    this.handle = createHandle(options.formatter, options.output);
  }
}
