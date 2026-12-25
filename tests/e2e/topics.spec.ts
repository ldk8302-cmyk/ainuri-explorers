import { test, expect } from "@playwright/test";
import { LOCAL, enter, toTopics, noHorizontalOverflow } from "./helpers";
const shot = (p: any, n: string) => p.screenshot({ path: `shots/topics/${n}.png` });

test.describe("🌈 주제: 사진 카드(위인 · 꽃 이름 · 유명한 곳)", () => {
  test("위인: 사진 → 한 일 → 퀴즈 3문제 → ⭐", async ({ page: p }, ti) => {
    await p.goto(LOCAL); await enter(p, "위인왕"); await toTopics(p);
    const s = ti.project.name === "w390";
    await noHorizontalOverflow(p); if (s) await shot(p, "1-주제");
    await p.locator("[data-act=topic][data-arg=great]").click();
    await expect(p.locator("#tcm .tcc")).toHaveCount(12); if (s) { await p.waitForTimeout(500); await shot(p, "2-위인목록"); }
    // 사진이 없는 옛 위인: 상상 그림 + 진짜 유물 사진
    await p.locator('[data-tc="open:sejong"]').click(); await expect(p.locator(".tccap")).toContainText("상상해서 그린"); await expect(p.locator(".tcobj")).toContainText("훈민정음");
    for (const e of await p.locator("#tcm .tcpic").all()) expect(await e.evaluate((x: HTMLImageElement) => { x.loading = "eager"; return x.decode().then(() => x.naturalWidth); })).toBeGreaterThan(400);
    await noHorizontalOverflow(p); if (s) await shot(p, "3-세종"); await p.locator('[data-tc="list"]').click();
    await p.locator('[data-tc="open:keller"]').click();
    await expect(p.locator(".tcdid li")).toHaveCount(4);
    expect(await p.locator("#tcm .tcpic.big").evaluate((e: HTMLImageElement) => e.decode().then(() => e.naturalWidth))).toBe(480);
    if (s) await shot(p, "3-위인");
    await p.locator('[data-tc="quiz"]').click();
    for (const a of ["설리번 선생님", "손바닥", "책을 쓰고 사람들을 도왔어요"]) {
      if (a === "손바닥") { await p.locator(".tcopts .opt", { hasText: "하늘" }).click(); await expect(p.locator(".tcopts .opt.wrong")).toHaveCount(1); if (s) await shot(p, "4-위인퀴즈"); }
      await p.locator(".tcopts .opt", { hasText: a }).click();
      await expect(p.locator(".tcopts .opt.right")).toHaveCount(1);
      await p.locator('[data-tc="next"]').click();
    }
    await expect(p.locator("#tcm h2")).toContainText("이야기 끝");
    await p.locator('[data-tc="list"]').click(); await expect(p.locator(".tcstar")).toHaveCount(1);
    await p.locator('#tcm [data-tc="go"]').click(); await expect(p.locator("#tcm")).toHaveCount(0);
    await expect(p.locator(".psubj")).toContainText("위인");
  });
  for (const [g, n, first, types] of [["flower", 24, "mugung", ["t:fname", "t:fpick", "t:flook", "t:ftile", "t:fmatch"]], ["spot", 24, "gbg", ["t:pname", "t:pwhere", "t:ptell", "t:ppick", "t:pmatch", "t:psort"]], ["great", 12, "yu", ["t:gface", "t:gwho", "t:gdo", "t:gask", "t:gmatch"]]] as const) {
    test(`${g}: 사진첩 → 크게 보기 → 문제 종류마다 화면이 잘 보여요`, async ({ page: p }, ti) => {
      await p.goto(LOCAL); await enter(p, "사진왕"); await toTopics(p);
      const s = ti.project.name === "w390";
      await p.locator(`[data-act=topic][data-arg=${g}]`).click();
      await expect(p.locator("#tcm .tcc")).toHaveCount(n);
      if (s) { await p.waitForTimeout(600); await shot(p, `5-${g}-목록`); }
      await p.locator(`[data-tc="open:${first}"]`).click(); await expect(p.locator("#tcm .tcpic.big")).toBeVisible();
      if (s) await shot(p, `6-${g}-카드`);
      await p.locator('[data-tc="list"]').click(); await p.locator('#tcm [data-tc="go"]').click();
      await expect(p.locator(".psubj")).toBeVisible();
      for (const t of types) {
        expect(await p.evaluate(([k, t]) => (window as any).__kk.demoTheme(k, t), [g, t]), t).toBe(true);
        await expect(p.locator(".card.play")).toBeVisible(); await noHorizontalOverflow(p);
        if (s) { await p.waitForTimeout(400); await shot(p, `7-${t.slice(2)}`); }
      }
    });
  }
});
