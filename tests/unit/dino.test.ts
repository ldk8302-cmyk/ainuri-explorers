import { describe, it, expect } from "vitest";
import { STORIES } from "../../src/data/stories";
import { dinoStarN } from "../../src/ui/dinoExtra";

/** 🦖 「공룡 박사 주환이」: 별 일곱 개가 이야기대로 켜져요 */
describe("공룡 박사 주환이", () => {
  const s = STORIES.find((x) => x.k === "dino")!;
  const at = (pg: number, line: number) => dinoStarN(s, s.pages.findIndex((p) => p[3] === pg - 1) + line);
  const last = (pg: number) => dinoStarN(s, s.pages.map((p) => p[3]).lastIndexOf(pg - 1));
  it("표지 + 20쪽, 파랑새반 책 · 배포 전에는 숨김", () => {
    expect(new Set(s.pages.map((p) => p[3])).size).toBe(20);
    expect(s.cat).toBe("blue"); expect(s.quiz).toHaveLength(5);
  });
  it("별은 4~18쪽에만 · 쪽 끝의 별 수: 5쪽 1 … 10쪽 6, 11~15쪽 6, 16쪽 7", () => {
    expect(at(3, 0)).toBe(-1); expect(at(19, 0)).toBe(-1);
    expect(last(4)).toBe(0);
    expect([5, 6, 7, 8, 9, 10].map(last)).toEqual([1, 2, 3, 4, 5, 6]);
    expect([11, 12, 13, 14, 15].map(last)).toEqual([6, 6, 6, 6, 6]);
    expect(last(16)).toBe(7); expect(last(17)).toBe(7); expect(last(18)).toBe(7);
  });
  it("별은 이름을 맞히는 줄에서 켜져요(5쪽 첫 줄은 아직 0, 16쪽 첫 줄은 아직 6)", () => {
    expect(at(5, 0)).toBe(0); expect(at(5, 5)).toBe(1);
    expect(at(16, 0)).toBe(6); expect(at(16, 5)).toBe(7);
  });
});
