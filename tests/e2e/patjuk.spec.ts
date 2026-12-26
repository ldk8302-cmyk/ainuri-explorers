import { test, expect } from "@playwright/test";
import { LOCAL, enter, openBook } from "./helpers";

/** 🍲 전래동화 「팥죽 할멈과 호랑이」: 누구나 보이는 책 · 18쪽 90화면 · 퀴즈 5개 · 휴대폰/태블릿 세로 · 가로에서 글이 그림을 가리지 않아요 */
for (const [nm, w, h] of [["휴대폰 세로", 390, 844], ["휴대폰 가로", 844, 390], ["태블릿 세로", 820, 1180], ["태블릿 가로", 1180, 820]] as const) {
  test(`🍲 팥죽 할멈과 호랑이 ${nm}: 표지부터 퀴즈까지, 글이 그림을 가리지 않아요`, async ({ page: p }) => {
    test.setTimeout(240_000); p.setDefaultTimeout(10000);
    const bad: string[] = []; p.on("response", (r) => { if (r.status() >= 400 && /art\//.test(r.url())) bad.push(r.url()); });
    const shot = (n: string) => (process.env.SHOTS ? p.screenshot({ path: `${process.env.SHOTS}/pj-${w}-${n}.png` }) : null);
    await p.setViewportSize({ width: w, height: h }); await p.goto(LOCAL); await enter(p, "명작");
    await p.locator("[data-act=stories]").first().click(); await shot("shelf");
    await p.locator('[data-s="o:patjuk"]').click(); await expect(p.locator("#sresume")).toBeVisible(); await p.waitForTimeout(500); await shot("cover");
    await p.locator('#storym [data-s="x"], #sresume [data-s="x"]').first().waitFor({ state: "attached" });
    await p.locator("#sresume .srfirst").click();
    const next = p.locator('#storym [data-s="next"]'), pics = new Set<string>();
    for (let i = 0; i < 90; i++) {
      const r = await p.evaluate(() => {
        const a = document.querySelector(".bv-art svg, .sart svg")!.getBoundingClientRect(), t = document.querySelector("#bvtext, #stextw") as HTMLElement, tr = t.getBoundingClientRect(), en = document.querySelector("#stextEn")!.getBoundingClientRect();
        return { cover: !(tr.right <= a.left + 1 || tr.left >= a.right - 1 || tr.bottom <= a.top + 1 || tr.top >= a.bottom - 1), fit: en.bottom <= tr.bottom + 1 || t.scrollHeight > t.clientHeight };
      });
      expect(r, `${nm} ${i}`).toEqual({ cover: false, fit: true });
      pics.add(await p.evaluate(() => document.querySelector(".bv-art svg image, .sart svg image")?.getAttribute("href") || ""));
      if ([0, 27, 68].includes(i)) { await p.waitForTimeout(500); await shot("p" + i); }
      await next.click();
    }
    expect(pics.size).toBe(36);
    let q = 0;
    for (const a of ["Red beans", "Red bean porridge", "The turtle", "The dog poop", "The wooden carrier"]) { await p.waitForTimeout(500); await shot("q" + ++q); await p.locator("#storym button", { hasText: a }).first().click(); await p.waitForTimeout(2600); }
    await expect(p.locator(".sdone")).toBeVisible({ timeout: 15000 }); await expect(p.locator(".sdone")).toContainText("5개를 한 번에");
    expect(bad).toEqual([]);
  });
}
