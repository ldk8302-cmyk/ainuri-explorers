import { expect, test } from "@playwright/test";
import { enter, goHome, LOCAL, playStage, openTeacher, openSettings } from "./helpers";

/** speechSynthesis를 가짜로 바꿔서 읽어 준 말·톤을 기록해요 */
const fakeSpeech = () => {
  const log: any[] = [];
  (window as any).__said = log;
  class U { text: string; lang = ""; rate = 1; pitch = 1; volume = 1; voice: any = null; onend: any; onerror: any; constructor(t: string) { this.text = t; } }
  Object.defineProperty(window, "SpeechSynthesisUtterance", { value: U, configurable: true, writable: true });
  const voices = [
    { name: "Korean Male InJoon", lang: "ko-KR" }, { name: "Google 한국의", lang: "ko-KR" },
    { name: "Fred", lang: "en-US" }, { name: "Samantha", lang: "en-US" }
  ];
  Object.defineProperty(window, "speechSynthesis", { configurable: true, value: {
    getVoices: () => voices, cancel() {}, addEventListener() {},
    speak(u: any) { log.push({ text: u.text, lang: u.lang, rate: u.rate, pitch: u.pitch, voice: u.voice?.name }); setTimeout(() => u.onend?.(), 50); }
  } });
};

test.describe("1단계: 놀이터·소리·선생님", () => {
  test("놀이터 캐릭터: 말풍선이 바뀌고, 누르면 반응·대사를 읽어 줘요", async ({ page: p }) => {
    await p.addInitScript(fakeSpeech);
    await p.goto(LOCAL);
    await enter(p, "하준");
    const bub = p.locator("#sbub");
    await expect(bub).toHaveText("안녕?");
    await expect(p.locator(".stage.alive")).toHaveClass(/wave/, { timeout: 3000 });
    await expect(bub).not.toHaveText("안녕?", { timeout: 9000 });
    const before = await bub.textContent();
    await p.locator(".stage.alive").click();
    await expect(p.locator(".stage.alive")).toHaveClass(/jump|wave/);
    await expect(bub).not.toHaveText(before || "");
    const said = await p.evaluate(() => (window as any).__said.at(-1));
    expect(said.text).toBe(await bub.textContent());
    // 선생님 이름
    await expect(p.locator(".npc").nth(0)).toContainText("소미 선생님");
    await expect(p.locator(".npc").nth(1)).toContainText("향경 선생님");
    await expect(p.locator("body")).not.toContainText("이소미");
    await expect(p.locator("body")).not.toContainText("김향경");
  });

  test("읽어 주는 목소리: 자연스러운 톤·여성 음성 우선·빠르기·톤·목소리 고르기", async ({ page: p }) => {
    await p.addInitScript(fakeSpeech);
    await p.goto(LOCAL);
    await enter(p, "서아", "f");
    await p.locator("[data-act=start][data-arg=e]").click();
    await expect(p.locator(".play")).toBeVisible();
    await expect.poll(() => p.evaluate(() => (window as any).__said.length)).toBeGreaterThan(0);
    const first = await p.evaluate(() => (window as any).__said.at(-1));
    // 기본은 자연스러운 톤(목소리를 억지로 높이지 않아요)
    expect(first.pitch).toBeGreaterThanOrEqual(0.95);
    expect(first.pitch).toBeLessThanOrEqual(1.15);
    expect(first.rate).toBeGreaterThanOrEqual(0.9);
    expect(["Google 한국의", "Samantha"]).toContain(first.voice);
    await p.locator("[data-act=quit]").click();
    // 선생님 화면에서 빠르기 '빠르게'
    await openTeacher(p);
    await p.locator("[data-act=vspeed][data-arg='2']").click();
    const fast = await p.evaluate(() => (window as any).__said.at(-1));
    expect(fast.lang).toBe("ko-KR");
    expect(fast.voice).toBe("Google 한국의");
    expect(fast.rate).toBeGreaterThanOrEqual(1.14);
    // 톤 '밝게'
    await p.locator("[data-act=vtone][data-arg='1']").click();
    expect((await p.evaluate(() => (window as any).__said.at(-1))).pitch).toBeGreaterThanOrEqual(1.25);
    // 목소리 직접 고르기
    const sel = p.locator("select[data-vlang=ko]");
    await expect(sel.locator("option")).toHaveCount(3); // 자동 + 2개
    await sel.selectOption("Korean Male InJoon");
    expect((await p.evaluate(() => (window as any).__said.at(-1))).voice).toBe("Korean Male InJoon");
    await p.reload();
    await openTeacher(p);
    await expect(p.locator("[data-act=vspeed][data-arg='2']")).toHaveClass(/on/);
    await expect(p.locator("[data-act=vtone][data-arg='1']")).toHaveClass(/on/);
    await expect(p.locator("select[data-vlang=ko]")).toHaveValue("Korean Male InJoon");
    await p.locator("[data-act=vtest]").click();
    expect((await p.evaluate(() => (window as any).__said.at(-1))).voice).toBe("Korean Male InJoon");
  });

  test("배경음악·효과음: 첫 터치 뒤 재생, 문제 풀 때 곡 바뀜, 끄기 설정 유지", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "도윤");
    const S = () => p.evaluate(() => (window as any).__kk.sound());
    await expect.poll(async () => (await S()).kind).toBe("home");
    await p.locator("[data-act=start][data-arg=m]").click();
    await expect.poll(async () => (await S()).kind).toBe("play");
    await playStage(p);
    await goHome(p);
    await expect.poll(async () => (await S()).kind).toBe("home");
    await openSettings(p);
    await p.locator("#acctm [data-act=bgm]").click();
    expect((await S()).playing).toBeNull();
    await expect(p.locator("#acctm .setb.off[data-act=bgm]")).toBeVisible();
    await p.locator("#acctm [data-act=acctX]").click();
    await p.reload();
    await p.locator(".stage.alive").click();
    const s = await S();
    expect(s.bgm).toBe(false);
    expect(s.playing).toBeNull();
  });

  test("AudioContext가 없는 브라우저에서도 멈추지 않아요", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true });
    await ctx.addInitScript(() => { (window as any).AudioContext = undefined; (window as any).webkitAudioContext = undefined; });
    const p = await ctx.newPage();
    const errors: string[] = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(LOCAL);
    await enter(p, "소리없음");
    await p.locator(".stage.alive").click();
    await p.locator("[data-act=start][data-arg=h]").click();
    await playStage(p, { wrong: 0.3 });
    await goHome(p);
    expect(errors).toEqual([]);
    await ctx.close();
  });
});
