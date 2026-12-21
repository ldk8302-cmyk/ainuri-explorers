import { describe, expect, test } from "vitest";
const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };
import { STK, STK_BY, randomSticker, tierOf, TIER_RATE } from "../../src/data/stickers";
import { luckySticker, stkChance, stkDayCap, giveRandomSticker } from "../../src/game/extras";
import { blank } from "../../src/game/player";
import { NURI_TREATS, growGift, treatReady, treatsGot, markTreat } from "../../src/game/nuri";
import { pickLevel, TYPE_CAP } from "../../src/quiz/index";

/** 28단계: 같은·비슷한 문제가 반복되지 않아요 */
describe("28단계 문제 반복 줄이기", () => {
  test("과학·예체능 단계 연습: 한 판(10문제)에 같은 유형은 최대 2번, 같은 문제는 없어요", () => {
    for (const s of ["s", "a"] as const) for (let lv = 1; lv <= 5; lv++) for (let r = 0; r < 5; r++) {
      const used = new Set<string>(), seenAt = new Map<string, number>(), cnt: Record<string, number> = {};
      for (let i = 0; i < 10; i++) {
        const q = pickLevel(s, lv, { used, seenAt }, 200, -1);
        expect(used.has(q.key)).toBe(false);
        used.add(q.key); used.add("t:" + q.t + "#" + i);
        cnt[q.t] = (cnt[q.t] || 0) + 1;
      }
      expect(Math.max(...Object.values(cnt))).toBeLessThanOrEqual(TYPE_CAP);
    }
  });
  test("여러 판을 이어 풀어도 최근 3판과 겹치는 과학 문제는 거의 없어요", () => {
    for (let lv = 1; lv <= 5; lv++) {
      const seen: string[] = [], prev: string[][] = []; let cross = 0, tot = 0;
      for (let st = 0; st < 12; st++) {
        const used = new Set<string>(), ks: string[] = [];
        for (let i = 0; i < 10; i++) {
          const seenAt = new Map<string, number>(); seen.forEach((k, j) => seenAt.set(k, j));
          const q = pickLevel("s", lv, { used, seenAt }, 200, -1);
          used.add(q.key); used.add("t:" + q.t + "#" + i); seen.push(q.key);
          if (prev.slice(-3).some((p) => p.includes(q.key))) cross++;
          ks.push(q.key); tot++;
        }
        prev.push(ks);
      }
      expect(cross / tot).toBeLessThan(0.15);
    }
  });
});

describe("28단계 스티커 등급 · 희소성", () => {
  test("등급: 일반 · 특별 · 희귀 · 레어 · 전설 — 높은 등급일수록 드물어요", () => {
    const n = [0, 0, 0, 0, 0], N = 20000;
    for (let i = 0; i < N; i++) n[tierOf(randomSticker([]))]++;
    expect(n[0] > n[1] && n[1] > n[2] && n[2] > n[3] && n[3] > n[4]).toBe(true);
    for (let t = 1; t <= 4; t++) { expect(n[t] / N).toBeGreaterThan(TIER_RATE[t] * 0.5); expect(n[t] / N).toBeLessThan(TIER_RATE[t] * 1.6); }
    for (const t of [1, 2, 3, 4]) expect(STK.filter((s) => tierOf(s[0]) === t).length).toBeGreaterThanOrEqual(4);
    // 배지는 뽑기로 안 나와요
    for (let i = 0; i < 3000; i++) expect(STK_BY[randomSticker([])][3]).not.toBe("special");
    // 큰 성취는 최소 등급 보장
    for (let i = 0; i < 200; i++) expect(tierOf(randomSticker([], Math.random, 2))).toBeGreaterThanOrEqual(2);
  });
  test("처음엔 자주, 모을수록 드물게: 확률과 하루 개수가 줄어요", () => {
    expect(stkChance(0)).toBe(1); expect(stkChance(30)).toBeLessThan(stkChance(10)); expect(stkChance(200)).toBe(0.2);
    expect(stkDayCap(0)).toBe(3); expect(stkDayCap(20)).toBe(2); expect(stkDayCap(60)).toBe(1);
    const p = blank("lk1"), t = "2026-12-01";
    const got = [0, 1, 2, 3, 4].map(() => luckySticker(p, 0, () => 0.5, t)).filter(Boolean);
    expect(got.length).toBe(3); // 처음: 하루 3개까지
    const q = blank("lk2"); q.stk = STK.filter((s) => tierOf(s[0]) === 0).slice(0, 50).map((s) => s[0]);
    expect(luckySticker(q, 0, () => 0.9, t)).toBeNull(); // 많이 모은 뒤엔 확률이 낮아요
  });
  test("꼭 주는 보상(레벨 습득·보스)은 하루 개수와 상관없이 받아요", () => {
    const p = blank("lk3");
    for (let i = 0; i < 5; i++) giveRandomSticker(p);
    expect(p.stk.length).toBe(5);
  });
});

describe("28단계 누리 키우기 간식 상자", () => {
  test("다음 단계까지 25% · 50% · 75%에 간식 상자가 열려요(자라면 다시)", () => {
    const p = blank("nt1");
    p.xp = 600 + 100; expect(treatReady(p)).toBe(-1);
    p.xp = 600 + 400; expect(treatReady(p)).toBe(0);
    markTreat(p, 1); expect(treatsGot(p)).toBe(1); expect(treatReady(p)).toBe(-1);
    p.xp = 600 + 1100; expect(treatReady(p)).toBe(1);
    p.xp = 2000 + 10; expect(treatsGot(p)).toBe(0); // 새 단계: 다시 처음부터
    expect(NURI_TREATS.length).toBe(3); expect(growGift(3).pt).toBe(150);
  });
});
