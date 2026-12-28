import { expect, test } from "@playwright/test";
import { enter, LOCAL, openBook, toMap, toQuiz, toTopics } from "./helpers";

test("🎙️ 책 밖은 모두 voice/st, 책을 펴면 voice/ko(책 목소리), 책을 덮으면 다시 voice/st 로 읽어요", async ({ page: p }) => {
  const got: string[] = [];
  p.on("request", (r) => { const m = r.url().match(/voice\/((?:st|ko|nuri)\/)?[0-9a-f]{8}\.mp3/); if (m) got.push(m[1] || "en/"); });
  await p.addInitScript(() => { localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-wa", "0"); });
  await p.goto(LOCAL); await enter(p, "목소리");
  await toTopics(p); await p.locator("[data-act=topic][data-arg=flower]").click();
  await p.locator('#tcm [data-tc^="open:"]').first().click(); await expect(p.locator("#tcm .tcrow")).toBeVisible();
  await expect.poll(() => got.filter((x) => x === "st/").length, { timeout: 10000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x === "ko/")).toEqual([]);
  // 탐험지도 이야기도 같은 목소리로 읽어요
  await p.goto(LOCAL); await expect(p.locator(".hero")).toBeVisible(); got.length = 0;
  await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; k.st.hold = false; P.rg = "1" + "0".repeat(35); P.pg = 1; k.render(); });
  await toMap(p); await p.locator('.reg[data-arg="0"]').click(); await p.locator("#regm [data-act=regGo]").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
  await expect.poll(() => got.filter((x) => x === "st/").length, { timeout: 15000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x === "ko/")).toEqual([]);
  // 놀이방도 같은 목소리예요
  await p.goto(LOCAL); await expect(p.locator(".hero")).toBeVisible(); got.length = 0;
  await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; Object.assign(P, { tk: 9, pg: 60, lo: 60 }); k.render(); });
  await p.locator(".rooms [data-act=games]").click(); await p.locator('[data-act=gstart][data-arg=memory]').first().click();
  await expect.poll(() => got.filter((x) => x === "st/").length, { timeout: 10000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x === "ko/")).toEqual([]);
  // 그림책에서는 책 목소리로만 읽어요
  await p.goto(LOCAL); await expect(p.locator(".hero")).toBeVisible(); got.length = 0;
  await p.locator("[data-act=stories]").first().click();
  await openBook(p, "sunmoon");
  await expect.poll(() => got.filter((x) => x === "ko/").length, { timeout: 15000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x === "st/")).toEqual([]);
});

test("🎙️ 책 질문을 맞혔을 때 칭찬도 책 목소리(voice/ko)로 나오고, 책을 덮고 캐릭터를 누르면 voice/st 예요", async ({ page: p }) => {
  const got: string[] = [];
  p.on("request", (r) => { const m = r.url().match(/voice\/((?:st|ko|nuri)\/)[0-9a-f]{8}\.mp3/); if (m) got.push(m[1]); });
  await p.addInitScript(() => { localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-wa", "0"); (window as any).__tts = []; const s = window.speechSynthesis; if (s) s.speak = (u: SpeechSynthesisUtterance) => { (window as any).__tts.push(u.text); setTimeout(() => u.onend?.(new Event("end") as any), 20); }; });
  await p.goto(LOCAL); await enter(p, "칭찬");
  await p.locator("[data-act=stories]").first().click(); await openBook(p, "race"); await toQuiz(p);
  await expect(p.locator(".squiz")).toBeVisible(); await expect.poll(() => got.length, { timeout: 15000 }).toBeGreaterThan(1); got.length = 0;
  await p.locator(".sopt", { hasText: "거북" }).click(); await expect(p.locator(".sopt.yes")).toBeVisible();
  await expect.poll(() => got.length, { timeout: 8000 }).toBeGreaterThan(0); expect(got.filter((x) => x !== "ko/")).toEqual([]);
  await p.locator('#storym [data-s="x"]').first().click(); await expect(p.locator("#storym .shelf")).toBeVisible();
  await p.locator('#storym [data-s="x"]').first().click(); await expect(p.locator("#storym")).toHaveCount(0);
  got.length = 0; await p.locator(".stage.alive").first().click();
  await expect.poll(() => got.length, { timeout: 8000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x !== "st/")).toEqual([]); expect(await p.evaluate(() => (window as any).__tts)).toEqual([]);
});
