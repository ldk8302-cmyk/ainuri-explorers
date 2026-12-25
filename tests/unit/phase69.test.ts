import { describe, it, expect } from "vitest";
import { SCI, TOPICS } from "../../src/quiz/lvsci";
import { SCI_H, LEGS, RID1, RID5 } from "../../src/quiz/lvsciH";
import { LV, LV_HARD, LV_INFO } from "../../src/quiz/levels";
import { finish, validate } from "../../src/quiz/index";
import { smartHint, wayOf } from "../../src/quiz/hint";
import { skillOf } from "../../src/game/skills";
import { HARD_STK, hasHard } from "../../src/game/levels";
import * as A from "../../src/art/sciArt";

const N = 150;
const QS = [["기본", SCI], ["도전", SCI_H]].flatMap(([m, B]) => (B as typeof SCI).flatMap((rows, l) => rows.flatMap((r) => [...Array(N)].map(() => ({ m, lv: l + 1, q: finish("s", r.g()) as any })))));
const of = (t: string) => QS.filter((x) => x.q.t === "lv:" + t).map((x) => x.q);
const plain = (s: string) => String(s).replace(/<small[\s\S]*?<\/small>/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

describe("69단계: 과학 다섯 단계 · 🔥 도전", () => {
  it("제목과 주제가 선생님이 정한 그대로이고, 기본도 도전도 모든 주제를 다뤄요", () => {
    expect(LV_INFO.s.map((x) => x.title)).toEqual(["자연 탐험", "신기한 과학", "과학 원리", "재미있는 실험", "꼬마 과학자"]);
    expect(TOPICS.map((x) => x.length)).toEqual([5, 6, 5, 6, 8]); expect(LV.s).toBe(SCI); expect(LV_HARD.s).toBe(SCI_H); expect(hasHard("s")).toBe(true); expect(HARD_STK.s).toHaveLength(6);
    for (const B of [SCI, SCI_H]) B.forEach((rows, l) => {
      expect(rows.length).toBeGreaterThanOrEqual(15); expect(new Set(rows.map((r) => r.d)).size).toBeGreaterThanOrEqual(3);
      TOPICS[l].forEach((t, i) => expect(rows.filter((r) => r.tp === i).length, t).toBeGreaterThanOrEqual(1));
    });
    const all = [...SCI, ...SCI_H].flat().map((r) => r.t); expect(new Set(all).size).toBe(all.length);
  });
  it("모든 문제가 규칙에 맞고, 푸는 방법과 약한 곳 분류가 있어요 · 답을 미리 말하지 않아요", () => {
    const bad = new Set<string>();
    for (const { q } of QS) {
      const v = validate(q); if (v) bad.add(q.t + " " + v);
      if (!skillOf("s", q.t)) bad.add("분류 " + q.t);
      if (!q.x?.ox && !wayOf(q)) bad.add("힌트 " + q.t);
      if (/undefined|NaN|null|\[object/.test(q.sub + q.big + q.opts.join() + (q.voice || "") + JSON.stringify(q.x || ""))) if (!/"slots":\[/.test(JSON.stringify(q.x || ""))) bad.add("빈 값 " + q.t);
      if (/[A-Za-z]/.test(plain(q.sub) + plain(q.opts.join(" ")))) bad.add("영어 " + q.t);
      if (new Set(q.opts).size !== q.opts.length) bad.add("같은 보기 " + q.t);
      const a = plain(q.ans); // 질문이나 힌트에 정답 글이 그대로 들어 있으면 안 돼요
      if (q.opts.length && !q.x?.ox && a.length >= 2 && /[가-힣]{2}/.test(a)) { const w = a.replace(/^[^가-힣]+/, ""); if (smartHint(q).includes(w)) bad.add(`힌트에 답 ${q.t} ${w}`); if (q.f !== "listen" && plain(q.sub).includes(w) && q.opts.filter((o: string) => plain(q.sub).includes(plain(o).replace(/^[^가-힣]+/, ""))).length < 2) bad.add(`질문에 답 ${q.t} ${w}`); }
    }
    expect([...bad]).toEqual([]);
  });
  it("그림자: 해의 반대쪽에 생기고, 해가 낮을수록 길어요 · 손전등에 가까울수록 커요", () => {
    const parse = (s: string) => { const sx = +s.match(/<circle cx="(\d+)" cy="(\d+)" r="11"/)![1], c = +s.match(/matrix\(1 0 (-?[\d.]+)/)![1]; return { sx, len: -c * 58 }; };
    for (const t of ["n2fside", "u2fshlen"]) for (const q of of(t)) for (const o of q.opts) {
      const { sx, len } = parse(o), low = Math.abs(sx - 80) === 60, high = Math.abs(sx - 80) === 24;
      const right = Math.sign(len) === (sx < 80 ? 1 : -1) && (low ? Math.abs(len) > 50 : high ? Math.abs(len) < 20 : true);
      expect(right, t).toBe(o === q.ans);
    }
    expect(A.flashSize(0)).toBeGreaterThan(A.flashSize(1)); expect(A.flashSize(1)).toBeGreaterThan(A.flashSize(2)); expect(A.flashSize(2)).toBeGreaterThanOrEqual(26);
  });
  it("자석 · 톱니바퀴 · 지구 · 줄다리기 · 지층을 그림에서 다시 따져도 답이 맞아요", () => {
    const cols = (s: string) => [...s.matchAll(/height="42" fill="(#\w+)"/g)].map((m) => (m[1] === "#ff6b6b" ? "빨강" : m[1] === "#5aa2ff" ? "파랑" : "?"));
    for (const q of of("n2fpole")) { const c = cols(q.big); expect(q.ans.includes("붙어요")).toBe(c[1] !== c[2]); }
    for (const q of of("u2fmagc")) { const c = cols(q.big), push = q.sub.includes("밀어내요"); expect(c[2]).toBe("?"); expect(plain(q.ans).includes(c[1])).toBe(push); }
    for (const q of of("u3fgear")) { const n = [...q.big.matchAll(/r="6" fill/g)].length, cw = (s: string) => /A[\d.]+ [\d.]+ 0 0 1/.test(s); expect(cw(q.ans)).toBe(n % 2 ? cw(q.big) : !cw(q.big)); }
    for (const q of of("n2wearth")) { const sx = +q.big.match(/<circle cx="(\d+)" cy="100" r="24"/)![1], kx = +q.big.match(/<image[^>]* x="([\d.]+)"/)![1] + 20; expect(q.ans.includes("낮")).toBe((sx < 160) === (kx < 160)); }
    for (const q of of("u3ftug")) { const xs = [...q.big.matchAll(/<image[^>]* x="([\d.]+)"/g)].map((m) => +m[1] + 17), l = xs.filter((x) => x < 160).length, r = xs.length - l; expect(q.ans).toContain(l > r ? "왼쪽" : l < r ? "오른쪽" : "그대로"); }
    for (const q of of("u1alegs")) { const n = q.x.need.map((c: string) => LEGS.find((x) => plain(c).endsWith(x[1]))![2]); expect(n).toEqual([...n].sort((a: number, b: number) => a - b)); expect(new Set(n).size).toBe(4); }
  });
  it("세 가지 힌트 문제: 힌트가 셋이고 보기 넷이 모두 달라요 · 힌트에 답이 없어요", () => {
    for (const x of [...RID1, ...RID5]) { expect(x[0].split("|")).toHaveLength(3); expect(new Set([x[1], ...x[2]].map((y) => y[1])).size).toBe(4); expect(x[0]).not.toContain(x[1][1]); }
  });
  it("세는 문제의 답이 그림과 같아요", () => {
    for (const q of of("u1aring")) expect(q.x.n).toBe([...q.big.matchAll(/stroke="#8a5a34"/g)].length);
    for (const q of of("n1apetal")) expect(q.x.n).toBe([...q.big.matchAll(/<ellipse/g)].length);
    for (const q of of("n4ftank")) { const ys = [...q.big.matchAll(/<image[^>]* y="([\d.]+)"/g)].map((m) => +m[1] + 22); expect(ys).toHaveLength(4); expect(q.x.n).toBe(ys.filter((y) => (q.sub.includes("떠 있는") ? y < 100 : y > 100)).length); }
  });
});
