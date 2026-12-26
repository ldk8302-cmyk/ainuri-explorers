import { describe, it, expect, beforeEach } from "vitest";

const mem: Record<string, string> = {};
(globalThis as any).localStorage = {
  getItem: (k: string) => (k in mem ? mem[k] : null),
  setItem: (k: string, v: string) => { mem[k] = String(v); },
  removeItem: (k: string) => { delete mem[k]; }
};
beforeEach(() => { for (const k of Object.keys(mem)) delete mem[k]; });

import { blank } from "../../src/game/player";
import { startStage, finishStage } from "../../src/game/stage";
import { HINTS_PER_STAGE } from "../../src/game/teacher";
import { setParent, playMax, UNL, boxMode, setBoxMode, studyMax, PLAY_OPTS, STUDY_OPTS, BREAK_OPTS, REFILL_OPTS } from "../../src/game/parent";
import { usePlay, playLeft, growPlay } from "../../src/game/extras";
import { gameOpen, boxOpen, GAME_COND } from "../../src/game/unlock";
import { powersOf, SET_POWER } from "../../src/game/hub";
import { SETS } from "../../src/data/items";
import { today } from "../../src/core/util";
import type { Q } from "../../src/quiz/types";

const quiet = (id: string) => { const p = blank(id, "아이"); p.day = today(); p.th = 1; p.tm = 1; p.tj = 1; return p; };
const wear = (p: ReturnType<typeof blank>, set: string) => { const s = SETS.find((x) => x.id === set)!; p.own.push(...s.items); for (const id of s.items) p.eq[id.split("_")[0]] = id; };

describe("16단계: 놀이 기회 늘리기", () => {
  it("2/2에서 5번으로 늘리면 2/5가 되고, 채우기 시간마다 1개씩 채워져요", () => {
    setParent("play", 2); setParent("refill", 20);
    const id = "g1", t0 = 1_000_000_000_000, M = 60_000;
    expect(playLeft(id, t0)).toBe(2);
    setParent("play", 5); growPlay(id, 2, 5, t0);
    expect(playLeft(id, t0)).toBe(2);
    expect(playLeft(id, t0 + 20 * M + 1)).toBe(3);
    expect(playLeft(id, t0 + 40 * M + 1)).toBe(4);
    expect(playLeft(id, t0 + 60 * M + 1)).toBe(5);
  });
  it("이미 쓴 기회가 있으면 그 뒤에 줄을 서요", () => {
    setParent("play", 2); setParent("refill", 20);
    const id = "g2", t0 = 1_000_000_000_000, M = 60_000;
    expect(usePlay(id, t0)).toBe(true); // 1/2
    setParent("play", 4); growPlay(id, 2, 4, t0);
    expect(playLeft(id, t0)).toBe(1);
    expect(playLeft(id, t0 + 20 * M + 1)).toBe(2);
    expect(playLeft(id, t0 + 60 * M + 1)).toBe(4);
  });
});

describe("16단계: 부모님 무제한 · 놀이 상자 열기", () => {
  it("모든 설정에 무제한(안 쉬어요·바로바로) 칸이 있어요", () => {
    expect(STUDY_OPTS).toContain(UNL); expect(PLAY_OPTS).toContain(UNL); expect(BREAK_OPTS).toContain(0); expect(REFILL_OPTS).toContain(0);
    setParent("play", UNL); expect(playMax()).toBe(UNL);
    for (let i = 0; i < 30; i++) expect(usePlay("u1")).toBe(true);
    setParent("study", UNL); expect(studyMax()).toBe(UNL);
  });
  it("처음부터 모두 열기를 고르면 탐험 지도와 상관없이 놀이가 다 열려요", () => {
    expect(boxMode()).toBe("map");
    expect(boxOpen(blank("z"))).toBe(false); expect(gameOpen("run", blank("z"))).toBe(false);
    setBoxMode("all");
    expect(boxOpen(blank("z"))).toBe(true);
    for (const k of Object.keys(GAME_COND)) expect(gameOpen(k, blank("z"))).toBe(true);
    expect(setBoxMode("zzz")).toBe(false);
  });
});

describe("16단계: 세트 효과", () => {
  it("모든 세트에 효과가 있어요", () => { for (const s of SETS) expect(SET_POWER[s.id]).toBeTruthy(); });
  it("공주 세트: 단계마다 힌트 +1 · 하나라도 빠지면 효과 없음", () => {
    const p = quiet("s1"); wear(p, "princess");
    expect(powersOf(p.eq).map((w) => w.id)).toEqual(["princess"]);
    expect(startStage(p, "h", false).hints).toBe(HINTS_PER_STAGE + 1);
    delete p.eq.o;
    expect(powersOf(p.eq)).toEqual([]);
  });
  it("우주비행사 세트: 같은 점수에 포인트가 더 많아요", () => {
    const a = quiet("s2"); const A = startStage(a, "x", true, undefined, 0); A.pts = 80; A.first = 0; const ra = finishStage(A, a);
    const b = quiet("s3"); wear(b, "astro"); const B = startStage(b, "x", true, undefined, 0); B.pts = 80; B.first = 0; const rb = finishStage(B, b);
    expect(rb.pt!).toBeGreaterThan(ra.pt!); expect(rb.lines.join(" ")).toMatch(/우주 부스터/);
  });
});

