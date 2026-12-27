import { afterEach, expect, test, vi } from "vitest";
import { Level } from "nightingale-levels";
import { BrowserConsoleHandler } from "./BrowserConsoleHandler.ts";

const debug = vi.hoisted(() => ({ value: "" }));
vi.mock("../debug/getDebugString.ts", () => ({
  getDebugString: () => debug.value,
}));

const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

afterEach(() => {
  debug.value = "";
  warn.mockClear();
});

test("the debug value is read at each call", () => {
  const { isHandling } = new BrowserConsoleHandler(Level.INFO);
  expect(isHandling(Level.DEBUG, "app")).toBe(false);
  debug.value = "app";
  expect(isHandling(Level.DEBUG, "app")).toBe(true);
  debug.value = "";
  expect(isHandling(Level.DEBUG, "app")).toBe(false);
});

test("an invalid debug value warns once, and does not throw", () => {
  const { isHandling } = new BrowserConsoleHandler(Level.INFO);
  debug.value = "express.*";
  expect(isHandling(Level.DEBUG, "app")).toBe(false);
  expect(isHandling(Level.INFO, "app")).toBe(true);
  expect(warn).toHaveBeenCalledTimes(1);
});
