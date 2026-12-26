import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, toLearn } from "./helpers";

test.setTimeout(60_000);

const kk = (p: Page, f: string) => p.evaluate(f);
const shot = async (p: Page, n: string, full = false) => process.env.SHOT ? (await p.waitForTimeout(1600), await p.screenshot({ path: `${process.env.SHOT}/${n}.png`, fullPage: full })) : null;

test("🔥 도전: 고르기 → 문제 → 결과 → 도전 스티커, 기본으로 돌아가기", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "도전이"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="m"]').first().click();
  await expect(p.locator(".lvmode button.on")).toContainText("기본");
  await shot(p, "h0");
  await p.locator('[data-act=lvMode][data-arg="m:1"]').click();
  await expect(p.locator(".lvmode button.on")).toContainText("도전"); await expect(p.locator(".hstk span")).toHaveCount(6);
  await shot(p, "h1");
  await p.locator('[data-act=lvGo][data-arg="m:1"]').click();
  await expect(p.locator(".lvchip .emo, .lvchip img").first()).toBeVisible();
  expect(await kk(p, "window.__kk.play.currentStage().lh")).toBe(true);
  await p.locator("[data-act=quit]").click(); await expect(p.locator("#lvm .lvmode button.on")).toContainText("도전"); // 그만하면 도전 고르기로
  await p.locator('[data-act=lvMode][data-arg="m:0"]').click(); await expect(p.locator(".lvmode button.on")).toContainText("기본");
  // 이제 코딩까지 모든 과목에 도전이 있어요
  await p.locator("#lvm .lvshut").click(); await p.locator('[data-act=lvpick][data-arg="c"]').first().click(); await expect(p.locator(".lvmode button")).toHaveCount(2);
});

const last = async (p: Page, s: string, sc: number, hard: boolean) => {
  await p.locator(`[data-act=lvGo][data-arg="${s}"]`).click(); await expect(p.locator(".lvchip")).toBeVisible();
  await p.evaluate(([v, h]) => { const S = (window as any).__kk.play.currentStage(); S.i = 10; S.pts = v; S.lock = true; if (!!S.lh !== h) throw new Error("난이도가 달라요"); (window as any).__kk.play.advance(); }, [sc, hard] as [number, boolean]);
  await expect(p.locator(".lvwin")).toBeVisible();
};
test("🔥 결과: 기본 90점이면 도전을 권하고, 도전 80점이면 도전 스티커와 큰 포인트", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "결과반"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="h"]').first().click();
  await last(p, "h:2", 100, false); await shot(p, "r0", true);
  await p.locator('[data-act=lvTry][data-arg="h:2:1"]').click(); await expect(p.locator(".lvchip")).toBeVisible();
  const pt = Number(await kk(p, "(()=>{const k=window.__kk.st;return k.P[k.me].pt})()"));
  await p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); if (!S.lh) throw new Error("도전이 아니에요"); S.i = 10; S.pts = 90; S.lock = true; (window as any).__kk.play.advance(); });
  await expect(p.locator(".lvwin")).toContainText("낱말 용사"); await shot(p, "r1", true);
  expect(Number(await kk(p, "(()=>{const k=window.__kk.st;return k.P[k.me].pt})()"))).toBeGreaterThan(pt + 70);
});

const seed = async (p: Page, t: string) => {
  await p.clock.install({ time: new Date(t) });
  await p.addInitScript(() => localStorage.setItem("kk-ev", "on"));
  await p.goto(LOCAL); await enter(p, "산타반");
};
test("🎄 이벤트: 모든 옷 · 스티커 · 놀이가 열렸다가 26일 0시에 그대로 돌아와요", async ({ page: p }) => {
  await seed(p, "2026-12-25T23:50:00+09:00");
  const rec = () => kk(p, "(()=>{const k=window.__kk.st,q=k.P[k.me];return JSON.stringify([q.own,q.eq,q.stk,q.tk,q.pt])})()");
  const before = await rec();
  await expect(p.locator(".evcard")).toBeVisible(); await shot(p, "x0");
  await p.locator('.evcard [data-arg="shop"]').click();
  await expect(p.locator(".evbar")).toBeVisible(); await expect(p.locator(".tag.lockt, .tag.price")).toHaveCount(0);
  await p.locator(".sstab").click(); await p.locator('[data-act=preview][data-arg="o_santa"]').click(); await p.locator('[data-act=wear]').click();
  await expect(p.locator('[data-arg="o_santa"].worn')).toHaveCount(1); await shot(p, "x1");
  await p.locator(".cats button", { hasText: "세트" }).click(); await p.locator(".setpv").first().click(); await p.locator("[data-act=wearSet]").click(); await expect(p.locator(".setcard.done")).not.toHaveCount(0);
  await kk(p, "window.__kk.st.msg=''"); 
  await p.evaluate(() => { const b = document.createElement("button"); b.dataset.act = "book"; b.id = "tb"; b.textContent = "b"; document.querySelector(".cats")!.append(b); }); await p.locator("#tb").click();
  await expect(p.locator(".card.book h2").first()).toContainText(/(\d+)\/\1/); await expect(p.locator(".hst.on")).toHaveCount(36); await shot(p, "x2", true);
  await p.locator("[data-act=home], [data-act=tab][data-arg=home]").first().click();
  await p.locator('.evcard [data-act="games"]').click(); await expect(p.locator(".gbtn")).toHaveCount(11); await expect(p.locator(".gbtn.off")).toHaveCount(0); await shot(p, "x3");
  for (const k of ["puzzle", "memory", "bubble"]) { if (k !== "puzzle") await p.locator('.evcard [data-act="games"]').click(); await p.locator(`[data-act=gstart][data-arg="${k}"]`).click(); await expect(p.locator(".gbtn")).toHaveCount(0); await p.locator("[data-act=gquit]").first().click(); }
  expect(await rec()).toBe(before);
  // 켜 둔 채로 자정이 지나요
  await p.locator("[data-act=home], [data-act=tab][data-arg=home]").first().click(); await expect(p.locator(".evcard")).toBeVisible();
  await p.clock.fastForward("11:00");
  await expect(p.locator(".evcard")).toHaveCount(0); await expect(p.locator("body")).toContainText("이벤트가 끝났어요");
  await shot(p, "x4"); expect(await rec()).toBe(before);
  await p.locator('.nav [data-arg="shop"], [data-act=tab][data-arg="shop"]').first().click(); await expect(p.locator(".tag.lockt").first()).toBeVisible();
});
