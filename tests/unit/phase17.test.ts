import { describe, it, expect } from "vitest";
import { LV, LV_SUBJ, LV_MAX, genLevel } from "../../src/quiz/levels";
import { finish, validate } from "../../src/quiz";
import { glyphOf, syllableGlyph, LOWS } from "../../src/data/strokes";

describe("17단계: 과목별 1~5단계 문제 은행", () => {
  for (const s of LV_SUBJ) for (let lv = 1; lv <= LV_MAX; lv++) {
    it(`${s} ${lv}단계: 모두 올바르고 서로 다른 문제가 30개 넘게`, () => {
      const keys = new Set<string>(), errs: string[] = [];
      for (let i = 0; i < 1500; i++) {
        const q = finish(s, genLevel(s, lv));
        const e = validate(q);
        if (e) errs.push(`${q.t}: ${e}`);
        if (q.f === "trace") expect(glyphOf(q.x.g), q.x.g).toBeTruthy();
        expect(q.sub).toBeTruthy();
        keys.add(q.key);
      }
      expect(errs.slice(0, 5)).toEqual([]);
      expect(keys.size).toBeGreaterThanOrEqual(30);
    });
  }
  it("단계마다 형식이 여러 가지예요", () => {
    for (const s of LV_SUBJ) for (const rows of LV[s]) expect(rows.length).toBeGreaterThanOrEqual(4);
  });
});

describe("17단계: 따라 쓰기 글자", () => {
  it("소문자 26자와 받침 없는·쉬운 받침 글자를 그릴 수 있어요", () => {
    for (const c of LOWS) expect(glyphOf(c)?.length).toBeGreaterThan(0);
    for (const w of ["가", "나", "고", "곰", "밥", "별", "귤", "느"]) {
      const g = syllableGlyph(w)!;
      expect(g, w).toBeTruthy();
      for (const p of g.flat()) { expect(p[0]).toBeGreaterThanOrEqual(0); expect(p[0]).toBeLessThanOrEqual(100); expect(p[1]).toBeGreaterThanOrEqual(0); expect(p[1]).toBeLessThanOrEqual(100); }
    }
    expect(syllableGlyph("꽃")).toBeNull(); // ㄲ은 아직 모양이 없어요
    expect(syllableGlyph("A")).toBeNull();
  });
});

import { blank } from "../../src/game/player";
import { startStage, nextQuestion, recordDone, finishStage, mapPlan, MAP_LV, CORE_RATE } from "../../src/game/stage";
import { REG, CHAPTERS } from "../../src/data/regions";
import { setSteps, steps } from "../../src/game/map";
import { lvOf, setLv, gradeOf, recordLv, masteredCount, LV_REWARD } from "../../src/game/levels";

const mem: Record<string, string> = {};
(globalThis as any).localStorage ??= { getItem: (k: string) => (k in mem ? mem[k] : null), setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };

describe("17단계: 탐험 지도 섬별 수준", () => {
  it("섬마다 한글·수학·영어 비율이 50%부터 늘어나요", () => {
    for (let ch = 0; ch < CHAPTERS.length; ch++) {
      const pl = mapPlan(ch);
      expect(pl.length).toBe(10);
      expect(pl.filter((x) => !x.startsWith("o")).length).toBe(Math.round(10 * CORE_RATE[ch]));
      expect(pl[0].startsWith("o")).toBe(false);
      expect(pl.map((x) => x[0]).join("")).not.toMatch(/ooo/);
      if (ch < 6) { expect(pl).toContain("o:s"); expect(pl).toContain("o:a"); }
    }
    expect(CORE_RATE[0]).toBe(0.5);
    for (let i = 1; i < CORE_RATE.length; i++) expect(CORE_RATE[i]).toBeGreaterThanOrEqual(CORE_RATE[i - 1]);
  });
  it("새싹 섬 1단계 · 나침반 섬 2단계 · 수정 섬 3단계 · 그 뒤 4~5단계", () => {
    expect(MAP_LV.slice(0, 3)).toEqual([[1, 1], [2, 2], [3, 3]]);
    for (const ch of [0, 1, 2, 3]) {
      const p = blank("m" + ch); p.hL = 5; p.mL = 5;
      const ri = REG.findIndex((g) => g.ch === ch);
      const a = steps(p); for (let i = 0; i < ri; i++) a[i] = 4; setSteps(p, a);
      const S = startStage(p, "x", true, undefined, ri);
      expect(S.d).toBe(MAP_LV[ch][0]);
      for (let i = 0; i < 10; i++) {
        const q = nextQuestion(S, p);
        expect(q).toBeTruthy();
        recordDone(S, p, true);
        expect(S.d).toBeGreaterThanOrEqual(MAP_LV[ch][0]);
        expect(S.d).toBeLessThanOrEqual(MAP_LV[ch][1]);
      }
    }
  });
});

describe("17단계: 단계 고르기·메달", () => {
  it("과목마다 단계를 따로 기억하고, 처음 80점을 넘으면 보상을 받아요", () => {
    const p = blank("lv1");
    setLv(p, "e", 3); setLv(p, "h", 2);
    expect(lvOf(p, "e")).toBe(3); expect(lvOf(p, "h")).toBe(2); expect(lvOf(p, "m")).toBe(1);
    const pt0 = p.pt, st0 = p.stk.length;
    const g1 = recordLv(p, "e", 3, 60);
    expect(g1.first).toBe(false); expect(gradeOf(p, "e", 3)).toBe(1);
    const g2 = recordLv(p, "e", 3, 90);
    expect(g2.first).toBe(true); expect(p.pt - pt0).toBe(LV_REWARD); expect(p.stk.length).toBe(st0 + 1);
    expect(recordLv(p, "e", 3, 90).first).toBe(false); // 두 번은 안 줘요
    expect(recordLv(p, "e", 3, 100).perfect).toBe(true);
    for (const l of [1, 2, 4, 5]) recordLv(p, "e", l, 85);
    expect(masteredCount(p, "e")).toBe(5);
    expect(p.stk).toContain("xe");
  });
  it("단계 연습은 고른 단계 문제만 나오고 레벨은 저절로 오르지 않아요", () => {
    const p = blank("lv2");
    const S = startStage(p, "m", false, undefined, -1, 4);
    for (let i = 0; i < 10; i++) { const q = nextQuestion(S, p); expect(q.t.startsWith("lv:m") || q.t.startsWith("trace") || q.t === "fb").toBe(true); S.pts += 10; recordDone(S, p, true); }
    const r = finishStage(S, p);
    expect(r.lvg?.first).toBe(true);
    expect(p.mL).toBe(1);
    expect(gradeOf(p, "m", 4)).toBe(3);
  });
});
