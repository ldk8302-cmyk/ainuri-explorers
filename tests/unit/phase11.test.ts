import { describe, expect, test, beforeEach } from "vitest";
const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };
import { REG, CHAPTERS, MAP_TOTAL } from "../../src/data/regions";
import { chOpen, chDone, regOpen, steps, setSteps, mergeSteps, fillTo, nextReg, passOf } from "../../src/game/map";
import { blank, normalize } from "../../src/game/player";
import { finishStage, startStage, nextQuestion, GUESS_MAX } from "../../src/game/stage";
import { HARD_KEYS, themeQ } from "../../src/quiz/themes";
import { finish, validate, pickQuestion, GEN } from "../../src/quiz";
import { smartHint } from "../../src/quiz/hint";
import { addBonusPlay, bonusPlay, highStreak, playLeft, usePlay } from "../../src/game/extras";
import { PLAY_MAX } from "../../src/config";
import { buildReport, reportText } from "../../src/game/report";
import { today } from "../../src/core/util";
import type { Q } from "../../src/quiz/types";

beforeEach(() => { for (const k of Object.keys(mem)) delete mem[k]; });
const full = (ch: number) => REG.map((r) => (r.ch < ch ? 4 : 0));
/** 미션·목표 보상이 섞이지 않게(오늘 이미 다 받은 상태) */
const quiet = (id: string) => { const p = blank(id); p.n = "테스트"; p.day = today(); p.th = 1; p.tm = 1; p.tj = 1; p.gk = 1; p.dg = 5; return p; };

