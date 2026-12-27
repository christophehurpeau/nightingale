import { afterEach, describe, expect, test, vi } from "vitest";
import { Logger } from "nightingale-logger";
import type { LogRecord, Metadata } from "nightingale-types";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

const logWithDebug = async (debug: string): Promise<string[]> => {
  // DEBUG is read when the modules are loaded
  vi.stubEnv("DEBUG", debug);
  vi.resetModules();
  const { ConsoleHandler } = await import("./ConsoleHandler.ts");
  const { Level } = await import("nightingale-levels");
  const { configure } = await import("../config.ts");
  const messages: string[] = [];
  configure([
    {
      handlers: [
        new ConsoleHandler(Level.INFO, {
          formatter: (record) => [record.message ?? ""],
          output: <T extends Metadata>(
            _param: string[] | string,
            record: LogRecord<T>,
          ) => {
            messages.push(`${record.key} ${record.message ?? ""}`);
          },
        }),
      ],
    },
  ]);
  for (const key of ["app", "other"]) {
    const logger = new Logger(key);
    logger.debug("debug");
    logger.info("info");
  }
  return messages;
};

describe("ConsoleHandler", () => {
  test("filters by the level of the constructor without DEBUG", async () => {
    expect(await logWithDebug("")).toEqual(["app info", "other info"]);
  });

  test("DEBUG shows every record of the loggers it names", async () => {
    expect(await logWithDebug("app")).toEqual([
      "app debug",
      "app info",
      "other info",
    ]);
  });
});
