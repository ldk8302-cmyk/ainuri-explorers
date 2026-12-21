import { test, expect } from "vitest";
import { writeFileSync, readFileSync } from "fs";
import { GEN, finish, voiceOf } from "../../src/quiz";
import { genLevel } from "../../src/quiz/levels";
import { letterSay, voiceHash } from "../../src/core/speech";
import { STORIES } from "../../src/data/stories";
const plain = (t: string) => t.replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim();
/** 영어 읽기 문장 모으기 → 미리 만든 녹음(public/voice)이 거의 다 있는지 확인.
 * 녹음 새로 만들기: VOICE_OUT=corpus.json npx vitest run voice → python3 scripts/voice/synth.py corpus.json 모델.onnx public/voice */
test("영어 읽기 문장은 대부분 미리 만든 녹음이 있어요", () => {
  const S = new Set<string>();
  const add = (t: any) => { if (typeof t !== "string") return; const p = plain(t); if (p && !/[가-힣]/.test(p) && /[a-zA-Z]/.test(p)) S.add(p); };
  for (let d = 1; d <= 5; d++) for (let i = 0; i < (process.env.VOICE_OUT ? 8000 : 1500); i++) {
    for (const raw of [(() => { try { return genLevel("e", d); } catch { return null; } })(), (() => { try { return GEN.e(d); } catch { return null; } })()]) {
      if (!raw) continue; let q; try { q = finish("e", raw); } catch { continue; }
      const v = voiceOf(q); if (v.lang.startsWith("en")) add(v.text);
      add(q.en); if (String(q.x?.lang || "").startsWith("en")) add(q.x.say);
      for (const o of q.opts || []) { const p = plain(o); if (p && !/[가-힣]/.test(p) && !/^[\d\s]+$/.test(p)) add(letterSay(p)); }
    }
  }
  for (const c of "abcdefghijklmnopqrstuvwxyz") add(letterSay(c));
  for (const b of STORIES) for (const pg of b.pages) add(pg[2]);
  const M: Record<string, string> = {};
  for (const t of [...S].sort()) { const h = voiceHash(t); if (M[h] && M[h].toLowerCase() !== t.toLowerCase()) throw new Error("collide " + t); M[h] = t; }
  if (process.env.VOICE_OUT) writeFileSync(process.env.VOICE_OUT, JSON.stringify(M));
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/index.json", "utf8")));
  const keys = Object.keys(M), hit = keys.filter((h) => have.has(h)).length;
  expect(keys.length).toBeGreaterThan(1000);
  expect(hit / keys.length).toBeGreaterThan(0.9);
});

test("녹음 열쇠: 대소문자·그림 글자·따옴표는 같은 문장으로 봐요", () => {
  expect(voiceHash("Find the <b>Cat</b> 🐱")).toBe(voiceHash("find the cat"));
  expect(voiceHash("What is “fish”?")).toBe(voiceHash('what is "fish"?'));
  expect(voiceHash("cat")).not.toBe(voiceHash("cats"));
  expect(voiceHash("x")).toMatch(/^[0-9a-f]{8}$/);
});
