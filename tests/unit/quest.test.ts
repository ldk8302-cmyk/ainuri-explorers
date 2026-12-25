import { expect, test } from "vitest";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { QUESTS, type Step } from "../../src/data/quests";
import { REG } from "../../src/data/regions";
import { CH_STORY } from "../../src/game/nuri";
import { voiceHash } from "../../src/core/speech";

/** 이야기 모험에서 읽어 주는 말 모두(문제 수가 바뀌는 말도 여러 번 만들어 모아요) */
const LINES = () => {
  const S = new Set(["맞았어요!", "잘했어요!", "바로 그거예요!", "하나!", "둘!", "셋!", "넷!"]);
  for (const i of "일이삼사오육칠팔구") S.add(`${i} 번은 어디 있을까요?`);
  for (const q of Object.values(QUESTS)) for (const e of q.ep) { S.add(e.gift + "!"); for (let i = 0; i < 300; i++) for (const s of e.make()) { S.add(s.say); if ("hint" in s) S.add(s.hint); if ("done" in s) S.add(s.done); } }
  for (const c of CH_STORY) for (const l of c.lines) S.add(l); // ⭐ 섬 이야기(77단계)
  return [...S];
};

test("동물 농장 이야기: 네 편, 만나기 → 단서 → 놀이 → 해결 → 선물 차례", () => {
  expect(REG[2].name).toBe("동물 농장");
  for (const q of Object.values(QUESTS)) {
    expect(q.ep.length).toBe(4);
    for (const e of q.ep) for (let i = 0; i < 100; i++) {
      const l = e.make(), parts = l.map((s) => s.part);
      expect(parts).toEqual([...parts].sort());
      expect(new Set(parts).size).toBe(5);
      expect(l.filter((s) => s.part === 1).length).toBeGreaterThanOrEqual(3);
      expect(l.filter((s) => s.part === 3).length).toBe(3);
      const z = l[l.length - 1]; expect(z.k === "tell" && z.end).toBe(true);
      for (const s of l) check(s);
    }
  }
});
function check(s: Step) {
  expect(s.say.length).toBeGreaterThan(5); expect(s.say.length).toBeLessThanOrEqual(45);
  if (s.k === "pick" || s.k === "listen") {
    expect(s.opts.length).toBe(3); expect(s.ans).toBeGreaterThanOrEqual(0);
    expect(new Set(s.opts.map((o) => JSON.stringify(o))).size).toBe(3);
  }
  if (s.k === "pick" && s.t === "q:seq") { const n = s.show!.map((c) => c.n); expect(s.opts[s.ans].n).toBe(n[0]! + 2); }
  if (s.k === "pick" && s.t === "q:add") expect(s.opts[s.ans].n).toBe(s.show!.filter((c) => c.pic).length);
  if (s.k === "pick" && s.en) expect(s.opts[s.ans].pic).toBe(s.en);
  if (s.k === "give") expect(s.pool).toBeGreaterThan(s.n);
  if (s.k === "order") expect(s.seq.every((n) => s.opts.some((o) => o.n === n))).toBe(true);
}

test("이야기 모험의 말과 동물 소리는 모두 녹음이 있어요", () => {
  const M: Record<string, string> = {}; for (const t of LINES()) M[voiceHash(t)] = t;
  // 새로 만들기: QUEST_OUT=q.json npx vitest run quest → python3 scripts/voice/story_ko.py q.json public/voice
  if (process.env.QUEST_OUT) { const have = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8"))); writeFileSync(process.env.QUEST_OUT, JSON.stringify(Object.fromEntries(Object.entries(M).filter(([h]) => !have.has(h))), null, 1)); return; }
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8")));
  expect(Object.entries(M).filter(([h]) => !have.has(h)).map(([, t]) => t)).toEqual([]);
  for (const k of ["hen", "cow", "sheep", "pig"]) expect(existsSync(`public/audio/ani/${k}.mp3`)).toBe(true);
  const en = new Set<string>(JSON.parse(readFileSync("public/voice/index.json", "utf8")));
  for (const w of ["hen", "pig", "sheep"]) expect(en.has(voiceHash(w))).toBe(true);
});
