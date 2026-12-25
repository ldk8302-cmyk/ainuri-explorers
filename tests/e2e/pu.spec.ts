import { test, expect } from "@playwright/test";
import { LOCAL, enter, openBook } from "./helpers";

/** 🏮 「푸언니 마을의 노란 등불」(미리 보기): 장 제목 · 퀴즈 5개 · 끝 · 오늘의 영어 · 어른 안내, 휴대폰 · 태블릿 세로 · 가로에서 글이 잘리지 않아요 */
const open = async (p: import("@playwright/test").Page) => {
  await p.goto(LOCAL + "?preview=on"); await enter(p, "등불");
  await p.locator("[data-act=stories]").first().click();
  await openBook(p, "pu");
};
test("🏮 푸언니 마을: 장 제목 · 퀴즈 · 끝 · 오늘의 영어", async ({ page: p }) => {
  test.setTimeout(240_000); p.setDefaultTimeout(10000);
  await open(p);
  const next = p.locator('#storym [data-s="next"]');
  const chap: Record<number, string> = {};
  for (let i = 0; i < 119; i++) {
    const c = p.locator("#storym .pchap");
    if (await c.count()) chap[i] = (await c.first().innerText()).trim();
    await next.click();
  }
  expect(Object.values(chap)).toEqual(["1장 · 창문에 온 노란 불빛", "2장 · 모두 푸언니를 닮은 마을", "3장 · 깜깜바람이 부는 밤", "4장 · 집이 두 개라서"]);
  expect(Object.keys(chap)[0]).toBe("0");
  for (const a of ["Under the blanket (이불 속)", "A blue button (파란 단추)", "Kongi is cotton. (솜이라서)", "With love for someone they miss (보고 싶은 마음)", "Two (두 개)"]) {
    await p.locator("#storym button", { hasText: a.split(" (")[0] }).first().click(); await p.waitForTimeout(2600);
  }
  await expect(p.locator(".sdone")).toBeVisible({ timeout: 15000 });
  await expect(p.locator(".sdone")).toContainText("5개를 한 번에");
  await expect(p.locator(".sdone .pend")).toContainText("끝 · The End");
  await expect(p.locator(".dadultS")).toContainText("54~56쪽(집으로 돌아가는 길)은 천천히");
  await p.locator('[data-s="deng"]').click();
  await expect(p.locator(".pEng .dwords > *")).toHaveCount(12);
  await expect(p.locator(".pEng button.den")).toHaveCount(12 + 4);
  await p.locator('.pEng [data-s="dback"]').first().click();
  await expect(p.locator(".sdone")).toBeVisible();
});

for (const [nm, w, h] of [["휴대폰 세로", 390, 844], ["휴대폰 가로", 844, 390], ["태블릿 세로", 820, 1180], ["태블릿 가로", 1180, 820]] as const) {
  test(`🏮 ${nm}: 글이 그림을 가리지 않고, 넘치면 글 칸만 내려 봐요`, async ({ page: p }) => {
    test.setTimeout(240_000); p.setDefaultTimeout(10000);
    await p.setViewportSize({ width: w, height: h });
    await open(p);
    const next = p.locator('#storym [data-s="next"]');
    for (let i = 0; i < 119; i++) {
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
