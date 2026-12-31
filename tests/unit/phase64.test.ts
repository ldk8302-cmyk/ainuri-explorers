import { describe, it, expect } from "vitest";
import { LV, LV_INFO, genLevel } from "../../src/quiz/levels";
import { KOR, BLANK, STORY, STORY_OX, NOTE, HEAR, RIDDLE, DICT, CHAIN, SPELL, MEAN, GREET, PUN, askOf } from "../../src/quiz/lvkor";
import { smartHint } from "../../src/quiz/hint";
import { cho } from "../../src/core/hangul";
import { SUBJ_INFO } from "../../src/data/regions";
import { STORIES, storyFor } from "../../src/data/stories";
import { lines, readable, shuffled } from "../../src/ui/readAloud";
import { existsSync, readFileSync } from "fs";
import { glyphOf, scoreBlind } from "../../src/data/strokes";
import { newIx } from "../../src/game/stage";
import { ixAct, ixHtml as renderIx } from "../../src/ui/widgets";
import { voiceHash } from "../../src/core/speech";

const strip = (t: string) => t.replace(/<[^>]*>/g, " ").trim();
const NEAR: Record<string, string> = { ㄱ: "ㅋ", ㅋ: "ㄱ", ㄷ: "ㅌ", ㅌ: "ㄷ", ㅂ: "ㅍ", ㅍ: "ㅂ", ㅈ: "ㅊ", ㅊ: "ㅈ" };

describe("64단계: 국어 새 구성", () => {
  it("과목 이름은 국어, 단계 제목은 선생님이 정한 그대로예요", () => {
    expect(SUBJ_INFO.h.name).toBe("국어");
    expect(LV_INFO.h.map((x) => x.title)).toEqual(["자음 모음", "단어", "문장", "읽기, 듣기, 쓰기", "말하기"]);
  });
  it("국어 1~4단계에는 말하기 판정 문제가 없고, 5단계 수준이 필요한 지도에서는 4단계 문제를 내요", () => {
    for (let lv = 1; lv <= 4; lv++) for (let i = 0; i < 500; i++) expect(genLevel("h", lv).f).not.toBe("speak");
    expect(LV.h[4]).toBe(KOR[3]);
  });
  it("같은 문제 종류가 두 단계에 겹쳐 나오지 않아요", () => {
    const at: Record<string, Set<number>> = {};
    for (let lv = 1; lv <= 4; lv++) for (const r of KOR[lv - 1]) (at[r.g().t] ||= new Set()).add(lv);
    for (const t in at) expect(at[t].size, t).toBe(1);
  });
  it("첫소리 문제: 소리가 비슷한 자음(ㄱ·ㅋ …)이 함께 나오지 않아요", () => {
    const row = KOR[0].filter((r) => ["lv:hfirst", "lv:hsort", "lv:hfmatch"].includes(r.g().t));
    expect(row).toHaveLength(3);
    for (const r of row) for (let i = 0; i < 300; i++) {
      const q: any = r.g(), cs: string[] = q.t === "lv:hfirst" ? [q.ans] : [...new Set(JSON.stringify(q.x).match(/[가-힣]+/g)!.map((w) => cho(w[0])))] as string[];
      const all = q.t === "lv:hfirst" ? q.opts : cs;
      for (const c of cs) expect(all, q.t).not.toContain(NEAR[c]);
    }
  });
  it("힌트가 답을 그대로 말하지 않아요(⭕❌ 포함) · 고르기 문제마다 푸는 방법이 있어요", () => {
    for (let lv = 0; lv < 4; lv++) for (const r of KOR[lv]) for (let i = 0; i < 40; i++) {
      const q: any = { ...r.g(), s: "h", key: "k" };
      if ((q.f && q.f !== "listen" && q.f !== "ox") || !q.opts?.length) continue;
      const h = smartHint(q), a = strip(q.ans);
      expect(h, q.t).not.toMatch(/^정답은|‘이게 맞을까/);
      if (a.length >= 2 && /[가-힣]/.test(a)) expect(h, `${q.t} ${a}`).not.toContain(a);
    }
  });
  it("자료: 보기 안에 정답이 하나뿐이고 이야기에 답이 있어요", () => {
    expect(STORY_OX).toHaveLength(STORY.length);
    for (const [, , qs] of STORY) for (const q of qs) expect(new Set(q.slice(1)).size, q[0]).toBe(3);
    for (const n of NOTE) expect(new Set(n.slice(3)).size, n[2]).toBe(3);
    for (const [s, , a, b] of HEAR) { expect(b.map((x) => x[1])).not.toContain(a[1]); expect(s.length).toBeGreaterThan(15); }
    for (const [t, a] of RIDDLE) expect(t, a[1]).not.toContain(a[1]);
    for (const [, s, ok, bad] of DICT) { expect(s).toContain(ok); expect(ok).not.toBe(bad); }
    for (const [a, b] of CHAIN) expect(b[1][0]).toBe(a[1].slice(-1));
    for (const [, w, bad] of SPELL) expect(new Set([w, ...bad]).size).toBe(3);
    expect(new Set(MEAN.map((x) => x[2])).size).toBe(MEAN.length);
    for (const g of GREET) expect(g[3]).not.toContain(g[2]);
    for (const p of PUN) expect(p[2]).toContain(p[1]);
    for (const b of BLANK) expect(askOf(b[1]), b[1]).toMatch(/(무엇|어디|어떻게).*\?$/);
  });
});

