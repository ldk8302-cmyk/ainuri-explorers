import { test, expect } from "@playwright/test";
import { LOCAL, enter, pickBook } from "./helpers";

/** 📚 책장: 방을 먼저 골라요 · 새로 나온 책이 앞 · 표지가 먼저 · 책이 다 펼쳐진 뒤에 읽기 시작 */
for (const [nm, w, h] of [["휴대폰 세로", 390, 844], ["작은 휴대폰", 320, 640], ["휴대폰 가로", 844, 390], ["태블릿 세로", 820, 1180]] as const) {
  test(`📚 책장 ${nm}: 방 고르기 · 새 책이 앞 · 표지 먼저 · 첫 문장부터`, async ({ page: p }) => {
    test.setTimeout(60_000); p.setDefaultTimeout(8000);
    await p.setViewportSize({ width: w, height: h });
    await p.goto(LOCAL + "?preview=on"); await enter(p, "책장");
    await p.locator("[data-act=stories]").first().click();
    // 🏘️ 첫 화면은 방 고르기: 방 이름 · 책 수가 보이고, 옆으로 넘치지 않아요
    await expect(p.locator("#storym .srm")).toHaveCount(4);
    const flat = () => p.evaluate(() => { const m = document.getElementById("storym")!; return m.scrollWidth <= m.clientWidth && [...m.querySelectorAll<HTMLElement>(".srm")].every((e) => e.scrollWidth <= e.clientWidth + 1); });
    expect(await flat()).toBe(true);
    const want: Record<string, string[]> = { pu: ["o:pu", "o:pu2", "o:pu3"], blue: ["o:ballet", "o:dino", "o:ocean", "o:santa", "o:jungle"] };
    for (const r of ["blue", "world", "korea", "pu"]) {
      await p.locator(`[data-s="t:${r}"]`).click();
      await expect(p.locator(".sbook").first()).toBeVisible();
      const ks = await p.locator(".shelfg .sbook").evaluateAll((l) => l.map((b) => (b as HTMLElement).dataset.s));
      if (want[r]) expect(ks).toEqual(want[r]); else expect(ks.length).toBeGreaterThan(8);
      // 제목이 책 밖으로 넘치지 않고, 책장이 옆으로 넘치지 않아요
      const bad = await p.evaluate(() => {
        const out = [...document.querySelectorAll<HTMLElement>(".sbook .bkt")].filter((t) => t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1).map((t) => t.textContent);
        const m = document.getElementById("storym")!; if (m.scrollWidth > m.clientWidth) out.push("옆으로 넘침"); return out;
      });
      expect(bad, r).toEqual([]);
      if (r !== "pu") { await p.locator('[data-s="rooms"]').click(); await expect(p.locator("#storym .srm")).toHaveCount(4); }
    }
    // 책을 누르면 큰 표지가 먼저 나와요(아직 읽지 않아요) · 버튼이 화면 안에 다 보여요
    await pickBook(p, "pu");
    await expect(p.locator(".srcov .bkt")).toContainText("Pu Unni"); await expect(p.locator("#stext")).toHaveCount(0);
    await p.waitForTimeout(450);
    await expect(p.locator(".srfirst")).toBeInViewport({ ratio: 1 }); await expect(p.locator(".srcov .bk")).toBeInViewport({ ratio: 1 });
    // 읽기 시작: 첫 쪽이 보이고 1초 넘게 지난 뒤에 첫 낱말이 빛나요
    await p.evaluate(() => {
      const W = window as any, t = setInterval(() => {
        if (!W.__see && document.querySelector("#stext")) W.__see = performance.now();
        if (document.querySelector("#stext .rw.on, #stext .rw.rd")) { W.__read = performance.now(); clearInterval(t); }
      }, 20);
    });
    await p.locator(".srfirst").click();
    await expect.poll(() => p.evaluate(() => (window as any).__read || 0)).toBeGreaterThan(0);
    expect(await p.evaluate(() => (window as any).__read - (window as any).__see)).toBeGreaterThan(1000);
    // ✕ 책 닫기는 그 방의 책장으로, 거기서 ◀ 책방은 방 고르기로, ✕는 홈으로
    if (await p.locator('#storym [data-s="small"]').count()) await p.locator('#storym [data-s="small"]').click();
    await p.locator('#storym [data-s="x"]').first().click(); await expect(p.locator('.in-pu [data-s="o:pu"]')).toBeVisible();
    await p.locator('[data-s="rooms"]').click(); await expect(p.locator("#storym .srm")).toHaveCount(4);
    await p.locator('#storym [data-s="x"]').click(); await expect(p.locator("#storym")).toHaveCount(0);
  });
}
