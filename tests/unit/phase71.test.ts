import { describe, it, expect } from "vitest";
import { existsSync } from "fs";
import { COD, CODE_TOPICS, STORY, SK, STORY_PIC } from "../../src/quiz/lvcode";
import { COD_H } from "../../src/quiz/lvcodeH";
import * as K from "../../src/quiz/codeKit";
import { LV, LV_HARD, LV_INFO } from "../../src/quiz/levels";
import { finish, validate } from "../../src/quiz/index";
import { smartHint, wayOf } from "../../src/quiz/hint";
import { skillOf } from "../../src/game/skills";
import { HARD_STK, hasHard } from "../../src/game/levels";
import { codeRun, codeWhy, ixAct, ixHint, ixHtml, ixReveal } from "../../src/ui/widgets";
import { newIx } from "../../src/game/stage";

const N = 80;
const QS = [["기본", COD], ["도전", COD_H]].flatMap(([m, B]) => (B as typeof COD).flatMap((rows, l) => rows.flatMap((r) => [...Array(N)].map(() => ({ m, lv: l + 1, q: finish("c", r.g()) as any })))));
const of = (t: string) => QS.filter((x) => x.q.t === "lv:" + t).map((x) => x.q);
const plain = (s: string) => String(s).replace(/<small[\s\S]*?<\/small>/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const stage = (q: any) => ({ q, ix: newIx(), w: 0, fb: "" }) as any;

describe("71단계: 코딩 다섯 단계 · 🔥 도전", () => {
  it("제목과 주제가 선생님이 정한 그대로이고, 기본도 도전도 모든 주제를 다뤄요", () => {
    expect(LV_INFO.c.map((x) => x.title)).toEqual(["코딩 첫걸음", "순서 놀이", "규칙과 반복", "문제 해결", "꼬마 코딩 박사"]);
    expect(CODE_TOPICS.map((x) => x.length)).toEqual([5, 5, 5, 5, 5]); expect(LV.c).toBe(COD); expect(LV_HARD.c).toBe(COD_H); expect(hasHard("c")).toBe(true); expect(HARD_STK.c).toHaveLength(6);
    for (const B of [COD, COD_H]) B.forEach((rows, l) => {
      expect(rows.length).toBeGreaterThanOrEqual(15); expect(new Set(rows.map((r) => r.d)).size).toBeGreaterThanOrEqual(3);
      CODE_TOPICS[l].forEach((t, i) => expect(rows.filter((r) => r.tp === i).length, `${B === COD ? "기본" : "도전"} ${t}`).toBeGreaterThanOrEqual(1));
    });
    const all = [...COD, ...COD_H].flat().map((r) => r.t); expect(new Set(all).size).toBe(all.length);
  });
  it("모든 문제가 규칙에 맞고, 푸는 방법과 약한 곳 분류가 있어요 · 답을 미리 말하지 않아요", () => {
    const bad = new Set<string>();
    for (const { q } of QS) {
      const v = validate(q); if (v) bad.add(q.t + " " + v);
      if (!skillOf("c", q.t)) bad.add("분류 " + q.t);
      if (!q.x?.ox && !wayOf(q)) bad.add("힌트 " + q.t);
      if (/undefined|NaN|\[object/.test(q.sub + q.big + q.opts.join() + (q.voice || "") + JSON.stringify(q.x || ""))) bad.add("빈 값 " + q.t);
      if (/[A-Za-z]/.test(plain(q.sub) + plain(q.opts.join(" ")) + (q.voice || ""))) bad.add("영어 " + q.t);
      const a = plain(q.ans);
      if (q.opts.length && !q.x?.ox && a.length >= 2 && /[가-힣]{2}/.test(a)) {
        const w = a.replace(/^[^가-힣]+/, "");
        if (smartHint(q).includes(w)) bad.add(`힌트에 답 ${q.t} ${w}`);
        if (q.f !== "listen" && !/5iif/.test(q.t) /* 규칙을 읽고 그대로 따르는 문제 */ && plain(q.sub).includes(w) && !q.opts.every((o: string) => plain(q.sub).includes(plain(o).replace(/^[^가-힣]+/, "")))) bad.add(`질문에 답 ${q.t} ${w}`);
      }
    }
    expect([...bad]).toEqual([]);
  });
  it("실행기: 명령 · 되풀이 · 폴짝 · 부딪힘 · 별 · 색 발판이 약속대로 움직여요", () => {
    const b: K.Board = { w: 4, h: 4, hero: "robot", me: [0, 3], goal: [3, 0], wall: [[1, 3]], get: [[0, 1]] };
    expect(K.run(b, ["R"]).bump).toBe(true); expect(K.run(b, ["JR"]).at).toEqual([2, 3]); expect(K.run(b, ["U3", "R3"])).toMatchObject({ ok: true, at: [3, 0] }); expect(K.run(b, ["JR", "R", "U3"]).ok).toBe(false); // 별을 안 주웠어요
    expect(K.run({ ...b, wall: [], get: [] }, ["R", "U"], 3)).toMatchObject({ ok: true }); expect(K.solve(b)[0]).toHaveLength(6); expect(K.pack(["R", "R", "U", "R"])).toEqual(["R2", "U", "R"]);
    expect(K.runRule({ ...b, wall: [], get: [], tile: [[3, 3, "빨강"]] }, "R", { 빨강: "U" }).ok).toBe(true); expect(K.runRule({ ...b, wall: [], get: [], tile: [[3, 3, "빨강"]] }, "R", { 빨강: "D" }).bump).toBe(true);
  });
  it("명령 놓기: 풀이대로 하면 도착하고, 틀리면 까닭을 알려 주고, 힌트와 정답 보기가 돼요", () => {
    let n = 0;
    for (const { q } of QS) {
      if (q.f !== "code") continue; n++; const x = q.x, S = stage(q); expect(ixHtml(S)).not.toMatch(/undefined|NaN/);
      expect(ixAct(S, "cd:go")).toBe(""); if (!x.fix) expect(S.ix.mic, q.t).toBeFalsy();
      S.ix.mic = 0;
      if (x.make) {
        for (let t = 0; t < 60 && Object.keys(S.ix.put).length < x.make.length; t++) ixAct(S, `m:${t % (x.b.w * x.b.h)}`);
        expect(Object.keys(S.ix.put)).toHaveLength(x.make.length); expect(ixHtml(S)).not.toMatch(/undefined|NaN/);
        ixAct(S, "c:3"); ixAct(S, "cd:go"); expect(ixAct(S, "cd:end")).toBe(""); expect(S.fb).toBeTruthy(); // 내 게임은 틀려도 점수를 잃지 않아요
        ixAct(S, "cd:clear"); for (let i = 0; i < 20; i++) ixHint(S); ixAct(S, "cd:go"); expect(ixAct(S, "cd:end")).toBe("done");
      } else {
        const put = (sol: string[]) => sol.forEach((c, i) => { if (x.fix && c === x.fix[i]) return; if (x.fix || x.rule) ixAct(S, `q:${i}`); ixAct(S, `c:${x.cards.indexOf(c)}`); });
        if (!x.fix && !x.rule) { ixAct(S, "c:0"); ixAct(S, "cd:go"); if (!codeRun(S).ok) { expect(codeWhy(S)).toMatch(/요/); expect(ixAct(S, "cd:end")).toBe("bad"); } S.ix = newIx(); }
        put(x.sol); ixAct(S, "cd:go"); expect(S.ix.mic, q.t).toBe(1); expect(ixAct(S, "c:0")).toBe(""); expect(ixAct(S, "cd:end"), q.t).toBe("done");
        const T = stage(q); for (let i = 0; i < 20; i++) ixHint(T); expect(codeRun(T).ok, "힌트 " + q.t).toBe(true);
      }
      const U = stage(q); ixReveal(U); expect(codeRun(U).ok, "정답 " + q.t).toBe(true); expect(ixHtml(U)).not.toMatch(/undefined|NaN/);
    }
    expect(n).toBeGreaterThan(1400);
  });
  it("애니메이션: 본 차례대로 놓으면 맞고, 마음껏 만들기는 다 채우면 완성이에요", () => {
    for (const { q } of QS) {
      if (q.f !== "anim") continue; const x = q.x, S = stage(q); expect(ixHtml(S)).not.toMatch(/undefined|NaN/);
      if (x.free) { ixAct(S, "h:2"); ixAct(S, "g:1"); expect(ixAct(S, "an:ok")).toBe(""); for (let i = 0; i < x.free; i++) ixAct(S, "a:1"); expect(ixAct(S, "an:ok")).toBe("done"); }
      else { expect(ixAct(S, `a:${x.acts.findIndex((a: string) => a !== x.need[0])}`)).toBe("bad"); let r = ""; for (const a of x.need) r = ixAct(S, `a:${x.acts.indexOf(a)}`); expect(r).toBe("done"); }
    }
  });
  // ── 그림을 다시 읽어 답을 확인해요(문제를 만든 계산과 따로) ──
  const chips = (s: string) => { const by: Record<string, string> = { "#ff8fab": "R", "#7ddc8f": "L", "#74b9ff": "U", "#ffb760": "D" }; return [...s.matchAll(/<rect x="2" y="2" width="44" height="44" rx="11" fill="(#\w+)"[^>]*\/>(<g transform="translate\(24 24\) translate[^>]*>)?(?:(?!<rect x="2" y="2" width="44").)*?(?:font-size="15"[^>]*>(\d)<|(?=<rect x="2" y="2" width="44")|$)/g)].map((m) => (m[2] ? "J" : "") + by[m[1]] + (m[3] || "")); };
  const boardR = (s: string): K.Board => {
    const vb = s.match(/viewBox="-4 -4 (\d+) (\d+)"/)!, w = (+vb[1] - 8) / 60, cells = [...s.matchAll(/<rect x="(\d+)" y="(\d+)" width="60" height="60"/g)], h = cells.length / w;
    const me = s.match(/style="transform:translate\((-?\d+)px,(-?\d+)px\)"/), im = (re: RegExp) => [...s.matchAll(re)].map((m) => [Math.floor(+m[1] / 60), Math.floor(+m[2] / 60)] as K.V);
    const hero = K.HEROES.find((k) => s.includes(K.HERO[k].img)) || "robot", esc = (f: string) => f.replace(/\./g, "\\.");
    return { w, h, hero, me: me ? [+me[1] / 60, +me[2] / 60] : [0, 0], goal: im(new RegExp(`href="${esc(K.HERO[hero].goal)}" x="([\\d.]+)" y="([\\d.]+)"`, "g"))[0] || null, wall: im(new RegExp(`href="${esc(K.HERO[hero].wall)}" x="([\\d.]+)" y="([\\d.]+)" width="54"`, "g")), get: im(/href="art\/items\/it-star\.webp" x="([\d.]+)" y="([\d.]+)" width="38"/g) };
  };
  it("명령을 고르는 문제: 정답만 도착하고, 다른 보기는 도착하지 못해요", () => {
    for (const t of ["c2swhich", "c3lwhich", "c4fmazew", "x2swhich"]) for (const q of of(t)) { const b = boardR(q.big); for (const o of q.opts) expect(K.run(b, chips(o)).ok, `${t} ${chips(o)}`).toBe(o === q.ans); }
    for (const t of ["c4fmany", "x4fmany"]) for (const q of of(t)) { const b = boardR(q.big); q.x.cells.forEach((c: string, i: number) => expect(K.run(b, chips(c)).ok, t).toBe(q.x.hit.includes(i))); }
    for (const q of of("c4fshort")) { const b = boardR(q.big); const L = q.opts.map((o: string) => chips(o)); if (!L.every((p: string[]) => K.run(b, p).ok)) continue; expect(chips(q.ans).length).toBe(Math.min(...L.map((p: string[]) => p.length))); expect(L.filter((p: string[]) => p.length === chips(q.ans).length)).toHaveLength(1); }
  });
  it("도착하는 칸 · 고칠 곳 · 되돌아가기: 다시 따져도 답이 하나예요", () => {
    for (const t of ["c4fbug", "x4fextra"]) for (const q of of(t)) { const [bs] = q.big.split("<!--"); const b = boardR(bs), p = chips(q.big); expect(K.run(b, p).ok).toBe(false); const ok = p.map((_, i) => i).filter((i) => t === "x4fextra" ? K.run(b, p.filter((_, k) => k !== i)).ok : K.DIRS.some((d) => K.run(b, p.map((c, k) => (k === i ? d : c))).ok)); expect(ok.map((i) => `${i + 1}번`)).toEqual([q.ans]); }
    for (const q of of("x4fbug")) { const b = boardR(q.big), p = chips(q.big); for (const o of q.opts) { const i = +o.match(/(\d)번을/)![1] - 1; expect(K.run(b, p.map((c, k) => (k === i ? chips(o)[0] : c))).ok).toBe(o === q.ans); } }
    for (const q of of("x4fcrash")) { const b = boardR(q.big), p = chips(q.big), z = K.run({ ...b, goal: null }, p); expect(`${z.steps.length}번`).toBe(q.ans); }
    const inv = (p: string[], a: K.V) => { const b: K.Board = { w: 30, h: 30, hero: "robot", me: a, goal: null, wall: [], get: [] }; return [a, ...K.run(b, p).steps.map((s) => [s.x, s.y] as K.V)].map(String); };
    for (const q of of("x1dback")) { const go = inv(chips(q.big), [15, 15]), end = go[go.length - 1].split(",").map(Number) as K.V; for (const o of q.opts) expect(inv(chips(o), end).join() === [...go].reverse().join()).toBe(o === q.ans); }
    for (const t of ["x3lopen", "c3lpack", "c2dbadge"]) for (const q of of(t)) { const rep = +(q.big.match(/>(\d)번 되풀이</)?.[1] || 1), U = (p: string[]) => K.unroll(p).map((x) => x[0]).join(); const all = U(Array(rep).fill(chips(q.big)).flat()); for (const o of q.opts) expect(U(chips(o)) === all, t).toBe(o === q.ans); }
    for (const q of of("x3lbody")) { const all = chips(q.big).join(); for (const o of q.opts) { const n = +o.match(/>(\d)번 되풀이</)![1]; expect(Array(n).fill(chips(o)).flat().join() === all).toBe(o === q.ans); } }
    for (const t of ["c2sfollow", "x2sfollow", "c3lend", "c5scomboe", "x5scomboe", "x3lend"]) for (const q of of(t)) { const b = boardR(q.big), rep = +(q.big.match(/>(\d)번 되풀이</)?.[1] || 1), z = K.run(b, chips(q.big), rep); expect(z.bump).toBe(false); const th = [...q.big.matchAll(/(?:<image href="[^"]*(?:emoji)\/[^"]*" x="([\d.-]+)" y="([\d.-]+)" width="40"|<text x="([\d.]+)" y="([\d.]+)" font-size="40")/g)]; const cell = th.findIndex((m) => Math.floor((m[1] ? +m[1] + 20 : +m[3]) / 60) === z.at[0] && Math.floor((m[2] ? +m[2] + 20 : +m[4] - 14) / 60) === z.at[1]); expect(cell, t).toBeGreaterThanOrEqual(0); }
  });
  it("세는 문제: 가장 짧은 칸 수와 길의 가짓수가 맞아요", () => {
    for (const t of ["c2scount", "c4fmazec", "x4fmazec", "c3ltrack"]) for (const q of of(t)) expect(q.x.n, t).toBe(K.solve(boardR(q.big))[0].length);
    for (const q of of("x4fwaysn")) expect(q.x.n).toBe(K.solve(boardR(q.big), K.DIRS, true).length);
  });
  it("이야기 그림: 열 가지 이야기에 장면이 넷씩 있고 글이 서로 달라요 · 적어 둔 그림 파일이 있어요", () => {
    expect(SK).toHaveLength(10); for (const k of SK) expect(new Set(STORY[k][1].map((x) => x[1])).size).toBe(4);
    for (const k of STORY_PIC) for (const i of [1, 2, 3, 4]) expect(existsSync(`public/art/code/cs-${k}-${i}.webp`)).toBe(true);
    const fs = new Set<string>(); for (const { q } of QS) for (const m of (q.big + q.opts.join("") + JSON.stringify(q.x || "")).matchAll(/art\/[\w/-]+\.webp/g)) fs.add(m[0]);
    for (const h of K.HEROES) for (const x of [K.HERO[h].img, K.HERO[h].goal, K.HERO[h].wall]) fs.add(x);
    expect([...fs].filter((x) => !existsSync("public/" + x))).toEqual([]);
  });
});
