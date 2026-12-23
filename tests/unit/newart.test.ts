import { test, expect } from "vitest";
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
  for (const c of PAINTED_CUTS.jungle) { expect(used, c).toContain(`jungle-p${c}.webp`); expect(existsSync(`public/art/tales/jungle/jungle-p${c}.webp`)).toBe(true); }
  for (const u of used) expect(existsSync(`public/art/tales/jungle/${u}`), String(u)).toBe(true);
});
