import type { Level } from "nightingale";

/**
 * The level of an environment variable: `getValue` reads it, written in full
 * (`process.env.NAME`) because the bundlers replace it.
 */
export const readMinLevel = (
  name: string,
  getValue: () => string | undefined,
  defaultLevel: Level,
): Level => {
  let value: string | undefined;
  try {
    value = getValue();
  } catch {
    // `process` does not exist in a browser when the bundler did not replace it
  }
  if (value === undefined || value === "") return defaultLevel;
  const level = Number(value);
  if (Number.isNaN(level)) {
    // oxlint-disable-next-line no-console
    console.warn(
      `nightingale: ${name} must be the number of a level, "${value}" is ignored`,
    );
    return defaultLevel;
  }
  return level;
};
