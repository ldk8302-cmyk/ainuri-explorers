import { expect, test, type Page } from "@playwright/test";
import { closeStamp, enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";
import { play, tap } from "./questPlayer";

/** 🎁 91단계: 놀이 상자 — 이야기에서 만난 장난감을 모아 언제든 다시 놀아요 */
const TOYS = "find mix match sort trail jump band light pairs maze clock stars off place chain memo pay code scale clue tens test shadow talk share dial jig".split(" ");
const ready = async (p: Page, nm: string, rg: string) => {
  await p.goto(LOCAL); await enter(p, nm); await closeStamp(p);
  await p.evaluate((rg) => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = rg; P.pg = 0; k.render(); }, rg);
  await toMap(p); await p.locator(".tbgo").first().click(); await expect(p.locator(".tbox")).toBeVisible();
};
/** 한 판을 처음부터 끝까지 진짜로 해요 */
async function round(p: Page) {
  await expect(p.locator(".quest .qstage")).toBeVisible();
  for (let k = 0; k < 6; k++) {
    if (!(await p.evaluate(() => !!(window as any).__kk.quest()))) break;
    const s = await p.evaluate(() => { const x = (window as any).__kk.quest(); return { at: x.i, ...JSON.parse(JSON.stringify(x.list[x.i])) }; });
    await noHorizontalOverflow(p); await expect(p.locator(".quest .qnone")).toHaveCount(0);
    if (s.part === 2) await play(p, s); else await tap(p, "next");
    await p.waitForFunction((i) => { const x = (window as any).__kk.quest(); return !x || x.i > i; }, s.at, { timeout: 16_000 });
  }
  await expect(p.locator(".tbend .cong")).toBeVisible({ timeout: 8000 });
}
test("이야기를 끝낸 만큼만 장난감이 있고, 잠긴 장난감은 어디에서 만나는지 알려 줘요", async ({ page: p }) => {
  await ready(p, "선반하나", "4400"); await expect(p.locator(".tby")).toHaveCount(TOYS.length);
  const n = await p.locator(".tby:not(.lock)").count(); expect(n).toBeGreaterThan(0); expect(n).toBeLessThan(TOYS.length);
  await noHorizontalOverflow(p); await p.locator(".tby.lock").first().click(); await expect(p.locator("#tbm")).toHaveCount(0); await expect(p.locator(".tbox")).toBeVisible();
});
test("별은 가장 좋은 기록으로 남고 세 단계를 모두 별 셋으로 하면 황금 장난감이 돼요", async ({ page: p }) => {
  test.setTimeout(120_000); await ready(p, "선반황금", "4".repeat(36)); await expect(p.locator(".tby.lock")).toHaveCount(0);
  for (const l of [0, 1, 2]) { await p.locator('.tby[data-arg="tens"]').click(); await p.locator(`#tbm [data-arg="tens:${l}"]`).click(); await round(p); await expect(p.locator(".tbend .stars .on")).toHaveCount(3); if (l === 2) await expect(p.locator(".tbwin.gold")).toBeVisible(); await p.locator(".tbend [data-act=toys]").click(); }
  await expect(p.locator('.tby.gold[data-arg="tens"]')).toBeVisible();
  await p.reload(); await p.waitForFunction(() => !!(window as any).__kk?.st?.me); await toMap(p); await p.locator(".tbgo").first().click(); await expect(p.locator('.tby.gold[data-arg="tens"]')).toBeVisible();
});
for (let c = 0; c < TOYS.length; c += 3) test(`장난감 놀이(${TOYS.slice(c, c + 3).join(" · ")}): 쉬움 · 어려움을 끝까지 할 수 있어요`, async ({ page: p }) => {
  test.setTimeout(300_000); const lost: string[] = []; p.on("response", (x) => { if (/art\//.test(x.url()) && x.status() >= 400) lost.push(x.url()); });
  await ready(p, "놀이" + "가나다라마바사아자"[c / 3], "4".repeat(36));
  for (const id of TOYS.slice(c, c + 3)) for (const l of [0, 2]) { await p.locator(`.tby[data-arg="${id}"]`).click(); await p.locator(`#tbm [data-arg="${id}:${l}"]`).click(); await round(p); await p.locator(".tbend [data-act=toys]").click(); await expect(p.locator(".tbox")).toBeVisible(); }
  expect(lost).toEqual([]);
});
