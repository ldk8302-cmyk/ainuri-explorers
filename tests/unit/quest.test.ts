import { expect, test } from "vitest";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { QUESTS, type Step } from "../../src/data/quests";
import { COMPASS, HOUR } from "../../src/data/questCompass";
import { readOpts } from "../../src/data/questKit";
import { REG } from "../../src/data/regions";
import { CH_STORY } from "../../src/game/nuri";
import { PLAY_SAY, makeMaze, pairOf } from "../../src/ui/questPlay";
import { FARM_ART, QUEST_ART } from "../../src/data/questArt";
import { voiceHash } from "../../src/core/speech";

/** 지금 열린 이야기 + 그림을 기다리는 나침반 섬 이야기 */
const ALL = { ...QUESTS, ...COMPASS };
/** 이야기 모험에서 읽어 주는 말 모두(문제 수가 바뀌는 말도 여러 번 만들어 모아요) */
const LINES = () => {
  const S = new Set(["맞았어요!", "잘했어요!", "바로 그거예요!", "하나!", "둘!", "셋!", "넷!", ...PLAY_SAY]);
  for (const i of ["일", "이", "삼", "사", "오", "육", "칠", "팔", "구", "십", "십이", "십사", "십육", "십팔"]) S.add(`${i} 번은 어디 있을까요?`);
  for (const q of Object.values(ALL)) for (const e of q.ep) { S.add(e.gift + "!"); for (let i = 0; i < 150; i++) for (const s of e.make()) { S.add(s.say); if (s.k === "clock") for (const t of s.todo) S.add(t.say); if (s.k === "sort") for (const x of s.items) if (x.txt) S.add(x.txt); if (s.k === "trail" && s.marks) for (const m of s.marks) { S.add(m + "요일!"); S.add(m + "요일은 어디 있을까요?"); } for (const o of readOpts(s)) S.add(o); if ("hint" in s) S.add(s.hint); if ("done" in s) S.add(s.done); } }
  for (const c of CH_STORY) for (const l of c.lines) S.add(l); // ⭐ 섬 이야기(77단계)
  return [...S];
};

