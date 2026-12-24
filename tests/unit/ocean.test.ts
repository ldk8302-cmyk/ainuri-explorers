import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { STORIES, SEA_FB, cutAt } from "../../src/data/stories";
import { TALE_SCENES } from "../../src/art/tales";
import { lines } from "../../src/ui/readAloud";

// 🌊 「바다야, 안녕!」: 받은 원고(scripts/story/ocean.py 의 TEXT)와 앱의 글이 한 글자도 다르지 않아요
const src = readFileSync("scripts/story/ocean.py", "utf8");
const TEXT: Record<string, [string[], string[]]> = JSON.parse(src.slice(src.indexOf("TEXT = ") + 7, src.indexOf("\n# 장 제목")));
const B = STORIES.find((s) => s.k === "ocean")!;

describe("🌊 바다 이야기 「바다야, 안녕!」", () => {
  it("원고 24쪽 · 128줄이 한 글자도 다르지 않게, 한 줄 = 한 화면으로 들어 있어요", () => {
    expect(Object.keys(TEXT).length).toBe(24);
    const ko = Object.values(TEXT).flatMap((p) => p[0]), en = Object.values(TEXT).flatMap((p) => p[1]);
    expect(B.pages.length).toBe(128);
    expect(B.pages.map((p) => p[0])).toEqual(ko);
    expect(B.pages.map((p) => p[2])).toEqual(en);
    // 쪽 번호 = 그림 번호(ocean-p01 …)
    let i = 0;
    for (const [pg, [k]] of Object.entries(TEXT)) for (const _ of k) expect(B.pages[i++][3]).toBe(Number(pg) - 1);
  });
  it("표지 + 24쪽 그림 자리, 그림마다 한글 설명이 있어요", () => {
    expect(TALE_SCENES.ocean.length).toBe(24);
    for (const [i, sc] of TALE_SCENES.ocean.entries()) {
      expect(sc.n.length, `${i + 1}쪽`).toBeGreaterThan(8);
      const want = [...new Set(B.cuts![i])].filter((c) => c !== "a").sort();
      expect(Object.keys((sc as { alts?: Record<string, string> }).alts || {}).sort(), `${i + 1}쪽`).toEqual(want);
    }
    expect(B.pages.map((_, i) => cutAt(B, i) || "a").join("")).toBe(B.cuts!.join(""));
    for (const p of B.pages) expect(SEA_FB[p[1]], p[1]).toBeTruthy();
  });
  it("퀴즈 5개 · 정답이 보기 안에 있어요", () => {
    expect(B.quiz.map((q) => q.a)).toEqual(["An octopus (문어)", "Sea turtle (바다거북)", "In a net (그물)", "Gyeol (결이)", "An orca (범고래)"]);
    for (const q of B.quiz) { expect(q.opts).toContain(q.a); expect(q.opts.length).toBe(3); }
  });
  it("🐦 파랑새반 이야기 3권: 파랑새반에서만 따라 읽기 놀이에도 나와요", () => {
    expect(B.cat).toBe("blue"); expect(B.pre).toBeUndefined();
    expect(lines(true).some((x) => x.b.k === "ocean")).toBe(true);
    expect(lines(false).some((x) => x.b.k === "ocean")).toBe(false);
  });
});
