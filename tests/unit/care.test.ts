import { describe, it, expect } from "vitest";
import { fresh, tick, eat, play, toilet, shot, mood, addLove, restHours, LOVE_DAY, REST_MS, type Care } from "../../src/game/care";
import { GROW_AT, stageAt, fromXp, encNu, decNu } from "../../src/game/grow";
import { normalize } from "../../src/game/player";

const H = 3600000;
const hungry = (s: Care) => { s.f = 10; return s; };
describe("누리 돌보기", () => {
  it("배부른 누리도 네 시간쯤 지나면 배고파요 · 자주 들여다봐도 똑같이 줄어요", () => {
    const a = fresh(0); a.f = 100; tick(a, 4 * H); expect(a.f).toBe(20); expect(mood(a)).toBe("sad");
    const b = fresh(0); b.f = 100; for (let t = 20000; t <= 4 * H; t += 20000) tick(b, t); // 20초마다 보기
    expect(b.f).toBeCloseTo(20, 5);
    tick(a, 30 * 24 * H); expect(a.f).toBe(5); expect(a.ill).toBe(""); // 오래 안 왔다고 아프지는 않아요
  });
  it("밥은 포인트가 있어야 하고 배부르면 안 먹어요. 먹을 때마다 1씩 자라요", () => {
    const s = hungry(fresh(0));
    expect(eat(s, "meal", 5)).toEqual({ ok: false, why: "money" });
    expect(eat(s, "meal", 100)).toMatchObject({ ok: true, grow: 1, ill: "" });
    expect(eat(s, "meal", 100)).toMatchObject({ ok: true, grow: 1 });
    expect(eat(s, "meal", 100)).toEqual({ ok: false, why: "full" });
  });
  it("간식: 하루 3개까지 괜찮고(3개째에 미리 알려요) 4개째에 배탈 · 다음 날은 다시 괜찮아요", () => {
    const s = fresh(0);
    eat(s, "snack", 99); eat(s, "snack", 99);
    expect(eat(s, "snack", 99)).toMatchObject({ warn: "snack", ill: "" });
    const s2 = { ...s, hold: 0 }; tick(s2, 25 * H); expect(eat(s2, "snack", 99)).toMatchObject({ ill: "" });
    toilet(s); expect(eat(s, "snack", 99)).toMatchObject({ ill: "snack" }); expect(mood(s)).toBe("sick");
  });
  it("화장실에 안 가고 5번 먹으면 아프고, 다녀오면 괜찮아요", () => {
    const s = fresh(0);
    for (let i = 0; i < 3; i++) expect(eat(hungry(s), "meal", 99)).toMatchObject({ warn: "", ill: "" });
    expect(eat(hungry(s), "meal", 99)).toMatchObject({ warn: "toilet" });
    const ok = { ...s }; expect(toilet(ok).ok).toBe(true); expect(eat(hungry(ok), "meal", 99)).toMatchObject({ ill: "" });
    expect(eat(hungry(s), "meal", 99)).toMatchObject({ ill: "toilet" });
  });
  it("놀지 않고 7번 먹으면 아파요", () => {
    const s = fresh(0); let r;
    for (let i = 0; i < 7; i++) { toilet(s); r = eat(hungry(s), "meal", 99); if (i === 5) expect(r).toMatchObject({ warn: "play", ill: "" }); }
    expect(r).toMatchObject({ ill: "play" });
    const p = fresh(0); p.lazy = 6; expect(play(p).ok).toBe(true); expect(p.lazy).toBe(0);
  });
  it("아프면 아무것도 못 하고, 주사를 맞으면 12시간 동안 먹어도 안 자라요", () => {
    const s = fresh(0); expect(shot(s, 0)).toBe(false);
    s.ill = "snack"; s.sn = 4;
    expect(eat(s, "meal", 99)).toEqual({ ok: false, why: "ill" }); expect(play(s)).toEqual({ ok: false, why: "ill" });
    expect(shot(s, 0)).toBe(true); expect(mood(s)).toBe("rest"); expect(restHours(s, 1)).toBe(12);
    expect(eat(hungry(s), "meal", 99)).toMatchObject({ ok: true, grow: 0, ill: "" });
    expect(eat(s, "snack", 99)).toEqual({ ok: false, why: "rest" });
    tick(s, REST_MS); expect(s.rest).toBe(0); expect(eat(hungry(s), "meal", 99)).toMatchObject({ grow: 1 });
  });
  it("알은 아프지도 실수하지도 않아요", () => {
    const s = fresh(0); for (let i = 0; i < 9; i++) expect(eat(hungry(s), "meal", 99, true)).toMatchObject({ ill: "", grow: 1 });
    tick(s, 50 * H); expect(s.poo).toBe(0); expect(s.hold).toBe(0);
  });
  it("먹고 화장실에 오래 안 가면 실수해요", () => {
    const s = hungry(fresh(0)); eat(s, "meal", 99); tick(s, 12 * H); expect(s.poo).toBe(1);
    toilet(s); expect(s.poo).toBe(0); expect(s.c).toBe(100);
    expect(toilet(s)).toEqual({ ok: false, why: "none" });
  });
  it("하트는 하루 한도가 있어요", () => {
    const s = fresh(0); let gift = 0; for (let i = 0; i < 30; i++) gift += addLove(s);
    expect(s.tk).toBe(LOVE_DAY); expect(gift).toBe(1);
  });
});
describe("누리가 자라는 양", () => {
  it("먹은 횟수로 단계가 정해져요", () => { GROW_AT.forEach((v, i) => { expect(stageAt(v)).toBe(i); if (v) expect(stageAt(v - 1)).toBe(i - 1); }); });
  it("예전에 경험치로 키운 누리는 같은 단계로 이어져요", () => {
    [[0, 0], [150, 1], [599, 1], [600, 2], [1999, 2], [2000, 3], [5000, 4], [9999, 4], [50000, 5]].forEach(([x, s]) => expect(stageAt(fromXp(x)), String(x)).toBe(s));
    expect(normalize("pa", { n: "가", xp: 2000 }).nu).toBe(GROW_AT[3]);
    expect(normalize("pa", { n: "가", xp: 9000, nu: 5 }).nu).toBe(5); // 옮긴 뒤에는 경험치가 늘어도 안 자라요
  });
  it("서버에 꾸미기 칸 글자로 저장하고 다시 읽어요(Apps Script가 받아 주는 모양)", () => {
    for (const n of [0, 1, 25, 26, 160, 9999]) { expect(encNu(n)).toMatch(/^[a-z]_[a-z]+$/); expect(decNu(encNu(n))).toBe(n); }
    expect(decNu("o_tee")).toBeNull(); expect(decNu(undefined)).toBeNull();
    const p = normalize("pa", { n: "가", xp: 9000, eq: { nu: encNu(33) } }); expect(p.nu).toBe(33); expect(p.eq).toEqual({});
  });
});
