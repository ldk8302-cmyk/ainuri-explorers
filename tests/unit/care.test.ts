import { describe, it, expect } from "vitest";
import { fresh, tick, feed, play, clean, cleanVal, mood, addLove, DIGEST_MS, MAX_POO, LOVE_DAY } from "../../src/game/care";

const H = 3600000;
describe("32단계: 누리 돌보기", () => {
  it("시간이 지나면 천천히 줄지만 0이 되거나 사라지지 않아요", () => {
    const s = fresh(0); tick(s, 6 * H);
    expect(s.f).toBe(56); expect(s.j).toBe(50);
    tick(s, 30 * 24 * H);
    expect(s.f).toBe(5); expect(s.j).toBe(5); expect(mood(s)).toBe("sad");
  });
  it("밥을 먹으면 포인트가 있어야 하고, 3분 뒤 똥을 싸요(최대 3개) · 치우면 깨끗해요", () => {
    const s = fresh(0); s.f = 20;
    expect(feed(s, "rice", 5, 0)).toEqual({ ok: false, why: "money" });
    expect(feed(s, "rice", 100, 0).ok).toBe(true); expect(s.f).toBe(75);
    tick(s, DIGEST_MS - 1); expect(s.poo).toBe(0);
    tick(s, DIGEST_MS); expect(s.poo).toBe(1); expect(cleanVal(s)).toBeLessThan(s.c);
    s.poo = MAX_POO; s.pend = 2; tick(s, DIGEST_MS * 5); expect(s.poo).toBe(MAX_POO);
    for (let i = 0; i < MAX_POO; i++) expect(clean(s).ok).toBe(true);
    expect(clean(s)).toEqual({ ok: false, why: "none" }); expect(cleanVal(s)).toBe(100);
  });
  it("배부르면 더 안 먹고, 알은 똥을 안 싸요", () => {
    const s = fresh(0); s.f = 99;
    expect(feed(s, "apple", 100, 0)).toEqual({ ok: false, why: "full" });
    s.f = 10; feed(s, "cake", 100, 0, true); tick(s, DIGEST_MS * 3); expect(s.poo).toBe(0);
  });
  it("놀이는 신나요를 올려요", () => {
    const s = fresh(0); s.j = 20;
    expect(play(s, "ball", 100).ok).toBe(true); expect(s.j).toBe(65);
  });
  it("하트 10개마다 티켓, 하루에 받을 수 있는 하트는 정해져 있어요", () => {
    const s = fresh(0);
    let gift = 0; for (let i = 0; i < 30; i++) gift += addLove(s);
    expect(s.tk).toBe(LOVE_DAY); expect(gift).toBe(1); expect(s.love).toBe(LOVE_DAY - 10);
    tick(s, 26 * H); expect(s.tk).toBe(0);
  });
});
