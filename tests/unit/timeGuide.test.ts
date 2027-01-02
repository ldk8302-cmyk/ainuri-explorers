/** ⏰📅 시계 · 달력 보는 방법 안내: 글 · 그림 · 요일 · 녹음 */
import { describe, expect, test } from "vitest";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { DAYLINE, DOW, EX, GUIDE, MDAY, NEAR, guideLines, timeSay } from "../../src/data/timeGuide";
import { bigCal, bigClock } from "../../src/ui/timeGuide";
import { SOLO, TOGETHER, firstLines } from "../../src/data/clockFirst";
import { voiceHash } from "../../src/core/speech";
import { GROUPS } from "../../src/data/regions";

const all = Object.values(GUIDE).flatMap((g) => g.pages);
describe("시계 · 달력 보는 방법", () => {
  test("두 주제 모두 퀴즈보다 안내가 먼저예요", () => {
    expect(GROUPS.filter((g) => g.guide).map((g) => g.k)).toEqual(Object.keys(GUIDE));
  });
  test("쪽마다 글이 두 줄 이상이고, 한 줄은 60자까지 · 문장부호로 끝나요", () => {
    for (const p of all) {
      expect(p.lines.length, p.name).toBeGreaterThanOrEqual(2);
      for (const t of [...p.lines, ...(p.ask ? [p.ask] : [])]) { expect(t.length, t).toBeLessThanOrEqual(60); expect(t).toMatch(/[.!?]$/); }
    }
  });
  test("예로 드는 날짜와 요일이 진짜로 맞아요", () => {
    const dow = (d: number) => DOW[(EX.st + d - 1) % 7];
    expect(dow(15)).toBe("수요일"); expect(dow(18)).toBe("토요일"); expect(dow(19)).toBe("일요일"); expect(MDAY[EX.m - 1]).toBe(EX.n);
    expect(NEAR.map((x) => x[1])).toEqual([13, 14, 15, 16, 17]);
    expect(MDAY.reduce((a, b) => a + b, 0)).toBe(365);
    for (const [, ap, h] of DAYLINE) expect(ap).toBe(h === 8 ? "오전" : "오후");
  });
  test("시계 바늘은 진짜 시각을 가리켜요", () => {
    const hands = (h: number, m: number) => [...bigClock(h, m).matchAll(/x2="([\d.]+)" y2="([\d.]+)" stroke="(#2b2d42|#e63946)"/g)].map((x) => (Math.round((Math.atan2(Number(x[1]) - 50, 50 - Number(x[2])) * 180) / Math.PI) + 360) % 360);
    for (const [h, m, a, b] of [[3, 0, 0, 90], [3, 30, 180, 105], [7, 20, 120, 220], [12, 0, 0, 0], [3, 13, 78, 97]]) {
      const [mm, hh] = hands(h, m); expect(Math.abs(mm - a), `${h}:${m} 분`).toBeLessThanOrEqual(1); expect(Math.abs(hh - b), `${h}:${m} 시`).toBeLessThanOrEqual(1);
    }
    expect(timeSay(3, 0)).toBe("3시예요."); expect(timeSay(3, 5)).toBe("3시 5분이에요.");
  });
  test("첫 시계 수업: 고를 것에 정답이 한 번 있고, 말은 짧고 문장부호로 끝나요", () => {
    expect(GUIDE.clock.pages[0].k).toBe("first");
    for (const L of SOLO) { expect(L.length).toBe(3); for (const s of L) if (s[0] === "read") expect(s[3].filter((n) => n === s[1])).toHaveLength(1); }
    for (const [n, from] of TOGETHER) expect(n).not.toBe(from);
    for (const t of firstLines()) { expect(t.length, t).toBeLessThanOrEqual(40); expect(t).toMatch(/[.,!?]$/); }
  });
  test("달력에는 그달의 날이 모두 있어요", () => {
    for (const [st, n] of [[3, 30], [5, 31], [0, 28], [6, 31]]) expect([...bigCal(4, st, n).matchAll(/>(\d+)<\/text>/g)].map((x) => Number(x[1]))).toEqual(Array.from({ length: n }, (_, i) => i + 1));
  });
  test("읽어 주는 말은 모두 학습방 목소리로 녹음돼 있어요", () => {
    const st = new Set(JSON.parse(readFileSync("public/voice/st/index.json", "utf8")) as string[]);
    const no = guideLines().filter((t) => !st.has(voiceHash(t)) || !existsSync(`public/voice/st/${voiceHash(t)}.mp3`));
    if (process.env.GUIDE_OUT) return writeFileSync(process.env.GUIDE_OUT, JSON.stringify(Object.fromEntries(no.map((t) => [voiceHash(t), t])), null, 1));
    expect(no).toEqual([]);
  });
});
