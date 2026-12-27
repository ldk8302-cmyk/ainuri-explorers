import { expect, test } from "@playwright/test";
import { enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";

test("🏝️ 탐험 지도: 섬 그림을 좌우로 넘기면 이름과 여섯 장소가 바뀌고, 출발 단추는 그림 바로 아래에 있어요", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "섬구경");
  await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].pg = 24; k.render(); });
  await toMap(p);
  await expect(p.locator(".chname")).toContainText("나침반 섬"); await expect(p.locator(".chp.on .isme svg")).toBeVisible();
  const mid = () => p.evaluate(() => { const r = document.getElementById("isrow")!.getBoundingClientRect(), c = document.querySelector(".chp.on")!.getBoundingClientRect(); return Math.abs(c.left + c.width / 2 - r.left - r.width / 2); });
  expect(await mid()).toBeLessThan(3);
  const pic = (await p.locator(".isles").boundingBox())!, go = (await p.locator("[data-act=adventure]").boundingBox())!, first = (await p.locator(".map .reg").first().boundingBox())!;
  expect(go.y).toBeGreaterThan(pic.y + pic.height - 5); expect(go.y - pic.y - pic.height).toBeLessThan(50); expect(first.y).toBeGreaterThan(go.y + go.height - 5);
  // 손으로 밀기(스크롤) → 다음 섬
  await p.evaluate(() => { const r = document.getElementById("isrow")!; r.scrollBy({ left: (r.children[1] as HTMLElement).offsetLeft - (r.children[0] as HTMLElement).offsetLeft }); });
  await expect(p.locator(".chname")).toContainText("수정 섬"); await expect(p.locator(".map .reg b").first()).toHaveText("별빛 하늘");
  await p.locator(".isar.r").click(); await expect(p.locator(".chname")).toContainText("배낭 섬"); await expect(p.locator(".chp.on.lock .islk")).toBeVisible(); await expect(p.locator(".chlock")).toBeVisible();
  await expect.poll(mid).toBeLessThan(3); await expect(p.locator(".chname")).toContainText("배낭 섬");
  await p.screenshot({ path: `shots/isles-${ti.project.name}.png` });
  for (let i = 0; i < 2; i++) await p.locator(".isar.r").click();
  await expect(p.locator(".chname")).toContainText("별빛 섬"); await expect(p.locator(".isar.r")).toBeDisabled();
  await noHorizontalOverflow(p);
});
