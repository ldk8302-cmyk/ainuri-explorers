import { test, expect } from "@playwright/test";
import { LOCAL, enter, openBook } from "./helpers";

/** 🩰 「손잡고, 하나 둘 셋!」(파랑새반 7권): 장 제목 · 퀴즈 5개 · 끝 · 오늘의 영어 · 어른 안내, 휴대폰 · 태블릿에서 글이 잘리지 않아요 */
const N = 105;
const open = async (p: import("@playwright/test").Page) => {
  await p.goto(LOCAL + "?preview=on"); await enter(p, "발레");
  await p.locator("[data-act=stories]").first().click();
  await openBook(p, "ballet");
};
test("🩰 파랑새반 코드가 아니면 책장에 없어요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "발레");
  await p.locator("[data-act=stories]").first().click();
  await expect(p.locator(".shelf")).toBeVisible();
  await expect(p.locator('#storym [data-ks~="ballet"], [data-s="o:ballet"]')).toHaveCount(0);
});
test("🩰 손잡고: 장 제목 · 퀴즈 · 끝 · 오늘의 영어", async ({ page: p }) => {
  test.setTimeout(240_000); p.setDefaultTimeout(10000);
  await open(p);
  const next = p.locator('#storym [data-s="next"]'), chap: string[] = [];
  for (let i = 0; i < N; i++) {
    const c = p.locator("#storym .pchap:not(.pgfx .pchap)"); // 책장이 넘어가는 동안 남는 앞 화면(.pgfx)은 빼요
    if (await c.count()) chap.push(`${i} ${(await c.first().innerText()).trim()}`);
    await next.click();
  }
  expect(chap).toEqual(["0 1장 · 나도 할래!", "24 2장 · 빵 발레", "51 3장 · 반짝반짝 대회 날", "85 4장 · 다섯이 함께"]);
  for (const a of ["Ballet", "Bread", "She got up again.", "Chaebin", "She sang."]) {
    await p.locator("#storym button", { hasText: a }).first().click(); await p.waitForTimeout(2600);
  }
  await expect(p.locator(".sdone")).toBeVisible({ timeout: 15000 });
  await expect(p.locator(".sdone")).toContainText("5개를 한 번에");
  await expect(p.locator(".sdone .pend")).toContainText("모두 짝짝짝!");
  await expect(p.locator(".dadultS")).toContainText("누구의 손을 잡고 싶어");
  await p.locator('[data-s="deng"]').click();
  await expect(p.locator(".pEng .sen")).toHaveText("Hold Hands! One, Two, Three!");
  await expect(p.locator(".pEng .dwords > *")).toHaveCount(12);
  await expect(p.locator(".pEng button.den")).toHaveCount(12 + 3);
  await p.locator('.pEng [data-s="dback"]').first().click();
  await expect(p.locator(".sdone")).toBeVisible();
});
for (const [nm, w, h] of [["휴대폰 세로", 390, 844], ["휴대폰 가로", 844, 390], ["태블릿 세로", 820, 1180], ["태블릿 가로", 1180, 820]] as const) {
  test(`🩰 ${nm}: 글이 그림을 가리지 않고, 넘치면 글 칸만 내려 봐요`, async ({ page: p }) => {
    test.setTimeout(240_000); p.setDefaultTimeout(10000);
    await p.setViewportSize({ width: w, height: h });
    await open(p);
    const next = p.locator('#storym [data-s="next"]');
    for (let i = 0; i < N; i++) {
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
