import { expect, test, vi } from "vitest";
import { Level } from "nightingale-levels";
import { SentryHandler } from "./index.ts";

const createSentry = () => ({
  addBreadcrumb: vi.fn(),
  captureException: vi.fn(),
  captureMessage: vi.fn(),
});

const datetime = new Date("2026-01-01T00:00:00.500Z");

test("records with an error are sent as exceptions", () => {
  const sentry = createSentry();
  const error = new Error("failed");
  new SentryHandler(sentry, Level.ERROR, {
    getUser: () => ({ id: "1" }),
    getTags: () => ({ area: "orders" }),
  }).handle({
    key: "app",
    level: Level.ERROR,
    datetime,
    message: "could not create the order",
    metadata: { error, orderId: 12 },
    extra: { host: "a" },
  });

  expect(sentry.addBreadcrumb).not.toHaveBeenCalled();
  expect(sentry.captureException).toHaveBeenCalledWith(error, {
    level: "error",
    user: { id: "1" },
    tags: { loggerKey: "app", area: "orders" },
    extra: {
      nightingaleErrorMessage: "could not create the order",
      orderId: 12,
      host: "a",
    },
  });
});

test("records without an error are not sent by default", () => {
  const sentry = createSentry();
  new SentryHandler(sentry, Level.INFO).handle({
    key: "app",
    level: Level.INFO,
    datetime,
    message: "clicked",
  });

  expect(sentry.addBreadcrumb).not.toHaveBeenCalled();
  expect(sentry.captureException).not.toHaveBeenCalled();
});

test("breadcrumbs have a timestamp in seconds", () => {
  const sentry = createSentry();
  const handler = new SentryHandler(sentry, Level.INFO, {
    shouldSendAsBreadcrumb: () => true,
  });

  handler.handle({
    key: "app",
    level: Level.INFO,
    datetime,
    message: "clicked",
  });

  expect(sentry.captureException).not.toHaveBeenCalled();
  expect(sentry.addBreadcrumb).toHaveBeenCalledWith(
    expect.objectContaining({
      message: "clicked",
      timestamp: Date.UTC(2026, 0, 1) / 1000 + 0.5,
    }),
  );
});
