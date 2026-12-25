import { test, expect } from "@playwright/test";
import { LOCAL, enter, openTeacher } from "./helpers";

/** 🛠️ 운영자 모드: 안 읽은 책도 모든 화면을 바로 넘기고, 아무 그림부터나 골라 읽어요 */
test("운영자 모드는 끝까지 듣지 않아도 모든 쪽을 넘겨 볼 수 있어요", async ({ page: p }) => {
  test.setTimeout(60_000); p.setDefaultTimeout(8000);
  await p.addInitScript(() => localStorage.setItem("kk-lock", "1")); // 끝까지 듣기 잠금 켜기
  await p.goto(LOCAL); await enter(p, "운영");
  await openTeacher(p);
  await p.locator('[data-act="opEnter"][data-arg="f"]').click();
  await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:cinderella"]').click();
  const next = p.locator('#storym [data-s="next"]');
  if (await p.locator("#sresume").count()) {
    await expect(p.locator("#sresume .srp:not([disabled])")).toHaveCount(12); // 모든 그림을 고를 수 있어요
    await p.locator("#sresume .srfirst").click(); await p.locator("#sresume.cov .srfirst").click(); // 표지 → 책 펼치기
  }
  await expect(p.locator("#stext")).toContainText("옛날 옛날에");
  for (let i = 0; i < 3; i++) { await expect(next).not.toHaveClass(/locked/); await next.click(); }
  await expect(p.locator("#stext")).not.toContainText("옛날 옛날에");
});
