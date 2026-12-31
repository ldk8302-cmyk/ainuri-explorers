import { describe, it, expect } from "vitest";
import { ENG, SEN, full, swap, QA, SAY, plainE } from "../../src/quiz/lveng";
import { ENG_H, _lvengH, RID } from "../../src/quiz/lvengH";
import { LV_HARD, LV_INFO } from "../../src/quiz/levels";
import { finish, validate } from "../../src/quiz/index";
import { smartHint, wayOf } from "../../src/quiz/hint";
import { skillOf } from "../../src/game/skills";
import { voiceParts } from "../../src/core/speech";
import { enWords, linesEn } from "../../src/ui/readAloud";
import { HARD_STK, hasHard } from "../../src/game/levels";

const N = 150;
const QS = [["기본", ENG], ["도전", ENG_H]].flatMap(([m, B]) => (B as typeof ENG).slice(0, 4).flatMap((rows, l) => rows.flatMap((r) => [...Array(N)].map(() => ({ m, lv: l + 1, d: r.d, q: finish("e", r.g()) as any })))));
const of = (...t: string[]) => QS.filter((x) => t.includes(x.q.t)).map((x) => x.q);
const plain = (s: string) => String(s).replace(/<small[\s\S]*?<\/small>/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const AZ = "abcdefghijklmnopqrstuvwxyz", NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

describe("68단계: 영어 다섯 단계 · 🔥 도전", () => {
  it("제목이 선생님이 정한 다섯 가지이고, 도전과 도전 스티커가 있어요", () => {
    expect(LV_INFO.e.map((x) => x.title)).toEqual(["알파벳", "단어", "문장", "회화", "읽기"]);
    expect(hasHard("e")).toBe(true); expect(LV_HARD.e).toBe(ENG_H); expect(HARD_STK.e).toHaveLength(6);
  });
  it("모든 문제가 규칙에 맞고, 푸는 방법과 약한 곳 분류가 있어요", () => {
    const bad = new Set<string>();
    for (const { q } of QS) {
      const v = validate(q); if (v) bad.add(q.t + " " + v);
      if (!skillOf("e", q.t)) bad.add("분류 " + q.t);
      if (q.t.startsWith("lv:") && !q.x?.ox && !wayOf(q)) bad.add("힌트 " + q.t);
      if (/undefined|NaN|null|\[object/.test(q.sub + q.big + q.opts.join() + (q.voice || "") + (q.ko || ""))) bad.add("빈 값 " + q.t);
      if (q.opts.length && !q.x?.ox && q.opts.length < 3 && q.t !== "lv:esan") bad.add("보기 수 " + q.t);
      if (new Set(q.opts).size !== q.opts.length) bad.add("같은 보기 " + q.t);
      if (q.opts.length && /^정답은/.test(smartHint(q))) bad.add("힌트에 답 " + q.t);
      if (!/[가-힣]/.test(q.sub + (q.ko || ""))) bad.add("한국어 도움말 " + q.t);
    }
    expect([...bad]).toEqual([]);
  });
  it("단계마다 종류가 넉넉하고, 듣기 · 읽기 · 쓰기 · 말하기가 모두 있어요 · 한 종류는 한 단계에만", () => {
    for (const rows of [...ENG.slice(0, 4), ...ENG_H.slice(0, 4)]) { expect(rows.length).toBeGreaterThanOrEqual(14); expect(rows.every((r) => r.d)).toBe(true); expect(new Set(rows.map((r) => r.d)).size).toBe(5); }
    for (const m of ["기본", "도전"]) for (const lv of [1, 2, 3, 4]) { const f = new Set(QS.filter((x) => x.m === m && x.lv === lv).flatMap((x) => [x.q.f || "mc", ...(x.q.big === "🎧" ? ["listen"] : [])])); for (const k of ["listen", "mc", "trace", "speak"]) expect(f.has(k), m + lv + k).toBe(true); }
    const at: Record<string, Set<string>> = {}; for (const x of QS) (at[x.q.t] ||= new Set()).add(x.m + x.lv);
    for (const t in at) expect(at[t].size, t).toBe(1);
  });
  it("알파벳: 순서와 글자를 다시 따져도 답이 맞아요", () => {
    const i = (c: string) => AZ.indexOf(c.toLowerCase());
    for (const q of of("lv:eanext")) expect(i(q.ans)).toBe(i(q.en[6]) + 1);
    for (const q of of("lv:ehbefore")) expect(i(q.ans) + 1).toBe(i(q.big.match(/→ (\w)/)[1]));
    for (const q of of("lv:ehback")) expect(i(q.ans) + 3).toBe(i(plain(q.big)[0]));
    for (const q of of("lv:ehabc", "lv:eaord")) { const s = q.x.need.join(""); expect([...s].sort().join("")).toBe(s); }
    for (const q of of("lv:eafind")) q.x.cells.forEach((c: string, k: number) => expect(c.toLowerCase() === plainE(q.sub).slice(-2, -1)).toBe(q.x.hit.includes(k)));
    for (const q of of("lv:ehcount")) expect([...plain(q.big).replace(/[^a-z]/g, "")].filter((c) => c === q.ko.match(/에 (\w)/)[1])).toHaveLength(+q.ans);
    for (const [a, b, c] of _lvengH.BOTH) expect([...new Set(a)].filter((x) => b.includes(x)), a + b).toEqual([c]);
  });
  it("단어: 끝소리 · 덧셈 · 수가 맞아요", () => {
    const g = (w: string) => _lvengH.RHY.find((x) => x.includes(w));
    for (const q of of("lv:ehrhy")) expect(q.opts.filter((o: string) => g(o) === g(plain(q.big)))).toEqual([q.ans]);
    for (const q of of("lv:ehsum")) { const [a, b] = q.big.match(/(\w+) \+ (\w+)/).slice(1).map((x: string) => NUM.indexOf(x)); expect(NUM.indexOf(q.ans)).toBe(a + b); }
    for (const x of RID) { expect(x[0].split("|")).toHaveLength(3); expect(new Set([x[1], ...x[2]].map((y) => y[1])).size).toBe(4); }
  });
  it("문장 · 회화: 카드로 만든 문장이 하나뿐이고, 오답이 정답과 달라요", () => {
    for (const s of SEN) { expect(new Set([full(s[1]), ...s[2].split("|").map((w) => swap(s[1], w))]).size, s[0]).toBe(3); expect(full(s[1]).split(" ").length).toBeLessThanOrEqual(6); }
    for (const q of of("lv:esord", "lv:ehord", "lv:ehdict", "lv:ehmkq", "lv:etmake")) { expect(q.x.need[0]).toMatch(/^[A-Z]/); expect(q.x.need.at(-1)).toMatch(/[.?!]$/); expect(q.x.need.filter((w: string) => /[.?!]$/.test(w))).toHaveLength(1); expect(new Set(q.x.pool).size).toBe(q.x.pool.length); }
    for (const q of QA) expect(q[3]).not.toContain(q[2]);
    for (const s of SAY) expect(s[2]).not.toContain(s[1]);
  });
  it("답을 생각해서 쓰는 문제는 답이 화면에 보이지 않아요", () => {
    for (const q of of("trace:ehnext", "trace:ehlow", "trace:ehfirst", "trace:ehdict", "trace:ehbe", "trace:eskey", "trace:eahear", "trace:eafirst", "trace:ehyn")) expect(q.x.blind, q.t).toBe(true);
  });
  it("5단계 읽기: 기본은 3~7낱말, 도전은 8~12낱말 · 파랑새반 책은 파랑새반에서만", () => {
    const a = linesEn(false), b = linesEn(false, true);
    expect(a.length).toBeGreaterThan(300); expect(b.length).toBeGreaterThan(80);
    expect(a.every((x) => enWords(x.t) >= 3 && enWords(x.t) <= 7 && !/[가-힣]/.test(x.t) && /[가-힣]/.test(x.ko!) && x.b.cat !== "blue" && x.b.cat !== "pu")).toBe(true);
    expect(b.every((x) => enWords(x.t) >= 8 && enWords(x.t) <= 12)).toBe(true);
    expect(linesEn(true).length).toBeGreaterThan(a.length);
  });
  it("녹음: 통째 녹음이 없으면 문장마다 나눠요(한 낱말은 마침표 없이)", () => {
    expect(voiceParts("Which one did you not hear? Lion. Ice cream. I like it.")).toEqual(["Which one did you not hear?", "Lion", "Ice cream.", "I like it."]);
  });
});
