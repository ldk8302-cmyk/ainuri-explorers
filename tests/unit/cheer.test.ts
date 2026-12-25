import { expect, test } from "vitest";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { CHEER, CHEER_ALL, cheer } from "../../src/data/cheer";
import { voiceHash } from "../../src/core/speech";

test("칭찬 · 축하하는 말은 모두 녹음이 있어요(기계 목소리로 나오지 않아요)", () => {
  const M = Object.fromEntries(CHEER_ALL.map((t) => [voiceHash(t), t]));
  if (process.env.CHEER_OUT) return writeFileSync(process.env.CHEER_OUT, JSON.stringify(M, null, 1));
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8"))), tm = JSON.parse(readFileSync("public/voice/tm.json", "utf8"));
  expect(Object.entries(M).filter(([h]) => !have.has(h) || !tm[h]).map(([, t]) => t)).toEqual([]);
});
test("같은 칭찬을 바로 되풀이하지 않아요", () => { let a = ""; for (let i = 0; i < 300; i++) { const b = cheer("ok"); expect(CHEER.ok).toContain(b); expect(b).not.toBe(a); a = b; } });
test("화면 코드는 칭찬하는 말을 직접 쓰지 않고 cheer()로 골라요", () => {
  for (const f of ["src/main.ts", ...readdirSync("src/ui").filter((x) => x.endsWith(".ts")).map((x) => "src/ui/" + x)]) for (const m of readFileSync(f, "utf8").matchAll(/\bsay\((?:rp\()?[`"[][^;]*?(축하해요|정답!|맞았어요|잘했어요|백 점|대단해요)[^;]*/g)) throw new Error(f + ": " + m[0].slice(0, 80));
});
