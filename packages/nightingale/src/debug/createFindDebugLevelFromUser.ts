import type { FindDebugLevel } from "./debug.ts";
import { createFindDebugLevel } from "./debug.ts";

const isValid = (value: string): boolean => {
  try {
    createFindDebugLevel(value);
    return true;
  } catch {
    return false;
  }
};

/**
 * For a value that does not come from the code: the DEBUG variable is shared
 * with other tools, which accept other patterns. The parts nightingale does not
 * support are ignored, they must not stop the application.
 */
export const createFindDebugLevelFromUser = (
  debugValue: string | undefined,
): FindDebugLevel => {
  if (!debugValue) return createFindDebugLevel();
  try {
    return createFindDebugLevel(debugValue);
  } catch (error) {
    // oxlint-disable-next-line no-console
    console.warn(
      `nightingale: ignored in the debug value "${debugValue}": ${(error as Error).message}`,
    );
    return createFindDebugLevel(debugValue.split(/[\s,]+/).filter(isValid));
  }
};
