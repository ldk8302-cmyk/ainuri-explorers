import { it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import data from "unicode-emoji-json/data-by-emoji.json";

/** 오래된 휴대폰에서도 보이도록 이모지는 Emoji 12.0 이하만 써요 */
it("문제·화면에 쓰는 이모지는 Emoji 12 이하", () => {
  const D = data as Record<string, { emoji_version: string }>;
  const strip = (e: string) => e.replace(/️/g, "");
  const ver: Record<string, number> = {};
  for (const [e, v] of Object.entries(D)) ver[strip(e)] = parseFloat(v.emoji_version);
  const bad: string[] = [];
  const dirs = ["src/quiz", "src/ui", "src", "src/data", "src/game"];
  const seg = new Intl.Segmenter("ko", { granularity: "grapheme" });
  for (const dir of dirs) for (const f of readdirSync(dir).filter((x) => /\.ts$/.test(x))) {
    const src = readFileSync(join(dir, f), "utf8");
    for (const { segment } of seg.segment(src)) {
      if (!/\p{Extended_Pictographic}/u.test(segment)) continue;
      const v = ver[strip(segment)];
      if (v !== undefined && v > 12) bad.push(`${f}: ${segment} (${v})`);
    }
  }
  expect(bad).toEqual([]);
});
