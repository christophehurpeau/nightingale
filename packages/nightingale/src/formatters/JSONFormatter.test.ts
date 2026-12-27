import { expect, test } from "vitest";
import { Level } from "nightingale-levels";
import { JSONFormatter } from "./JSONFormatter.ts";

test("format record", () => {
  const record = {
    key: "record.key",
    level: Level.INFO,
    datetime: new Date(2000, 1, 1, 1, 0, 0),
    message: "record.message",
    metadata: {},
    extra: {},
  };

  expect(JSONFormatter.format(record)).toStrictEqual([JSON.stringify(record)]);
});

test("format error", () => {
  const error = new Error("test message");
  const record = {
    key: "record.key",
    level: Level.INFO,
    datetime: new Date(2000, 1, 1, 1, 0, 0),
    message: "record.message",
    metadata: {
      error,
    },
    extra: {},
  };

  expect(JSONFormatter.format(record)).toStrictEqual([
    JSON.stringify({
      ...record,
      metadata: { error: { message: "test message", stack: error.stack } },
    }),
  ]);
});

test("format map", () => {
  const map = new Map<unknown, unknown>([
    [1, "value1"],
    ["2", "value2"],
    ["3", 3],
    [{}, "ignore value"],
  ]);
  const record = {
    key: "record.key",
    level: Level.INFO,
    datetime: new Date(2000, 1, 1, 1, 0, 0),
    message: "record.message",
    metadata: {
      map,
    },
    extra: {},
  };

  expect(JSONFormatter.format(record)).toStrictEqual([
    JSON.stringify({
      ...record,
      metadata: { map: { "1": "value1", "2": "value2", "3": 3 } },
    }),
  ]);
});

const formatMetadata = (metadata: Record<string, unknown>): unknown => {
  const [json] = JSONFormatter.format({
    key: "record.key",
    level: Level.INFO,
    datetime: new Date(2000, 1, 1, 1, 0, 0),
    message: "record.message",
    metadata,
    extra: {},
  });
  return (JSON.parse(json) as { metadata: unknown }).metadata;
};

test("format bigint", () => {
  expect(formatMetadata({ total: 12n, list: [1n] })).toStrictEqual({
    total: "12",
    list: ["1"],
  });
});

test("format circular references", () => {
  const parent: Record<string, unknown> = { name: "parent" };
  parent.child = { name: "child", parent };
  const map = new Map<string, unknown>();
  map.set("self", map);

  expect(formatMetadata({ parent, map })).toStrictEqual({
    parent: { name: "parent", child: { name: "child", parent: "[Circular]" } },
    map: { self: "[Circular]" },
  });
});

test("format the same object twice", () => {
  const user = { id: 1 };
  const error = new Error("test message");

  expect(
    formatMetadata({
      author: user,
      reviewers: [user, user],
      error,
      same: error,
    }),
  ).toStrictEqual({
    author: { id: 1 },
    reviewers: [{ id: 1 }, { id: 1 }],
    error: { message: "test message", stack: error.stack },
    same: { message: "test message", stack: error.stack },
  });
});
