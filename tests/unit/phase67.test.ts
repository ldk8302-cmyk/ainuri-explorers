import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { blank, lookOf, normalize } from "../../src/game/player";
import { evClean, evOn, evWear, eqOf, EV_FROM, EV_TO, owns } from "../../src/game/xmas";
import { gameOpen, boxOpen } from "../../src/game/unlock";
import { playMax, setParent } from "../../src/game/parent";
import { usePlay, playLeft } from "../../src/game/extras";
import { buyable, newGames, seeGames } from "../../src/game/hub";
import { IT, ITEMS, RETIRED } from "../../src/data/items";

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, String(v)); }, removeItem: (k: string) => { m.delete(k); }, clear: () => m.clear(), key: (i: number) => [...m.keys()][i] ?? null, get length() { return m.size; } }; };
const at = (t: string) => vi.setSystemTime(new Date(t));

describe("67단계: 🎄 크리스마스 선물 이벤트", () => {
  beforeEach(() => { vi.useFakeTimers(); vi.stubGlobal("localStorage", mem()); vi.stubEnv("VITE_EVENT", ""); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

  it("한국 시각 24일 0시부터 26일 0시 직전까지만 열려요", () => {
    expect(evOn(EV_FROM - 1)).toBe(false); expect(evOn(EV_FROM)).toBe(true); expect(evOn(EV_TO - 1)).toBe(true); expect(evOn(EV_TO)).toBe(false);
    expect(new Date(EV_TO).toISOString()).toBe("2026-12-25T15:00:00.000Z");
  });
  it("모든 아이템·놀이를 쓰고, 끝나면 옷·포인트·티켓·놀이 기회가 이벤트 전 그대로예요", () => {
    const p = blank("p1"); p.n = "하나"; p.own = ["o_tee"]; p.eq = { ot: "o_tee" }; p.pt = 77; p.tk = 0;
    at("2026-12-23T20:00:00+09:00");
    const before = JSON.stringify(p), look = JSON.stringify(lookOf(p)), max = playMax();
    expect(owns(p, "o_santa")).toBe(false); expect(boxOpen(0)).toBe(false); expect(usePlay("p1")).toBe(true); const left = playLeft("p1");
    at("2026-12-25T23:59:00+09:00");
    for (const i of ITEMS) expect(owns(p, i.id)).toBe(!RETIRED.has(i.id));
    for (const k of ["dino", "shadow", "hidden"]) expect(gameOpen(k, 0)).toBe(true);
    expect(evWear(p, ["t_santa", "o_santa", "g_snow"].map((i) => IT[i]))).toBe(true);
    expect(eqOf(p).ot).toBe("o_santa"); expect(JSON.stringify(lookOf(p))).not.toBe(look);
    expect(evWear(p, [IT.o_santa], true)).toBe(false); expect(eqOf(p).ot).toBeUndefined();
    for (let i = 0; i < 30; i++) expect(usePlay("p1")).toBe(true);
    seeGames(p); expect(newGames(p)).toBe(0); expect(buyable(p)).toBe(0);
    expect(JSON.stringify(p)).toBe(before); // 저장되는 기록은 그대로
    at("2026-12-26T00:00:00+09:00");
    expect(owns(p, "o_santa")).toBe(false); expect(eqOf(p)).toEqual({ ot: "o_tee" }); expect(JSON.stringify(lookOf(p))).toBe(look);
    expect(JSON.stringify(normalize("p1", JSON.parse(JSON.stringify(p))).eq)).toBe(JSON.stringify({ ot: "o_tee" }));
    expect(playMax()).toBe(max); expect(playLeft("p1")).toBeGreaterThanOrEqual(left); expect(boxOpen(0)).toBe(false);
    p.pg = 1; expect(newGames(p)).toBeGreaterThan(0);
    expect(evClean()).toBe(true); expect(evClean()).toBe(false);
  });
  it("부모님이 정한 놀이 횟수는 이벤트 동안에도 지켜요", () => {
    at("2026-12-24T12:00:00+09:00"); expect(playMax()).toBe(999);
    setParent("play", 1); expect(playMax()).toBe(1); setParent("play", 0); expect(playMax()).toBe(0); expect(usePlay("p2")).toBe(false);
  });
});
