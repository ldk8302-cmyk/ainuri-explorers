/**
 * 퀴즈 그림 통일: scripts/emoji.mjs 다음에 실행해요.
 * src/art/toyEmoji.ts 의 이모지를 그림책 그림(src/art/toy.ts)으로 public/emoji/<코드>.svg 에 덮어써요.
 */
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TOYS } from "../src/art/toy";
import { TOY_EMOJI } from "../src/art/toyEmoji";

const out = join(process.cwd(), "public", "emoji");
const keyOf = (s: string) => [...s].map((c) => c.codePointAt(0)!.toString(16)).filter((h) => h !== "fe0f").join("-");
let n = 0;
for (const [e, k] of Object.entries(TOY_EMOJI)) {
  const t = TOYS[k], f = join(out, keyOf(e) + ".svg");
  if (!t) throw new Error("그림 없음: " + k);
  if (!existsSync(f)) continue; // 게임에서 안 쓰는 이모지
  writeFileSync(f, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 108" width="64" height="64">${t.d(t.pal[0])}</svg>`);
  n++;
}
console.log(`그림책 그림으로 바꾼 이모지 ${n}개`);
