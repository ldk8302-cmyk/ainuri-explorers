import { describe, expect, test } from "vitest";
import { themeQ } from "../../src/quiz/themes";
import { finish, validate } from "../../src/quiz";
import { GROUP_BY } from "../../src/data/regions";
import { hw, tlab } from "../../src/quiz/timecal";

const gen = (k: string, d: number, n = 300) => [...Array(n)].map(() => { const r = themeQ(k, d); return finish(r.s, r); });
/** 바늘 시계 그림 → 시각(바늘 끝 좌표로 거꾸로 계산) */
function readClock(svgS: string): [number, number] {
  const ln = [...svgS.matchAll(/<line x1="50" y1="50" x2="([\d.-]+)" y2="([\d.-]+)"/g)].map((m) => [Number(m[1]) - 50, 50 - Number(m[2])]);
  const ang = (v: number[]) => ((Math.atan2(v[0], v[1]) * 180) / Math.PI + 360) % 360;
  const m = Math.round(ang(ln[0]) / 6) % 60, h = Math.floor((ang(ln[1]) + 0.5) / 30) % 12 || 12;
  return [h, m];
}

describe("⏰ 시계 보기 · 📅 달력 · 🍂 계절", () => {
  test("시간·달력 주제에는 시계와 달력만 나와요(계절·생활 습관 없음)", () => {
    expect(GROUP_BY.cal.th.every((k) => k === "clock" || k === "cal")).toBe(true);
    for (const d of [1, 3, 5]) for (const q of [...gen("clock", d), ...gen("cal", d)]) {
      expect(validate(q), `${q.t} ${q.sub}`).toBeNull();
      expect(q.t).toMatch(/^t:(ck|c)/);
      expect(q.sub + q.ans).not.toMatch(/봄|여름|가을|겨울|계절|undefined|NaN/);
    }
  });
  test("바늘 시계 그림과 정답 시각이 꼭 맞아요", () => {
    let n = 0;
    for (const d of [1, 2, 3, 4, 5]) for (const q of gen("clock", d, 400)) {
      if (q.t === "t:ckread" || q.t === "t:ckday" || q.t === "t:cktile") { const [h, m] = readClock(q.big); expect(q.ans, q.sub).toBe(tlab(h, m)); n++; }
      if (q.t === "t:cktile") expect(q.x.need.every((v: string) => q.x.pool.includes(v))).toBe(true);
      if (q.t === "t:ckpick") { const [h, m] = readClock(q.ans); expect(q.sub.startsWith(tlab(h, m))).toBe(true); }
      if (q.t === "t:ckhand") { const n5 = Number(/숫자 (\d+)/.exec(q.sub)![1]); expect(q.ans).toBe(n5 * 5 + "분"); }
    }
    expect(n).toBeGreaterThan(200);
  });
  test("단계가 오를수록 정각 → 30분 → 5분 → 1분으로 어려워져요", () => {
    const mins = (d: number) => gen("clock", d, 400).filter((q) => q.t === "t:ckread").map((q) => Number((/(\d+)분/.exec(q.ans) || [])[1] || 0));
    expect(mins(1).every((m) => m === 0 || m === 30)).toBe(true);
    expect(mins(5).some((m) => m % 5 !== 0)).toBe(true);
    expect(hw(13)).toBe(1); expect(hw(0)).toBe(12);
  });
  test("계절은 따로 🍂 계절 주제에서 나와요", () => {
    for (const q of gen("season", 3)) expect(validate(q), q.sub).toBeNull();
  });
});
