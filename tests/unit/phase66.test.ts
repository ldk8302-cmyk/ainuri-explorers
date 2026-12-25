import { describe, it, expect, beforeEach } from "vitest";
import { MATH_H, PATS } from "../../src/quiz/lvmathH";
import * as K from "../../src/quiz/lvkorH";
import { sino } from "../../src/quiz/lvmath";
import { flipX, turnR } from "../../src/art/mathHard";
import { finish, pickLevel, validate } from "../../src/quiz/index";
import { smartHint, wayOf } from "../../src/quiz/hint";
import { skillOf } from "../../src/game/skills";
import { blank } from "../../src/game/player";
import { gradeOf, hardOn, hardStk, HARD_ALL, HARD_PERFECT, HARD_REWARD, LV_REWARD, masteredCount, recordLv, setHard } from "../../src/game/levels";
import { startStage, nextQuestion } from "../../src/game/stage";
import { longLines } from "../../src/ui/readAloud";
import { cho, hasJong } from "../../src/core/hangul";

const N = 150;
const mk = (s: "h" | "m", B: typeof MATH_H, n: number) => B.slice(0, n).flatMap((rows, l) => rows.flatMap((r) => [...Array(N)].map(() => ({ s, lv: l + 1, d: r.d, q: finish(s, r.g()) as any }))));
const QS = [...mk("m", MATH_H, 5), ...mk("h", K.KOR_H, 4)];
const of = (...t: string[]) => QS.filter((x) => t.includes(x.q.t)).map((x) => x.q);
const plain = (s: string) => String(s).replace(/<small[\s\S]*?<\/small>/g, "").replace(/<[^>]*>/g, " ").trim();
const nums = (s: string) => (plain(s).match(/\d+/g) || []).map(Number);
const val = (e: string) => { const t = plain(e).replace("= ?", "").match(/\d+|[+−]/g)!; let v = +t[0]; for (let i = 1; i < t.length; i += 2) v += (t[i] === "+" ? 1 : -1) * +t[i + 1]; return v; };

