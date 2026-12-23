import { describe, it, expect } from "vitest";
import { numR, numSpots } from "../../src/ui/widgets";
import { glyphOf, glyphCells, CONS, VOWS, DIGS, UPS, LOWS } from "../../src/data/strokes";

describe("따라 쓰기 획 번호", () => {
  it("한글·숫자·영어 모두 번호 동그라미가 서로 겹치지 않고, 제 획 시작 가까이에 있어요", () => {
    const bad: string[] = [];
    for (const g of [...CONS, ...VOWS, ...DIGS, ...UPS, ...LOWS, ..."수물를달밤집책홍", "cat", "나비", "주먹밥", "비행기", "호랑이"]) {
      const G = glyphOf(g); if (!G) continue; // 획 자료가 없는 글자는 문제로도 안 나와요
      const r = numR(glyphCells(g)), at = numSpots(G, r);
      at.forEach((a, i) => {
        expect(Math.hypot(a[0] - G[i][0][0], a[1] - G[i][0][1]), g).toBeLessThanOrEqual(r * 6);
        for (let j = 0; j < i; j++) { const d = Math.hypot(a[0] - at[j][0], a[1] - at[j][1]); if (d < r * 1.7) bad.push(`${g} ${j + 1}-${i + 1} ${d.toFixed(1)}`); }
      });
    }
    expect(bad).toEqual([]);
  });
});
