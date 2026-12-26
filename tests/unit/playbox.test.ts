import { beforeEach, expect, test, vi } from "vitest";
import { readFileSync, writeFileSync } from "node:fs";
import { BOX_END, BOX_HELLO, BOX_LOCK, CLUE, DIAL, LAB, SPOTS, WORDS, far, heavy, labSay, makeBox, wonSay } from "../../src/data/playbox";
import { TOYS, BOX_PAID, isGold, starFor, todayToy, toyDone, toyFrom, toyOpen, toyStars, toysOf } from "../../src/game/toybox";
import { ALL_QUESTS, type Step } from "../../src/data/quests";
import { MIXED, NTH, PLAY_SAY, pairOf } from "../../src/ui/questPlay";
import { NEXT, hasPic, picName } from "../../src/ui/quest";
import { FARM_ART, QUEST_ART } from "../../src/data/questArt";
import { voiceHash } from "../../src/core/speech";
import { blank } from "../../src/game/player";
import { encode } from "../../src/game/map";

const mem: Record<string, string> = {};
vi.stubGlobal("localStorage", { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; }, clear: () => { for (const k in mem) delete mem[k]; } });
const KINDS = 27, N = 120;
const all = (f: (s: Step, id: string, lv: number) => void, n = N) => { for (const t of TOYS) for (const lv of [0, 1, 2]) for (let i = 0; i < n; i++) for (const s of makeBox(t.id, lv)) f(s, t.id, lv); };
const P = (rg: string) => Object.assign(blank("pbox"), { n: "하늘", rg });
beforeEach(() => localStorage.clear());

test("장난감 스물일곱 개는 모두 이야기에 정말 나오는 놀이예요", () => {
  expect(TOYS.length).toBe(KINDS); expect(new Set(TOYS.map((t) => t.id)).size).toBe(KINDS); expect(new Set(TOYS.map((t) => t.at.join())).size).toBe(KINDS);
  for (const t of TOYS) { const s = ALL_QUESTS[t.at[0]].ep[t.at[1]].make().find((x) => x.part === 2)!; expect(s.k, t.name).toBe(makeBox(t.id, 0)[0].k); expect(hasPic(t.pic), t.pic).toBe(true); expect(toyFrom(...t.at)?.id).toBe(t.id); }
});

test("이야기를 끝낸 만큼만 장난감이 모이고, 별 · 황금 · 포인트가 규칙대로예요", () => {
  localStorage.setItem("kk-ev", "off");
  const p = P(encode([1])); const first = TOYS.filter((t) => t.at[0] === 0 && t.at[1] === 0);
  if (toysOf(P("0")).length === 0) { expect(toysOf(p)).toEqual(first); expect(toyOpen(p, TOYS[1])).toBe(false); expect(todayToy(p)).toBe(""); }
  const q = P("4".repeat(36)); expect(toysOf(q).length).toBe(KINDS); const day = "2030-01-02", now = todayToy(q, day); expect(TOYS.some((t) => t.id === now)).toBe(true);
  const other = TOYS.find((t) => t.id !== now)!.id;
  expect([0, 1, 2, 4, 5, 30].map(starFor)).toEqual([3, 3, 2, 2, 1, 1]);
  const a = toyDone(q, other, 0, 9, day); expect([a.stars, a.pt, a.best]).toEqual([1, 6, true]); expect(toyDone(q, other, 0, 9, day).best).toBe(false);
  toyDone(q, other, 0, 0, day); toyDone(q, other, 1, 0, day); expect(toyStars(q.id, other)).toEqual([3, 3, 0]);
  const g = toyDone(q, other, 2, 1, day); expect(g.gold && !!g.stk).toBe(true); expect(q.stk).toContain(g.stk); expect(isGold(toyStars(q.id, other))).toBe(true);
  expect(toyDone(q, other, 2, 0, day).gold).toBe(false); // 황금 선물은 한 번만
  expect(toyDone(q, now, 1, 0, day).pt).toBe(18); // 오늘의 장난감은 두 배
  for (let i = 7; i < BOX_PAID; i++) toyDone(q, other, 0, 0, day);
  const z = toyDone(q, other, 2, 0, day); expect([z.pt, z.capped]).toEqual([0, true]); expect(toyDone(q, other, 0, 0, "2030-01-03").pt).toBeGreaterThan(0);
  toyDone(q, other, 0, 20, day); expect(toyStars(q.id, other)[0]).toBe(3); // 별은 줄지 않아요
});

