import { describe, it, expect, beforeAll } from "vitest";

const mem: Record<string, string> = {};
beforeAll(() => {
  (globalThis as any).localStorage = {
    getItem: (k: string) => (k in mem ? mem[k] : null),
    setItem: (k: string, v: string) => { mem[k] = String(v); },
    removeItem: (k: string) => { delete mem[k]; }
  };
});

import { blank } from "../../src/game/player";
import { startStage, finishStage } from "../../src/game/stage";
import { PRAC_GOAL, PRAC_RATE, pracStamps, buyable, newGames, seeGames, gamesOpenCount, nudgeAfterMap, visited, NUDGE_EVERY, NUDGE_PT } from "../../src/game/hub";
import { today } from "../../src/core/util";

const quiet = (id: string) => { const p = blank(id, "아이"); p.day = today(); p.th = 1; p.tm = 1; p.tj = 1; return p; };

describe("15단계: 본게임과 연습장 보상", () => {
  it("연습장(과목별·주제별)은 같은 점수라도 본게임의 절반을 받아요", () => {
    const a = quiet("m1"); const A = startStage(a, "x", true, undefined, 0); A.pts = 80; A.first = 0; const ra = finishStage(A, a);
    const b = quiet("p1"); const B = startStage(b, "h", false); B.pts = 80; B.first = 0; const rb = finishStage(B, b);
    expect(PRAC_RATE).toBe(0.5);
    expect(rb.prac).toBe(true); expect(ra.prac).toBe(false);
    expect(rb.pt!).toBe(Math.round(ra.pt! * PRAC_RATE));
    expect(rb.got).toBe(Math.round(ra.got * PRAC_RATE));
  });
  it("연습장에서는 100점이어도 이벤트 티켓·깜짝 상자가 없어요(본게임 전용)", () => {
    const p = quiet("p2"); const S = startStage(p, "m", false); S.pts = 100;
    const r = finishStage(S, p);
    expect(r.ev).toEqual([]); expect(r.box).toBeUndefined(); expect(r.tk).toBe(false);
    const q = quiet("p2b"); const M = startStage(q, "x", true, undefined, 0); M.pts = 100;
    expect(finishStage(M, q).ev).toContain("💯 100점");
  });
  it(`연습 도장: 70점을 넘으면 1개, ${PRAC_GOAL}개 모으면 힌트+스티커 선물 후 다시 0개`, () => {
    const p = quiet("p3");
    let S = startStage(p, "e", false); S.pts = 60;
    expect(finishStage(S, p).lines.join(" ")).toMatch(/70점부터/); expect(pracStamps(p.id)).toBe(0);
    const bh = p.bh, stk = p.stk.length;
    for (let i = 1; i <= PRAC_GOAL; i++) {
      S = startStage(p, "e", false); S.pts = 80; const r = finishStage(S, p);
      if (i < PRAC_GOAL) { expect(pracStamps(p.id)).toBe(i); expect(r.lines.join(" ")).toMatch(new RegExp(`연습 도장 ${i}/${PRAC_GOAL}`)); }
      else expect(r.lines.join(" ")).toMatch(/완성/);
    }
    expect(pracStamps(p.id)).toBe(0); expect(p.bh).toBeGreaterThan(bh); expect(p.stk.length).toBeGreaterThan(stk);
    // 본게임은 연습 도장을 찍지 않아요
    const M = startStage(p, "x", true, undefined, 0); M.pts = 90; finishStage(M, p);
    expect(pracStamps(p.id)).toBe(0);
  });
});

describe("15단계: 놀이 상자·꾸미기 알림", () => {
  it("살 수 있는 꾸미기 수는 포인트가 많을수록 늘어요", () => {
    const p = quiet("s1"); p.pt = 0;
    expect(buyable(p)).toBe(0);
    p.pt = 100000; const n = buyable(p);
    expect(n).toBeGreaterThan(0);
    p.pg = 60; expect(buyable(p)).toBeGreaterThan(n); // 지도를 더 깨면 더 많이 열려요
  });
  it("새 놀이: 열린 놀이를 놀이 상자에서 보면 알림이 사라지고, 더 열리면 다시 생겨요", () => {
    const p = quiet("g1"); p.pg = 0;
    expect(newGames(p)).toBe(0);
    p.pg = 1; expect(newGames(p)).toBe(gamesOpenCount(p)); const one = gamesOpenCount(p);
    seeGames(p); expect(newGames(p)).toBe(0);
    p.pg = 4; expect(newGames(p)).toBe(gamesOpenCount(p) - one); expect(newGames(p)).toBeGreaterThan(0);
  });
});

describe("15단계: 놀이 상자·꾸미기 살짝 알려 주기", () => {
  it(`탐험만 ${NUDGE_EVERY}번 하면 놀이 상자에서 쉬어 가자고 한 번 알려 줘요`, () => {
    const p = quiet("n1"); p.pg = 2; p.pt = 0;
    for (let i = 1; i < NUDGE_EVERY; i++) expect(nudgeAfterMap(p, true)).toBeNull();
    const n = nudgeAfterMap(p, true); expect(n?.k).toBe("g"); expect(n!.text).toMatch(/쉬어 갈까요/);
    expect(nudgeAfterMap(p, true)).toBeNull(); // 한 번 알려 주면 다시 처음부터 세요
    // 놀이 상자에 다녀오면 처음부터
    const q = quiet("n2"); q.pg = 2; q.pt = 0;
    for (let i = 1; i < NUDGE_EVERY; i++) nudgeAfterMap(q, true);
    visited(q.id, "g"); expect(nudgeAfterMap(q, true)).toBeNull();
    // 놀이 기회가 없으면 알려 주지 않아요
    const z = quiet("n3"); z.pg = 2;
    for (let i = 0; i < NUDGE_EVERY + 1; i++) expect(nudgeAfterMap(z, false)).toBeNull();
  });
  it("포인트가 많이 쌓이면 꾸미기를 해 보자고 알려 줘요", () => {
    const p = quiet("n4"); p.pg = 4; p.pt = NUDGE_PT + 100;
    for (let i = 1; i < NUDGE_EVERY; i++) expect(nudgeAfterMap(p, false)).toBeNull();
    const n = nudgeAfterMap(p, false); expect(n?.k).toBe("s"); expect(n!.text).toMatch(/꾸미기/);
    const q = quiet("n5"); q.pg = 4; q.pt = 10;
    for (let i = 0; i < NUDGE_EVERY + 1; i++) expect(nudgeAfterMap(q, false)).toBeNull();
  });
});
