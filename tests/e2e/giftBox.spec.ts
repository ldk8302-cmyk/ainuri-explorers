import { expect, test, type Page } from "@playwright/test";
import { closeStamp, enter, LOCAL } from "./helpers";
/** 🎁 점수판 + 선물 상자: 보이는 선물 = 진짜로 늘어난 것 */
const me = (p: Page) => p.evaluate(() => { const k = (window as any).__kk, x = k.st.P[k.st.me]; return JSON.parse(JSON.stringify({ pt: x.pt, xp: x.xp, stk: x.stk, own: x.own })); });
const done = (p: Page, ri: number, ep: number, pts: number) => p.evaluate(([ri, ep, pts]) => { const k = (window as any).__kk; k.play.start("x", true, undefined, ri); const s = k.play.currentStage(); s.pts = pts; k.play.finishQuest(s, ep); }, [ri, ep, pts]);

test("이야기 끝: 점수와 선물 상자가 한 화면에, 누르면 받은 것이 그대로 나와요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "선물이"); await closeStamp(p);
  await p.evaluate(() => { const k = (window as any).__kk, x = k.st.P[k.st.me]; x.rg = "4".repeat(19) + "0".repeat(17); x.pg = 76; });
  const a = await me(p); await done(p, 19, 0, 100);
  await expect(p.locator(".result .score")).toBeVisible(); await expect(p.locator(".rnote")).toContainText("동전 이름을 다 알아요");
  const n = Number(await p.locator(".gbx i").textContent());
  for (const s of [".rgift", ".rstage", ".racts"]) { const r = (await p.locator(s).boundingBox())!, v = p.viewportSize()!; expect(r.y).toBeGreaterThanOrEqual(0); expect(r.y + r.height).toBeLessThanOrEqual(v.height); }
  await p.locator(".gbx img").click(); // 선물 그림을 눌러도 열려요
  await expect(p.locator(".gc")).toHaveCount(n);
  const b = await me(p), txt = await p.locator(".gcs").innerText();
  expect(txt).toContain(`+${b.pt - a.pt}P`); expect(txt).toContain(`+${b.xp - a.xp} XP`); expect(txt).toContain("동전 내기");
  await expect(p.locator(".gc.g-stk")).toHaveCount(b.stk.length - a.stk.length);
  await expect(p.locator(".gc.g-own")).toHaveCount(b.own.length - a.own.length); expect(b.own.length).toBeGreaterThan(a.own.length); // 기다리던 도전 선물도 함께
  await p.waitForTimeout(400 + n * 320 + 600); await p.locator(".gok").click(); await expect(p.locator("#rsheet")).toBeHidden();
  await expect(p.locator(".rgift .rwd.pt")).toBeVisible();
  // 다시 열어 봐도 또 받지는 않아요
  await p.locator(".rgift").click(); await expect(p.locator(".gc")).toHaveCount(n); expect(await me(p)).toEqual(b);
});
test("동전 문제는 진짜 동전 사진으로 나와요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "동전이"); await closeStamp(p);
  await p.evaluate(() => { const k = (window as any).__kk, x = k.st.P[k.st.me]; x.rg = "4".repeat(19) + "0".repeat(17); x.pg = 76; const b = document.createElement("button"); b.dataset.act = "questGo"; b.dataset.arg = "19:0"; document.querySelector("#app")!.append(b); b.click(); });
  await p.locator(".quest .qnext").click();
  const c = p.locator(".qopts .mny.coin"); await expect(c.first()).toBeVisible();
  expect(await c.evaluateAll((L) => L.every((x) => (x as HTMLImageElement).src.includes("art/money/") && (x as HTMLImageElement).naturalWidth > 0))).toBe(true);
  const w = async (v: number) => (await p.locator(`.qopts .mny.v${v}`).first().boundingBox())!.width;
  expect(await w(500)).toBeGreaterThan(await w(100)); expect(await w(100)).toBeGreaterThan(await w(50));
});