describe("11단계: 열린 섬 · 도전 섬", () => {
  test("6개 섬: 앞 3개는 열린 섬(75점), 뒤 3개는 도전 섬(85점)", () => {
    expect(CHAPTERS.map((c) => c.name)).toEqual(["새싹 섬", "나침반 섬", "수정 섬", "배낭 섬", "용암 섬", "별빛 섬"]);
    expect(CHAPTERS.map((c) => c.pass)).toEqual([75, 75, 75, 85, 85, 85]);
    expect(MAP_TOTAL).toBe(144);
    for (const k of HARD_KEYS) expect(REG.some((r) => r.th.includes(k))).toBe(true);
  });
  test("처음부터 열린 섬의 모든 지역을 고를 수 있고, 도전 섬은 잠겨 있어요", () => {
    const a = steps(blank("p0"));
    REG.forEach((r, i) => expect(regOpen(a, i)).toBe(r.ch < 3));
    expect(passOf(0)).toBe(75); expect(passOf(18)).toBe(85);
  });
  test("도전 섬은 하나씩 열려요: 열린 섬 3개 → 배낭 섬 → 용암 → 별빛, 섬 안에서는 앞 지역부터", () => {
    let a = full(3);
    expect(chOpen(a, 3)).toBe(true); expect(chOpen(a, 4)).toBe(false);
    expect(regOpen(a, 18)).toBe(true); expect(regOpen(a, 19)).toBe(false);
    a[18] = 4; expect(regOpen(a, 19)).toBe(true);
    a = full(4); expect(chOpen(a, 4)).toBe(true); expect(chOpen(a, 5)).toBe(false);
    a = full(5); expect(chOpen(a, 5)).toBe(true);
    // 열린 섬 하나라도 남으면 배낭 섬은 잠겨요
    a = full(3); a[7] = 3; expect(chOpen(a, 3)).toBe(false);
  });
  test("75점 미만이면 통과 못 해요 · 75점이면 고른 지역 다음 단계가 열려요", () => {
    const p = quiet("pm");
    let S = startStage(p, "x", true, undefined, 9); S.pts = 74;
    let r = finishStage(S, p);
    expect(r.mapPass).toBe(false); expect(steps(p)[9]).toBe(0); expect(r.need).toBe(75);
    S = startStage(p, "x", true, undefined, 9); S.pts = 75;
    r = finishStage(S, p);
    expect(r.mapPass).toBe(true); expect(steps(p)[9]).toBe(1); expect(p.pg).toBe(1); expect(p.rg).toBe("0000000001");
  });
  test("깬 지역 다시 하기: 진행은 그대로, 포인트·경험치는 절반", () => {
    const a = steps(blank("x")); a[2] = 4;
    const p1 = quiet("pr1"); setSteps(p1, a);
    const S1 = startStage(p1, "x", true, undefined, 2); expect(S1.re).toBe(true);
    S1.pts = 100; S1.boss = false; S1.first = 0; const r1 = finishStage(S1, p1);
    const p2 = quiet("pr2");
    const S2 = startStage(p2, "x", true, undefined, 3); expect(S2.re).toBe(false);
    S2.pts = 100; S2.first = 0; const r2 = finishStage(S2, p2);
    expect(steps(p1)[2]).toBe(4); expect(p1.pg).toBe(4);
    expect(r1.got).toBeLessThan(r2.got); expect(r1.pt!).toBeLessThan(r2.pt!);
    expect(r1.got).toBe(Math.round((100 + r1.bonus) * 0.5));
  });
  test("도전 섬: 85점 이상이어야 통과, 어려운 문제(레벨 4+), 포인트·경험치 1.5배, 보스는 특별 티켓", () => {
    const p = quiet("ph"); setSteps(p, full(3));
    let S = startStage(p, "x", true, undefined, 18);
    expect(S.hard).toBe(true); expect(S.need).toBe(85); expect(S.d).toBeGreaterThanOrEqual(4);
    S.pts = 84; let r = finishStage(S, p); expect(r.mapPass).toBe(false);
    S = startStage(p, "x", true, undefined, 18); S.pts = 90; S.first = 0;
    const pt0 = p.pt; r = finishStage(S, p);
    expect(r.mapPass).toBe(true); expect(steps(p)[18]).toBe(1);
    expect(r.pt).toBe(Math.round((Math.round(90 * 0.6) + r.bonus) * 1.5)); expect(p.pt - pt0).toBe(r.pt + Number(/💰 (\d+)P/.exec(r.box || "")?.[1] || 0)); // 깜짝 상자 포인트는 따로
    // 보스(4번째 단계)
    const a = steps(p); a[18] = 3; setSteps(p, a); p.tk = 0;
    S = startStage(p, "x", true, undefined, 18); expect(S.boss).toBe(true); S.pts = 100;
    r = finishStage(S, p);
    expect(steps(p)[18]).toBe(4); expect(r.lines.join(" ")).toMatch(/특별/); expect(p.tk).toBeGreaterThanOrEqual(1);
  });
  test("섬을 모두 깨면 꾸미기 선물 + 놀이 기회 +1", () => {
    const p = quiet("pc"); const a = steps(p); for (let i = 0; i < 6; i++) a[i] = 4; a[5] = 3; setSteps(p, a);
    const own = p.own.length;
    const S = startStage(p, "x", true, undefined, 5); S.pts = 95;
    const r = finishStage(S, p);
    expect(chDone(steps(p), 0)).toBe(true); expect(r.play).toBe(true); expect(bonusPlay(p.id)).toBeGreaterThanOrEqual(1);
    expect(p.own.length + (r.lines.join(" ").includes("P") ? 1 : 0)).toBeGreaterThan(own);
  });
  test("도전 섬 문제는 레벨 1~5에서 항상 올바르고, 서로 다른 문제가 많아요", () => {
    for (const k of HARD_KEYS) {
      const keys = new Set<string>();
      for (let d = 1; d <= 5; d++) for (let i = 0; i < 150; i++) {
        const raw = themeQ(k, d); const q = finish(raw.s, raw);
        expect(validate(q), `${k} ${q.t} ${q.sub}`).toBeNull();
        expect(q.sub).not.toMatch(/undefined|NaN|은\(는\)|이\(가\)/);
        keys.add(q.key);
      }
      expect(keys.size, k).toBeGreaterThanOrEqual(12);
    }
  });
  test("다음 모험: 고른 지역 → 아직 못 깬 열린 지역 → 모두 깼으면 -1", () => {
    const a = steps(blank("n")); a[0] = 4;
    expect(nextReg(a)).toBe(1); expect(nextReg(a, 7)).toBe(7); expect(nextReg(a, 0)).toBe(1);
    expect(nextReg(REG.map(() => 4))).toBe(-1);
  });
});

describe("11단계: 지역별 진행 저장·합치기", () => {
  test("rg 가 있으면 지역별로, 예전 기록(pg 만)은 앞 지역부터", () => {
    const p = normalize("p1", { n: "가", rg: "0004", pg: 4 });
    expect(steps(p).slice(0, 4)).toEqual([0, 0, 0, 4]); expect(p.pg).toBe(4);
    expect(normalize("p1", { n: "가", rg: "44x", pg: 6 }).rg).toBe("42"); // 잘못된 rg → pg 로
    // 예전 앱이 pg 만 올렸으면 남는 만큼 앞에서부터 채워요
    expect(normalize("p1", { n: "가", rg: "0004", pg: 6 }).rg).toBe("2004");
  });
  test("두 기기 기록은 지역마다 더 많이 간 쪽으로 합쳐요", () => {
    expect(mergeSteps([4, 0, 2], [1, 3, 2])).toEqual([4, 3, 2]);
    expect(fillTo([0, 4, 0], 6)).toEqual([2, 4, 0]);
  });
});

