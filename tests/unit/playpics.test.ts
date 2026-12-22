import { describe, it, expect } from "vitest";
import { TOY_KEYS } from "../../src/art/toy";
import { picUrl, toyPic, toySil } from "../../src/art/playPics";
import { bookPainted } from "../../src/art/bookPainted";
import { BOOK_KEYS } from "../../src/art/storybook";
import { existsSync } from "fs";

describe("36단계: 놀이방 · 그림책 12권 그림", () => {
  it("놀이 그림 대부분(90가지 이상)이 이미 그린 그림을 쓰고, 그 파일이 실제로 있어요", () => {
    const got = TOY_KEYS.filter((k) => picUrl(k));
    expect(got.length).toBeGreaterThanOrEqual(90);
    for (const k of got) expect(existsSync("public/" + picUrl(k)), k).toBe(true);
  });
  it("그림이 있으면 img, 없으면 원래 SVG — 그림자는 까맣게", () => {
    expect(toyPic("bear", 50)).toMatch(/^<img class="toy pic"/);
    expect(toySil("bear", 50)).toContain("sil pic");
    expect(toyPic("nope-key", 50)).toBe("");
  });
  it("그림책 12권 장면이 모두 그린 그림을 얹어요", () => {
    for (const k of BOOK_KEYS) {
      const s = bookPainted(k, 100);
      expect(s, k).toContain("<image ");
      expect(s, k).toContain("painted");
    }
  });
});
