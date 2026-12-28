import { existsSync } from "node:fs";
import { beforeEach, describe, expect, test, vi } from "vitest";

const mem: Record<string, string> = {};
vi.stubGlobal("localStorage", { getItem: (k: string) => (k in mem ? mem[k] : null), setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } });

import { parentSet, setParent, studyMax, studyWarn, breakMin, playMax, refillMin, adultQ } from "../../src/game/parent";
import { playLeft, playWait, usePlay } from "../../src/game/extras";
import { studyState, setStudy, startBreak, breakLeft } from "../../src/game/study";
import { BREAK_MIN, PLAY_MAX, PLAY_REFILL_MIN, STUDY_MAX_MIN } from "../../src/config";
import { CATS, IT, ITEMS } from "../../src/data/items";
import { av, EYES, FACES, MOUTHS } from "../../src/art/avatar";
import { BASE } from "../../src/data/items";
import { HOME_TUNE, MAIN_SONGS, nextMain, TRACKS, HOME_SONGS, SONG_NAME } from "../../src/core/sound";

beforeEach(() => { for (const k of Object.keys(mem)) delete mem[k]; });

describe("👨‍👩‍👧 부모님 설정", () => {
  test("정하지 않으면 기본값, 고를 수 있는 값만 저장돼요", () => {
    expect(parentSet()).toEqual({ study: STUDY_MAX_MIN, brk: BREAK_MIN, play: PLAY_MAX, refill: PLAY_REFILL_MIN });
    expect(setParent("study", 30)).toBe(true);
    expect(setParent("study", 33)).toBe(false);
    expect(setParent("hack", 1)).toBe(false);
    mem["kk-par"] = JSON.stringify({ study: 777, brk: 10 }); // 고를 수 없는 값(999는 무제한)
    expect(parentSet()).toMatchObject({ study: STUDY_MAX_MIN, brk: 10 });
  });
  test("공부 시간·쉬는 시간이 공부 시계에 바로 적용돼요", () => {
    setParent("study", 30); setParent("brk", 10);
    expect(studyMax()).toBe(30); expect(studyWarn()).toBe(20); expect(breakMin()).toBe(10);
    setStudy(25); expect(studyState().mode).toBe("warn");
    setStudy(30); expect(studyState().mode).toBe("due");
    const now = Date.now(); startBreak(now);
    expect(breakLeft(now)).toBe(10 * 60_000);
    setParent("study", 20); expect(studyWarn()).toBe(10);
  });
  test("놀이 상자 횟수·다시 채우는 시간 · 0번이면 놀이를 못 해요", () => {
    setParent("play", 4); setParent("refill", 10);
    expect(playMax()).toBe(4); expect(refillMin()).toBe(10);
    const t = 1_000_000_000;
    expect(playLeft("p1", t)).toBe(4);
    for (let i = 0; i < 4; i++) expect(usePlay("p1", t + i)).toBe(true);
    expect(usePlay("p1", t + 5)).toBe(false);
    expect(playWait("p1", t + 5)).toBe(10 * 60_000 - 5);
    expect(playLeft("p1", t + 10 * 60_000)).toBe(1);
    setParent("play", 0);
    expect(playLeft("p2", t)).toBe(0);
    expect(usePlay("p2", t)).toBe(false);
    mem["kk-pb-p2"] = "2"; // 보너스 기회가 있어도 쉬어요
    expect(usePlay("p2", t)).toBe(false);
  });
  test("어른 확인 문제는 한 자리 × 한 자리(12 이상)", () => {
    for (let i = 0; i < 50; i++) { const q = adultQ(); expect(q.a * q.b).toBeGreaterThanOrEqual(12); expect(q.a).toBeLessThan(10); expect(q.b).toBeLessThan(10); }
  });
});

describe("😊 얼굴 꾸미기", () => {
  test("얼굴 분류(얼굴형·눈·입)와 메이크업 분류", () => {
    expect(CATS.map((c) => c[0]).slice(0, 4)).toEqual(["머리", "옷", "얼굴", "메이크업"]);
    expect(CATS[2][1]).toEqual(["fs", "ey", "mo"]);
    expect(CATS[3][1]).toEqual(["bl", "lp", "sd", "sp"]);
    expect(ITEMS.filter((i) => i.slot === "fs").map((i) => i.v).sort()).toEqual([...FACES].sort());
    expect(ITEMS.filter((i) => i.slot === "ey").map((i) => i.v).sort()).toEqual([...EYES].sort());
    expect(ITEMS.filter((i) => i.slot === "mo").map((i) => i.v).sort()).toEqual([...MOUTHS].sort());
  });
  test("얼굴 아이템마다 그림이 달라져요(기본 얼굴과 달라요)", () => {
    const base = av(BASE.f);
    for (const i of ITEMS.filter((x) => ["fs", "ey", "mo"].includes(x.slot))) {
      const svg = av({ ...BASE.f, [i.slot]: i.v } as any);
      expect(svg, i.id).not.toBe(base);
      expect(svg).toMatch(/^<svg[\s\S]*<\/svg>$/);
      expect(svg).not.toContain("undefined");
    }
    // 립스틱 + 입 모양: 빨간 입
    expect(av({ ...BASE.f, mo: "grin", lp: 1 } as any)).toContain("#e63965");
    expect(IT.f_vline.name).toBe("갸름한 얼굴");
  });
});

describe("🎶 배경음악", () => {
  test("홈 곡 세 가지가 파일로 있고, 한 곡이 끝나면 방금 곡이 아닌 다른 곡이 나와요", () => {
    expect(MAIN_SONGS.length).toBe(3);
    for (const f of MAIN_SONGS) { expect(existsSync("public/" + f), f).toBe(true); for (let i = 0; i < 20; i++) expect(nextMain(f)).not.toBe(f); }
    expect(new Set(Array.from({ length: 200 }, () => nextMain(null))).size).toBe(3);
  });
  test("홈 곡마다 크기 곡선이 있어요(시간 차례대로 · 너무 크게 올리지 않게)", () => {
    expect(Object.keys(HOME_TUNE).sort()).toEqual([...MAIN_SONGS].sort());
    for (const [f, L] of Object.entries(HOME_TUNE)) { expect(L[0][0], f).toBe(0); L.forEach(([t, d], i) => { if (i) expect(t, f).toBeGreaterThan(L[i - 1][0]); expect(Math.abs(d), f).toBeLessThanOrEqual(8); }); }
  });
  test("놀이터 6곡 · 문제 3곡 · 놀이 2곡, 모든 곡의 음이 MIDI 범위 안", () => {
    expect(HOME_SONGS.length).toBe(3);
    for (const k of [...HOME_SONGS, "adventure", "study", "playroom", "story", "shop", "sticker"]) {
      const t = TRACKS[k];
      expect(t, k).toBeTruthy();
      expect(SONG_NAME[k] || k).toBeTruthy();
      for (const n of [...t.mel, ...t.bass]) if (n != null) { expect(n, k).toBeGreaterThanOrEqual(30); expect(n, k).toBeLessThanOrEqual(100); }
      // 멜로디(8분음표)와 베이스(4분음표)가 같은 길이로 돌아요
      expect(t.mel.length, k).toBe(t.bass.length * 2);
    }
  });
});
