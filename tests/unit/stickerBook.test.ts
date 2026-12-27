import { beforeEach, describe, expect, test } from "vitest";
import { blank } from "../../src/game/player";
import { randomSticker, STK, STK_REST, tierOf } from "../../src/data/stickers";
import { canPack, openPack, newStickers, stickerBook } from "../../src/ui/stickerBook";

const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };

describe("📒 보물 스티커북", () => {
  beforeEach(() => { for (const k of Object.keys(mem)) delete mem[k]; });
  test("첫 봉투는 서로 다른 3장(하나는 특별 이상)이고 한 번만 뜯어요", () => {
    for (let i = 0; i < 30; i++) {
      const p = blank("pk" + i); const ids = openPack(p);
      expect(new Set(ids).size).toBe(3); expect(p.stk).toEqual(ids); expect(tierOf(ids[2])).toBeGreaterThanOrEqual(1);
      expect(canPack(p)).toBe(false); expect(openPack(p)).toEqual([]);
    }
  });
  test("쉬는 스티커는 새로 나오지 않지만, 이미 모은 것은 그대로 보여요", () => {
    for (let i = 0; i < 3000; i++) expect(STK_REST.has(randomSticker([]))).toBe(false);
    for (const id of STK_REST) expect(STK.some((s) => s[0] === id), id).toBe(true);
    const p = blank("rs"); p.stk = ["f1", "n5"]; const h = stickerBook(p, false, "", () => "");
    expect(h).toContain('data-arg="f1"'); expect(h).toContain('data-arg="n5"');
  });
  test("모은 것만 보이고, 없는 스티커 이름은 배지 말고는 나오지 않아요 · 보고 나면 새 표시 수는 0", () => {
    const p = blank("bk"); p.stk = ["k1", "g4"]; expect(newStickers(p)).toBe(2);
    const h = stickerBook(p, false, "", () => "");
    expect((h.match(/class="stk on/g) || []).length).toBe(2); expect(newStickers(p)).toBe(0);
    for (const s of STK) if (s[3] !== "special" && !p.stk.includes(s[0])) expect(h.includes(`data-arg="${s[0]}"`), s[2]).toBe(false);
  });
});
