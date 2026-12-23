import { test, expect } from "vitest";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { voiceHash, voiceKey } from "../../src/core/speech";
import { nuriLines } from "../../src/game/nurisay";
test("누리가 하는 말은 모두 아기 목소리 녹음이 있어요", () => {
  const L = nuriLines(), M = Object.fromEntries(L.map((t) => [voiceHash(t), voiceKey(t)]));
  expect(Object.keys(M).length).toBe(new Set(L.map(voiceKey)).size);
  for (const t of L) expect(t, t).not.toMatch(/undefined|\d/);
  if (process.env.NURI_OUT) { writeFileSync(process.env.NURI_OUT, JSON.stringify(M, null, 1)); return; }
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/nuri/index.json", "utf8")));
  for (const h in M) { expect(have.has(h), M[h]).toBe(true); expect(existsSync(`public/voice/nuri/${h}.mp3`), M[h]).toBe(true); }
});
