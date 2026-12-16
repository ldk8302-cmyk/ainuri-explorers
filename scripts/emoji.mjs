/**
 * 게임에서 쓰는 이모지만 골라 Fluent Emoji(Flat, MIT 라이선스) SVG로 뽑아요.
 *  - src/ 안의 .ts 파일에서 이모지를 찾아요.
 *  - public/emoji/<코드>.svg 를 만들고, 목록을 src/art/emojiSet.ts 에 적어요.
 * 빌드할 때마다 자동으로 실행돼요(npm run build / npm run dev).
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const set = require("@iconify-json/fluent-emoji-flat/icons.json");
const chars = require("@iconify-json/fluent-emoji-flat/chars.json");

export const EMOJI_RE = /\p{Extended_Pictographic}(?:️|[\u{1F3FB}-\u{1F3FF}]|‍\p{Extended_Pictographic}️?)*/gu;
export const keyOf = (s) => [...s].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== "fe0f").join("-");

function files(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : p.endsWith(".ts") && !p.endsWith("emojiSet.ts") ? [p] : [];
  });
}

function body(name) {
  let n = name, guard = 0;
  while (!set.icons[n] && set.aliases?.[n] && guard++ < 5) n = set.aliases[n].parent;
  return set.icons[n]?.body;
}

const found = new Map();
for (const f of [...files(join(ROOT, "src")), join(ROOT, "index.html")]) {
  for (const m of readFileSync(f, "utf8").matchAll(EMOJI_RE)) found.set(keyOf(m[0]), m[0]);
}

const out = join(ROOT, "public", "emoji");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const ok = [], miss = [];
for (const [k, e] of [...found].sort()) {
  const name = chars[k] || chars[k + "-fe0f"];
  let b = name && body(name);
  // 세트에 없는 오른쪽 손가락은 왼쪽 손가락을 뒤집어서 써요
  if (!b && k === "1f449") b = `<g transform="translate(32 0) scale(-1 1)">${body("backhand-index-pointing-left")}</g>`;
  if (!b) { miss.push(e); continue; }
  writeFileSync(join(out, k + ".svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${set.width || 32} ${set.height || 32}" width="64" height="64">${b}</svg>`);
  ok.push(k);
}
writeFileSync(join(ROOT, "src", "art", "emojiSet.ts"),
  `// 자동 생성 파일(scripts/emoji.mjs). 직접 고치지 마세요.\n// Fluent Emoji Flat 그림이 있는 이모지 코드 목록\nexport const EMOJI_KEYS = ${JSON.stringify(ok.join(" "))};\n`);
console.log(`이모지 그림 ${ok.length}개 생성` + (miss.length ? `, 그림 없음 ${miss.length}개(기본 이모지로 보여요): ${miss.join(" ")}` : ""));
