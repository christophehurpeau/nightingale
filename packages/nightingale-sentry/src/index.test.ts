import { expect, test, vi } from "vitest";
import { Level } from "nightingale-levels";
import { SentryHandler } from "./index.ts";

test("breadcrumbs have a timestamp in seconds", () => {
  const sentry = {
    addBreadcrumb: vi.fn(),
    captureException: vi.fn(),
    captureMessage: vi.fn(),
  };
  const handler = new SentryHandler(sentry, Level.INFO, {
    shouldSendAsBreadcrumb: () => true,
  });

  handler.handle({
    key: "app",
    level: Level.INFO,
    datetime: new Date("2026-01-01T00:00:00.500Z"),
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
