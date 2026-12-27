import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, toLearn, quizNow } from "./helpers";

test.setTimeout(90_000);
const fast = (p: Page) => p.addInitScript(() => {
  // 시험에서는 녹음을 바로 끝난 것으로 해요
  (HTMLMediaElement.prototype as any).play = function () { setTimeout(() => { this.onplaying?.(new Event("playing")); this.onended?.(new Event("ended")); this.dispatchEvent(new Event("ended")); }, 60); return Promise.resolve(); };
});
const words = (p: Page) => p.locator("#ratext .rw").allInnerTexts();

test("영어 단계 고르기: 다섯 단계 제목 · 기본과 도전", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "영어반"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="e"]').first().click();
  const t = await p.locator("#lvm .lvt").allInnerTexts();
  ["알파벳", "단어", "문장", "회화", "읽기"].forEach((x, i) => expect(t[i]).toContain(x));
  await p.locator('[data-act=lvMode][data-arg="e:1"]').click(); await expect(p.locator(".hstk span")).toHaveCount(6);
  await p.locator('[data-act=lvGo][data-arg="e:3"]').click(); await quizNow(p);
  await expect(p.locator(".lvchip")).toBeVisible();
  expect(await p.evaluate(() => (window as any).__kk.play.currentStage().lh)).toBe(true);
});

test("5단계 읽기: 영어 문장과 작은 한국어 뜻 → 다음, 열 개면 해냈어요 · 도전은 긴 문장", async ({ page: p }) => {
  await fast(p);
  await p.goto(LOCAL); await enter(p, "읽기반"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="e"]').first().click();
  await p.locator('[data-act=lvGo][data-arg="e:5"]').click(); await quizNow(p);
  await expect(p.locator("#readm h2")).toContainText("읽기");
  for (let i = 0; i < 10; i++) {
    const w = await words(p); expect(w.length).toBeGreaterThanOrEqual(3); expect(w.length).toBeLessThanOrEqual(7); expect(w.join(" ")).not.toMatch(/[가-힣]/);
    await expect(p.locator("#ratext .rako")).toHaveText(/[가-힣]/);
    await p.locator("#racheck").click();
    await expect(p.locator("#rask")).toContainText("맞게 읽었나요", { timeout: 20_000 });
    const nb = (await p.locator("#ranext").boundingBox())!; expect(nb.y + nb.height, w.join(" ")).toBeLessThanOrEqual(p.viewportSize()!.height);
    await p.locator("#ranext").click();
    if (i < 9) await expect.poll(async () => (await words(p)).join(" ")).not.toBe(w.join(" "));
  }
  await expect(p.locator("#readm")).toContainText("영어 문장 10개를 큰소리로 읽었어요");
  await expect(p.locator("#readm")).toContainText("오늘의 영어 읽기");
  await p.locator('[data-r="more"]').click(); await p.locator('[data-r="x"]').first().click();
  await expect(p.locator("#lvm h2")).toHaveText("영어");
  await p.locator('[data-act=lvMode][data-arg="e:1"]').click(); await p.locator('[data-act=lvGo][data-arg="e:5"]').click(); await quizNow(p);
  await expect.poll(async () => (await words(p)).length).toBeGreaterThanOrEqual(8); // 창이 열릴 때까지 기다려요
});

test("🔊 통째 녹음이 없는 말은 문장 녹음을 차례로 이어서 들려줘요 · 나가면 멈춰요", async ({ page: p }) => {
  await p.addInitScript(() => {
    localStorage.setItem("kk-vo", "1"); (window as any).__played = [];
    HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) { (window as any).__played.push(this.src); setTimeout(() => this.dispatchEvent(new Event("ended")), 200); return Promise.resolve(); };
  });
  await p.goto(LOCAL); await enter(p, "이어듣기"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="e"]').first().click(); await p.locator('[data-act=lvMode][data-arg="e:1"]').click(); await p.locator('[data-act=lvGo][data-arg="e:2"]').click(); await quizNow(p);
  await p.waitForTimeout(1500);
  await p.evaluate(() => { (window as any).__kk.demoLv("e", 2, "lv:ehmem", "", true); });
  await p.waitForTimeout(300); await p.evaluate(() => { (window as any).__played.length = 0; });
  await p.locator(".qhead .spk").click();
  await expect.poll(() => p.evaluate(() => new Set((window as any).__played.filter((x: string) => /voice/.test(x))).size), { timeout: 8000 }).toBe(4);
});
