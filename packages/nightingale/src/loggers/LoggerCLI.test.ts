import { afterAll, beforeEach, describe, expect, test, vi } from "vitest";
import { LoggerCLI } from "./LoggerCLI.ts";

const consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});

describe("LoggerCLI", () => {
  beforeEach(() => {
    consoleLogSpy.mockClear();
  });
  afterAll(() => {
    consoleLogSpy.mockRestore();
  });

  test("LoggerCLI", () => {
    vi.useFakeTimers({
      now: new Date("2023-10-01T10:57:49.000Z"),
    });

    const logger = new LoggerCLI("test", { noColor: true });
    logger.info("Test message", { key: "value" });

    expect(consoleLogSpy).toHaveBeenCalledWith(
      'test 10:57:49 → Test message { key: "value" }',
    );
  });

  test("group is closed when the function throws", async () => {
    const group = vi.spyOn(console, "group").mockImplementation(() => {});
    const groupEnd = vi.spyOn(console, "groupEnd").mockImplementation(() => {});
    const logger = new LoggerCLI("test", { noColor: true });

    expect(() =>
      logger.group("sync", () => {
        throw new Error("sync error");
      }),
    ).toThrow("sync error");
    expect(groupEnd).toHaveBeenCalledTimes(1);

    await expect(
      logger.group("async", () => Promise.reject(new Error("async error"))),
    ).rejects.toThrow("async error");
    expect(group).toHaveBeenCalledTimes(2);
    expect(groupEnd).toHaveBeenCalledTimes(2);
    group.mockRestore();
    groupEnd.mockRestore();
  });

  test("LoggerCLI JSON", () => {
    vi.useFakeTimers({
      now: new Date("2023-10-01T10:57:49.000Z"),
    });

    const consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    const logger = new LoggerCLI("test", { noColor: true, json: true });

    logger.info("Test message", { key: "value" });

    expect(consoleLogSpy).toHaveBeenCalledTimes(1);
    expect(consoleLogSpy).toHaveBeenNthCalledWith(
      1,
      JSON.stringify({
        key: "value",
        time: "10:57:49",
        message: "Test message",
      }),
    );
  });
});
