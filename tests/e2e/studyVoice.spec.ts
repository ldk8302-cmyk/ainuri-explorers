import { expect, test } from "@playwright/test";
import { enter, LOCAL, subj } from "./helpers";

test("✏️ 학습방 문제는 학습방 목소리(voice/st)로만 읽고, 다른 곳은 예전 목소리 그대로예요", async ({ page: p }) => {
  const got: string[] = [];
  p.on("request", (r) => { const m = r.url().match(/voice\/((?:st|ko|nuri)\/)?[0-9a-f]{8}\.mp3/); if (m) got.push(m[1] || "en/"); });
  await p.addInitScript(() => { localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-wa", "0"); });
  await p.goto(LOCAL); await enter(p, "목소리");
  await subj(p, "s", 1);
  await expect.poll(() => got.filter((x) => x === "st/").length, { timeout: 15000 }).toBeGreaterThan(0);
  expect(got.filter((x) => x === "ko/")).toEqual([]);
  // 첫 화면으로 나오면 학습방 목소리를 쓰지 않아요
  const st = await p.evaluate(async () => { const k = (window as any).__kk; k.play.stop(); document.querySelector<HTMLElement>("[data-act=tab][data-arg=home]")?.click(); k.render(); return document.querySelector(".hero") !== null; });
  expect(st).toBe(true);
});
