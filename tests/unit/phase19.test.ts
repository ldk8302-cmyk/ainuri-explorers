import { describe, it, expect } from "vitest";
import { genLevel, BLANK_WRONG, BAT, SSW, FAM, setJong } from "../../src/quiz/levels";
import { cho, hasJong } from "../../src/core/hangul";
import { genIx } from "../../src/quiz/interactive";
import { glyphOf } from "../../src/data/strokes";

const all = () => {
  const out: any[] = [];
  for (const s of ["h", "m", "e"] as const) for (let lv = 1; lv <= 5; lv++) for (let i = 0; i < 600; i++) out.push({ s, lv, q: genLevel(s, lv) });
  return out;
};
const QS = all();
const has = (t: string) => QS.some((x) => x.q.t === t);

describe("19단계: 학습지 순서로 더한 문제", () => {
  it("새 유형이 알맞은 단계에 나와요", () => {
    const at = (t: string) => [...new Set(QS.filter((x) => x.q.t === t).map((x) => x.s + x.lv))];
    expect(at("lv:hbat")).toEqual(["h2"]);
    expect(at("lv:hsyl")).toEqual(["h2"]);
    expect(at("lv:hssang")).toEqual(["h3"]);
    expect(at("lv:hssw")).toEqual(["h3"]);
    expect(at("lv:mord1")).toEqual(["m1"]);
    expect(at("lv:msolid")).toEqual(["m2"]);
    expect(at("lv:mpat")).toEqual(["m3"]);
    expect(at("lv:mclk")).toEqual(["m4"]);
    expect(at("lv:mclk30")).toEqual(["m5"]);
    expect(at("lv:erhyme")).toEqual(["e3"]);
    for (const t of ["lv:mup1", "lv:mdn1", "lv:mflat", "lv:mcmp", "lv:mtenx", "lv:mtenr", "lv:mup2"]) expect(has(t), t).toBe(true);
  });

  it("보기 문제는 정답이 보기 안에 딱 한 번, 보기는 서로 달라요", () => {
    for (const { q } of QS) if (q.opts && (!q.f || q.f === "listen")) {
      expect(new Set(q.opts).size, q.t).toBe(q.opts.length);
      expect(q.opts.filter((o: string) => o === q.ans).length, q.t + q.ans).toBe(1);
    }
  });

  it("빈칸 문제: 모든 문장에 말이 안 되는 오답 3개가 있어요", () => {
    const qs = QS.filter((x) => x.q.t === "lv:hblank").map((x) => x.q);
    expect(qs.length).toBeGreaterThan(20);
    for (const q of qs) {
      const subj = q.sub.match(/lvq">(\S+)/)[1];
      expect(BLANK_WRONG[subj], subj).toBeDefined();
      expect(BLANK_WRONG[subj]).not.toContain(q.ans);
      expect(q.opts.length).toBe(4);
    }
  });

  it("숫자 뒤 조사가 맞아요(7은, 3을, 2는 …)", () => {
    for (const { q } of QS) for (const txt of [q.sub, q.voice]) {
      if (typeof txt !== "string") continue;
      for (const m of txt.matchAll(/(\d+)(은|는|을|를|이|가|과|와)(?![가-힣])/g)) {
        const want = { 은: "은/는", 는: "은/는", 을: "을/를", 를: "을/를", 이: "이/가", 가: "이/가", 과: "과/와", 와: "과/와" }[m[2]]!;
        const right = hasJong(m[1]) ? want.split("/")[0] : want.split("/")[1];
        expect(m[2], `${q.t}: ${txt}`).toBe(right);
      }
    }
  });

  it("받침 붙이기·쌍자음·라임 자료가 정확해요", () => {
    for (const [, w] of BAT) expect(setJong(setJong(w, ""), "") + "").toBe(setJong(w, ""));
    expect(setJong("고", "ㅁ")).toBe("곰");
    expect(setJong("곰", "")).toBe("고");
    for (const [, w] of SSW) expect([...w].some((c) => "ㄲㄸㅃㅆㅉ".includes(cho(c)) || [2, 20].includes((c.charCodeAt(0) - 0xac00) % 28)), w).toBe(true);
    const q = QS.filter((x) => x.q.t === "lv:erhyme").map((x) => x.q);
    for (const r of q) {
      const fam = Object.values(FAM).find((f) => f.includes(r.big))!;
      expect(fam).toContain(r.ans);
      for (const o of r.opts) if (o !== r.ans) expect(fam).not.toContain(o);
    }
  });

  it("쌍자음 낱말 찾기는 쌍자음 낱말이 보기 중 하나뿐이에요 · 규칙 그림은 서로 헷갈리지 않아요", () => {
    const ss = (w: string) => [...w].some((c) => "ㄲㄸㅃㅆㅉ".includes(cho(c)) || [2, 20].includes((c.charCodeAt(0) - 0xac00) % 28));
    for (const { q } of QS) if (q.t === "lv:hssw") expect(q.opts.filter(ss), q.opts.join()).toEqual([q.ans]);
    for (const { q } of QS) if (q.t === "lv:mpat") expect(q.big).not.toMatch(/🔴|🔵/);
  });

  it("문장부호 문제에 두 가지로 읽히는 문장이 없어요", () => {
    const ss = QS.filter((x) => x.q.t === "lv:hpun").map((x) => x.q.voice);
    expect(ss.some((v) => v.startsWith("누가 왔어요"))).toBe(false);
    expect(ss.some((v) => v.startsWith("조심해."))).toBe(false);
  });

  it("영어 낱말 뒤에 한국어 조사를 붙이지 않아요", () => {
    for (const { q } of QS) if (/^trace:(cvc|esw)$/.test(q.t)) expect(q.sub).not.toMatch(/[a-z]’[을를]/);
    expect(QS.some((x) => x.q.t === "lv:esp" && /I like/.test(x.q.ans))).toBe(false);
  });

  it("수학 숫자 쓰기: 탐험 지도·섞기 문제에도 세어서·듣고·다음 수·묶음 쓰기가 나와요", () => {
    const seen = new Set<string>();
    for (let d = 1; d <= 5; d++) for (let i = 0; i < 1500; i++) {
      const q: any = genIx("m", d);
      if (q?.f !== "trace") continue;
      seen.add(q.t);
      expect(glyphOf(q.x.g), q.x.g).toBeTruthy();
      expect(q.ans).toBe(q.x.g);
      if (q.t === "m:tnext") expect(Number(q.ans)).toBe(Number(q.big.split(" ")[0]) + 1);
    }
    for (const t of ["m:tcnt", "m:thear", "m:tnext", "m:ttens"]) expect(seen.has(t), t).toBe(true);
    expect(has("trace:mnext") && has("trace:mprev")).toBe(true);
  });
});
