import { describe, expect, test } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { SPOTS } from "../../src/data/spots";
import { ANIMAL_PAGES, COLOR_PAGES } from "../../src/data/colorPages";
import { HIDES } from "../../src/data/hides";
import { GAMES, ZONES } from "../../src/ui/gameList";
import { GAME_NEED } from "../../src/game/unlock";
import { ARC, ARCS, BAND, arcStars } from "../../src/ui/arcade";
import { HIT_SAMPLES, INST_SAMPLES } from "../../src/data/instSamples";
import { hideApart, pickHides, pickSpots } from "../../src/ui/games";
import { playPv } from "../../src/ui/playMenu";

const inside = (...v: number[]) => v.every((n) => n >= 0 && n <= 100);
describe("🎪 새 놀이방", () => {
  test("두 마당에 놀이 11가지가 한 번씩만 있고, 여는 단계도 모두 있어요", () => {
    const all = ZONES.flatMap((z) => z[2]); expect([...all].sort()).toEqual(GAMES.map((g) => g[0]).sort()); expect(new Set(all).size).toBe(11);
    expect(Object.keys(GAME_NEED).sort()).toEqual([...all].sort());
  });
  test("코드가 부르는 그림 파일이 모두 있어요", () => {
    const src = readFileSync("src/ui/arcade.ts", "utf8"), found = new Set<string>();
    for (const m of (GAMES.map((g) => playPv(g[0])).join("") + Object.values(ARC).map((a) => `"${a.bg}"`).join("")).matchAll(/art\/[\w/-]+\.webp/g)) found.add(m[0]);
    for (const m of src.matchAll(/Q\("([^"]+)"\)/g)) found.add(`art/quest/${m[1]}.webp`);
    for (const m of src.matchAll(/IT\("([^"]+)"\)/g)) found.add(`art/items/it-${m[1]}.webp`);
    for (const m of src.matchAll(/\[((?:"[\w/-]+",? ?)+)\](?:\.map\((Q|EM)\)|\)?\.map\((EM|Q)\))/g)) for (const n of m[1].matchAll(/"([^"]+)"/g)) found.add((m[2] || m[3]) === "EM" ? `art/emoji/${n[1]}.webp` : `art/quest/${n[1]}.webp`);
    expect(found.size).toBeGreaterThan(40);
    expect([...found].filter((f) => !existsSync("public/" + f))).toEqual([]);
  });
  test("다른 그림: 장면마다 6군데 넘게 있고, 겹치지 않게 5군데를 고를 수 있어요", () => {
    expect(Object.keys(SPOTS)).toHaveLength(12);
    for (const [k, l] of Object.entries(SPOTS)) {
      expect(existsSync(`public/art/spot/sp-${k}.webp`)).toBe(true); expect(l.length).toBeGreaterThanOrEqual(6);
      for (const [n, x, y] of l) { expect(n).toMatch(/[가-힣]/); expect(inside(x, y)).toBe(true); }
      for (let t = 0; t < 30; t++) expect(new Set(pickSpots(l)).size, k).toBe(5);
    }
  });
  test("숨은 그림: 장면 16곳에 12개 넘게, 이름은 장면 안에서 서로 달라요", () => {
    expect(Object.keys(HIDES)).toHaveLength(16);
    for (const [k, l] of Object.entries(HIDES)) { expect(existsSync(`public/art/scenes/sc-hb-${k}.webp`)).toBe(true); expect(l.length).toBeGreaterThanOrEqual(12); expect(new Set(l.map((h) => h[0])).size).toBe(l.length); for (const [, ...v] of l) { expect(v.length % 3).toBe(0); expect(inside(...v)).toBe(true); } }
  });
  test("숨은 그림: 한 판에 뽑힌 8개는 누르는 자리가 서로를 덮지 않아요", () => {
    for (const [k, l] of Object.entries(HIDES)) for (let t = 0; t < 40; t++) { const o = pickHides(l); expect(o, k).toHaveLength(8); o.forEach((a, i) => o.slice(i + 1).forEach((b) => expect(hideApart(a, b), `${k} ${a[0]} ${b[0]}`).toBe(true))); }
  });
  test("색칠 밑그림 16장과 강아지 동작 5장이 모두 있어요", () => {
    expect(COLOR_PAGES).toHaveLength(16); expect(new Set(COLOR_PAGES.map((c) => c[1])).size).toBe(16);
    expect(ANIMAL_PAGES).toHaveLength(25); expect(new Set(ANIMAL_PAGES.flat()).size).toBe(50);
    for (const [k] of ANIMAL_PAGES) expect(existsSync(`public/art/playroom/col-a-${k}.webp`), k).toBe(true);
    for (const [k] of COLOR_PAGES) expect(existsSync(`public/art/playroom/col-${k}.webp`), k).toBe(true);
    for (const k of ["run1", "run2", "run3", "jump", "oops"]) expect(existsSync(`public/art/playroom/dog-${k}.webp`), k).toBe(true);
  });
  test("별은 1~3개, 음악대는 여섯 연주자가 모두 진짜 녹음 소리예요", () => {
    for (const k of ARCS) { expect(arcStars(k, 0)).toBe(1); expect(arcStars(k, ARC[k].s2)).toBe(2); expect(arcStars(k, ARC[k].s3)).toBe(3); }
    expect(BAND).toHaveLength(6);
    for (const [, , , , , s] of BAND) { const [t, a, m] = s.split(":"); if (t === "hit") expect(HIT_SAMPLES).toContain(a); else { const oct = { guitar: -12, recorder: 12, xylo: 12 }[a] || 0; expect(Math.min(...INST_SAMPLES[a].map(([, n]) => Math.min(Math.abs(n - +m), Math.abs(n - +m - oct))))).toBeLessThanOrEqual(4); } }
  });
});
