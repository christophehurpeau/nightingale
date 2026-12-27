import { afterEach, expect, test, vi } from "vitest";
import { Level } from "nightingale-levels";
import { createFindDebugLevelFromUser } from "./createFindDebugLevelFromUser.ts";

const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

afterEach(() => {
  warn.mockClear();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

test("a valid value is used without a warning", () => {
  const findDebugLevel = createFindDebugLevelFromUser("app");
  expect(findDebugLevel(Level.INFO, "app")).toBe(Level.ALL);
  expect(createFindDebugLevelFromUser(undefined)(Level.INFO, "app")).toBe(
    Level.INFO,
  );
  expect(warn).not.toHaveBeenCalled();
});

test("the invalid parts are ignored with a warning", () => {
  const findDebugLevel = createFindDebugLevelFromUser("express.*,app");
  expect(findDebugLevel(Level.INFO, "app")).toBe(Level.ALL);
  expect(findDebugLevel(Level.INFO, "express")).toBe(Level.INFO);
  expect(warn).toHaveBeenCalledTimes(1);
});

test("an invalid regular expression is ignored", () => {
  expect(createFindDebugLevelFromUser("/(/")(Level.INFO, "app")).toBe(
    Level.INFO,
  );
  expect(warn).toHaveBeenCalledTimes(1);
});

test("importing the handlers works with the DEBUG of another tool", async () => {
  vi.stubEnv("DEBUG", "express.*");
  vi.resetModules();
  await expect(import("../handlers/ConsoleHandler.ts")).resolves.toBeDefined();
});

test("importing the handlers works without process", async () => {
  vi.resetModules();
  vi.stubGlobal("process", undefined);
  await expect(import("./findDebugLevelFromEnv.ts")).resolves.toBeDefined();
});
