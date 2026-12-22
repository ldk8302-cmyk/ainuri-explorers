import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

/** 28단계(갤럭시 S25 등 안드로이드): 그림책 읽기가 중간에 멈추지 않아요 */
const rec = (p: Page) => p.addInitScript(() => {
  localStorage.setItem("kk-vo", "1");
  const w = window as any; w.__played = []; w.__auds = new Set();
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) { w.__played.push(this.src); w.__auds.add(this); w.__au = this; return play.call(this); };
  // 기기 목소리는 쓰지 않아요(쓰면 실패): 모든 쪽이 녹음으로 읽혀야 해요
  w.__tts = 0;
  try { const ss = window.speechSynthesis; const sp = ss.speak.bind(ss); ss.speak = (u: SpeechSynthesisUtterance) => { w.__tts++; return sp(u); }; } catch { /* */ }
});
const played = (p: Page) => p.evaluate(() => (window as any).__played as string[]);
const allRd = (p: Page, sel: string) => p.evaluate((s) => { const L = [...document.querySelectorAll(s)]; return L.length > 0 && L.every((x) => x.classList.contains("rd")); }, sel);

test.describe("28단계: 안드로이드에서 그림책 읽기가 멈추지 않아요", () => {
  test.setTimeout(150_000); // 31단계: 쪽 글이 길어졌어요
  test("처음 그림책도 한국어를 녹음으로 끝까지 읽고 영어로 이어요(기기 목소리 안 씀)", async ({ page: p }) => {
    await rec(p);
    await p.goto(LOCAL); await enter(p, "갤럭시");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:picnic"]').click();
    await expect.poll(() => played(p), { timeout: 8000 }).toContainEqual(expect.stringMatching(/voice\/ko\/[0-9a-f]{8}\.mp3$/));
    await expect.poll(() => allRd(p, "#stext .rw"), { timeout: 45000 }).toBe(true);
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 45000 }).toBe(true);
    expect(await p.evaluate(() => (window as any).__tts)).toBe(0);
  });

  test("읽는 중에 기기가 소리를 멈춰도(알림·오디오 포커스) 다시 이어서 끝까지 읽어요", async ({ page: p }) => {
    await rec(p);
    await p.goto(LOCAL); await enter(p, "멈춤");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:sunmoon"]').click();
    await expect.poll(() => p.evaluate(() => { const a = (window as any).__au as HTMLAudioElement; return !!a && /voice\/ko\//.test(a.src) && a.currentTime > 0.6; }), { timeout: 10000 }).toBe(true);
    // 시스템이 멈춘 것처럼(우리 코드가 아닌 곳에서 pause)
    await p.evaluate(() => (window as any).__au.pause());
    await expect.poll(() => p.evaluate(() => (window as any).__au.paused), { timeout: 3000 }).toBe(false);
    await expect.poll(() => allRd(p, "#stext .rw"), { timeout: 60000 }).toBe(true);
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 60000 }).toBe(true);
  });

  test("끝 알림(ended)이 안 와도 멈춰 서지 않고 영어로 넘어가요", async ({ page: p }) => {
    await rec(p);
    await p.addInitScript(() => {
      // 일부 기기처럼 ended 알림을 삼켜요
      const d = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "onended")!; // 크롬은 HTMLElement에 있어요
      Object.defineProperty(HTMLMediaElement.prototype, "onended", { configurable: true, get() { return null; }, set(_v) { d.set!.call(this, null); } });
    });
    await p.goto(LOCAL); await enter(p, "알림없음");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:sunmoon"]').click();
    await expect.poll(() => played(p), { timeout: 8000 }).toContainEqual(expect.stringMatching(/voice\/ko\//));
    await expect.poll(() => played(p), { timeout: 60000 }).toContainEqual(expect.stringMatching(/voice\/[0-9a-f]{8}\.mp3$/));
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 60000 }).toBe(true);
  });

  test("서비스 워커는 녹음(mp3)을 건드리지 않아요", async ({ page: p }) => {
    const sw = await (await p.request.get(LOCAL.replace(/\/?$/, "/") + "sw.js")).text();
    expect(sw).toMatch(/range/); expect(sw).toMatch(/mp3/);
  });
});
