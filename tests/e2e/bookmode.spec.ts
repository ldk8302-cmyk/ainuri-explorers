import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, openBook } from "./helpers";

/** 📖 크게 보기(가로): 읽기 말 고르기 창 · ⏸ 멈춤 / ▶ 이어 듣기 */
const open = async (p: Page, name: string) => {
  await p.addInitScript(() => {
    localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-lock", "1"); localStorage.setItem("kk-wa", "0");
    const w = window as any; w.__v = [];
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) { if (/voice\//.test(this.src)) { w.__v.push(this.src); w.__au = this; } return play.call(this); };
  });
  await p.goto(LOCAL); await enter(p, name);
  await p.locator("[data-act=stories]").click(); await openBook(p, "cinderella");
  await expect(p.locator("#storym.big .bigv")).toBeVisible();
};
const play = (p: Page) => p.locator('[data-s="play"]');
const t = (p: Page) => p.evaluate(() => (window as any).__au.currentTime as number);
const nv = (p: Page) => p.evaluate(() => (window as any).__v.length as number);
/** 버튼이 겹치거나 화면 밖으로 나가지 않아요 */
const barFits = async (p: Page) => {
  const vp = p.viewportSize()!, rot = await p.locator("#storym.rot").count();
  const L = await p.locator(".bv-bar > button:not([disabled]), .bv-pg").evaluateAll((a) => a.map((x) => { const r = x.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }));
  L.forEach((r) => { expect(r.x).toBeGreaterThanOrEqual(-0.5); expect(r.y).toBeGreaterThanOrEqual(-0.5); expect(r.x + r.w).toBeLessThanOrEqual(vp.width + 0.5); expect(r.y + r.h).toBeLessThanOrEqual(vp.height + 0.5); });
  const T = await p.locator(".bv-top > button").evaluateAll((a) => a.map((x) => { const r = x.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }));
  T.forEach((r) => { expect(r.x).toBeGreaterThanOrEqual(0); expect(r.y).toBeGreaterThanOrEqual(0); expect(r.x + r.w).toBeLessThanOrEqual(vp.width); expect(r.y + r.h).toBeLessThanOrEqual(vp.height); });
  for (let i = 1; i < T.length; i++) { const a = T[i - 1], b = T[i]; expect(rot ? b.y - (a.y + a.h) : b.x - (a.x + a.w)).toBeGreaterThanOrEqual(0); }
  for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i]; expect(rot ? b.y - (a.y + a.h) : b.x - (a.x + a.w)).toBeGreaterThanOrEqual(0); }
};

test("⏸ 멈추면 소리가 멎고, ▶ 듣기를 누르면 멈춘 자리부터 끝까지 읽어요", async ({ page: p }) => {
  test.setTimeout(100_000);
  await open(p, "멈춤"); await barFits(p); await p.screenshot({ path: `shots/bookmode/both-${p.viewportSize()!.width}.png` });
  await expect.poll(() => t(p).catch(() => 0), { timeout: 10000 }).toBeGreaterThan(1.2);
  await expect(play(p)).toHaveAttribute("aria-label", "읽기 멈춤"); await play(p).click();
  await expect(play(p)).toHaveAttribute("aria-label", "이어서 듣기");
  const at = await t(p), n = await nv(p); await p.waitForTimeout(2500);
  expect(await p.evaluate(() => (window as any).__au.paused)).toBe(true); expect(await nv(p)).toBe(n); // 지킴이가 다시 틀지 않아요
  await p.locator('[data-s="next"]').click({ force: true }); await expect(play(p)).toHaveClass(/shake/); // 아직 다 안 들었어요
  await play(p).click();
  await expect.poll(() => t(p), { timeout: 6000, intervals: [50] }).toBeGreaterThan(at - 0.6); expect(await nv(p)).toBeGreaterThan(n);
  await expect(p.locator('[data-s="next"]')).not.toHaveClass(/locked/, { timeout: 60000 });
  await expect(play(p)).toHaveAttribute("aria-label", "다시 듣기");
  // 다 듣고 다시 → 멈춤 → 다음 쪽에서도 저절로 읽지 않아요
  await play(p).click(); await expect(play(p)).toHaveAttribute("aria-label", "읽기 멈춤"); await play(p).click();
  await p.locator('[data-s="next"]').click(); const m = await nv(p); await p.waitForTimeout(1200);
  expect(await nv(p)).toBe(m); await play(p).click(); await expect.poll(() => nv(p)).toBeGreaterThan(m);
});

