import { test, expect } from "@playwright/test";
import { LOCAL, enter, openBook, toRoom } from "./helpers";

/** 🟢 「푸동이와 초록 단추」(파랑새반 8권): 장 제목 · 퀴즈 5개 · 끝 · 오늘의 영어 · 어른 안내, 휴대폰 · 태블릿에서 글이 잘리지 않아요 */
const N = 142;
const open = async (p: import("@playwright/test").Page) => {
  await p.goto(LOCAL + "?preview=on"); await enter(p, "단추");
  await p.locator("[data-act=stories]").first().click();
  await openBook(p, "pu3");
};
test("🟢 파랑새반 코드가 아니면 푸언니 방이 없어요 · 미리 보기에서는 1 · 2 · 3권 차례로", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "단추");
  await p.locator("[data-act=stories]").first().click();
  await expect(p.locator("#storym .shelfh")).toHaveText([/세계 명작/, /전래동화/]);
  await expect(p.locator('#storym [data-ks~="pu3"]')).toHaveCount(0);
  await p.goto(LOCAL + "?preview=on"); await p.locator("[data-act=stories]").first().click();
  await toRoom(p, "pu3");
  await expect(p.locator(".in-pu .sbook .bkvol")).toHaveText(["푸언니 1권", "푸언니 2권", "푸언니 3권"]);
});
test("🟢 초록 단추: 장 제목 · 퀴즈 · 끝 · 오늘의 영어", async ({ page: p }) => {
  test.setTimeout(240_000); p.setDefaultTimeout(10000);
  await open(p);
  const next = p.locator('#storym [data-s="next"]'), chap: string[] = [];
  for (let i = 0; i < N; i++) {
    const c = p.locator("#storym .pchap:not(.pgfx .pchap)"); // 책장이 넘어가는 동안 남는 앞 화면(.pgfx)은 빼요
    if (await c.count()) chap.push(`${i} ${(await c.first().innerText()).trim()}`);
    await next.click();
  }
  expect(chap).toEqual(["0 1장 · 이따가, 푸언니", "32 2장 · 추억의 길", "73 3장 · 푸동아, 나는 푸언니야", "105 4장 · 언니, 푸동이가 왔어"]);
  for (const a of ["On a bench", "A tear", "Pu Unni’s dress", "Chaebin", "They went down the slide."]) {
    await p.locator("#storym button", { hasText: a }).first().click(); await p.waitForTimeout(2600);
  }
  await expect(p.locator(".sdone")).toBeVisible({ timeout: 15000 });
  await expect(p.locator(".sdone")).toContainText("5개를 한 번에");
  await expect(p.locator(".sdone .pend")).toContainText("어쩌면 또 다른 시작");
  await expect(p.locator(".dadultS")).toContainText("태명");
  await p.locator('[data-s="deng"]').click();
  await expect(p.locator(".pEng .sen")).toHaveText("Pu-dong and the Green Button");
  await expect(p.locator(".pEng .dwords > *")).toHaveCount(12);
  await expect(p.locator(".pEng button.den")).toHaveCount(12 + 4);
  await p.locator('.pEng [data-s="dback"]').first().click();
  await expect(p.locator(".sdone")).toBeVisible();
});
for (const [nm, w, h] of [["휴대폰 세로", 390, 844], ["휴대폰 가로", 844, 390], ["태블릿 세로", 820, 1180], ["태블릿 가로", 1180, 820]] as const) {
  test(`🟢 ${nm}: 글이 그림을 가리지 않고, 넘치면 글 칸만 내려 봐요`, async ({ page: p }) => {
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
