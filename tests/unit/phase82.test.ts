import { describe, expect, it } from "vitest";
import { finish } from "../../src/quiz";
import { LV, LV_HARD } from "../../src/quiz/levels";
import { firstOf, short, showOf, spotOf, strip } from "../../src/quiz/nurihint";
import { smartHint } from "../../src/quiz/hint";
import type { Q } from "../../src/quiz/types";

const mk = (s: Q["s"], o: Partial<Q>): Q => finish(s, { t: "x", big: "", sub: "", opts: [], ans: "", ...o } as any);
describe("82단계: 누리가 보여 주는 힌트", () => {
  it("계산은 구슬로, 큰 수는 십 막대로", () => {
    expect(showOf(mk("m", { big: "3 + 6 = ?", ans: "9" }))).toEqual({ k: "dots", op: "+", a: 6, b: 3 });
    expect(showOf(mk("m", { big: "9 − 4 = ?", ans: "5" }))).toEqual({ k: "dots", op: "-", a: 9, b: 4 });
    expect(showOf(mk("m", { big: "4 + ? = 10", ans: "6" }))).toEqual({ k: "dots", op: "?", a: 4, b: 6 });
    expect(showOf(mk("m", { big: "23 + 14 = ?", ans: "37" }))).toEqual({ k: "tens", op: "+", a: 23, b: 14 });
  });
  it("뛰어 세기 · 크기 비교 · 글자 수", () => {
    expect(showOf(mk("m", { big: "3, 5, 7, ?", sub: "규칙을 찾아봐요", ans: "9" }))).toEqual({ k: "hop", xs: [3, 5, 7, null], by: ["+2", "+2", "+2"] });
    expect(showOf(mk("m", { big: "46   18   30", sub: "가장 큰 수는?", ans: "46" }))).toEqual({ k: "size", ns: [46, 18, 30] });
    expect(showOf(mk("h", { big: "🐰", sub: "‘토끼’는 몇 글자일까요?", opts: ["2글자", "3글자"], ans: "2글자" }))).toEqual({ k: "syl", s: ["토", "끼"] });
  });
  it("첫소리는 답을 고르는 데 도움이 될 때만, 답을 다 말하지 않아요", () => {
    expect(firstOf(mk("h", { big: "🐰", sub: "이 그림의 이름은?", opts: ["토끼", "사자", "기린"], ans: "토끼" }))).toEqual({ k: "first", t: "ㅌ", say: "토" });
    expect(firstOf(mk("h", { sub: "?", opts: ["토끼", "토마토", "타조"], ans: "토끼" }))).toBeNull();
    expect(firstOf(mk("h", { sub: "?", opts: ["곰", "산", "집"], ans: "집" }))).toEqual({ k: "first", t: "ㅈ", say: "" });
  });
  it("글을 읽는 문제는 다시 읽을 문장 하나를 짚어요", () => {
    const q = mk("h", { big: "🐱", sub: "고양이가 털실 공을 굴렸어요. 누나가 살살 풀어 주었어요. 풀어 준 사람은 누구인가요?", opts: ["누나", "형", "엄마"], ans: "누나" });
    expect(spotOf(q)).toEqual({ k: "spot", t: "누나가 살살 풀어 주었어요." });
  });
  it("모든 과목 · 단계: 힌트 그림에 정답 수가 그대로 나오지 않고, 말은 한두 문장이에요", () => {
    const bad: string[] = []; let shown = 0, math = 0;
    for (const s of ["h", "m", "e", "s", "a", "c"] as const) for (const b of [LV[s], LV_HARD[s] || []]) for (const rows of b) for (const r of rows) for (let i = 0; i < 4; i++) {
      const q = finish(s, r.g()); if (q.f && !["mc", "listen", "keypad"].includes(q.f)) continue;
      const v = showOf(q);
      if (s === "m") { math++; if (v) shown++; }
      if (v?.k === "hop" && !v.xs.includes(null)) bad.push(q.t);
      if (v?.k === "dots" && !q.x?.ox) { const n = v.op === "+" ? v.a + v.b : v.op === "-" ? v.a - v.b : v.b; if (String(n) !== String(q.f === "keypad" ? q.x.n : strip(q.ans).match(/\d+/)?.[0] ?? n)) bad.push(q.t + strip(q.big) + strip(q.sub)); }
      const f = firstOf(q); if (f?.k === "first" && f.say === strip(q.ans)) bad.push("첫소리가 답 " + q.t);
      if (short(smartHint(q)).length > 75) bad.push("길어요 " + q.t + " " + short(smartHint(q)));
    }
    expect([...new Set(bad)].slice(0, 12)).toEqual([]);
    expect(shown / math).toBeGreaterThan(0.25);
  });
});
