import { afterEach, expect, test, vi } from "vitest";
import { Level } from "nightingale-levels";
import { ConsoleCLIHandler } from "./ConsoleCLIHandler.ts";

const log = vi.spyOn(console, "log").mockImplementation(() => {});

afterEach(() => {
  log.mockClear();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const isColored = (): boolean => {
  new ConsoleCLIHandler(Level.INFO).handle({
    key: "app",
    level: Level.INFO,
    datetime: new Date(2000, 1, 1, 1, 0, 0),
    message: "message",
  });
  return String(log.mock.lastCall?.[0]).includes("\u001B[");
};

test("NO_COLOR removes the colors", () => {
  vi.stubEnv("NO_COLOR", "");
  expect(isColored()).toBe(true);
  vi.stubEnv("NO_COLOR", "1");
  expect(isColored()).toBe(false);
});

test("works without process", () => {
  vi.stubGlobal("process", undefined);
  expect(isColored()).toBe(true);
});

test("filters by level", () => {
  const { isHandling } = new ConsoleCLIHandler(Level.INFO);
  expect(isHandling(Level.DEBUG, "app")).toBe(false);
  expect(isHandling(Level.INFO, "app")).toBe(true);
});