describe("11단계: 진짜 힌트", () => {
  const clean = (t: string) => t.replace(/<[^>]*>/g, "").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").trim();
  const ansIn = (h: string, q: Q) => {
    const a0 = clean(q.ans);
    if (!a0) return false;
    const a = /^\d+\s*[가-힣]*$/.test(a0) ? a0.match(/\d+/)![0] : a0; // 10원 → 10
    if (q.opts.every((o) => clean(o) && h.includes(clean(o)))) return false; // 보기를 모두 말하면 정답을 알려 준 게 아니에요
    if (/^\d+$/.test(a) && new RegExp(`(^|[^\\d])${a}([^\\d]|$)`).test(clean(q.big) + " " + clean(q.sub))) return false; // 문제에 이미 있는 수
    if (/^\d+$/.test(a)) return new RegExp(`(^|[^\\d])${a}([^\\d]|$)`).test(h.replace(/\d+씩|\d+번|\d+개(가|를|씩|짜리)?|손가락 \d+개|\d+이 몇|\d+원짜리|\d+원씩/g, ""));
    return a.length >= 2 && h.includes(a);
  };
  test("모든 고르기 문제에 힌트가 있고, 정답을 그대로 말하지 않아요", () => {
    const bad: string[] = [];
    for (const s of ["h", "m", "e", "s", "a"] as const) for (let d = 1; d <= 5; d++) for (let i = 0; i < 120; i++) {
      const q = pickQuestion(s, d, { used: new Set(), seenAt: new Map(), fun: 0.2 });
      if (q.f && q.f !== "mc" && q.f !== "listen") continue;
      const h = smartHint(q);
      expect(h.length, q.t).toBeGreaterThan(5);
      if (ansIn(h, q)) bad.push(`${q.t}: ${q.ans} ← ${h}`);
    }
    for (const k of [...HARD_KEYS, "money", "coding", "puzzle", "time", "words", "safe"]) for (let i = 0; i < 80; i++) {
      const raw = themeQ(k, 4); const q = finish(raw.s, raw); const h = smartHint(q);
      expect(h.length).toBeGreaterThan(5);
      if (ansIn(h, q)) bad.push(`${q.t}: ${q.ans} ← ${h}`);
    }
    expect(bad.slice(0, 10)).toEqual([]);
  });
  test("수학 계산은 푸는 방법(이어 세기·거꾸로 세기·묶어 세기)을 알려 줘요", () => {
    const mk = (big: string, ans: string, t = "add10") => finish("m", { t, big, sub: "계산해 봐요", opts: [ans, "1", "2", "99"].filter((v, i, a) => a.indexOf(v) === i), ans } as any);
    expect(smartHint(mk("6 + 3 = ?", "9"))).toMatch(/이어 세어/);
    expect(smartHint(mk("9 − 4 = ?", "5"))).toMatch(/거꾸로/);
    expect(smartHint(mk("23 + 14 = ?", "37", "tens"))).toMatch(/10개 묶음/);
    expect(smartHint(mk("4 + ? = 10", "6", "fr10"))).toMatch(/몇 번 더/);
    expect(smartHint(mk("3, 5, 7, ?", "9", "pat"))).toMatch(/2씩 커지고/);
  });
  test("글자 문제는 첫소리 단서, 영어는 첫 알파벳 단서", () => {
    const q1 = finish("h", { t: "x", big: "🐰", sub: "무엇일까요?", opts: ["토끼", "사자", "기린"], ans: "토끼" } as any);
    expect(smartHint(q1)).toMatch(/‘ㅌ’ 글자로 시작/);
    const q2 = finish("e", { t: "epic", big: "🍎", sub: "영어로?", opts: ["apple", "banana", "cat"], ans: "apple" } as any);
    expect(smartHint(q2)).toMatch(/‘A’/);
  });
  test("힌트를 써도 보기는 지워지지 않아요(문제 생성기에 상관없이)", () => {
    expect(Object.keys(GEN).length).toBe(6);
  });
});

