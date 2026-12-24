import { describe, it, expect } from "vitest";
import { heardOk, similar, jamo, micOn } from "../../src/core/listen";
import { genLevel, LV_SUBJ, LV_MAX } from "../../src/quiz/levels";
import { finish, validate, pickLevel } from "../../src/quiz";
import { glyphOf, glyphCells, scoreTrace } from "../../src/data/strokes";

describe("18단계: 🎤 말하기 판정", () => {
  it("자음·모음으로 풀어요", () => { expect(jamo("곰")).toBe("ㄱㅗㅁ"); });
  it("붙여 말하거나 조금 다르게 들려도 맞아요", () => {
    expect(heardOk(["나비"], ["나비예요"], "ko-KR")).toBe(true);
    expect(heardOk(["토끼가 밥을 먹어요."], ["토끼가 밥을 먹어요"], "ko-KR")).toBe(true);
    expect(heardOk(["토끼가 밥을 먹어요."], ["토끼가 밥 먹어요"], "ko-KR")).toBe(true);
    expect(heardOk(["I see a cat."], ["i see a cat"], "en-US")).toBe(true);
    expect(heardOk(["apple"], ["Apple."], "en-US")).toBe(true);
    expect(heardOk(["5", "다섯", "오"], ["5개"], "ko-KR")).toBe(true);
    expect(heardOk(["다섯", "5"], ["다섯 개"], "ko-KR")).toBe(true);
  });
  it("다른 말은 틀려요", () => {
    expect(heardOk(["나비"], ["토끼"], "ko-KR")).toBe(false);
    expect(heardOk(["I see a cat."], ["I see a dog"], "en-US")).toBe(false);
    expect(heardOk(["dog"], ["cat"], "en-US")).toBe(false);
    expect(heardOk(["사과"], [""], "ko-KR")).toBe(false);
    expect(similar("곰", "밥", false)).toBeLessThan(0.5);
  });
  it("마이크가 없는 곳(테스트)에서는 단계 연습에 말하기 문제가 나오지 않아요", () => {
    expect(micOn()).toBe(false);
    for (const s of LV_SUBJ) for (let lv = 1; lv <= LV_MAX; lv++) {
      const ctx = { used: new Set<string>(), seenAt: new Map<string, number>() };
      for (let i = 0; i < 60; i++) { const q = pickLevel(s, lv, ctx); expect(q.f).not.toBe("speak"); ctx.used.add(q.key); }
    }
  });
  it("말하기 문제는 수학·영어 단계에 나와요(마이크가 있으면) · 국어 말하기는 64단계부터 따라 읽기 화면이에요", () => {
    const found = new Set<string>();
    for (const s of LV_SUBJ) for (let lv = 1; lv <= LV_MAX; lv++) for (let i = 0; i < 800; i++) {
      const q = finish(s, genLevel(s, lv));
      if (q.f === "speak") { expect(validate(q)).toBeNull(); found.add(`${s}${lv}`); }
    }
    for (const k of ["m1", "m2", "e2", "e3", "e4", "e5"]) expect(found.has(k), k).toBe(true);
  });
});

describe("18단계: 쓰기 문제가 더 많고 다양해요", () => {
  it("단계마다 쓰기 문제 종류가 늘었어요", () => {
    const kinds = new Set<string>();
    for (const s of LV_SUBJ) for (let lv = 1; lv <= LV_MAX; lv++) for (let i = 0; i < 1500; i++) {
      const q = finish(s, genLevel(s, lv));
      if (q.f !== "trace") continue;
      kinds.add(q.t);
      const g = glyphOf(q.x.g);
      expect(g, q.x.g).toBeTruthy();
      expect(glyphCells(q.x.g)).toBeLessThanOrEqual(4);
      expect(scoreTrace(g!, g!).pass, q.x.g).toBe(true);
      expect(scoreTrace(g!, g!.slice(0, -1)).pass, q.x.g + " 덜 씀").toBe(false);
    }
    for (const k of ["trace", "trace:first", "trace:word", "trace:vow", "trace:bat", "trace:miss", "trace:dict", "trace:sent", "trace:msum", "trace:mshape", "trace:mskip", "trace:count", "trace:mhear", "trace:mhear2", "trace:mhear3", "trace:pair", "trace:eafirst", "trace:eword", "trace:eahear", "trace:eskey", "trace:etw"]) expect(kinds.has(k), k).toBe(true);
  });
});
