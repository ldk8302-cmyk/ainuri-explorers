/** 🌀 미로 찾기: 그림마다 길이 있고, 벽은 못 넘고, 지우면 길이 끊겨요 */
import { describe, test, expect } from "vitest";
import { existsSync } from "fs";
import { MAZES, field, advance, landing, joined, rub } from "../../src/ui/maze";

type P = [number, number];
const pts = (a: number[]) => { const o: P[] = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };

describe.each(MAZES.map((m) => [m.k, m] as const))("미로 %s", (k, m) => {
  const f = field(k), way = pts(f.m.path);
  const walk = () => { let tip: P = f.s; const o: P[] = [tip]; for (const p of way) { const a = advance(f, tip, p); o.push(...a); if (a.length) tip = a[a.length - 1]; } return o; };
  test("그림과 캐릭터가 있어요", () => {
    for (const u of [`maze/mz-${k}`, `maze/mz-${k}-s`, ...[m.who, m.goal].map((f) => (f.startsWith("items/") ? f : `quest/${f}`))]) expect(existsSync(`public/art/${u}.webp`), u).toBe(true);
  });
  test("정답 길을 따라 그으면 도착해요", () => { expect(joined(f, [{ p: walk() }])).toBe(true); });
  test("출발에서 도착으로 곧장 그으면 벽에 막혀요", () => { expect(joined(f, [{ p: [f.s, ...advance(f, f.s, f.g)] }])).toBe(false); });
  test("나눠 그어도 이어지고, 가운데를 지우면 끊겨요", () => {
    const w = walk(), h = w.length >> 1;
    expect(joined(f, [{ p: w.slice(h) }, { p: w.slice(0, h + 3) }])).toBe(true);
    const r = rub([{ p: w }], w[h]);
    expect(r.length).toBeGreaterThan(1);
    expect(joined(f, r)).toBe(false);
  });
  test("미로 밖에서는 그을 수 없고, 캐릭터를 누르면 출발 자리에서 시작해요", () => {
    for (const p of [[5, 5], [1195, 5], [5, 1795], [1195, 1795]] as P[]) expect(landing(f, p)).toBeNull();
    expect(landing(f, f.s)).toEqual(f.s);
  });
});
