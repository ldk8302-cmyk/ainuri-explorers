import { describe, it, expect } from "vitest";
import { emojify, paintedEmoji } from "../../src/ui/emoji";
import { PAINTED_EMOJI } from "../../src/art/painted-list";
import { existsSync } from "node:fs";

/** 30단계: 퀴즈에 자주 나오는 그림 200개는 그림책 화풍 새 그림(webp)으로 보여요 */
describe("퀴즈 새 그림", () => {
  it("200개 이상(36단계 +14)이 있고 파일도 모두 있어요", () => {
    expect(PAINTED_EMOJI.length).toBeGreaterThanOrEqual(214);
    for (const k of PAINTED_EMOJI) expect(existsSync(`public/art/emoji/${k}.webp`), k).toBe(true);
  });
  it("퀴즈 화면(painted)에서만 새 그림, 다른 곳은 예전 그림", () => {
    expect(paintedEmoji("1f34e")).toBe("art/emoji/1f34e.webp");
    expect(emojify("사과 🍎", true)).toContain('src="art/emoji/1f34e.webp"');
    expect(emojify("사과 🍎")).toContain('src="emoji/1f34e.svg"');
    // 표시용 기호(별)는 새 그림이 없어요
    expect(emojify("⭐", true)).not.toContain("art/emoji/");
  });
});
