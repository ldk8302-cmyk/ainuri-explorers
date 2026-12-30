import { today } from "../../src/core/util";
import { describe, expect, test, beforeEach } from "vitest";
import { finish, validate, pickIx } from "../../src/quiz";
import { GENX, genIx } from "../../src/quiz/interactive";
import { GLYPH, CONS, VOWS, DIGS, UPS, LOWS, glyphOf, scoreTrace, sample, type Pt } from "../../src/data/strokes";
import { ixAct, ixReveal } from "../../src/ui/widgets";
import { reviewFits, newIx, nextQuestion, startStage, recordDone, pickIxSlots, finishStage, type Stage } from "../../src/game/stage";
import { blank, normalize } from "../../src/game/player";
import { streakOf, stampToday, goalStep, addReview, dueReview, doneReview, prevDay, giveRandomSticker } from "../../src/game/extras";
import { seasonOf, inShop, IT } from "../../src/data/items";
import { STK } from "../../src/data/stickers";
import type { Q, Subj } from "../../src/quiz/types";
import { GROUPS } from "../../src/data/regions";

// localStorage 흉내(복습 문제 저장)
const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };

const SUBJ: Subj[] = ["h", "m", "e", "s", "a"];
const text = (s: string) => s.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]*>/g, " ");

describe("학습지형 문제 만들기", () => {
  test("모든 과목·레벨·형식의 문제가 검사를 통과해요", () => {
    const bad: string[] = [];
    for (const s of SUBJ) for (const r of GENX[s]) for (let d = r.lo; d <= r.hi; d++) for (let i = 0; i < 40; i++) {
      const q = finish(s, r.g(d));
      const e = validate(q);
      if (e) bad.push(`${s}/${q.t}/L${d}: ${e}`);
      if (q.f !== r.f) bad.push(`${s}/${q.t}: 형식 ${q.f} ≠ ${r.f}`);
    }
    expect([...new Set(bad)].slice(0, 10)).toEqual([]);
  });
  test("과목마다 1~5레벨 모두 학습지형 문제가 있고, 형식이 3가지 이상이에요", () => {
    for (const s of SUBJ) {
      for (let d = 1; d <= 5; d++) expect(GENX[s].some((r) => d >= r.lo && d <= r.hi), `${s} L${d}`).toBe(true);
      expect(new Set(GENX[s].map((r) => r.f)).size, s).toBeGreaterThanOrEqual(3);
    }
  });
  test("한글·수학·과학·예체능 학습지형 문제에는 영어 글자가 없어요", () => {
    const bad = new Set<string>();
    for (const s of ["h", "m", "s", "a"] as Subj[]) for (const r of GENX[s]) for (let d = r.lo; d <= r.hi; d++) for (let i = 0; i < 30; i++) {
      const q = finish(s, r.g(d));
      const all = [q.big, q.sub, q.voice || "", ...q.opts, q.f === "listen" ? "" : JSON.stringify(q.x).replace(/\\"/g, "'")].map(text).join(" ").replace(/"[a-zA-Z]+":/g, "").replace(/\b(true|false|null)\b/g, "");
      if (/[A-Za-z]/.test(all.replace(/\\u[0-9a-f]{4}/gi, ""))) bad.add(`${q.t}: ${all.slice(0, 60)}`);
    }
    expect([...bad].slice(0, 5)).toEqual([]);
  });
  test("레벨이 오를수록 더 많이(보기·짝·칸) 풀어요", () => {
    const size = (q: Q) => (q.f === "match" ? q.x.L.length : q.f === "sort" ? q.x.items.length : q.f === "findall" ? q.x.cells.length : 0);
    const avg = (s: Subj, d: number, t: string) => { let n = 0, c = 0; for (let i = 0; i < 200; i++) { const r = genIx(s, d); if (r && r.t === t) { n += size(finish(s, r)); c++; } } return c ? n / c : 0; };
    expect(avg("h", 3, "h:pw")).toBeGreaterThan(avg("h", 1, "h:pw"));
    expect(avg("m", 3, "m:shape")).toBeGreaterThan(avg("m", 1, "m:shape"));
  });
  test("pickIx 는 이미 나온 문제를 피해요", () => {
    const used = new Set<string>();
    for (let i = 0; i < 6; i++) { const q = pickIx("h", 2, { used, seenAt: new Map() })!; expect(q).toBeTruthy(); expect(used.has(q.key)).toBe(false); used.add(q.key); }
  });
});

describe("따라 쓰기 글자와 판정", () => {
  test("모든 글자 모양이 있고 칸 안에 있어요", () => {
    for (const g of [...CONS, ...VOWS, ...DIGS, ...UPS]) {
      expect(GLYPH[g], g).toBeTruthy();
      for (const s of GLYPH[g]) for (const [x, y] of s) { expect(x, g).toBeGreaterThanOrEqual(0); expect(x, g).toBeLessThanOrEqual(100); expect(y, g).toBeGreaterThanOrEqual(-4); expect(y, g).toBeLessThanOrEqual(100); }
    }
  });
  test("안내선을 따라 쓰면 통과, 조금 삐뚤어도 통과", () => {
    for (const g of [...CONS, ...VOWS, ...DIGS, ...UPS]) {
      expect(scoreTrace(GLYPH[g], GLYPH[g]).pass, g).toBe(true);
      const wobble: Pt[][] = GLYPH[g].map((s) => sample([s], 3).map(([x, y], i) => [x + Math.sin(i) * 4, y + Math.cos(i) * 4] as Pt));
      expect(scoreTrace(GLYPH[g], wobble).pass, g + " 삐뚤") .toBe(true);
    }
  });
  test("아무렇게나 그리거나, 점만 찍거나, 반만 쓰면 다시 써요", () => {
    for (const g of ["ㄱ", "ㅎ", "3", "A", "ㅂ"]) {
      expect(scoreTrace(GLYPH[g], []).pass).toBe(false);
      expect(scoreTrace(GLYPH[g], [[[50, 50]]]).pass).toBe(false);
      expect(scoreTrace(GLYPH[g], [[[5, 95], [95, 95]]]).pass, g + " 밑줄").toBe(false);
      const shifted = GLYPH[g].map((s) => s.map(([x, y]) => [x + 35, y] as Pt));
      expect(scoreTrace(GLYPH[g], shifted).pass, g + " 옆으로").toBe(false);
    }
    // ㅂ 의 첫 획만 쓰면 아직이에요
    expect(scoreTrace(GLYPH["ㅂ"], [GLYPH["ㅂ"][0]]).pass).toBe(false);
  });
  test("글자·낱말·영어도 다 쓰기 전엔 정답이 아니에요(마지막 획 하나만 빠져도)", () => {
    for (const w of ["가", "곰", "밥", "나비", "나무", "cat", "Aa", "12", "E", "ㅎ", "m", "b"]) {
      const g = glyphOf(w)!;
      expect(g, w).toBeTruthy();
      expect(scoreTrace(g, g).pass, w + " 전부").toBe(true);
      expect(scoreTrace(g, g.slice(0, -1)).pass, w + " 한 획 빠짐").toBe(false);
      expect(scoreTrace(g, g.slice(0, Math.ceil(g.length / 2))).pass, w + " 반만").toBe(false);
    }
  });
  test("모든 소문자·받침 글자도 칸 안에 그려져요", () => {
    for (const w of [...LOWS, ..."곰밥문달별눈손발공집산물불북컵귤말강감솜"]) {
      const g = glyphOf(w);
      expect(g, w).toBeTruthy();
      for (const st of g!) for (const [x, y] of st) { expect(x, w).toBeGreaterThanOrEqual(-2); expect(x, w).toBeLessThanOrEqual(102); expect(y, w).toBeGreaterThanOrEqual(-4); expect(y, w).toBeLessThanOrEqual(102); }
    }
  });
});

/** 문제 하나를 화면 없이 풀어 보기 */
function stageWith(q: Q): Stage {
  const S = startStage(blank("pt"), "h", false);
  S.q = q; S.ix = newIx();
  return S;
}
const mk = (s: Subj, t: string, d = 3) => { for (let i = 0; i < 500; i++) { const r = genIx(s, d); if (r && r.t === t) return finish(s, r); } throw new Error(t); };

describe("학습지형 문제 동작(누르기 = 끌어서 놓기)", () => {
  test("줄 긋기: 틀린 짝은 bad, 맞는 짝을 다 이으면 done", () => {
    const S = stageWith(mk("h", "h:pw"));
    const { m } = S.q!.x;
    expect(ixAct(S, "L:0")).toBe("");
    expect(ixAct(S, `R:${(m[0] + 1) % m.length}`)).toBe("bad");
    let last = "";
    m.forEach((j: number, i: number) => { ixAct(S, `R:${j}`); last = ixAct(S, `L:${i}`); }); // 오른쪽 먼저 골라도 돼요
    expect(last).toBe("done");
    expect(S.ix.solved).toBe(true);
  });
  test("순서·글자 카드: 차례대로 놓아야 해요", () => {
    const S = stageWith(mk("m", "m:ord"));
    const { need, pool } = S.q!.x;
    const wrongK = pool.indexOf(need[need.length - 1]);
    expect(ixAct(S, `t:${wrongK}`)).toBe("bad");
    let r = "";
    for (const v of need) r = ixAct(S, `t:${pool.findIndex((t: string, k: number) => t === v && !S.ix.fill.includes(k))}`);
    expect(r).toBe("done");
  });
  test("분류: 카드를 고르고 바구니를 눌러요", () => {
    const S = stageWith(mk("m", "m:5"));
    const items = S.q!.x.items as [string, number][];
    expect(ixAct(S, "b:0")).toBe(""); // 카드를 안 고르면 아무 일도 없어요
    ixAct(S, "s:0");
    expect(ixAct(S, `b:${1 - items[0][1]}`)).toBe("bad");
    let r = "";
    items.forEach((it, i) => { ixAct(S, `s:${i}`); r = ixAct(S, `b:${it[1]}`); });
    expect(r).toBe("done");
  });
  test("숫자 쓰기: 지우기·확인", () => {
    const S = stageWith(mk("m", "m:calc", 4));
    const n = String(S.q!.x.n);
    ixAct(S, "k:9"); ixAct(S, "k:9"); ixAct(S, "k:9");
    if (n !== "999") expect(ixAct(S, "k:ok")).toBe("bad");
    for (const c of n) ixAct(S, `k:${c}`);
    expect(ixAct(S, "k:ok")).toBe("done");
  });
  test("모두 찾기: 하나 더 찾을 때마다 ok, 마지막에 done", () => {
    const S = stageWith(mk("a", "a:col"));
    const { hit, cells } = S.q!.x;
    const miss = cells.findIndex((_: string, i: number) => !hit.includes(i));
    expect(ixAct(S, `c:${miss}`)).toBe("bad");
    const rs = hit.map((i: number) => ixAct(S, `c:${i}`));
    expect(rs[rs.length - 1]).toBe("done");
    expect(rs.slice(0, -1).every((r: string) => r === "ok")).toBe(true);
  });
  test("따라 쓰기: 안내선대로 쓰면 손을 떼자마자 done", () => {
    const S = stageWith(mk("h", "trace", 1));
    S.ix.ink = GLYPH[S.q!.x.g].map((s) => s.slice());
    expect(ixAct(S, "tr:up")).toBe("done");
    const S2 = stageWith(mk("h", "trace", 1));
    S2.ix.ink = [[[2, 2], [6, 6]]];
    expect(ixAct(S2, "tr:up")).toBe("");      // 덜 썼으면 기다려요
    expect(ixAct(S2, "tr:check")).toBe("bad"); // “다 썼어요”를 누르면 다시 쓰기
    expect(S2.ix.ink).toEqual([]);
  });
  test("세 번 틀리면 정답 공개: 모든 형식이 다 풀린 모습이 돼요", () => {
    for (const [s, t] of [["h", "h:pw"], ["m", "m:ord"], ["m", "m:5"], ["m", "m:calc"], ["a", "a:col"], ["h", "trace"], ["h", "h:blank"]] as [Subj, string][]) {
      const S = stageWith(mk(s, t, t === "trace" ? 1 : t === "m:calc" ? 4 : 3));
      ixReveal(S);
      expect(S.ix.solved, t).toBe(true);
      const x = S.q!.x;
      if (S.q!.f === "match") expect(S.ix.got.length).toBe(x.L.length);
      if (S.q!.f === "order" || S.q!.f === "tiles") expect(S.ix.fill.map((k) => x.pool[k])).toEqual(x.need);
      if (S.q!.f === "sort") expect(Object.keys(S.ix.put).length).toBe(x.items.length);
    }
  });
});

describe("단계 구성", () => {
  test("학습지형 문제 자리는 1~9번 중 3~4개", () => {
    for (let i = 0; i < 200; i++) {
      const a = pickIxSlots();
      expect(a.length).toBeGreaterThanOrEqual(3); expect(a.length).toBeLessThanOrEqual(4);
      expect(a.every((n) => n >= 1 && n <= 9)).toBe(true);
      expect(new Set(a).size).toBe(a.length);
    }
  });
  test("한 단계에 학습지형 문제가 3~4개 섞이고 형식이 겹치지 않게 골라요", () => {
    for (const s of ["h", "m", "e", "s", "a", "x"] as const) for (let k = 0; k < 60; k++) {
      const p = blank("p1");
      const S = startStage(p, s, false);
      const f: string[] = [];
      for (let i = 0; i < 10; i++) { nextQuestion(S, p); f.push(S.q!.f || "mc"); recordDone(S, p, true); }
      const ix = f.filter((x) => x !== "mc");
      expect(ix.length, `${s}: ${f}`).toBeGreaterThanOrEqual(3);
      expect(f[0]).toBe("mc"); // 첫 문제는 익숙한 고르기
    }
  });
  test("형식별 정답 기록이 쌓이고 틀린 문제는 복습 목록에 들어가요", () => {
    const p = blank("p2");
    const S = startStage(p, "m", false);
    nextQuestion(S, p); recordDone(S, p, false);
    expect(p.fq.mc).toEqual([0, 1]);
    expect(S.wrongs.length).toBe(1);
  });
});

describe("4단계: 출석·목표·복습·스티커·이벤트", () => {
  beforeEach(() => { for (const k in mem) delete mem[k]; });
  test("연속 출석 일수", () => {
    expect(prevDay("2026-03-01")).toBe("2026-02-28");
    expect(streakOf(["2026-12-14", "2026-12-15", "2026-12-16"], "2026-12-16")).toBe(3);
    expect(streakOf(["2026-12-13", "2026-12-15", "2026-12-16"], "2026-12-16")).toBe(2);
    expect(streakOf(["2026-12-15"], "2026-12-16")).toBe(0);
  });
  test("출석 도장: 하루 한 번, 3일·7일 보상(도장판 3번째 칸은 20P)", () => {
    const p = blank("p3");
    p.att = ["2026-11-14", "2026-11-15"];
    const a = stampToday(p, "2026-11-16");
    expect(a.first).toBe(true); expect(a.streak).toBe(3);
    expect(p.stk).toContain("x3"); expect(p.tk).toBe(0); expect(p.pt).toBe(20); expect(p.bh).toBe(1); expect(a.slot).toBe(3); // 출석만으로는 티켓을 주지 않아요(공부가 먼저)
    expect(stampToday(p, "2026-11-16").first).toBe(false);
    expect(p.tk).toBe(0);
    p.att = ["2026-11-10", "2026-11-11", "2026-11-12", "2026-11-13", "2026-11-14", "2026-11-15"];
    const b = stampToday(p, "2026-11-16");
    expect(b.streak).toBe(7); expect(p.stk).toContain("x7");
  });
  test("크리스마스 기간 첫 출석에는 이벤트 스티커", () => {
    const p = blank("p4");
    stampToday(p, "2026-12-16");
    expect(p.stk).toContain("xm");
  });
  test("오늘의 목표: 2단계째 응원 티켓, 3단계째에 한 번만 보상", () => {
    const p = blank("p5");
    expect(goalStep(p)).toEqual([]);
    expect(goalStep(p)[0]).toContain("응원 티켓"); expect(p.tk).toBe(1);
    expect(goalStep(p).length).toBe(1);
    expect(p.gk).toBe(1); expect(p.tk).toBe(2); expect(p.stk).toContain("xg");
    expect(goalStep(p)).toEqual([]);
  });
  test("이벤트: 100점이면 미니게임 티켓(하루 1장), 90점은 티켓 없음", () => {
    const p = blank("p6");
    p.day = today(); p.th = p.tm = p.tj = 1; // 오늘의 선생님 미션(날짜마다 바뀌어요)은 이미 했다고 두고 시험해요 — 미션 날이면 티켓이 더 나와요
    const S = startStage(p, "x", true, undefined, 0); // 이벤트는 본게임(탐험 지도)에서만
    S.pts = 100;
    const r = finishStage(S, p);
    expect(r.ev).toContain("💯 100점"); expect(r.ev).not.toContain("⬆️ 레벨 업"); // 모험은 학습방 단계를 올리지 않아요
    expect(p.tk).toBe(1); expect([p.hL, p.mL]).toEqual([1, 1]);
    const S2 = startStage(p, "x", true, undefined, 0); S2.pts = 60;
    expect(finishStage(S2, p).ev).toEqual([]);
    const S3 = startStage(p, "x", true, undefined, 0); S3.pts = 90;
    expect(finishStage(S3, p).ev).not.toContain("⭐ 90점 이상"); // 90점은 칭찬만, 티켓 이벤트는 아니에요
    const S4 = startStage(p, "x", true, undefined, 0); S4.pts = 100;
    const r4 = finishStage(S4, p);
    expect(r4.ev).toContain("💯 100점"); expect(r4.tk).toBe(false); // 오늘 이벤트 티켓은 이미 받았어요
    expect(p.tk).toBe(3); // 이벤트 1 + 2단계 응원 1 + 오늘의 목표 1 (3단계째)
  });
  test("복습: 오늘 틀린 문제는 내일부터 나와요", () => {
    const q = finish("m", { t: "x", big: "1 + 1 = ?", sub: "계산", opts: ["1", "2"], ans: "2" });
    addReview("pr", [q], "2026-12-15");
    expect(dueReview("pr", "2026-12-15")).toEqual([]);
    expect(dueReview("pr", "2026-12-16").map((x) => x.key)).toEqual([q.key]);
    doneReview("pr", q.key);
    expect(dueReview("pr", "2026-12-16")).toEqual([]);
  });
  test("주제 연습(달력·시계…)에는 그 주제 문제만 나와요: 다른 과목·다른 주제 복습은 섞이지 않아요", () => {
    const stray = (s: Subj, k: string, th?: string): Q => ({ ...finish(s, { t: "x", big: "1 + 1 = ?", sub: k, opts: ["1", "2"], ans: "2" }), key: k, ...(th ? { th } : {}) });
    for (const g of GROUPS) for (let n = 0; n < 6; n++) {
      const p = blank("pt" + n), S = startStage(p, "x", false, g.k);
      S.rv = [stray("a", "몸으로"), stray("m", "예전 기록"), stray("m", "다른 주제", "zoo"), stray("m", "같은 주제", g.th[0])];
      const seen: Q[] = [];
      for (let i = 0; i < 10; i++) { const q = nextQuestion(S, p); seen.push(q); recordDone(S, p, true); }
      for (const q of seen) expect(g.th, g.k + " " + q.key).toContain(q.th);
      expect(seen.filter((q) => q.rv).map((q) => q.key)).toEqual(["같은 주제"]);
    }
    const p = blank("pm"), S = startStage(p, "m", false);
    expect(reviewFits(S, stray("m", "a"))).toBe(true); expect(reviewFits(S, stray("a", "b"))).toBe(false); expect(reviewFits(startStage(p, "x", false), stray("a", "c"))).toBe(true);
  });
  test("스티커는 없는 것부터 주고, 저장 데이터는 정리돼요", () => {
    const p = blank("p7");
    const got = new Set<string>();
    for (let i = 0; i < 36; i++) got.add(giveRandomSticker(p));
    expect(got.size).toBe(36);
    expect(STK.length).toBeGreaterThanOrEqual(40);
    const n = normalize("p7", { stk: ["k1", "zz", 3], att: ["2026-12-16", "x", "2026-12-16"], fq: { match: [2, 3], bad: [1, 1] }, tk: -5, dg: 2 });
    expect(n.stk).toEqual(["k1"]); expect(n.att).toEqual(["2026-12-16"]); expect(n.fq).toEqual({ match: [2, 3] }); expect(n.tk).toBe(0); expect(n.dg).toBe(2);
  });
  test("계절 한정 아이템은 그 기간에만 보여요(산 것은 언제나)", () => {
    expect(seasonOf(new Date("2026-12-16T12:00:00"))).toBe("xmas");
    expect(seasonOf(new Date("2027-01-20T12:00:00"))).toBe("newyear");
    expect(seasonOf(new Date("2027-05-05T12:00:00"))).toBe("kids");
    expect(seasonOf(new Date("2027-07-01T12:00:00"))).toBe(null);
    const jul = new Date("2027-07-01T12:00:00"), dec = new Date("2026-12-16T12:00:00");
    expect(inShop(IT.t_santa, [], dec)).toBe(true);
    expect(inShop(IT.t_santa, [], jul)).toBe(false);
    expect(inShop(IT.t_santa, ["t_santa"], jul)).toBe(true);
    expect(inShop(IT.h_bob, [], jul)).toBe(true);
  });
});
