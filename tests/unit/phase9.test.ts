import { describe, expect, test } from "vitest";
import { THEMES, PHOTO_KEYS, THEME_KEYS, themeQ } from "../../src/quiz/themes";
import { finish, validate, pickTheme } from "../../src/quiz";
import { REG, MAP_TOTAL, CHAPTERS, regionAt } from "../../src/data/regions";
import { blank, normalize } from "../../src/game/player";
import { finishStage, nextQuestion, recordDone, startStage } from "../../src/game/stage";
import { PT_RATE } from "../../src/config";
import { today } from "../../src/core/util";

describe("탐험 지도 확장: 6개 섬 · 36개 지역 · 144단계", () => {
  test("지역 이름은 과목 이름이 아니고, 섬마다 6개 지역(마지막은 성)", () => {
    expect(REG.length).toBe(36);
    expect(MAP_TOTAL).toBe(144);
    expect(CHAPTERS.length).toBe(6);
    for (let c = 0; c < 6; c++) expect(REG.filter((r) => r.ch === c).length).toBe(6);
    for (const r of REG) {
      expect(r.name).not.toMatch(/한글|숫자|수학/);
      for (const t of r.th) expect([...THEME_KEYS, ...PHOTO_KEYS]).toContain(t);
    }
    expect(new Set(REG.map((r) => r.name)).size).toBe(36);
    for (const r of REG) expect(r.desc.length).toBeGreaterThan(5);
    expect(regionAt(0)).toBe(0); expect(regionAt(23)).toBe(5); expect(regionAt(24)).toBe(6); expect(regionAt(999)).toBe(35);
  });
  test("테마 31개(과목에 섞이는 것 27개 + 카드 주제 4개) 모두 쓰이고, 문제는 레벨 1~5에서 항상 올바르게 만들어져요", () => {
    const used = new Set(REG.flatMap((r) => r.th));
    expect(used.size).toBe(31); expect(THEME_KEYS.length).toBe(27); for (const k of THEME_KEYS) expect(used.has(k), k).toBe(true);
    for (const k of used) {
      const kinds = new Set<string>(), keys = new Set<string>();
      for (let d = 1; d <= 5; d++) for (let i = 0; i < 120; i++) {
        const raw = themeQ(k, d);
        const q = finish(raw.s, raw);
        expect(validate(q), `${k} ${q.t} ${q.sub}`).toBeNull();
        expect(q.sub).not.toMatch(/undefined|NaN|은\(는\)/);
        kinds.add(q.t); keys.add(q.key);
      }
      expect(keys.size, k).toBeGreaterThanOrEqual(12); // 테마마다 서로 다른 문제가 충분히 많아요
    }
  });
  test("지도 단계 뒤쪽 5문제에는 그 지역 테마 문제가 나와요", () => {
    let theme = 0;
    for (let k = 0; k < 10; k++) {
      const p = blank("p9", "지도"); // 5번째 지역: 안전 마을(열린 섬은 골라서 가요)
      const S = startStage(p, "x", true, undefined, 4);
      expect(S.th).toEqual(["safe"]);
      for (let i = 0; i < 10; i++) { const q = nextQuestion(S, p); if (q.t.startsWith("t:safe")) theme++; recordDone(S, p, true); }
    }
    expect(theme).toBeGreaterThanOrEqual(12); // 보통 20~30개(학습지형 자리를 빼고 80%)
  });
  test("테마 문제도 이미 나온 것은 다시 안 나와요", () => {
    const used = new Set<string>();
    for (let i = 0; i < 15; i++) { const q = pickTheme("safe", 3, { used, seenAt: new Map() })!; expect(used.has(q.key)).toBe(false); used.add(q.key); }
  });
  test("예전 기록(pg 만 있음)은 앞 지역부터 채워지고, 144단계까지 저장돼요", () => {
    expect(normalize("p1", { n: "가", pg: 24 }).pg).toBe(24);
    expect(normalize("p1", { n: "가", pg: 24 }).rg).toBe("444444");
    expect(normalize("p1", { n: "가", pg: 50 }).pg).toBe(50);
    expect(normalize("p1", { n: "가", pg: 500 }).pg).toBe(144);
    const p = blank("p2", "나"); p.pg = 24;
    expect(REG[regionAt(p.pg)].name).toBe("마음 정원");
  });
});

describe("포인트는 천천히", () => {
  test("100점이면 경험치는 100, 포인트는 그 60%", () => {
    const p = blank("pp", "포인트"); p.th = 1; p.tm = 1; p.tj = 1; p.day = today();
    const S = startStage(p, "x", true, undefined, 0); S.pts = 100; // 본게임(탐험 지도)
    const r = finishStage(S, p);
    expect(PT_RATE).toBe(0.6);
    expect(r.got).toBe(100 + r.bonus);
    expect(r.pt).toBe(60 + r.bonus);
    expect(p.pt).toBe(r.pt + Number(/💰 (\d+)P/.exec(r.box || "")?.[1] || 0)); // 깜짝 상자 포인트는 따로
  });
});

test("테마 이름이 모두 있어요", () => {
  for (const k of THEME_KEYS) expect(THEMES[k].name.length).toBeGreaterThan(1);
});
