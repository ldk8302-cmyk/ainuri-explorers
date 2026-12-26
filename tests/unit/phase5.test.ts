import { today } from "../../src/core/util";
import { describe, expect, test } from "vitest";
import { finish, validate, pickQuestion, FUN_RATE_MAP } from "../../src/quiz";
import { FUN, funQ, FRIENDS, DINO, VEH, PRINCESS, PING } from "../../src/quiz/fun";
import { GENX } from "../../src/quiz/interactive";
import { DINO_KEYS, VEH_KEYS, dinoArt, vehArt } from "../../src/art/fun";
import { REG } from "../../src/data/regions";
import { startStage, nextQuestion, recordDone } from "../../src/game/stage";
import { blank } from "../../src/game/player";
import type { Subj } from "../../src/quiz/types";

const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };

const SUBJ: Subj[] = ["h", "m", "e", "s", "a"];
const text = (s: string) => s.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]*>/g, " ");

describe("친구·캐릭터 문제", () => {
  test("모든 과목·레벨의 친구·캐릭터 문제가 검사를 통과해요", () => {
    const bad: string[] = [];
    for (const s of SUBJ) for (const r of FUN[s]) for (let d = r.lo; d <= r.hi; d++) for (let i = 0; i < 60; i++) {
      const raw = r.g(d)!;
      const q = finish(s, { ...raw, t: r.t });
      const e = validate(q);
      if (e) bad.push(`${s}/${r.t}/L${d}: ${e}`);
      if (/undefined|NaN|null/.test(q.sub + q.opts.join("") + q.big)) bad.push(`${s}/${r.t}: 빈 값`);
      if (/이이|가가|는는|을을|를를|와와|과과/.test(text(q.sub))) bad.push(`${s}/${r.t}: 조사 ${q.sub}`);
    }
    expect([...new Set(bad)].slice(0, 10)).toEqual([]);
  });
  test("과목마다 1~5레벨 모두 친구·캐릭터 문제가 있어요", () => {
    for (const s of SUBJ) for (let d = 1; d <= 5; d++) expect(funQ(s, d), `${s} L${d}`).not.toBeNull();
  });
  test("한글·수학·과학·예체능 문제에는 영어 글자가 없어요", () => {
    const bad = new Set<string>();
    for (const s of ["h", "m", "s", "a"] as Subj[]) for (const r of FUN[s]) for (let d = r.lo; d <= r.hi; d++) for (let i = 0; i < 30; i++) {
      const q = r.g(d)!;
      const t = text(q.sub + " " + q.opts.join(" ") + " " + q.big);
      if (/[A-Za-z]/.test(t)) bad.add(`${s}/${r.t}: ${t.slice(0, 60)}`);
    }
    expect([...bad]).toEqual([]);
  });
  test("우리 반 친구 이름 14명이 문제에 나와요", () => {
    expect(FRIENDS).toHaveLength(14);
    const seen = new Set<string>();
    for (let i = 0; i < 3000; i++) {
      const s = SUBJ[i % 5], q = funQ(s, 1 + (i % 5));
      if (!q) continue;
      for (const f of FRIENDS) if ((q.sub + q.opts.join("") + String(q.big)).includes(f)) seen.add(f);
    }
    expect(seen.size).toBe(14);
  });
  test("공룡·탈것·공주·티니핑 자료가 서로 겹치지 않아요", () => {
    expect(new Set(DINO.map((d) => d.n)).size).toBe(DINO.length);
    expect(DINO.map((d) => d.k).sort()).toEqual([...DINO_KEYS].sort());
    expect(new Set(VEH.map((v) => v.n)).size).toBe(VEH.length);
    const snd = VEH.filter((v) => v.snd).map((v) => v.snd);
    expect(new Set(snd).size).toBe(snd.length);
    expect(new Set(PRINCESS.map((p) => p[0][0])).size).toBe(PRINCESS.length); // 첫 글자 문제
    expect(new Set(PING.map((p) => p[1])).size).toBe(PING.length);           // 가운데 글자 문제
    for (const k of DINO_KEYS) expect(dinoArt(k)).toMatch(/^<svg[\s\S]*<\/svg>$/);
    for (const k of VEH_KEYS) expect(vehArt(k)).toMatch(/^<svg[\s\S]*<\/svg>$/);
    // 그린 공사 차량은 모두 탈것 자료에 들어 있어요
    for (const k of VEH_KEYS) expect(VEH.some((v) => v.p === k), k).toBe(true);
  });
  test("공룡·탈것 학습지형 문제(줄 긋기·분류)도 검사를 통과해요", () => {
    const rows = [...GENX.h, ...GENX.s, ...GENX.e].filter((r) => r.g.toString().includes("h:dino") || r.g.toString().includes("s:deat") || r.g.toString().includes("s:veh") || r.g.toString().includes("e:toy"));
    expect(rows.length).toBe(4);
    for (const s of ["h", "s", "e"] as Subj[]) for (const r of GENX[s]) for (let d = r.lo; d <= r.hi; d++) for (let i = 0; i < 20; i++) expect(validate(finish(s, r.g(d)))).toBeNull();
  });
});

