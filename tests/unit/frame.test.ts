/** 📱 화면 맞추기: 어떤 크기 · 비율이든 틀이 보이는 자리 안에 꼭 들어와요 */
import { expect, test } from "vitest";
import { entryOf, frameFit } from "../../src/wide";

const V: [number, number][] = [[320, 568], [360, 620], [390, 844], [568, 320], [640, 320], [740, 290], [932, 330], [673, 841], [884, 768], [800, 600], [1024, 768], [1280, 800], [1366, 1024], [1920, 1080], [2560, 1080]];
test("틀은 보이는 자리를 꼭 채우고 안쪽은 너비 800 · 높이 600보다 작아지지 않아요", () => {
  for (const [w, h] of V) for (const pad of [[0, 0, 0, 0], [40, 0, 24, 0], [0, 44, 21, 44]] as [number, number, number, number][]) {
    const o = frameFit({ x: 7, y: 5, w, h }, pad), n = `${w}×${h} ${pad}`, sw = (o.up ? o.fh : o.fw) * o.k, sh = (o.up ? o.fw : o.fh) * o.k;
    expect(o.up, n).toBe(h > w); expect(o.fw, n).toBeGreaterThanOrEqual(800); expect(o.fh, n).toBeGreaterThanOrEqual(600);
    expect(o.cx - sw / 2, n).toBeGreaterThanOrEqual(7 + pad[3] - 2); expect(o.cx + sw / 2, n).toBeLessThanOrEqual(7 + w - pad[1] + 2);
    expect(o.cy - sh / 2, n).toBeGreaterThanOrEqual(5 - 2); expect(o.cy + sh / 2, n).toBeLessThanOrEqual(5 + h - pad[2] + 2);
    expect(Math.abs(sw - (w - pad[1] - pad[3])), n).toBeLessThan(2.5);
  }
});
test("확대돼 있으면 지금 보이는 부분에 맞춰요", () => {
  const a = frameFit({ x: 0, y: 0, w: 844, h: 390 }), b = frameFit({ x: 120, y: 60, w: 422, h: 195 });
  expect(b.k).toBeCloseTo(a.k / 2, 5); expect([b.cx, b.cy]).toEqual([331, 157.5]);
});
test("새 버전인지 첫 파일 이름으로 알아봐요", () => {
  expect(entryOf('<script type="module" crossorigin src="/a/assets/index-Cse5-5_N3.js"></script>')).toBe("assets/index-Cse5-5_N3.js"); expect(entryOf("<p>")).toBe("");
});
