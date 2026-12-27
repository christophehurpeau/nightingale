import { createFindDebugLevelFromUser } from "./createFindDebugLevelFromUser.ts";

const getDebugEnv = (): string | undefined => {
  try {
    // written in full: the bundlers replace it
    return process.env.DEBUG;
  } catch {
    // `process` does not exist in a browser when the bundler did not replace it
    return undefined;
  }
};

export const findDebugLevelFromEnv =
  createFindDebugLevelFromUser(getDebugEnv());
