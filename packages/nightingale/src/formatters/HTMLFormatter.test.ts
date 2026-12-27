import { expect, test } from "vitest";
import { Level } from "nightingale-levels";
import { HTMLFormatter, style } from "./HTMLFormatter.ts";

test("blue bold color", () => {
  expect(style(["blue", "bold"], "test")).toBe(
    '<span style="color: #00a0ff; font-weight: bold">test</span>',
  );
});

test("format simple message", () => {
  const record = {
    key: "record.key",
    level: Level.INFO,
    datetime: new Date(2000, 1, 1, 1, 0, 0),
    message: "record.message",
    metadata: {},
    extra: {},
  };

  expect(HTMLFormatter.format(record)).toStrictEqual([
    '<span style="color: #808080">record.key</span> <span style="color: gray; font-weight: bold">01:00:00</span> → record.message',
  ]);
});

test("escape the text of the record", () => {
  const xss = "<img src=x onerror='alert(1)'>";
  const error = new Error(xss);

  for (const level of [Level.INFO, Level.ERROR]) {
    const [html] = HTMLFormatter.format({
      key: xss,
      displayName: xss,
      level,
      datetime: new Date(2000, 1, 1, 1, 0, 0),
      message: xss,
      metadata: {
        [xss]: xss,
        error,
        nested: { list: [xss], map: new Map([[xss, xss]]) },
      },
      extra: { xss },
      context: { xss },
    });
    expect(html).not.toContain("<img");
    expect(html).not.toContain("&amp;lt;");
    expect(html).toContain("&lt;img src=x onerror=&#39;alert(1)&#39;&gt;");
    // the tags of the formatter are kept
    expect(html).toContain('<span style="');
  }
});
