import { describe, expect, test } from "vitest";
import { createRequire } from "node:module";
import { STORIES } from "../../src/data/stories";
import { decBk, encBk, joinBk } from "../../src/game/books";
import { normalize } from "../../src/game/player";
const { makeGas } = createRequire(import.meta.url)("../gas-mock.cjs");

describe("📖 다 읽은 책 기록", () => {
  test("모든 책이 글자로 바뀌었다가 그대로 돌아와요", () => {
    const o = Object.fromEntries(STORIES.map((s, i) => [s.k, i % 4]));
    expect(encBk(o)).toMatch(/^b_[a-z]+$/); expect(decBk(encBk(o))).toEqual(o);
    expect(encBk({})).toBe(""); expect(decBk("a_hat")).toEqual({}); expect(decBk(undefined)).toEqual({});
    expect(joinBk({ pu: 1, dino: 3 }, { pu: 2, pu2: 0 })).toEqual({ pu: 2, dino: 3, pu2: 0 });
    for (const s of STORIES) expect(["world", "korea", "blue", "pu"], s.k).toContain(s.cat); // 관리자 화면 책 목록에서 빠지지 않게
  });
  test("지금 쓰는 구글 시트 코드를 바꾸지 않아도 저장되고, 옷은 그대로예요", () => {
    const gas = makeGas("우리반"), bk = { dino: 3, pu2: 0, jungle: 1 };
    gas.post(JSON.stringify({ c: "우리반", id: "pabc", d: { n: "하준", ts: 1, eq: { nu: "n_b", zb: encBk(bk) } } }));
    const p = normalize("pabc", gas.get("우리반").players.pabc);
    expect(p.bk).toEqual(bk); expect(p.eq).toEqual({}); expect(p.nu).toBe(1);
  });
});
