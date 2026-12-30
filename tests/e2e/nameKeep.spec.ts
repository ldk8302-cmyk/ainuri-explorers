import { test, expect, type Page } from "@playwright/test";
import { SERVER } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

/** ✏️ 이름을 쓰는 동안 반 기록이 도착해도 쓰던 글자 · 조합 중인 한글 · 키보드가 그대로예요 */
async function open(p: Page, saved: boolean) {
  const gas = makeGas("우리반"); let go = () => { /* */ }, sent = 0; const gate = new Promise<void>((r) => { go = r; });
  await p.route("https://mock.sheet.test/**", async (route) => {
    const req = route.request(); if (req.method() !== "GET") { gas.post(req.postData() || ""); return route.fulfill({ status: 200, body: "{}" }); }
    await gate; // 느린 인터넷: 이름을 쓰는 중에 도착해요
    const u = new URL(req.url()), all: any = {}; u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") all[k] = v; });
    await route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(gas.get(u.searchParams.get("k") || "", all)) }); sent++;
  });
  if (saved) await p.addInitScript(() => localStorage.setItem("kk-code", "우리반"));
  await p.goto(SERVER);
  if (!saved) { await p.locator("#cc").fill("우리반"); await p.locator("[data-act=setCode]").click(); }
  await expect(p.locator("#nm")).toBeVisible();
  return async () => { go(); await expect.poll(() => sent).toBeGreaterThan(0); await p.waitForTimeout(500); };
}
for (const saved of [false, true]) test(`이름을 쓰는 중에 반 기록이 와도 이어서 써요(${saved ? "전에 들어온 반" : "처음 들어온 반"})`, async ({ page: p }) => {
  const arrive = await open(p, saved), nm = p.locator("#nm"); await nm.click();
  await p.keyboard.insertText("지"); await arrive();
  await expect(nm).toBeFocused(); await p.keyboard.insertText("아"); await expect(nm).toHaveValue("지아");
  await p.locator("[data-act=gender][data-arg=f]").click(); await expect(nm).toHaveValue("지아");
  await p.locator("[data-act=enter]").click(); await expect(p.locator("#pwv, .hero").first()).toBeVisible();
});
test("한글을 조합하는 중(하 → 한)에 반 기록이 와도 끊기지 않아요", async ({ page: p, context }) => {
  const arrive = await open(p, true), nm = p.locator("#nm"), ime = await context.newCDPSession(p); await nm.click();
  await ime.send("Input.imeSetComposition", { text: "하", selectionStart: 1, selectionEnd: 1 }); await expect(nm).toHaveValue("하");
  await arrive(); await expect(nm).toHaveValue("하");
  await ime.send("Input.imeSetComposition", { text: "한", selectionStart: 1, selectionEnd: 1 }); await ime.send("Input.insertText", { text: "한" });
  await expect(nm).toHaveValue("한"); await expect(nm).toBeFocused();
});
test("반 코드가 틀렸으면 이름을 쓰는 중이어도 다시 반 고르기로 돌아가요", async ({ page: p }) => {
  await p.route("https://mock.sheet.test/**", async (route) => { await new Promise((r) => setTimeout(r, 1500)); await route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(makeGas("우리반").get("틀린반", {})) }); });
  await p.goto(SERVER); await p.locator("#cc").fill("틀린반"); await p.locator("[data-act=setCode]").click();
  await p.locator("#nm").click(); await expect(p.locator("#cc")).toBeVisible({ timeout: 8000 });
});
