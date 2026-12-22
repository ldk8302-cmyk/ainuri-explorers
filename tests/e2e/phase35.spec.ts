import { test, expect } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

/** 35단계: 그림책은 영어까지 끝까지 들어야 다음으로 넘어가요 */
test("끝까지 듣기 전에는 ▶가 잠겨 있고, 다 들으면 열려요(다시 와도 바로 넘김)", async ({ page: p }) => {
  test.setTimeout(120_000);
  await p.addInitScript(() => { localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-lock", "1"); });
  await p.goto(LOCAL); await enter(p, "끝까지");
  await p.locator("[data-act=stories]").click();
  await p.locator('[data-s="o:cinderella"]').click();
  const next = () => p.locator('#storym [data-s="next"]');
  await expect(next()).toHaveClass(/locked/);
  await expect(next()).toHaveAttribute("aria-disabled", "true");
  await next().click({ force: true }); // 아이가 눌러도 아직 못 넘겨요(흔들리기만)
  await expect(p.locator("#stext")).toContainText("옛날 옛날에");
  await expect(next()).toHaveClass(/shake/);
  // 한국어 → 영어까지 다 읽으면 열려요
  await expect.poll(() => p.evaluate(() => [...document.querySelectorAll("#stextEn .rw")].every((x) => x.classList.contains("rd"))), { timeout: 45000 }).toBe(true);
  await expect(next()).not.toHaveClass(/locked/);
  await next().click();
  await expect(p.locator("#stext")).toContainText("새엄마, 두 언니");
  await expect(next()).toHaveClass(/locked/);
  // 앞으로 돌아가면 이미 들은 화면이라 바로 넘길 수 있어요
  await p.locator('#storym [data-s="prev"]').click();
  await expect(next()).not.toHaveClass(/locked/);
});
