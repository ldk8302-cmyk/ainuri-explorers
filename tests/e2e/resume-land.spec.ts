import { test, expect } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

/** 📖 읽던 곳부터 이어 읽기 · 읽을 그림 고르기 · 다 들은 화면은 바로 넘기기 */
test.use({ viewport: { width: 844, height: 390 } });
test("가로 화면(낮은 창)에서도 이어서 읽기 버튼이 찌그러지지 않아요 · 책을 나갔다 오면 읽던 곳부터 · 처음부터 · 그림 고르기, 이미 들은 화면은 잠기지 않아요", async ({ page: p }, info) => {
  test.setTimeout(90_000); p.setDefaultTimeout(8000);
  await p.addInitScript(() => localStorage.setItem("kk-lock", "1")); // 끝까지 듣기 잠금 켜기
  await p.goto(LOCAL); await enter(p, "이어서");
  const id = await p.evaluate(() => { for (let i = 0; i < localStorage.length; i++) { const m = /^kk-play-(.+)$/.exec(localStorage.key(i)!); if (m) return m[1]; } return ""; });
  const next = p.locator('#storym [data-s="next"]'), pop = p.locator("#sresume");
  const leave = async () => { if (await p.locator('[data-s="small"]').count()) await p.locator('[data-s="small"]').click(); await p.locator('#storym [data-s="x"]').click(); await expect(p.locator(".shelf")).toBeVisible(); await p.locator('#storym [data-s="x"]').click(); await expect(p.locator("#storym")).toHaveCount(0); };
  const open = async () => { await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:cinderella"]').click(); };
  // 처음 보는 책은 큰 표지가 먼저 나오고(어디부터 읽을지는 묻지 않아요), "읽기 시작"을 누르면 읽어요
  await open(); await expect(pop.locator(".srcov")).toBeVisible(); await expect(pop.locator(".srp")).toHaveCount(0); await expect(p.locator("#stext")).toHaveCount(0);
  await pop.locator(".srfirst").click(); await expect(p.locator("#stext")).toContainText("옛날 옛날에"); await expect(next).toHaveClass(/locked/);
  await leave();
  // 7번째 화면(2번째 그림)까지 들은 것으로 만들어요
  const key = await p.evaluate(() => Object.keys(localStorage).find((k) => k.startsWith("kk-bp-"))!);
  expect(key).toBeTruthy(); void id;
  await p.evaluate((k) => localStorage.setItem(k, JSON.stringify({ cinderella: [6, 6] })), key);
  await open(); await expect(pop).toContainText("이전에 읽던 곳부터 읽을까요?");
  await expect(pop.locator(".srp")).toHaveCount(12);
  await expect(pop.locator(".srp:not([disabled])")).toHaveCount(2); // 읽은 곳까지만 골라요
  await p.waitForTimeout(400); await p.screenshot({ path: `shots/resume/land-${info.project.name}.png` });
  // 이어서 읽기 버튼이 눌려 찌그러지지 않아요: 그림과 글이 버튼 안에 들어가요
  const fit = await pop.locator(".srgo").evaluate((b) => { const r = b.getBoundingClientRect(), i = b.querySelector("img, svg")!.getBoundingClientRect(), t = b.querySelector("span")!.getBoundingClientRect(); return i.top >= r.top - 1 && i.bottom <= r.bottom + 1 && t.bottom <= r.bottom + 1; });
  expect(fit).toBe(true);
  await pop.locator(".srgo").click();
  await expect(p.locator("#stext")).toContainText("할 일이 정말 많네"); await expect(next).toHaveClass(/locked/);
  // 들은 화면은 읽는 중에도 바로 넘겨요
  await p.locator('#storym [data-s="prev"]').click(); await expect(next).not.toHaveClass(/locked/); await next.click();
  await expect(p.locator("#stext")).toContainText("할 일이 정말 많네");
  await leave();
  // 처음부터
  await open(); await pop.locator(".srfirst").click(); await expect(pop).toHaveCount(0); await expect(p.locator("#stext")).toContainText("옛날 옛날에"); await expect(next).not.toHaveClass(/locked/);
  await leave();
  // 다 읽은 책: 모든 그림을 고를 수 있고 어디서나 바로 넘겨요
  await p.evaluate((k) => { localStorage.setItem(k.replace("kk-bp-", "kk-bk-"), JSON.stringify({ cinderella: 3 })); localStorage.removeItem(k); }, key);
  await open(); await expect(pop).toContainText("어디부터 읽을까요?");
  await expect(pop.locator(".srp:not([disabled])")).toHaveCount(12);
  await pop.locator('[data-s="rx"]').click(); await expect(pop).toHaveCount(0); await expect(p.locator(".shelf")).toBeVisible();
  await p.locator('[data-s="o:cinderella"]').click(); await pop.locator(".srp").nth(11).click();
  await expect(p.locator("#stext")).toContainText("정원에서 결혼"); await expect(next).not.toHaveClass(/locked/);
});