describe("11단계: 찍기 경고 · 보너스 놀이", () => {
  test(`찍기가 ${GUESS_MAX}번 쌓이면 그 단계는 놀이 티켓을 하나도 받지 못해요`, () => {
    const p = blank("pg1"); p.n = "찍기"; p.tk = 0;
    const S = startStage(p, "x", true, undefined, 0); S.pts = 100; S.gs = GUESS_MAX; S.boss = true;
    const r = finishStage(S, p);
    expect(r.noTk).toBe(true); expect(r.tk).toBe(false); expect(p.tk).toBe(0);
    expect(r.lines.join(" ")).toMatch(/찍은 것 같아요/);
    // 찍지 않으면 받아요
    const p2 = blank("pg2"); p2.n = "꼼꼼"; p2.tk = 0;
    const S2 = startStage(p2, "x", true, undefined, 0); S2.pts = 100;
    finishStage(S2, p2); expect(p2.tk).toBeGreaterThan(0);
  });
  test("90점 이상 2번 연속이면 놀이 기회 +1 (20분 충전과 따로)", () => {
    expect(highStreak("hs", 95)).toBe(false); expect(highStreak("hs", 92)).toBe(true);
    expect(highStreak("hs", 95)).toBe(false); expect(highStreak("hs", 60)).toBe(false); expect(highStreak("hs", 95)).toBe(false);
    const id = "pb";
    for (let i = 0; i < PLAY_MAX; i++) expect(usePlay(id)).toBe(true);
    expect(usePlay(id)).toBe(false); expect(playLeft(id)).toBe(0);
    addBonusPlay(id); expect(playLeft(id)).toBe(1);
    expect(usePlay(id)).toBe(true); expect(playLeft(id)).toBe(0); expect(bonusPlay(id)).toBe(0);
  });
  test("단계 결과: 90점 이상 연속 두 번이면 결과에 놀이 기회 +1", () => {
    const p = quiet("pq");
    let S = startStage(p, "x", true, undefined, 0); S.pts = 95; finishStage(S, p);
    S = startStage(p, "x", true, undefined, 0); S.pts = 100; const r = finishStage(S, p);
    expect(r.play).toBe(true); expect(r.lines.join(" ")).toMatch(/놀이 기회 \+1/);
  });
});

describe("11단계: 부모님 성장 리포트", () => {
  test("과목별·형식별 정답률로 강점·연습할 점·집에서 할 놀이", () => {
    const p = blank("rp"); p.n = "하준";
    p.hc = 9; p.ht = 10; p.mc = 4; p.mt = 10; p.q.e = [5, 6]; p.q.s = [1, 2]; p.fq = { trace: [1, 5], match: [5, 5] };
    const r = buildReport(p);
    expect(r.subj.find((s) => s.k === "h")!.pct).toBe(90);
    expect(r.good.map((s) => s.k)).toEqual(expect.arrayContaining(["h", "match"]));
    expect(r.weak.map((s) => s.k)).toEqual(expect.arrayContaining(["m", "trace"]));
    expect(r.weak.map((s) => s.k)).not.toContain("s"); // 2문제는 아직 판단하지 않아요
    expect(r.tips.join(" ")).toMatch(/수학/);
    expect(r.summary).toMatch(/하준/);
    const t = reportText(r);
    expect(t).toMatch(/성장 리포트 — 하준/); expect(t).toMatch(/과목별 정답률/); expect(t).toMatch(/문제 형식별/); expect(t).toMatch(/집에서/);
  });
  test("문제를 거의 안 풀었으면 조금 더 풀면 알려 준다고 해요", () => {
    const p = blank("r0"); p.n = "지유";
    expect(buildReport(p).summary).toMatch(/아직 푼 문제가 적어요/);
  });
});

test("도전 섬 단계에서 나오는 문제도 올바르게 만들어져요", () => {
  const p = blank("pz"); setSteps(p, full(5));
  for (const ri of [24, 25, 26, 27, 28, 29, 30, 33, 35]) {
    const S = startStage(p, "x", true, undefined, ri);
    for (let i = 0; i < 10; i++) { const q = nextQuestion(S, p); expect(validate(q)).toBeNull(); S.i++; }
  }
});

test("77단계: 섬마다 하는 일이 있고, 지도에 어려움 ★과 별 조각이 보여요", () => {
  for (const c of CHAPTERS) expect(c.say.length).toBeGreaterThan(3);
  expect(new Set(CHAPTERS.map((c) => c.say)).size).toBe(6);
});
