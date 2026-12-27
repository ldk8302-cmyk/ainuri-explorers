import { expect, test } from "@playwright/test";
import { enter, LOCAL, noHorizontalOverflow } from "./helpers";

test("📒 보물 스티커북: 첫 봉투 뜯기 → 모은 것만 크게 · 숨은 것은 그림자로 · 새 스티커 표시", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "스티커왕");
  await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].stk = []; localStorage.setItem("kk-stkg-" + k.st.me, "1"); k.render(); });
  await p.locator(".tabs [data-arg=book]").click();
  await expect(p.locator(".spack")).toBeVisible(); await expect(p.locator(".book .stk.on")).toHaveCount(0); await expect(p.locator(".shutl button")).toHaveCount(8);
  await p.locator(".spack").click(); await expect(p.locator(".stkpk .stk.on")).toHaveCount(3); await p.locator(".stkpk [data-act=stkX]").click();
  await expect(p.locator(".spack")).toHaveCount(0); await expect(p.locator(".book .stk.on")).toHaveCount(3); await expect(p.locator(".book .nwt")).toHaveCount(3);
  await p.locator(".book .stk.nw").first().click(); await expect(p.locator(".stkzoom")).toBeVisible(); await p.locator(".stkzoom button").click(); await expect(p.locator(".book .nwt")).toHaveCount(2);
  // 다른 화면에 있는 동안 새로 받으면 탭에 숫자
  await p.locator(".tabs [data-arg=home]").click();
  await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.stk = ["k1", "k2", "k5", "d1"]; k.render(); });
  await expect(p.locator(".tabs [data-arg=book]")).toContainText("1"); await p.locator(".tabs [data-arg=book]").click();
  await expect(p.locator(".sg-animal .stk.on")).toHaveCount(3); await expect(p.locator(".sg-animal .hid")).toContainText("7개 숨었어요");
  await p.locator(".sg-animal .hid").click(); await expect(p.locator(".stkpeek")).toContainText("누구일까요?"); await p.waitForTimeout(400); await p.screenshot({ path: `shots/stk-peek-${ti.project.name}.png` });
  await p.locator(".stkpeek [data-act=stkX]").click(); await noHorizontalOverflow(p);
});