describe("66단계: 🔥 도전 문제", () => {
  it("모든 문제가 규칙에 맞고, 푸는 방법과 약한 곳 분류가 있어요", () => {
    const bad = new Set<string>();
    for (const { s, q } of QS) {
      const v = validate(q); if (v) bad.add(q.t + " " + v);
      if (!skillOf(s, q.t)) bad.add("분류 " + q.t);
      if (q.opts.length && !q.x?.ox && !wayOf(q)) bad.add("힌트 " + q.t);
      if (/undefined|NaN|null|\[object/.test(q.sub + q.big + q.opts.join() + (q.voice || ""))) bad.add("빈 값 " + q.t);
      if (!q.f && !q.x?.ox && q.opts.length < 3) bad.add("보기 수 " + q.t);
      const h = smartHint(q), a = plain(q.ans);
      if (q.opts.length && (/^정답은/.test(h) || (a.length >= 2 && /[가-힣]/.test(a) && h.includes(a)))) bad.add("힌트에 답 " + q.t + " " + a);
    }
    expect([...bad]).toEqual([]);
  });
  it("단계마다 문제 종류가 넉넉하고, 쉬운 것부터 어려운 것까지 있어요 · 한 종류는 한 단계에만", () => {
    for (const rows of [...MATH_H, ...K.KOR_H.slice(0, 4)]) { expect(rows.length).toBeGreaterThanOrEqual(9); expect(rows.every((r) => r.d)).toBe(true); expect(new Set(rows.map((r) => r.d)).size).toBeGreaterThanOrEqual(4); }
    const at: Record<string, Set<string>> = {}; for (const x of QS) (at[x.q.t] ||= new Set()).add(x.s + x.lv);
    for (const t in at) expect(at[t].size, t).toBe(1);
  });
  it("수학: 답을 다시 계산해도 똑같아요", () => {
    const A = (q: any) => (q.f === "keypad" ? q.x.n : parseInt(q.ans));
    for (const q of of("lv:mhadd", "lv:mhsub", "lv:mhsum3", "lv:mhmix", "lv:mhcar", "lv:mhbor")) expect(A(q), q.big).toBe(val(q.big));
    for (const q of of("lv:mhbig")) { const v = q.opts.map(val); expect(val(q.ans)).toBe(Math.max(...v)); expect(new Set(v).size).toBe(3); }
    for (const q of of("lv:mhfind")) { const n = nums(q.sub)[0]; q.x.cells.forEach((c: string, i: number) => expect(val(c) === n, c).toBe(q.x.hit.includes(i))); }
    for (const q of of("lv:mhrange")) { const [a, b] = nums(q.sub); q.x.cells.forEach((c: string, i: number) => expect(+c > a && +c < b).toBe(q.x.hit.includes(i))); }
    for (const q of of("lv:mhbetn")) { const [a, b] = nums(q.sub); expect(A(q)).toBe(b - a - 1); }
    for (const q of of("lv:mhmore")) { const [n, k] = nums(q.sub); expect(A(q)).toBe(/많이/.test(q.sub) ? n + k : n - k); expect(A(q)).toBeGreaterThan(0); expect(k).toBeGreaterThan(0); }
    for (const q of of("lv:mhboth")) { const [n, k] = nums(q.sub); expect(A(q)).toBe(2 * n + k); }
    for (const q of of("lv:mhdiff")) { const [n, k] = nums(q.sub); expect(2 * A(q) + k).toBe(n); }
    for (const q of of("lv:mhshare", "lv:mhbag")) { const [n, m] = nums(q.sub); expect(A(q) * m).toBe(n); }
    for (const q of of("lv:mhstart")) { const [a, b] = nums(q.sub); expect(A(q)).toBe(/버스/.test(q.sub) ? a + b : b - a); }
    for (const q of of("lv:mhsame")) { const [a, b, c] = nums(q.big); expect(c + A(q)).toBe(a + b); }
    for (const q of of("lv:mhsign")) { const [a, b, c, n] = nums(q.big), f = (o: string) => { const [x, y] = o.split(", "); return a + (x === "+" ? b : -b) + (y === "+" ? c : -c); }; expect(q.opts.filter((o: string) => f(o) === n)).toEqual([q.ans]); }
    for (const q of of("lv:mhfruit")) { const [aa, ab] = nums(q.big); expect(A(q)).toBe(ab - aa / 2); }
    for (const q of of("lv:mhfr3")) { const [a, b, c] = nums(q.big); expect(A(q)).toBe(c - (b - a / 3)); }
    for (const q of of("lv:mhlegs")) { const [t, l] = nums(q.sub); expect(A(q) * 4 + (t - A(q)) * 2).toBe(l); }
    for (const q of of("lv:mhgap")) { const [n, k] = nums(q.sub); expect(A(q)).toBe((n - 1) * k); }
    for (const q of of("lv:mhclue")) { const [k, s] = nums(q.sub), t = Math.floor(+q.ans / 10), o = +q.ans % 10; expect([t - o, t + o]).toEqual([k, s]); expect(q.opts.filter((v: string) => Math.floor(+v / 10) - (+v % 10) === k && Math.floor(+v / 10) + (+v % 10) === s)).toHaveLength(1); }
    for (const q of of("lv:mhover", "lv:mhhun")) { const m = nums(q.sub); expect(A(q)).toBe(q.t === "lv:mhover" ? m[0] * m[1] + m[2] : m[0] * m[1] + m[2] * m[3]); }
    for (const q of of("lv:mhbox")) { const m = nums(q.big), k = m[1] - m[0]; expect(m[3] - m[2]).toBe(k); expect(A(q)).toBe(m[4] + k); }
    for (const q of of("lv:mhwho")) { const [a, b, o] = nums(q.sub); expect(q.opts.filter((v: string) => +v > a && +v < b && +v % 10 === o)).toEqual([q.ans]); }
    for (const q of of("lv:mhsay3")) { const v = (o: string) => { const m = nums(o); return m.length === 2 ? m[0] - m[1] : m.length === 4 ? m[0] * m[1] + m[2] * m[3] : [...Array(100)].findIndex((_, i) => sino(i) === o); }; expect(v(q.ans)).toBe(Math.max(...q.opts.map(v))); expect(new Set(q.opts.map(v)).size).toBe(3); }
    for (const q of of("lv:mhox1")) { const [n, m, k] = nums(q.sub); expect(/맞/.test(q.ans)).toBe(m + k === n); }
    for (const q of of("trace:mhtens")) { const m = nums(q.sub); expect(+q.x.g).toBe(m[1] * 10 + m[3]); }
    for (const q of of("lv:mhtall4")) expect(q.sub.split(" ")[0].startsWith(q.ans)).toBe(true);
  });
  it("도형: 돌리고 뒤집은 무늬가 모두 서로 달라 보여요", () => {
    for (const p of PATS) { let c = p; const s = new Set<string>(); for (let i = 0; i < 4; i++) { s.add(JSON.stringify(c)); s.add(JSON.stringify(flipX(c))); c = turnR(c); } expect(s.size, JSON.stringify(p)).toBe(8); }
    for (const q of of("lv:mhturn", "lv:mhflip", "lv:mhfold", "lv:mhroad")) expect(q.opts, q.t).toHaveLength(4);
  });
  it("국어 자료: 정답이 하나뿐이에요", () => {
    for (const [a, m, b, w] of K.CHAIN3) { expect(m[0], m).toBe(a.at(-1)); expect(b[0], b).toBe(m.at(-1)); for (const x of w.split("|")) expect(x[0] === a.at(-1) && x.at(-1) === b[0], a + x + b).toBe(false); }
    const cs = (w: string) => [...w].map(cho).join("");
    for (const q of of("lv:hhcho")) expect(q.opts.filter((o: string) => cs(o) === cs(q.ans))).toHaveLength(1);
    for (const q of of("lv:hhjs")) for (const [c, b] of q.x.items) expect([...plain(c).replace(/[^가-힣]/g, "")].some(hasJong) ? 0 : 1, c).toBe(b);
    expect(K.TITLE).toHaveLength(K.LONG.length);
    for (const [, s, qs, ox] of K.LONG) { expect(s.length).toBeGreaterThan(70); for (const q of qs) expect(new Set(q.slice(1)).size).toBe(3); expect(ox[0]).not.toBe(ox[1]); }
    for (const [, ok, a, b] of K.DICT2) expect(new Set([ok, a, b]).size).toBe(3);
    for (const x of K.JOSA2) expect(x[3]).not.toContain(x[2]);
  });
});

describe("66단계: 도전 고르기 · 보상 · 기록", () => {
  beforeEach(() => { try { localStorage.clear(); } catch { /* */ } });
  it("기본 기록과 따로 쌓이고, 보상이 두 배보다 커요", () => {
    const p = blank("hd1"); expect(hardOn(p, "m")).toBe(false); setHard(p, "m", true); expect(hardOn(p, "m")).toBe(true); expect(hardOn(p, "h")).toBe(false);
    setHard(p, "c", true); expect(hardOn(p, "c")).toBe(true); setHard(p, "c", false); expect(hardOn(p, "c")).toBe(false); // 여섯 과목 모두 도전이 있어요
    const pt = p.pt, g = recordLv(p, "m", 2, 85, true);
    expect(g.first && g.pt === HARD_REWARD && p.pt === pt + HARD_REWARD).toBe(true); expect(HARD_REWARD).toBeGreaterThan(LV_REWARD * 2);
    expect(gradeOf(p, "m", 2, true)).toBe(2); expect(gradeOf(p, "m", 2)).toBe(0); expect(hardStk(p, "m")).toEqual([false, true, false, false, false, false]);
    expect(recordLv(p, "m", 2, 100, true).pt).toBe(HARD_PERFECT); expect(recordLv(p, "m", 2, 100, true).pt).toBe(0);
    for (const l of [1, 3, 4]) recordLv(p, "m", l, 80, true);
    const z = recordLv(p, "m", 5, 80, true); expect(z.all && z.pt).toBe(HARD_REWARD + HARD_ALL); expect(hardStk(p, "m")[5]).toBe(true); expect(masteredCount(p, "m")).toBe(0);
  });
  it("도전 단계와 도전 골고루 섞기: 도전 문제만 나와요", () => {
    const p = blank("hd2");
    for (const s of ["h", "m"] as const) for (const lv of [0, 1, 2, 3, 4]) {
      const S = startStage(p, s, false, undefined, -1, lv, true); const ks = new Set<string>(), re = s === "m" ? /^(lv:mh|trace:mh)/ : /^(lv:hh|trace:(hhone|hhdict))/;
      for (let i = 0; i < 10; i++) { const q = nextQuestion(S, p); expect(q.t).toMatch(re); ks.add(q.key); S.i++; }
      expect(ks.size).toBe(10);
    }
    expect(startStage(p, "x", true, undefined, 0, 0, true).lh).toBeUndefined();
    expect(pickLevel("m", 1, { used: new Set(), seenAt: new Map() }).t).not.toMatch(/^lv:mh(who|clue|over)/);
  });
  it("도전 말하기는 긴 문장만 읽어요", () => { const l = longLines(false); expect(l.length).toBeGreaterThan(100); expect(l.every((x) => x.t.length >= 22)).toBe(true); });
});
