import { expect, test } from "@playwright/test";
import { enter, LOCAL, openBook, toMap, toTopics } from "./helpers";

test("✏️ 학습방과 탐험지도는 학습방 목소리(voice/st)로만 읽고, 그림책은 예전 목소리 그대로예요", async ({ page: p }) => {
  const got: string[] = [];
  p.on("request", (r) => { const m = r.url().match(/voice\/((?:st|ko|nuri)\/)?[0-9a-f]{8}\.mp3/); if (m) got.push(m[1] || "en/"); });
  await p.addInitScript(() => { localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-wa", "0"); });
  await p.goto(LOCAL); await enter(p, "목소리");
  await toTopics(p); await p.locator("[data-act=topic][data-arg=flower]").click();
  await p.locator('#tcm [data-tc^="open:"]').first().click(); await expect(p.locator("#tcm .tcrow")).toBeVisible();
  await expect.poll(() => got.filter((x) => x === "st/").length, { timeout: 10000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x === "ko/")).toEqual([]);
  // 탐험지도 이야기도 같은 목소리로 읽어요
  got.length = 0;
  await p.evaluate(() => { const k = (window as any).__kk; k.play.stop(); });
  await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; k.st.hold = false; P.rg = "1" + "0".repeat(35); P.pg = 1; k.render(); });
  await toMap(p); await p.locator('.reg[data-arg="0"]').click(); await p.locator("#regm [data-act=regGo]").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
  await expect.poll(() => got.filter((x) => x === "st/").length, { timeout: 15000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x === "ko/")).toEqual([]);
  // 그림책에서는 학습방 목소리를 쓰지 않아요
  await p.goto(LOCAL); await expect(p.locator(".hero")).toBeVisible(); got.length = 0;
  await p.locator("[data-act=stories]").first().click();
  await openBook(p, "sunmoon");
  await expect.poll(() => got.filter((x) => x === "ko/").length, { timeout: 15000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x === "st/")).toEqual([]);
});