test("모든 문제는 풀 수 있고 그림 · 배경이 다 있어요", () => {
  all((s, id, lv) => {
    const at = `${id} ${lv} ${s.say}`, pic = (x: string) => expect(hasPic(x), at + " " + x).toBe(true);
    expect(s.say.length, at).toBeLessThanOrEqual(45); expect(!!QUEST_ART[s.bg!] || FARM_ART.includes(s.bg!), at + s.bg).toBe(true);
    if (s.k === "find") { [...s.yes, ...s.no].forEach(pic); expect(new Set([...s.yes, ...s.no]).size).toBe(s.yes.length + s.no.length); expect(s.yes.length + s.no.length).toBeLessThanOrEqual(9); expect(s.yes.length).toBeGreaterThan(2); }
    if (s.k === "mix") for (const t of s.todo) { expect(MIXED[[...t.of].sort().join("")]).toEqual([t.col, t.name]); expect(s.white || !t.of.includes(3)).toBeTruthy(); }
    if (s.k === "match") { for (const c of [...s.top, ...s.bot]) if (c.pic) pic(c.pic); expect(s.top.map(pairOf).sort()).toEqual(s.bot.map(pairOf).sort()); expect(new Set(s.bot.map((c) => JSON.stringify({ ...c, key: 0 }))).size, at).toBe(s.bot.length);
      for (const c of s.top) if (/[+-]/.test(c.txt || "")) { const [a, b] = c.txt!.split(/[+-]/).map(Number); expect(s.bot.find((x) => x.key === c.key)!.n).toBe(c.txt!.includes("+") ? a + b : a - b); expect(b).toBeGreaterThan(0); } }
    if (s.k === "sort") { for (const x of s.items) { pic(x.pic!); expect(s.bins[x.b]).toBeTruthy(); if (/몇 글자/.test(s.say)) expect(["한", "두", "세"][x.txt!.length - 1] + " 글자").toBe(s.bins[x.b].txt); if (/첫소리/.test(s.say)) expect("ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"[Math.floor((x.txt!.charCodeAt(0) - 0xac00) / 588)]).toBe(s.bins[x.b].txt); } s.bins.forEach((b) => pic(b.pic!)); }
    if (s.k === "trail") { [s.who, s.walker!, s.mark!].forEach(pic); expect(s.nums!.length).toBe(s.n); expect(s.n).toBeLessThanOrEqual(9); }
    if (s.k === "jump") { pic(s.who); expect(s.n).toBeLessThanOrEqual(6); expect(s.ms).toBeGreaterThanOrEqual(1000); }
    if (s.k === "pairs") { s.pics.forEach(pic); expect(new Set(s.pics).size).toBe(s.pics.length); expect(s.pics.length).toBe([[4, 6], [6], [8]][lv].find((n) => n === s.pics.length)); }
    if (s.k === "maze") { [s.who, s.goal].forEach(pic); if (s.get) pic(s.get); expect(s.w * s.h).toBeLessThanOrEqual(36); }
    if (s.k === "clock") for (const t of s.todo) { expect(t.h).toBeGreaterThan(0); expect(t.h).toBeLessThanOrEqual(12); expect(t.h).not.toBe(t.from); }
    if (s.k === "stars") expect(s.pts.length * s.by!).toBeLessThanOrEqual(100);
    if (s.k === "off") { pic(s.on); pic(s.off); }
    if (s.k === "place") { expect(new Set(s.todo.map((t) => t.at)).size).toBe(s.todo.length); for (const t of s.todo) { pic(t.pic); expect(t.at).toBeLessThan(s.w * s.h); const r = Math.floor(t.at / 3), c = t.at % 3; expect(t.say.includes("맨 위")).toBe(r === 0); expect(t.say.includes("맨 아래")).toBe(r === s.h - 1); expect(t.say.includes("왼쪽")).toBe(c === 0); expect(t.say.includes("오른쪽")).toBe(c === 2); } }
    if (s.k === "chain") { let w = s.first; for (const t of s.todo) { expect(t.ans[0]).toBe(w[w.length - 1]); expect(t.no.length).toBe(2); for (const x of t.no) expect(x[0]).not.toBe(w[w.length - 1]); w = t.ans; } }
    if (s.k === "memo") { [...s.pics, ...s.no].forEach(pic); expect(new Set([...s.pics, ...s.no]).size, at).toBe([6, 8, 10][lv]); for (const x of s.pics) expect(picName(x), x).toBeTruthy(); }
    if (s.k === "pay") for (const t of s.todo) { pic(t.pic); expect(t.won % 50 === 0 && t.won < 1000).toBe(true); expect(t.say).toBe(wonSay(t.won)); }
    if (s.k === "code") for (const t of s.todo) { const d = far(t.w, t.h, t.at, t.to, t.wall); expect(d).toBeLessThanOrEqual(8); if (s.loop) expect(d).toBe(6); }
    if (s.k === "scale") for (const t of s.todo) { pic(t.pic); expect(t.n).toBeLessThanOrEqual(9); }
    if (s.k === "clue") { s.who.forEach(pic); expect(new Set(s.who).size).toBe(s.who.length); expect(s.who.length - new Set(s.todo.flatMap((t) => t.out)).size).toBe(1); expect(s.todo.every((t) => t.out.length > 0)).toBe(true); expect(s.todo.flatMap((t) => t.out).length).toBe(s.who.length - 1); }
    if (s.k === "tens") { expect(s.n % 10).toBeGreaterThan(0); expect(s.n).toBeLessThan(40); }
    if (s.k === "test") { s.items.forEach((x) => pic(x.pic)); expect(new Set(s.items.map((x) => x.y)).size).toBe(2); expect(s.items.length).toBe(lv + 3); }
    if (s.k === "talk") expect(s.todo.length).toBe([3, 5, 7][lv]);
    if (s.k === "share") { s.to.forEach(pic); pic(s.pic); expect(s.n % s.to.length).toBe(0); }
    if (s.k === "dial") for (const t of s.todo) expect(t.n).toBeLessThan(100);
    if (s.k === "jig") expect(QUEST_ART[s.pic] || FARM_ART.includes(s.pic), s.pic).toBeTruthy();
  });
});

