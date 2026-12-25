import { describe, it, expect } from "vitest";
import { ART, ART_TOPICS, INS } from "../../src/quiz/lvart";
import { ART_H, FEET, RIDA } from "../../src/quiz/lvartH";
import { MASTER } from "../../src/quiz/masters";
import { existsSync } from "fs";
import { LV, LV_HARD, LV_INFO } from "../../src/quiz/levels";
import { finish, validate } from "../../src/quiz/index";
import { smartHint, wayOf } from "../../src/quiz/hint";
import { skillOf } from "../../src/game/skills";
import { HARD_STK, hasHard } from "../../src/game/levels";
import * as A from "../../src/art/artArt";
import { ART_BASE, ART_FILL, ART_GLYPH, glyphCells, glyphOf, scoreTrace } from "../../src/data/strokes";
import { NOTE_MIDI, TUNES } from "../../src/data/tunes";
import { seqLen } from "../../src/core/sound";
import { ixAct, ixHint, ixHtml, ixReveal } from "../../src/ui/widgets";
import { newIx } from "../../src/game/stage";

const N = 120;
const QS = [["기본", ART], ["도전", ART_H]].flatMap(([m, B]) => (B as typeof ART).flatMap((rows, l) => rows.flatMap((r) => [...Array(N)].map(() => ({ m, lv: l + 1, q: finish("a", r.g()) as any })))));
const of = (t: string) => QS.filter((x) => x.q.t === "lv:" + t).map((x) => x.q);
const plain = (s: string) => String(s).replace(/<small[\s\S]*?<\/small>/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const stage = (q: any) => ({ q, ix: newIx(), w: 0, fb: "" }) as any;

describe("70단계: 예체능 다섯 단계 · 🔥 도전", () => {
  it("제목과 주제가 선생님이 정한 그대로이고, 기본도 도전도 모든 주제를 다뤄요", () => {
    expect(LV_INFO.a.map((x) => x.title)).toEqual(["색깔 놀이", "음악 놀이", "미술 탐험", "몸으로 표현하기", "예술가 도전"]);
    expect(ART_TOPICS.map((x) => x.length)).toEqual([5, 5, 6, 6, 6]); expect(LV.a).toBe(ART); expect(LV_HARD.a).toBe(ART_H); expect(hasHard("a")).toBe(true); expect(HARD_STK.a).toHaveLength(6);
    for (const B of [ART, ART_H]) B.forEach((rows, l) => {
      expect(rows.length).toBeGreaterThanOrEqual(15); expect(new Set(rows.map((r) => r.d)).size).toBeGreaterThanOrEqual(3);
      ART_TOPICS[l].forEach((t, i) => expect(rows.filter((r) => r.tp === i).length, `${B === ART ? "기본" : "도전"} ${t}`).toBeGreaterThanOrEqual(1));
    });
    const all = [...ART, ...ART_H].flat().map((r) => r.t); expect(new Set(all).size).toBe(all.length);
  });
  it("모든 문제가 규칙에 맞고, 푸는 방법과 약한 곳 분류가 있어요 · 답을 미리 말하지 않아요", () => {
    const bad = new Set<string>();
    for (const { q } of QS) {
      const v = validate(q); if (v) bad.add(q.t + " " + v);
      if (!skillOf("a", q.t)) bad.add("분류 " + q.t);
      if (!q.x?.ox && !wayOf(q)) bad.add("힌트 " + q.t);
      if (/undefined|NaN|\[object/.test(q.sub + q.big + q.opts.join() + (q.voice || "") + JSON.stringify(q.x || ""))) bad.add("빈 값 " + q.t);
      if (/[A-Za-z]/.test(plain(q.sub) + plain(q.opts.join(" ")))) bad.add("영어 " + q.t);
      const a = plain(q.ans);
      if (q.opts.length && !q.x?.ox && a.length >= 2 && /[가-힣]{2}/.test(a)) {
        const w = a.replace(/^[^가-힣]+/, "");
        if (smartHint(q).includes(w)) bad.add(`힌트에 답 ${q.t} ${w}`);
        if (q.f !== "listen" && plain(q.sub).includes(w) && !q.opts.every((o: string) => plain(q.sub).includes(plain(o).replace(/^[^가-힣]+/, "")))) bad.add(`질문에 답 ${q.t} ${w}`);
      }
    }
    expect([...bad]).toEqual([]);
  });
  it("따라 그릴 그림이 모두 있고, 칸 안에 들어오고, 그대로 그리면 맞아요", () => {
    for (const k in ART_GLYPH) {
      const G = glyphOf("@" + k)!; expect(glyphCells("@" + k)).toBe(1);
      for (const [x, y] of G.flat()) expect(x >= 2 && x <= 98 && y >= 2 && y <= 98, `${k} ${x},${y}`).toBe(true);
      expect(scoreTrace(G, G).pass, k).toBe(true); expect((ART_FILL[k] || []).length, k).toBeLessThanOrEqual(G.length);
    }
    for (const k in ART_BASE) { const L = ART_BASE[k].flat(), R = ART_GLYPH[k].flat(); expect(Math.max(...L.map((p) => p[0])), k).toBeLessThanOrEqual(50.1); expect(R.map((p) => +(100 - p[0]).toFixed(1)), k).toEqual(L.map((p) => p[0])); }
    for (const { q } of QS) if (q.f === "trace") expect(glyphOf(q.x.g), q.x.g).toBeTruthy();
  });
  it("색칠하기 · 연주하기 · 몸으로 해요: 정답으로 풀리고, 틀리면 틀렸다고 하고, 힌트와 정답 보기가 돼요", () => {
    const seen = new Set<string>();
    for (const { q } of QS) {
      if (!["paint", "play", "move"].includes(q.f) || seen.has(q.key)) continue; seen.add(q.key);
      const x = q.x, S = stage(q); expect(ixHtml(S)).not.toMatch(/undefined|NaN/);
      if (q.f === "paint") {
        expect(ixAct(S, "r:0")).toBe(""); // 색을 안 고르면 틀린 게 아니에요
        if (!x.free) { ixAct(S, `p:${(x.want[0] + 1) % x.pal.length}`); expect(ixAct(S, "r:0")).toBe("bad"); }
        let r = ""; x.regs.forEach((_: unknown, i: number) => { ixAct(S, `p:${x.free ? 0 : x.want[i]}`); r = ixAct(S, `r:${i}`); }); if (x.free) r = ixAct(S, "p:ok"); expect(r, q.t).toBe("done");
      } else if (q.f === "play") {
        if (x.free) { expect(ixAct(S, "n:ok")).toBe(""); for (let i = 0; i < x.free; i++) ixAct(S, "n:0"); expect(ixAct(S, "n:ok")).toBe("done"); }
        else { expect(ixAct(S, `n:${(x.need[0] + 1) % x.pads.length}`)).toBe("bad"); let r = ""; for (const k of x.need) r = ixAct(S, `n:${k}`); expect(r, q.t).toBe("done"); expect(x.inst).toBeTruthy(); }
      } else { expect(ixAct(S, "mv:ok")).toBe(""); ixAct(S, "mv:go"); for (let i = 0; i < x.steps.length; i++) ixAct(S, "mv:next"); expect(ixAct(S, "mv:ok")).toBe("done"); }
      const T = stage(q); if (q.f !== "move") for (let i = 0; i < 20 && !T.ix.solved && !x.free; i++) ixHint(T); if (!x.free && q.f !== "move") expect(T.ix.solved, q.t).toBe(true);
      const U = stage(q); ixReveal(U); expect(U.ix.solved && !/undefined/.test(ixHtml(U))).toBe(true);
    }
  });
  it("노래와 소리: 가락이 건반 안에 있고, 문제에 적은 소리 말이 모두 올바라요", () => {
    for (const k in TUNES) for (const [m, b] of TUNES[k].n) { expect(m).toBeGreaterThanOrEqual(55); expect(m).toBeLessThanOrEqual(76); expect(b).toBeGreaterThan(0); }
    for (const { q } of QS) {
      if (q.f === "play") for (const k of q.x.need) expect(k, q.t).toBeGreaterThanOrEqual(0);
      const s = q.f === "move" ? q.x.beat : q.x?.inst; if (!s || s.startsWith("rhy:")) continue;
      for (const w of s.startsWith("then:") ? s.slice(5).split(";") : [s]) {
        const p = w.split(":");
        if (p[0] === "mel") expect(TUNES[p[1]], w).toBeTruthy(); else if (p[0] === "multi") p[1].split(",").forEach((i: string) => expect(INS[i], w).toBeTruthy());
        else if (p[0] === "seq") p[3].split(",").forEach((n: string) => expect(+n.split("/")[0], w).toBeGreaterThan(40)); else if (p[0] === "hits") p[2].split(",").forEach((h: string) => expect(["kung", "jjak", "ching", "chal", "chik", "ttak", "-"], w).toContain(h)); else expect(INS[w], w).toBeTruthy();
      }
      expect(seqLen(s)).toBeLessThan(12);
    }
    for (const t of ["b2mxylo", "g2mmelo", "b5msong", "g5msong"]) for (const q of of(t)) { const m = q.x.need.map((k: number) => NOTE_MIDI[k]); expect(Object.values(TUNES).some((s) => m.every((v: number, i: number) => s.n[i][0] === v))).toBe(true); }
    for (const q of of("b2minst")) { const f = q.opts.map((o: string) => Object.values(INS).find((v) => plain(o).endsWith(v[1]))![2]); expect(new Set(f).size).toBe(f.length); }
  });
  it("그림에서 답을 다시 따져도 맞아요(구멍 · 발 · 리듬 칸 · 거울 색칠 · 색종이)", () => {
    const holes = (s: string) => [...s.matchAll(/<circle/g)].length;
    for (const q of of("g3tpunchn")) expect(q.x.n).toBe(holes(q.big) * 2);
    for (const q of of("g3tpunch")) { const P = (s: string) => [...s.matchAll(/<circle cx="(-?\d+)" cy="(\d+)"/g)].map((m) => [+m[1], +m[2]]); const h = P(q.big).map(([x, y]) => [306 - x, y - 24]); for (const o of q.opts) { const p = P(o), ok = p.length === h.length * 2 && h.every(([x, y]) => [x, -x].every((v) => p.some((z) => z[0] === v && z[1] === y))); expect(ok, q.sub).toBe(o === q.ans); } }
    for (const q of of("g4gfeet")) expect(q.x.n).toBe(q.ans.split(/ (?=만세|두 팔|허리|쪼그려|다리|한 발|비행기|발차기|폴짝)/).reduce((a: number, n: string) => a + FEET[n], 0));
    const cell = (s: string) => [...s.matchAll(/<rect x="[\d.]+" y="4" width="([\d.]+)"/g)].map((m) => (+m[1] + 6)).reduce((a, w) => a + w, 0);
    for (const t of ["g2mbox", "g5mbox"]) for (const q of of(t)) { const W = [...q.big.matchAll(/<rect x="[\d.]+" y="4" width="([\d.]+)"/g)].map((m) => +m[1] + 6); expect(W.reduce((a, b) => a + b, 0)).toBe(8 * 34); const gap = W[W.length - 1] / 34; for (const o of q.opts) expect(cell(o) / 30 === gap).toBe(o === q.ans); }
    for (const q of of("g1cmir")) { const c = [...q.x.under.matchAll(/fill="(#\w+)"/g)].map((m: any) => m[1]); q.x.want.forEach((w: number, i: number) => { const y = Math.floor(i / 2), x = i % 2; expect(q.x.pal[w][1]).toBe(c[y * 2 + (1 - x)]); }); }
    for (const t of ["b3tpaste"]) for (const q of of(t)) { const c = [...q.big.matchAll(/<path transform[^>]*fill="(#\w+)"/g)].map((m: any) => m[1]); expect(q.ans).toContain(q.sub.includes("맨 나중에") ? c[2] : c[0]); }
    for (const q of of("g3tlayer")) { const c = [...q.big.matchAll(/<path transform[^>]*fill="(#\w+)"/g)].map((m: any) => m[1]); q.x.need.forEach((n: string, i: number) => expect(n).toContain(c[i])); }
    for (const q of of("b1cmany")) expect(q.x.n).toBe(new Set(A.PAINTS.find((p) => q.sub.startsWith(p.name))!.col).size);
  });
  it("몸동작: 보기의 동작이 모두 다르게 보이고, 거울 문제는 뒤집은 모습만 맞아요", () => {
    const k = Object.keys(A.POSES).map((n) => A.posePic(n)); expect(new Set(k).size).toBe(k.length);
    const pic = (x: string) => { const m = x.match(/pose-(\w+)-\d\.webp"[^>]*?(transform="scale\(-1 1\)")?\/>/)!; return m[1] + (m[2] ? "!" : ""); };
    for (const q of of("g4gmir")) { expect(pic(q.ans)).toBe(A.flip(pic(q.big))); expect(q.opts.filter((o: string) => pic(o) === pic(q.ans))).toHaveLength(1); }
  });
  it("그림 파일이 모두 있어요(악기 · 장면 · 표정 · 몸동작 옷 색 다섯 가지와 그림자)", () => {
    const f = new Set<string>(); for (const { q } of QS) for (const m of (q.big + q.opts.join("") + JSON.stringify(q.x || "")).matchAll(/art\/arts\/[\w-]+\.webp/g)) f.add(m[0]);
    for (const n of Object.keys(A.POSES)) for (const c of [0, 1, 2, 3, 4, "s"] as const) f.add(A.posePic(n, c).match(/art\/arts\/[\w-]+\.webp/)![0]);
    expect(f.size).toBeGreaterThan(100); expect([...f].filter((x) => !existsSync("public/" + x))).toEqual([]);
  });
  it("세 가지 힌트: 힌트가 셋이고 답이 들어 있지 않아요 · 명화 그림 파일이 있어요", () => {
    for (const x of RIDA) { expect(x[0].split("|")).toHaveLength(3); expect(new Set([x[1], ...x[2]].map((y) => y[1])).size).toBe(4); expect(x[0]).not.toContain(x[1][1]); }
    expect(MASTER.length).toBeGreaterThanOrEqual(8); for (const m of MASTER) { expect(existsSync(`public/art/masters/${m.k}.webp`), m.k).toBe(true); expect(m.see[2].split("|")).toHaveLength(2); }
  });
});