describe("탐험 지도 = 종합 퀴즈", () => {
  test("모든 지역이 다섯 과목을 섞어서 내요", () => {
    expect(REG.every((r) => r.sub === "x")).toBe(true);
  });
  test("지도 단계 10문제에 다섯 과목이 모두 나오고, 친구·캐릭터 문제가 섞여요", () => {
    let fun = 0;
    for (let k = 0; k < 6; k++) {
      const p = blank("p1", "테스트"), S = startStage(p, "x", true);
      const subj = new Set<string>();
      for (let i = 0; i < 10; i++) {
        const q = nextQuestion(S, p);
        subj.add(q.s);
        if (q.t.startsWith("k:")) fun++;
        recordDone(S, p, true);
      }
      expect(subj.size).toBe(5);
    }
    expect(fun).toBeGreaterThanOrEqual(6); // 60문제 중 40% 쯤
    expect(FUN_RATE_MAP).toBeGreaterThan(0.3);
  });
  test("친구·캐릭터 문제 비율 1이면 그 문제만 나와요", () => {
    for (const s of SUBJ) {
      const q = pickQuestion(s, 3, { used: new Set(), seenAt: new Map(), fun: 1 });
      expect(q.t.startsWith("k:"), `${s} ${q.t}`).toBe(true);
    }
  });
});

describe("놀이 상자 조절(공부가 먼저)", () => {
  test("티켓은 하루 최대 3장: 2단계 응원 1장 + 오늘의 목표 1장 + 이벤트 1장, 출석은 0장", async () => {
    const { finishStage } = await import("../../src/game/stage");
    const { stampToday } = await import("../../src/game/extras");
    const p = blank("ptk1", "티켓");
    p.day = today(); p.th = p.tm = p.tj = 1; // 오늘의 선생님 미션(날짜마다 바뀌어요)은 이미 했다고 두고 시험해요 — 미션 날이면 티켓이 더 나와요
    stampToday(p);
    expect(p.tk).toBe(0);
    for (let i = 0; i < 8; i++) { const S = startStage(p, "x", true, undefined, 0); S.pts = 100; finishStage(S, p); }
    expect(p.tk).toBe(3); // 예전 규칙이면 8 + 1(목표) + 1(출석) = 10장
  });
  test("티켓은 최대 5장까지만 모아요", async () => {
    const { addTicket } = await import("../../src/game/extras");
    const p = blank("ptk2", "티켓");
    for (let i = 0; i < 9; i++) addTicket(p);
    expect(p.tk).toBe(5);
  });
  test("놀이 기회: 한 번에 2번, 20분 뒤 1번씩 다시 채워져요", async () => {
    const { usePlay, playLeft, playWait } = await import("../../src/game/extras");
    const { PLAY_MAX, PLAY_REFILL_MIN } = await import("../../src/config");
    expect(PLAY_MAX).toBe(2); expect(PLAY_REFILL_MIN).toBe(20);
    const t0 = 1_800_000_000_000, M = 60_000;
    expect(playLeft("pl1", t0)).toBe(2);
    expect(usePlay("pl1", t0)).toBe(true);
    expect(usePlay("pl1", t0 + 5 * M)).toBe(true);
    expect(playLeft("pl1", t0 + 6 * M)).toBe(0);
    expect(usePlay("pl1", t0 + 6 * M)).toBe(false);
    expect(Math.round(playWait("pl1", t0 + 6 * M) / M)).toBe(14); // 첫 놀이 20분 뒤
    expect(playLeft("pl1", t0 + 20 * M)).toBe(1);
    expect(playLeft("pl1", t0 + 25 * M)).toBe(2);
    expect(playWait("pl1", t0 + 25 * M)).toBe(0);
  });
});