test("새싹 섬 · 나침반 섬 이야기 열두 곳: 네 편씩, 만나기 → 단서 → 놀이 → 해결 → 선물 차례", () => {
  expect(REG[2].name).toBe("동물 농장"); expect(Object.keys(QUESTS).slice(0, 6)).toEqual(["0", "1", "2", "3", "4", "5"]); expect(Object.keys(COMPASS)).toEqual(["6", "7", "8", "9", "10", "11"]);
  for (const q of Object.values(ALL)) {
    expect(q.ep.length).toBe(4);
    for (const e of q.ep) for (let i = 0; i < 40; i++) {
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
test("뜻을 묻는 문제는 보기까지 모두 읽어 주고, 글자를 읽어서 찾는 문제는 정답을 소리로 알려 주지 않아요", () => {
  for (const q of Object.values(ALL)) for (const e of q.ep) for (let i = 0; i < 30; i++) for (const s of e.make()) {
    const l = readOpts(s);
    if (l.length) { expect(l.every((x) => x.length > 0 && !/\d/.test(x)), s.say).toBe(true); if (s.k === "pick" && !/가운데/.test(s.say)) expect(s.say.includes(l[s.ans]), s.say).toBe(false); }
    if (s.k === "pick" && s.opts.every((o) => o.txt) && !/라고 쓴|바르게 읽어/.test(s.say) && /[무언어몇].*까요\?$/.test(s.say)) expect(l.length, s.say).toBe(s.opts.length);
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
  if (s.k === "pick" && s.en) expect(s.opts[s.ans].pic || s.opts[s.ans].col).toBe(({ red: "#e5483f", green: "#4fb35a", star: "bigstar", flower: "flower-joy", clock: "ck-clock", sun: "sky-noon", moon: "sky-night", house: "house", doctor: "job-doc", leaf: "maple" } as Record<string, string>)[s.en] || s.en);
  if (s.k === "match") expect(s.top.map(pairOf).sort()).toEqual(s.bot.map(pairOf).sort());
  if (s.k === "sort") for (const x of s.items) expect(s.bins[x.b]).toBeTruthy();
  if (s.k === "find") { expect(s.yes.length + s.no.length).toBeLessThanOrEqual(9); expect(s.yes.some((x) => s.no.includes(x))).toBe(false); }
  if (s.k === "pick" && s.t === "q:sub") expect(s.opts[s.ans].n).toBe(s.show!.filter((c) => !c.off).length);
  if (s.k === "pick" && s.t === "q:need" && s.show!.some((c) => c.off)) expect(s.opts[s.ans].n).toBe(s.show!.filter((c) => c.off).length);
  if (s.bg) expect(FARM_ART.includes(s.bg) || !!QUEST_ART[s.bg] || /^(ht|ck|tw|fr|ms|cp)-/.test(s.bg)).toBe(true);
  if (s.k === "clock") for (const t of s.todo) expect(t.h).toBe(HOUR.findIndex((h) => h && t.say.replace("열두 시", "12").includes(h)) > 0 && !t.say.includes("열두 시") ? HOUR.findIndex((h, i) => h && t.say.includes(h) && !HOUR.some((g, j) => j !== i && g.length > h.length && t.say.includes(g))) : 12);
  if (s.k === "pairs") { expect(new Set(s.pics).size).toBe(s.pics.length); expect([4, 6]).toContain(s.pics.length); }
  if (s.k === "maze") expect(s.w * s.h).toBeLessThanOrEqual(25);
  if (s.k === "give") expect(s.pool).toBeGreaterThan(s.n);
  if (s.k === "order") expect(s.seq.every((n) => s.opts.some((o) => o.n === n))).toBe(true);
}

test("이야기 모험의 말과 동물 소리는 모두 녹음이 있어요", () => {
  const M: Record<string, string> = {}; for (const t of LINES()) M[voiceHash(t)] = t;
  // 새로 만들기: QUEST_OUT=q.json npx vitest run quest → python3 scripts/voice/story_ko.py q.json public/voice
  if (process.env.QUEST_OUT) { const have = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8"))); writeFileSync(process.env.QUEST_OUT, JSON.stringify(Object.fromEntries(Object.entries(M).filter(([h]) => !have.has(h))), null, 1)); return; }
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8")));
  expect(Object.entries(M).filter(([h]) => !have.has(h)).map(([, t]) => t)).toEqual([]);
  for (const k of ["hen", "cow", "sheep", "pig", "cat", "dog", "bird", "rain", "waves", "brush", "snore", "knock", "horn", "siren", "fire", "alarm"]) expect(existsSync(`public/audio/ani/${k}.mp3`)).toBe(true);
  const en = new Set<string>(JSON.parse(readFileSync("public/voice/index.json", "utf8")));
  for (const w of Object.values(ALL).flatMap((q) => q.ep.flatMap((e) => e.make().flatMap((x) => (x.k === "pick" && x.en ? [x.en] : []))))) expect(en.has(voiceHash(w))).toBe(true);
});

test("미로는 어디서든 도착할 수 있고 주울 것 셋도 모두 갈 수 있어요", () => {
  const D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  for (let k = 0; k < 200; k++) {
    const w = 4 + (k % 2), h = 4 + (k % 3 ? 0 : 1), m = makeMaze(w, h, true), S = new Set([m.at]), q = [m.at];
    while (q.length) { const c = q.pop()!; for (let d = 0; d < 4; d++) if (!m.wall[c][d]) { const n = c + D[d][0] + D[d][1] * w; if (!S.has(n)) { S.add(n); q.push(n); } } }
    expect(S.size).toBe(w * h); expect(m.get.length).toBe(3); expect(m.get.includes(m.goal) || m.get.includes(m.at)).toBe(false);
  }
});
