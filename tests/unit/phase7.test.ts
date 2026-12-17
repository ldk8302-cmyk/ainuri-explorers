import { describe, expect, test } from "vitest";

const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };

import { resetScores, clearDevice, nameOk } from "../../src/game/account";
import { blank } from "../../src/game/player";

describe("내 기록 관리", () => {
  test("점수 초기화: 공부 기록만 0, 이름·꾸민 모습·출석·스티커는 그대로", () => {
    const p = Object.assign(blank("px1"), {
      n: "지아", g: "f" as const, xp: 900, pt: 450, stars: 30, hL: 4, mL: 3, hc: 40, ht: 50, mc: 20, mt: 30,
      q: { e: [5, 6] as [number, number], s: [1, 2] as [number, number], a: [3, 3] as [number, number] }, done: 12, pg: 9,
      own: ["h_bob", "t_crown"], eq: { hs: "h_bob" }, ocol: "#ff00aa", seen: ["a", "b"], wx: 300, fq: { mc: [3, 4] as [number, number] },
      tk: 3, stk: ["k1"], att: ["2026-12-15", "2026-12-16"], dg: 2, gk: 1, th: 1, tm: 1, tj: 1, ts: 100
    });
    mem["kk-rv-px1"] = "[1]"; mem["kk-play-px1"] = "[1]"; mem["kk-et-px1"] = "x"; mem["kk-gal-px1"] = "[\"data:image/png\"]";
    resetScores(p, 5000);
    expect([p.xp, p.pt, p.stars, p.done, p.pg, p.hL, p.mL, p.tk, p.wx, p.dg, p.gk]).toEqual([0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0]);
    expect(p.seen).toEqual([]);
    expect(p.fq).toEqual({});
    expect(p.q).toEqual({ e: [0, 0], s: [0, 0], a: [0, 0] });
    expect(p.ts).toBe(5000);
    expect([p.n, p.g, p.ocol]).toEqual(["지아", "f", "#ff00aa"]);
    expect(p.own).toEqual(["h_bob", "t_crown"]);
    expect(p.eq).toEqual({ hs: "h_bob" });
    expect(p.att.length).toBe(2);
    expect(p.stk).toEqual(["k1"]);
    expect(mem["kk-rv-px1"]).toBeUndefined();
    expect(mem["kk-play-px1"]).toBeUndefined();
    expect(mem["kk-gal-px1"]).toBeDefined(); // 그림은 남겨요
    clearDevice("px1", true);
    expect(mem["kk-gal-px1"]).toBeUndefined();
  });
  test("2차 확인: 이름을 똑같이 써야 해요", () => {
    expect(nameOk("지아", "지아")).toBe(true);
    expect(nameOk(" 지 아 ", "지아")).toBe(true);
    expect(nameOk("지", "지아")).toBe(false);
    expect(nameOk("", "")).toBe(false);
    expect(nameOk("유하", "지아")).toBe(false);
  });
});

import { titleTap, pinValid } from "../../src/game/teacherLock";
describe("선생님 화면 잠금", () => {
  test("제목을 3초 안에 5번 눌러야 열려요", () => {
    const t = 1_000_000;
    expect([0, 300, 600, 900].map((d) => titleTap(t + d))).toEqual([false, false, false, false]);
    expect(titleTap(t + 1200)).toBe(true);
    // 느리게 누르면 안 열려요
    expect([0, 1000, 2000, 3000, 4000, 5000].map((d) => titleTap(t + 10_000 + d)).some(Boolean)).toBe(false);
  });
  test("비밀번호 길이 4~12자", () => {
    expect(pinValid("123")).toBe(false);
    expect(pinValid("1234")).toBe(true);
    expect(pinValid("1234567890123")).toBe(false);
  });
});