test("읽기 말 고르기: 한글+영어 · 한글만 · 영어만", async ({ page: p }) => {
  await open(p, "말고르기");
  const btn = p.locator('[data-s="langs"]'), box = p.locator("#slpick");
  await expect(btn).toContainText("한글+영어"); await expect(p.locator("#stext")).toBeVisible(); await expect(p.locator("#stextEn")).toBeVisible();
  await btn.click(); await expect(box.locator(".slo")).toHaveText([/한글 \+ 영어/, /한글만/, /영어만/]);
  await expect(play(p)).toHaveAttribute("aria-label", "이어서 듣기"); // 고르는 동안은 쉬어요
  await p.waitForTimeout(300); await p.screenshot({ path: `shots/bookmode/pick-${p.viewportSize()!.width}.png` });
  await box.locator('.sx').click(); await expect(box).toHaveCount(0); await expect(play(p)).toHaveAttribute("aria-label", "읽기 멈춤");
  await btn.click(); await box.locator('[data-s="lang:en"]').click();
  await expect(box).toHaveCount(0); await expect(p.locator("#stext")).toHaveCount(0); await expect(p.locator("#stextEn")).toBeVisible();
  await expect.poll(() => p.evaluate(() => (window as any).__v.at(-1) as string)).toMatch(/voice\/[0-9a-f]{8}\.mp3$/);
  await expect(btn).toContainText("영어만"); await barFits(p); await p.waitForTimeout(300); await p.screenshot({ path: `shots/bookmode/en-${p.viewportSize()!.width}.png` });
  await btn.click(); await box.locator('[data-s="lang:ko"]').click();
  await expect(p.locator("#stextEn")).toHaveCount(0); await expect(p.locator("#stext")).toBeVisible();
  await expect.poll(() => p.evaluate(() => (window as any).__v.at(-1) as string)).toMatch(/voice\/ko\//);
  // 한글만 다 들으면 다음으로 넘어가고, 고른 말은 그대로예요
  await expect(p.locator('[data-s="next"]')).not.toHaveClass(/locked/, { timeout: 25000 });
  await p.locator('[data-s="next"]').click(); await expect(btn).toContainText("한글만");
  await p.locator('[data-s="small"]').click(); await expect(p.locator('.reader [data-s="play"]')).toBeVisible();
  await p.waitForTimeout(300); await p.screenshot({ path: `shots/bookmode/reader-${p.viewportSize()!.width}.png` });
});

test("자동 재생: 켜면 다 읽고 저절로 다음 화면으로, 멈춤을 누르면 안 넘어가요", async ({ page: p }) => {
  test.setTimeout(100_000);
  await open(p, "자동재생");
  const auto = p.locator('[data-s="auto"]'), w = p.viewportSize()!.width;
  await expect(auto).toContainText("자동 재생"); await expect(auto).toHaveAttribute("aria-pressed", "false"); // 처음에는 꺼져 있어요
  await p.locator('[data-s="langs"]').click(); await p.locator('[data-s="lang:ko"]').click(); // 한글만(짧게)
  const first = (await p.locator("#stext").textContent())!;
  await expect(play(p)).toHaveAttribute("aria-label", "다시 듣기", { timeout: 25000 });
  await p.waitForTimeout(2000); await expect(p.locator("#stext")).toHaveText(first); // 꺼져 있으면 그대로
  await auto.click(); await expect(auto).toHaveAttribute("aria-pressed", "true");
  await expect(p.locator("#stext")).not.toHaveText(first, { timeout: 4000 }); // 다 읽은 뒤 켜면 바로 다음
  const second = (await p.locator("#stext").textContent())!; await barFits(p);
  await p.screenshot({ path: `shots/bookmode/auto-${w}.png` });
  await expect(p.locator("#stext")).not.toHaveText(second, { timeout: 25000 }); // 만지지 않아도 또 다음
  await play(p).click(); const third = (await p.locator("#stext").textContent())!;
  await p.waitForTimeout(6000); await expect(p.locator("#stext")).toHaveText(third); // 멈춤이면 그대로
  await p.locator('[data-s="small"]').click(); await expect(p.locator(".reader .sauto[data-s=auto]")).toHaveAttribute("aria-pressed", "true");
  await p.waitForTimeout(300); await p.screenshot({ path: `shots/bookmode/reader-auto-${w}.png` });
});