test("할 때마다 새 문제가 나와요", () => {
  for (const t of TOYS) for (const lv of [0, 1, 2]) { const S = new Set(Array.from({ length: 150 }, () => JSON.stringify(makeBox(t.id, lv), (k, v) => (["done", "bg"].includes(k) ? 0 : v)))); expect(S.size, t.name + lv).toBeGreaterThan(["band", "light"].includes(t.id) ? 0 : 5); }
});

/** 놀이 상자에서 들리는 말 모두 */
const LINES = () => {
  const S = new Set([...BOX_END, BOX_HELLO, BOX_LOCK, NEXT, "다섯!", ...PLAY_SAY, ...SPOTS, ...Object.values(CLUE).flat(), ...DIAL.flat().map(([t]) => t), ...WORDS.map((w) => w + "!")]);
  for (let i = 1; i < 10; i++) { S.add(heavy(i)); for (const h of [0, 50]) S.add(wonSay(i * 100 + h)); } for (const m of ["water", "magnet"] as const) for (const [, n] of LAB[m]) S.add(labSay(m, n));
  for (const by of [1, 2, 3, 5, 10]) for (let i = 1; i <= 10; i++) S.add(`${NTH[i * by]} 번은 어디 있을까요?`);
  all((s) => { S.add(s.say); if ("hint" in s) S.add(s.hint); if ("done" in s) S.add(s.done); if (s.k === "clock") for (const t of s.todo) S.add(t.say); if (s.k === "sort") for (const x of s.items) S.add(x.txt!); if (s.k === "talk") for (const t of s.todo) S.add(t.ko); }, 400);
  return [...S];
};
test("놀이 상자의 말은 모두 녹음이 있어요", () => {
  const M: Record<string, string> = {}; for (const t of LINES()) M[voiceHash(t)] = t;
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8"))), no = Object.fromEntries(Object.entries(M).filter(([h]) => !have.has(h)));
  if (process.env.BOX_OUT) return writeFileSync(process.env.BOX_OUT, JSON.stringify(no, null, 1));
  expect(Object.values(no)).toEqual([]);
});
