import { test, expect } from "@playwright/test";
import { LOCAL, SERVER, enter, subj } from "./helpers";

test.beforeEach(({ page: p }) => p.addInitScript(() => { (window as any).__tapStart = true; }));
test("첫 화면: 누르면 반 고르기로 가요 · 글자와 버튼이 화면 안에 다 보여요", async ({ page: p }) => {
  await p.goto(SERVER); const s = p.locator("#tapgo"); await expect(s).toBeVisible(); await expect(s).toContainText("모험 시작하기"); await expect(s).not.toContainText("음악과 함께");
  const H = p.viewportSize()!; for (const q of [".stt", ".stsub", ".stnuri", ".stfeat", ".stbtn"]) { const b = (await p.locator(q).boundingBox())!; expect(b.x, q).toBeGreaterThanOrEqual(-3); expect(b.x + b.width, q).toBeLessThanOrEqual(H.width + 3); expect(b.y, q).toBeGreaterThanOrEqual(-3); expect(b.y + b.height, q).toBeLessThanOrEqual(H.height + 3); }
  expect(await p.locator("#tapgo img").evaluateAll((l) => Promise.all(l.map((e) => (e as HTMLImageElement).decode().then(() => 1))).then((x) => x.length))).toBeGreaterThan(4);
  await p.locator(".stbtn").click({ force: true }); await expect(s).toHaveCount(0); await expect(p.locator('[data-act=cvOpen]')).toBeVisible();
});
test("배경음악을 꺼 두어도 처음이면 나오고, 들어와 있으면 나오지 않아요", async ({ page: p }) => {
  await p.addInitScript(() => localStorage.setItem("kk-bgm", "0"));
  await p.goto(LOCAL); await p.locator("#tapgo").click(); await expect(p.locator("#tapgo")).toHaveCount(0); await enter(p, "별빛반");
  await p.reload(); await expect(p.locator(".hero")).toBeVisible(); await p.waitForTimeout(700); await expect(p.locator("#tapgo")).toHaveCount(0);
});
test("반 고르기: 밀리지 않고 가운데에 있고, 선생님이라는 말이 없어요", async ({ page: p }) => {
  await p.goto(SERVER); await p.locator("#tapgo").click(); await expect(p.locator("#tapgo")).toHaveCount(0);
  const b = (await p.locator(".cvcard").boundingBox())!, v = p.viewportSize()!; expect(b.y).toBeGreaterThan(120); expect(b.y + b.height).toBeLessThan(v.height);
  expect(await p.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(1);
  await expect(p.locator("#app")).not.toContainText("선생님"); await p.locator("[data-act=cvNew]").click(); await expect(p.locator("#app")).not.toContainText("선생님"); await expect(p.locator("#cvPin")).toBeVisible();
});
test("모든 화면: 첫 화면과 같은 하늘 · 통통 로고(홈 · 상점 · 지도 · 문제)", async ({ page: p }) => {
  await p.goto(LOCAL); await p.locator("#tapgo").click(); await enter(p, "하늘이", "f");
  await expect(p.locator("header.title")).toContainText("아이누리탐험대"); await expect(p.locator("#sky.home .homebg img")).toBeVisible();
  expect(await p.locator("#sky .homebg img").evaluate((e) => (e as HTMLImageElement).decode().then(() => 1))).toBe(1);
  expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  for (const v of ["shop", "book", "board", "home"]) { await p.locator(`.tabs [data-arg=${v}]`).click(); await expect(p.locator(`.v-${v}`)).toBeVisible(); await expect(p.locator("#sky .homebg img")).toBeVisible(); await expect(p.locator("header.title")).toContainText("아이누리탐험대"); }
  await p.locator(".gocard [data-arg=map]").click(); await expect(p.locator(".v-map")).toBeVisible(); await expect(p.locator("#sky .homebg img")).toBeVisible();
  await subj(p, "m"); await expect(p.locator(".card.play")).toBeVisible(); await expect(p.locator("#sky .homebg img")).toHaveCount(1); await expect(p.locator("#sky .homebg img")).toBeVisible();
});
