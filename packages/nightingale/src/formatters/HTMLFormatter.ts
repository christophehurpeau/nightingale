import type { Styles } from "nightingale-types";
import type {
  NightingaleFormatter,
  StyleToHtmlStyle,
} from "../formatter-utils/index.ts";
import {
  formatRecordToString,
  styleToHtmlStyleThemeLight,
} from "../formatter-utils/index.ts";

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (string: string): string =>
  string.replace(/["&'<>]/g, (character) => htmlEntities[character]!);

/** Every text of a record goes through it: escaped here, once. */
export function style(styles: Styles, string: string): string {
  if (!styles || styles.length === 0 || !string) {
    return escapeHtml(string);
  }

  return `<span style="${styles
    .map(
      (styleName) =>
        styleToHtmlStyleThemeLight[styleName as keyof StyleToHtmlStyle].open,
    )
    .join("; ")}">${escapeHtml(string)}</span>`;
}

export const HTMLFormatter: NightingaleFormatter = {
  format(record) {
    return formatRecordToString(record, style);
  },
};
