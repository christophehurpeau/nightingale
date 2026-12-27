import { expect, test, vi } from "vitest";
import { Logger } from "./index.ts";

test("key argument", () => {
  const key = "test";
  const logger = new Logger(key);
  expect(logger.key).toBe(key);
});

test("extends context", () => {
  const key = "test";
  const logger = new Logger(key);
  const context = { test1: true, test2: false };
  logger.setContext(context);
  expect(logger.getContextObject()).toBe(context);
  logger.extendsContext({ test2: true, test3: true });
  expect(logger.getContextObject()).toBe(context);
  expect(logger.getContextObject()).toStrictEqual({
    test1: true,
    test2: true,
    test3: true,
  });
});

test("extends undefined context", () => {
  const key = "test";
  const logger = new Logger(key);
  expect(logger.getContextObject()).toBe(undefined);
  expect(() => {
    logger.extendsContext({ test: true });
  }).toThrow(
    "Cannot extends context that does not exists. Use setContext(context) first.",
  );
});

test("passing error", () => {
  const error = new Error("Test");
  const logger = new Logger("test");
  logger.addRecord = vi.fn();
  logger.log(error);
  expect(logger.addRecord).toHaveBeenNthCalledWith(1, {
    context: undefined,
    // oxlint-disable-next-line typescript/no-unsafe-assignment
    datetime: expect.any(Date),
    displayName: undefined,
    extra: {},
    key: "test",
    level: 200,
    message: "Error: Test",
    metadata: { error },
  });
});

test("the metadata passed is not changed", () => {
  const logger = new Logger("test");
  logger.addRecord = vi.fn();
  const metadata = Object.freeze({ context: { userId: 1 }, id: 2 });
  logger.info("first", metadata);
  logger.info("second", metadata);

  expect(metadata).toStrictEqual({ context: { userId: 1 }, id: 2 });
  for (const call of [1, 2]) {
    expect(logger.addRecord).toHaveBeenNthCalledWith(
      call,
      expect.objectContaining({ context: { userId: 1 }, metadata: { id: 2 } }),
    );
  }
});

test("enter, exit and wrap accept functions with typed parameters", () => {
  const logger = new Logger("test");
  logger.addRecord = vi.fn();
  function createOrder(userId: string, total: number): string {
    return `${userId} ${total}`;
  }
  const callback = vi.fn();
  logger.enter(createOrder, { userId: "1" });
  logger.exit(createOrder);
  logger.wrap(createOrder, callback);

  expect(callback).toHaveBeenCalledTimes(1);
  expect(logger.addRecord).toHaveBeenCalledTimes(4);
  expect(logger.addRecord).toHaveBeenNthCalledWith(
    1,
    expect.objectContaining({
      message: "enter",
      metadata: { userId: "1", functionName: "createOrder" },
    }),
  );
});
