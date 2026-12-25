import { expect, test } from "@playwright/test";
import { closeStamp, enter, fakeSpeech, LOCAL, toQuiz } from "./helpers";

/** 📖 85단계: 표지는 한 번만 · 질문은 영어 목소리 → 한국어 · 읽는 동안 눈 쉬기 화면 없음 · 읽은 지 몇 분 */
test("읽던 책은 표지가 한 번만 나오고, 자동 재생 옆에 같은 모양으로 읽은 지 몇 분 지났는지 보여요", async ({ page: p }) => {
  await p.clock.install(); await p.goto(LOCAL); await enter(p, "표지한번"); await closeStamp(p);
  await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:cinderella"]').click(); await p.locator("#sresume .srfirst").click();
  const t = p.locator(".rdt b"); await expect(t).toHaveText("방금 시작");
  const same = () => p.evaluate(() => { const [a, b] = [...document.querySelectorAll(".sapair > *")].map((e) => { const h = e as HTMLElement, c = getComputedStyle(e); return [h.offsetWidth, h.offsetHeight, h.offsetTop, c.borderRadius, c.fontSize].join(); }); return a === b; });
  expect(await same()).toBe(true);
  await expect(p.locator('[data-s="auto"] + .rdt')).toBeVisible();
  const out = () => p.evaluate(() => { const b = document.querySelector(".bv-top")!, r = b.getBoundingClientRect(); return [...b.children].filter((e) => { const c = e.getBoundingClientRect(); return c.left < r.left - 1 || c.right > r.right + 1 || c.top < r.top - 1 || c.bottom > r.bottom + 1; }).length; });
  expect(await out()).toBe(0);
  await p.locator('[data-s="auto"]').click(); await expect(p.locator('[data-s="auto"]')).toHaveAttribute("aria-pressed", "true"); await expect(p.locator(".rdt")).toHaveCount(1);
  await p.locator('[data-s="auto"]').click(); await p.locator('#storym [data-s="next"]').click(); await p.clock.runFor(130_000); await expect(t).toHaveText("2분 지남");
  await p.locator('[data-s="small"]').click(); await expect(t).toHaveText("2분 지남"); expect(await same()).toBe(true);
  // ✕ 책 닫기 → 책 고르는 화면(작게 보기 · 크게 보기 모두)
  await p.locator('#storym [data-s="x"]').click(); await expect(p.locator(".shelf")).toBeVisible();
  await p.locator('[data-s="o:cinderella"]').click(); await expect(p.locator("#sresume .srgo")).toBeVisible();
  await p.locator("#sresume .srfirst").click(); await expect(p.locator("#sresume")).toHaveCount(0); await expect(p.locator("#stext")).toContainText("옛날 옛날에");
});
test("책을 읽는 동안에는 눈 쉬기도 쉬는 시간도 뜨지 않고, 책을 닫으면 알려요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "눈쉬기"); await closeStamp(p);
  const tick = () => p.evaluate(() => (window as any).__kk.study.tick());
  await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:cinderella"]').click(); await p.locator("#sresume .srfirst").click(); await expect(p.locator("#stext")).toBeVisible();
  await p.evaluate(() => (window as any).__kk.study.eyes()); await tick(); await expect(p.locator("#rest")).toHaveCount(0);
  await p.evaluate(() => (window as any).__kk.study.set(60)); await tick(); await expect(p.locator("#brk")).toHaveCount(0);
  await p.evaluate(() => (window as any).__kk.study.clear());
  await p.locator('#bigv [data-s="x"]').click(); await expect(p.locator(".shelf")).toBeVisible(); await expect(p.locator("#storym.big, #storym.rot, #bigv")).toHaveCount(0);
  await tick(); await expect(p.locator("#rest")).toBeVisible();
  // 알림이 책장 위에 떠요
  expect(await p.locator("#rest button").first().evaluate((b) => { const c = b.getBoundingClientRect(); return b.contains(document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2)); })).toBe(true);
  await p.locator("#rest").evaluate((e) => e.remove());
  await p.locator('#storym [data-s="x"]').click(); await expect(p.locator("#storym")).toHaveCount(0); // 책장의 ✕는 홈으로
});
test("영어 질문은 영어 목소리로, 한국어 뜻은 한국어 목소리로 읽어요", async ({ page: p }) => {
  test.setTimeout(90_000);
  await p.addInitScript(fakeSpeech);
  await p.goto(LOCAL + "?preview=on"); await enter(p, "질문"); await closeStamp(p);
  await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:pu"]').click(); await p.locator("#sresume .srfirst").click(); await expect(p.locator("#stext")).toBeVisible();
  await p.evaluate(() => { (window as any).__said.length = 0; }); await toQuiz(p); await toQuiz(p); // 화면이 80쪽보다 많은 책
  const q = () => p.evaluate(() => (window as any).__said.filter((x: any) => /^Where was the road|^푸언니 마을로 가는 길은/.test(x.text)).map((x: any) => [x.lang, x.text]));
  await expect.poll(q, { timeout: 15_000 }).toEqual([["en-US", "Where was the road?"], ["ko-KR", "푸언니 마을로 가는 길은 어디에 있었나요?"]]);
  await p.locator('[data-s="qread"]').click(); await expect.poll(async () => (await q()).length, { timeout: 15_000 }).toBe(4);
});

test("보기도 하나씩 읽어 줘요: 읽는 보기가 반짝이고, 고르면 읽기를 멈춰요", async ({ page: p }) => {
  test.setTimeout(90_000);
  await p.addInitScript(fakeSpeech);
  await p.goto(LOCAL + "?preview=on"); await enter(p, "보기"); await closeStamp(p);
  await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:cinderella"]').click(); await p.locator("#sresume .srfirst").click(); await expect(p.locator("#stext")).toBeVisible();
  await toQuiz(p); await p.evaluate(() => { (window as any).__said.length = 0; }); await p.locator('[data-s="qread"]').click();
  await expect(p.locator(".sopt.reading")).toHaveCount(1, { timeout: 15_000 });
  const names = (await p.locator(".sopts .sopt small, .sopts .sopt .qtx b").allTextContents()).map((x) => x.trim());
  const said = () => p.evaluate(() => (window as any).__said.map((x: any) => x.text));
  await expect.poll(async () => (await said()).slice(1), { timeout: 15_000 }).toEqual(names); // 화면에 놓인 차례대로
  await expect(p.locator(".sopt.reading")).toHaveCount(0);
  // 읽는 중에 고르면 나머지 보기는 읽지 않아요
  await p.evaluate(() => { (window as any).__said.length = 0; }); await p.locator('[data-s="qread"]').click(); await expect(p.locator(".sopt.c0.reading")).toHaveCount(1, { timeout: 15_000 });
  await p.locator(".sopt.c0").click(); await expect(p.locator(".sopt.reading")).toHaveCount(0); await p.waitForTimeout(1200);
  expect((await said()).filter((x: string) => names.slice(1).includes(x))).toEqual([]);
});
