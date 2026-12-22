import { describe, expect, test } from "vitest";
import { OP_ID, opPlayer, isOp } from "../../src/game/op";
import { ITEMS } from "../../src/data/items";
import { MAP_TOTAL } from "../../src/data/regions";

describe("🛠️ 운영자 모드", () => {
  test("모든 지역·아이템이 열리고 티켓이 넉넉해요", () => {
    const p = opPlayer();
    expect(p.id).toBe(OP_ID); expect(isOp(p.id)).toBe(true);
    expect(p.pg).toBe(MAP_TOTAL);
    expect(p.own.length).toBe(ITEMS.length);
    expect(p.tk).toBeGreaterThan(100);
  });
});
