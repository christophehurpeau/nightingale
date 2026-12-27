import { afterEach, expect, test, vi } from "vitest";
import { Level } from "nightingale";
import { readMinLevel } from "./readMinLevel.ts";

const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

afterEach(() => {
  warn.mockClear();
});

test("reads the number of a level", () => {
  expect(readMinLevel("NAME", () => "100", Level.INFO)).toBe(Level.DEBUG);
  expect(readMinLevel("NAME", () => "0", Level.INFO)).toBe(Level.ALL);
});

test("uses the default without a value", () => {
  expect(readMinLevel("NAME", () => undefined, Level.INFO)).toBe(Level.INFO);
  expect(readMinLevel("NAME", () => "", Level.INFO)).toBe(Level.INFO);
  expect(
    readMinLevel(
      "NAME",
      () => {
        throw new ReferenceError("process is not defined");
      },
      Level.INFO,
    ),
  ).toBe(Level.INFO);
  expect(warn).not.toHaveBeenCalled();
});

test("ignores what is not a number, with a warning", () => {
  expect(readMinLevel("NAME", () => "debug", Level.INFO)).toBe(Level.INFO);
  expect(warn).toHaveBeenCalledWith(
    'nightingale: NAME must be the number of a level, "debug" is ignored',
  );
});
