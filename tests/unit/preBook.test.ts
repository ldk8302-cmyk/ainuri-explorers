import { expect, test } from "vitest";
import { classOnly } from "../../src/store";
import { STORIES } from "../../src/data/stories";
import { BLUE_N, BLUE_PRE, STORY_N } from "../../src/ui/views";

/** 📚 책장에 적는 책 수(views.ts)가 진짜 책 수와 같아요 — 배포 전 책(pre)은 미리 보기에서만 세요 */
test("홈의 책 수가 책장과 같아요", () => {
  const blue = STORIES.filter((s) => classOnly(s.cat));
  expect(BLUE_N).toBe(blue.length); expect(BLUE_PRE).toBe(blue.filter((s) => s.pre).length);
  expect(STORY_N).toBe(STORIES.length - blue.length);
});