describe("영어 = 기초 회화 위주", () => {
  test("모든 회화 유형이 레벨마다 검사를 통과해요", async () => {
    const { TALK } = await import("../../src/quiz/talk");
    const bad: string[] = [];
    for (const k of Object.keys(TALK)) { const [lo, hi, g] = TALK[k]; for (let d = lo; d <= hi; d++) for (let i = 0; i < 80; i++) {
      const q = finish("e", { ...g(d), t: k });
      const e = validate(q); if (e) bad.push(`${k}/L${d}: ${e}`);
      if (/undefined|NaN/.test(q.sub + q.opts.join("") + q.big)) bad.push(`${k}: 빈 값`);
      if (q.opts.length !== new Set(q.opts).size) bad.push(`${k}: 보기 중복`);
    } }
    expect([...new Set(bad)].slice(0, 10)).toEqual([]);
  });
  test("레벨 1~5 모두 회화 문제가 있고, 영어 문제의 대부분(60% 이상)이 회화예요", async () => {
    const { talkTypes } = await import("../../src/quiz/talk");
    const { GEN } = await import("../../src/quiz");
    for (let d = 1; d <= 5; d++) {
      expect(talkTypes(d).length, `L${d}`).toBeGreaterThanOrEqual(5);
      let c = 0; for (let i = 0; i < 1000; i++) if (GEN.e(d).t.startsWith("c:")) c++;
      expect(c / 1000, `L${d}`).toBeGreaterThan(0.6);
    }
  });
  test("말풍선의 영어 문장을 영어 음성으로 읽어요", async () => {
    const { TALK } = await import("../../src/quiz/talk");
    for (const k of ["c:reply", "c:feel", "c:color", "c:mean"]) {
      const q = TALK[k][2](3);
      expect(q.vlang).toBe("en-US"); expect(q.big).toContain("tk-bub"); expect(q.big).toContain(q.voice!);
    }
  });
  test("학습지형 회화(대화 순서·질문↔대답·듣고 장면 고르기)가 더 자주 나와요", async () => {
    const { genIx } = await import("../../src/quiz/interactive");
    let talk = 0; const N = 1500;
    for (let i = 0; i < N; i++) { const q = genIx("e", 3)!; if (["e:dlg", "e:qa", "e:hear"].includes(q.t)) talk++; }
    expect(talk / N).toBeGreaterThan(0.45);
  });
});

test("지도 퀴즈: 수정 섬에서도 친구 · 캐릭터 문제가 섞여 나와요(여러 판을 모아서)", () => {
  const p = blank("섞임"), ri = REG.findIndex((g) => g.ch === 2); let k = 0, all = 0;
  for (let n = 0; n < 1500; n++) { const S = startStage(p, "x", true, undefined, ri); for (let i = 0; i < 10; i++) { if (nextQuestion(S, p).t.startsWith("k:")) k++; all++; recordDone(S, p, true); } }
  expect(k / all).toBeGreaterThan(0.02);
}, 30000);
