import type { NightingaleFormatter } from "../formatter-utils/index.ts";

function map2object(map: Map<unknown, unknown>): unknown {
  const object: Record<string, unknown> = {};

  map.forEach((value, key) => {
    if (typeof key === "object") {
      // ignore key
      return;
    }

    // oxlint-disable-next-line typescript/no-base-to-string
    object[String(key)] = value;
  });

  return object;
}

const toSerializable = (value: unknown): unknown => {
  if (typeof value === "bigint") return value.toString();
  if (value instanceof Map) return map2object(value);
  if (value instanceof Error) {
    return { message: value.message, stack: value.stack };
  }
  return value;
};

/** Never throws on a bigint or a circular reference: a log call must not fail. */
function stringify(value: unknown, space?: number | string): string {
  // from the root to the object being serialized: `serialized` is what
  // JSON.stringify iterates on, `original` what a circular reference points to
  const ancestors: { original: unknown; serialized: unknown }[] = [];
  return JSON.stringify(
    value,
    function (this: unknown, key, original: unknown) {
      while (ancestors.length > 0 && ancestors.at(-1)!.serialized !== this) {
        ancestors.pop();
      }
      if (ancestors.some((ancestor) => ancestor.original === original)) {
        return "[Circular]";
      }
      const serialized = toSerializable(original);
      if (typeof serialized === "object" && serialized !== null) {
        ancestors.push({ original, serialized });
      }
      return serialized;
    },
    space,
  );
}

export const JSONFormatter: NightingaleFormatter = {
  format(record) {
    return [
      stringify({
        key: record.key,
        level: record.level,
        datetime: record.datetime,
        message: record.message,
        metadata: record.metadata,
        extra: record.extra,
      }),
    ];
  },
};

export const JSONCLIFormatter: NightingaleFormatter = {
  format(record) {
    return [
      stringify({
        key: record.key,
        time: record.datetime.toTimeString().split(" ", 2)[0]!,
        message: record.message,
        ...record.metadata,
        ...record.extra,
      }),
    ];
  },
};