describe("64단계: 5단계 말하기(동화책 문장 따라 읽기)", () => {
  it("책장에 있는 책의 문장만 나오고, 파랑새반 이야기는 파랑새반에서만 나와요", () => {
    const a = lines(false), b = lines(true);
    expect(a.length).toBeGreaterThan(300);
    expect(a.some((x) => x.b.cat === "blue" || x.b.cat === "pu")).toBe(false);
    expect(b.some((x) => x.b.cat === "blue")).toBe(true);
    for (const x of b) { expect([...STORIES, ...STORIES.map((s) => storyFor(s, true))]).toContain(x.b); expect(x.b.pages[x.i][0]).toBe(x.t); expect(readable(x.t)).toBe(true); }
  });
  it("섞어도 문장이 빠지지 않고, 처음 100개는 같은 책이 잇달아 나오지 않아요", () => {
    const a = lines(true), s = shuffled(a);
    expect(new Set(s.map((x) => x.b.k + ":" + x.i)).size).toBe(a.length);
    for (let i = 1; i < 100; i++) expect(s[i].b).not.toBe(s[i - 1].b);
  });
  it("따라 읽을 문장은 모두 한국어 녹음이 있어요", () => {
    const set = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8")));
    const no = lines(true).filter((x) => !set.has(voiceHash(x.t)));
    expect(no.map((x) => x.t)).toEqual([]);
    expect(existsSync("public/voice/tm.json")).toBe(true);
  });
});

describe("64단계: 빈 칸에 먼저 쓰기(받아쓰기 · 계산)", () => {
  const words = ["나비", "우산", "포도", "수박", "기차", "1", "4", "8", "12", "30"];
  const move = (g: any, k: number, dx: number, dy: number) => g.map((s: any) => s.map((p: any) => [p[0] * k + dx, p[1] * k + dy]));
  it("작게 쓰거나 한쪽에 써도 모양이 맞으면 정답, 다른 낱말이나 덜 쓴 글씨는 아니에요", () => {
    for (const w of words) {
      const g = glyphOf(w)!;
      for (const [k, dx, dy] of [[0.6, 5, 5], [0.8, 20, 10], [1.05, -2, 0]]) expect(scoreBlind(g, move(g, k, dx, dy)), `${w} ${k}`).toBe(true);
      if (g.length > 1) expect(scoreBlind(g, g.slice(0, -1)), w + " 덜 씀").toBe(false);
      for (const o of words) if (o !== w) expect(scoreBlind(g, glyphOf(o)!), `${w} 자리에 ${o}`).toBe(false);
    }
  });
  it("받아쓰기는 처음에 길이 없고, 안 맞으면 틀린 걸로 치지 않고 길을 보여 줘요", () => {
    const q: any = KOR[3].map((r) => r.g()).find((x) => x.t === "trace:dict")!;
    expect(q.x.blind).toBe(true);
    const S: any = { q: { ...q, s: "h", key: "k" }, w: 0, ix: newIx() };
    expect(renderIx(S)).not.toContain("tguide"); expect(renderIx(S)).toContain("길 보기");
    S.ix.ink = [[[10, 10], [20, 12]]];
    expect(ixAct(S, "tr:check")).toBe(""); expect(S.w).toBe(0);
    expect(renderIx(S)).toContain("tguide");
    S.ix.ink = glyphOf(q.x.g); expect(ixAct(S, "tr:check")).toBe("done");
  });
});

describe("64단계: 문장 만들기는 답이 하나예요", () => {
  it("앞뒤를 바꿔도 맞는 문장은 첫 낱말을 미리 놓아 줘요", () => {
    for (let i = 0; i < 3000; i++) {
      const q = genLevel("h", 3) as any;
      if (q.t !== "lv:hsent") continue;
      if (q.x.slots[0] === null) expect(q.x.need[1]).toMatch(/[을를]$/);
      else expect(q.x.need).toHaveLength(2);
    }
  });
});
