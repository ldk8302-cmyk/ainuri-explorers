import { test, expect } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

/** 🦖 「공룡 박사 주환이」(미리 보기): 별 일곱 개 · 퀴즈 5개 · 오늘의 영어 · 어른 안내, 휴대폰 · 태블릿 세로 · 가로에서 글이 잘리지 않아요 */
const lit = (p: import("@playwright/test").Page) => p.locator("#storym .dstars i.on").count();
const stars = (p: import("@playwright/test").Page) => p.locator("#storym .dstars").count();
// 쪽마다 첫 화면 번호(0부터): 4쪽 17 · 5쪽 22 · 11쪽 58 · 15쪽 82 · 16쪽 88 · 19쪽 105
test("🦖 공룡 이야기: 별 · 퀴즈 · 오늘의 영어", async ({ page: p }) => {
  test.setTimeout(240_000); p.setDefaultTimeout(10000);
  await p.goto(LOCAL + "?preview=on"); await enter(p, "공룡");
  await p.locator("[data-act=stories]").first().click();
  await p.locator('[data-s="o:dino"]').click();
  const next = p.locator('#storym [data-s="next"]');
  for (let i = 0; i < 117; i++) {
    if (i === 0 || i === 16) expect(await stars(p), `${i}`).toBe(0);  // 1~3쪽: 별 없음
    if (i === 17) expect(await lit(p)).toBe(0);                       // 4쪽: 빈 별 7개
    if (i === 58 || i === 87) expect(await lit(p), `${i}`).toBe(6);   // 11~15쪽: 6개
    if (i === 88) expect(await lit(p)).toBe(6);                       // 16쪽 첫 줄: 아직 6개
    if (i === 93) expect(await lit(p)).toBe(7);                       // 16쪽 이름을 맞히면 7개
    if (i === 105) expect(await stars(p)).toBe(0);                    // 19쪽부터 별 없음
    await next.click();
  }
  for (const a of ["Three (세 개)", "Brachiosaurus (브라키오사우루스)", "Pteranodon (프테라노돈)", "Its foot hurt. (발이 아파서)", "A blue handkerchief (파란 손수건)"]) {
    await p.locator("#storym button", { hasText: a }).first().click(); await p.waitForTimeout(2600);
  }
  await expect(p.locator(".sdone")).toBeVisible({ timeout: 15000 });
  await expect(p.locator(".sdone")).toContainText("5개를 한 번에");
  await expect(p.locator(".dadultS")).toBeVisible();
  await p.locator('[data-s="deng"]').click();
  await expect(p.locator(".dEng .dsn")).toHaveCount(7);
  await expect(p.locator(".dEng .dwords > *")).toHaveCount(12);
  await expect(p.locator('.dEng button.den')).toHaveCount(7 + 12 + 4); // 이름 7 · 단어 12 · 따라 말해요 4, 누르면 영어로 들려줘요
  await p.locator('.dEng [data-s="dback"]').first().click();
  await expect(p.locator(".sdone")).toBeVisible();
});

for (const [nm, w, h] of [["휴대폰 세로", 390, 844], ["휴대폰 가로", 844, 390], ["태블릿 세로", 820, 1180], ["태블릿 가로", 1180, 820]] as const) {
  test(`🦖 ${nm}: 글이 그림을 가리지 않고, 넘치면 글 칸만 내려 봐요`, async ({ page: p }) => {
    test.setTimeout(240_000); p.setDefaultTimeout(10000);
    await p.setViewportSize({ width: w, height: h });
    await p.goto(LOCAL + "?preview=on"); await enter(p, "공룡");
    await p.locator("[data-act=stories]").first().click();
    await p.locator('[data-s="o:dino"]').click();
    const next = p.locator('#storym [data-s="next"]');
    for (let i = 0; i < 117; i++) {
      const r = await p.evaluate(() => {
        const a = document.querySelector(".bv-art svg, .sart svg")!.getBoundingClientRect();
        const t = document.querySelector("#bvtext, #stextw") as HTMLElement; const tr = t.getBoundingClientRect();
        const en = document.querySelector("#stextEn")!.getBoundingClientRect();
        const cover = !(tr.right <= a.left + 1 || tr.left >= a.right - 1 || tr.bottom <= a.top + 1 || tr.top >= a.bottom - 1);
        return { cover, fit: en.bottom <= tr.bottom + 1 || t.scrollHeight > t.clientHeight };
      });
      expect(r, `${nm} ${i}`).toEqual({ cover: false, fit: true });
      await next.click();
    }
  });
}
