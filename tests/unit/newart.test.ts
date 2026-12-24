import { test, expect } from "vitest";
import { nuriArt } from "../../src/game/nuri";
import { teacherPic } from "../../src/art/teacher";
import { existsSync } from "fs";
import { av } from "../../src/art/avatar";
import { BASE } from "../../src/data/items";
import { STORIES, cutAt } from "../../src/data/stories";
import { paintedScene } from "../../src/art/painted";
import { PAINTED_CUTS } from "../../src/art/painted-list";

test("처음 옷은 손까지 그린 그림이에요(색을 바꾸면 코드로 그린 옷)", () => {
  for (const g of ["m", "f"] as const) {
    const s = av(BASE[g], { size: 100 });
    expect(s).toContain(`art/wear/wr-o_base_${g}.webp`); expect(s).not.toContain('class="armL"');
    expect(existsSync(`public/art/wear/wr-o_base_${g}.webp`)).toBe(true);
    expect(av({ ...BASE[g], oc: "#52b788" }, { size: 100 })).not.toContain("wr-o_base");
  }
});
test("정글 중간 그림은 받은 것마다 이야기 속에 꼭 나오고, 파일이 있어요", () => {
  const b = STORIES.find((s) => s.k === "jungle")!;
  const used = new Set(b.pages.map((p, i) => paintedScene("jungle", p[3] ?? 0, cutAt(b, i)).split("/").pop()));
  expect(PAINTED_CUTS.jungle.length).toBe(49);
  for (const c of PAINTED_CUTS.jungle) { expect(used, c).toContain(`jungle-p${c}.webp`); expect(existsSync(`public/art/tales/jungle/jungle-p${c}.webp`)).toBe(true); }
  for (const u of used) expect(existsSync(`public/art/tales/jungle/${u}`), String(u)).toBe(true);
});
test("선생님은 얼굴만 액자 안에 그려요(입은 옷 그림 없음, 액자 밖은 잘라요)", () => {
  for (const t of [0, 1]) { const s = teacherPic(t, 46); expect(s.match(/<image/g)).toHaveLength(1); expect(s).toMatch(/<image [^>]*clip-path="url\(#tp\d+c\)"/); // 얼굴 그림은 동그라미 안에서만 보여요
    expect(s).toContain("clip-path"); expect(s).toContain('overflow="hidden"'); }
  expect(teacherPic(0)).not.toBe(teacherPic(1));
});
test("아픈 누리 · 쉬는 누리는 단계마다 그린 그림이 나와요", () => {
  for (const s of [2, 3, 4, 5]) for (const m of ["sick", "rest"] as const) {
    expect(nuriArt(s, 90, m)).toContain(`art/nuri/nu-${s}-${m}.webp`); expect(existsSync(`public/art/nuri/nu-${s}-${m}.webp`)).toBe(true);
  }
});
