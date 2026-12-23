import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

/** 29단계(갤럭시 S25 등 안드로이드): 녹음을 웹 오디오로 틀어 읽다가 멈추지 않아요 · 영어는 천천히 */
const rec = (p: Page, wa = "1") => p.addInitScript((wa) => {
  localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-bk", "s"); localStorage.setItem("kk-wa", wa);
  localStorage.setItem("kk-bgm", "0"); localStorage.setItem("kk-sfx", "0"); // 배경음악·효과음 파일 소리는 세지 않게(목소리만)
  const w = window as any; w.__played = []; w.__wa = 0; w.__tts = 0;
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) { w.__played.push(this.src); w.__au = this; return play.call(this); };
  const st = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (this: AudioBufferSourceNode, ...a: any[]) { if (this.buffer && this.buffer.duration > 0.5) { w.__wa++; w.__src = this; } return (st as any).apply(this, a); };
  try { const ss = window.speechSynthesis; const sp = ss.speak.bind(ss); ss.speak = (u: SpeechSynthesisUtterance) => { w.__tts++; return sp(u); }; } catch { /* */ }
}, wa);
const allRd = (p: Page, sel: string) => p.evaluate((s) => { const L = [...document.querySelectorAll(s)]; return L.length > 0 && L.every((x) => x.classList.contains("rd")); }, sel);
const voiceEls = (p: Page) => p.evaluate(() => ((window as any).__played as string[]).filter((s) => /voice\/.*\.mp3$/.test(s)).length);

test.describe("29단계: 안드로이드에서는 녹음을 웹 오디오로 읽어요", () => {
  test("한국어 → 영어를 웹 오디오로 끝까지 읽고, 오디오 요소·기기 목소리는 안 써요", async ({ page: p }) => {
    await rec(p);
    await p.goto(LOCAL); await enter(p, "웹오디오");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:picnic"]').click();
    await expect.poll(() => p.evaluate(() => (window as any).__wa), { timeout: 8000 }).toBeGreaterThan(0);
    // 읽는 동안 낱말이 차례로 반짝여요
    await expect.poll(() => p.locator("#stext .rw.on").count(), { timeout: 8000 }).toBe(1);
    await expect.poll(() => allRd(p, "#stext .rw"), { timeout: 30000 }).toBe(true);
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 40000 }).toBe(true);
    expect(await p.evaluate(() => (window as any).__wa)).toBeGreaterThanOrEqual(2);
    expect(await voiceEls(p)).toBe(0);
    expect(await p.evaluate(() => (window as any).__tts)).toBe(0);
  });

  test("끝 알림(onended)이 안 와도 소리 시계로 끝을 알고 영어로 넘어가요", async ({ page: p }) => {
    await rec(p);
    await p.addInitScript(() => {
      const d = Object.getOwnPropertyDescriptor(AudioScheduledSourceNode.prototype, "onended")!;
      Object.defineProperty(AudioScheduledSourceNode.prototype, "onended", { configurable: true, get() { return null; }, set(_v) { d.set!.call(this, null); } });
    });
    await p.goto(LOCAL); await enter(p, "알림없음");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:picnic"]').click();
    await expect.poll(() => allRd(p, "#stext .rw"), { timeout: 30000 }).toBe(true);
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 40000 }).toBe(true);
  });

  test("웹 오디오가 안 되면(풀기 실패) 오디오 요소로 바꿔 끝까지 읽어요", async ({ page: p }) => {
    await rec(p);
    await p.addInitScript(() => { BaseAudioContext.prototype.decodeAudioData = function () { return Promise.reject(new Error("x")); } as any; });
    await p.goto(LOCAL); await enter(p, "바꿔읽기");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:picnic"]').click();
    await expect.poll(() => voiceEls(p), { timeout: 8000 }).toBeGreaterThan(0);
    await expect.poll(() => allRd(p, "#stext .rw"), { timeout: 30000 }).toBe(true);
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 40000 }).toBe(true);
  });

  test("읽다가 다른 쪽으로 넘기면 앞 쪽 소리는 바로 멈춰요", async ({ page: p }) => {
    await rec(p);
    await p.goto(LOCAL); await enter(p, "넘기기");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:picnic"]').click();
    await expect.poll(() => p.evaluate(() => (window as any).__wa), { timeout: 8000 }).toBe(1);
    const first = await p.evaluate(() => { const w = window as any; w.__first = w.__src; let stopped = false; const s = w.__first.stop.bind(w.__first); w.__first.stop = (...a: any[]) => { stopped = true; w.__stopped = true; return s(...a); }; return stopped; });
    expect(first).toBe(false);
    await p.locator("[data-s=next]").click();
    await expect.poll(() => p.evaluate(() => !!(window as any).__stopped), { timeout: 3000 }).toBe(true);
    await expect.poll(() => p.evaluate(() => (window as any).__wa), { timeout: 8000 }).toBe(2);
  });
});

test.describe("29-3단계: 읽다가 멈추면 스스로 이어 읽고, 안 되면 ‘이어 듣기’ 버튼", () => {
  test("소리 시계가 멈춰도(기기가 소리를 멈춤) 멈춘 자리부터 이어 끝까지 읽어요", async ({ page: p }) => {
    await rec(p);
    await p.addInitScript(() => {
      const w = window as any;
      const st = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (this: AudioBufferSourceNode, ...a: any[]) { w.__ctx = this.context; return (st as any).apply(this, a); };
    });
    await p.goto(LOCAL); await enter(p, "시계멈춤");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:picnic"]').click();
    await expect.poll(() => p.locator("#stext .rw.rd").count(), { timeout: 10000 }).toBeGreaterThan(1);
    // 기기가 소리를 멈추고 다시 켜 주지 않아요
    await p.evaluate(() => { const c = (window as any).__ctx as AudioContext; c.resume = () => Promise.resolve(); return c.suspend(); });
    await expect.poll(() => voiceEls(p), { timeout: 8000 }).toBeGreaterThan(0); // 오디오 요소로 이어 읽어요
    await expect.poll(() => allRd(p, "#stext .rw"), { timeout: 30000 }).toBe(true);
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 40000 }).toBe(true);
  });

  test("계속 멈추면 ‘이어 듣기’ 버튼이 반짝이고, 누르면 멈춘 자리부터 이어 읽어요", async ({ page: p }) => {
    await rec(p, "0");
    await p.goto(LOCAL); await enter(p, "이어듣기");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:cinderella"]').click(); // 첫 문장이 긴 책(짧은 녹음은 멈추기 전에 끝나요)
    await expect.poll(() => p.evaluate(() => { const a = (window as any).__au as HTMLAudioElement; return !!a && /voice\/ko\//.test(a.src) && a.currentTime > 1; }), { timeout: 10000, intervals: [100] }).toBe(true);
    // 기기가 소리를 멈추고 다시 틀어도 소리가 안 나요
    await p.evaluate(() => { const w = window as any; w.__block = true; const pl = HTMLMediaElement.prototype.play; w.__pl = pl; HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) { if (w.__block) { w.__played.push(this.src); return Promise.resolve(); } return pl.call(this); }; w.__au.pause(); });
    await expect(p.locator(".reader .sread.nudge")).toBeVisible({ timeout: 20000 });
    await expect(p.locator(".reader .sread")).toContainText("이어 듣기");
    const before = await p.locator("#stext .rw.rd").count();
    expect(before).toBeGreaterThan(0);
    await p.evaluate(() => { (window as any).__block = false; });
    await p.locator(".reader .sread").click();
    await expect(p.locator(".reader .sread.nudge")).toHaveCount(0);
    await expect.poll(() => allRd(p, "#stext .rw"), { timeout: 30000 }).toBe(true);
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 40000 }).toBe(true);
  });

  test("그림책 제목을 5번 누르면 읽기 기록이 보여요", async ({ page: p }) => {
    await rec(p);
    await p.goto(LOCAL); await enter(p, "기록");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:picnic"]').click();
    await expect.poll(() => p.evaluate(() => (window as any).__wa), { timeout: 8000 }).toBeGreaterThan(0);
    for (let i = 0; i < 5; i++) await p.locator('.reader h2[data-s="dbg"]').click();
    await expect(p.locator(".vlogbox pre")).toContainText("웹오디오 시작");
    await p.locator(".vlogbox .sx").click();
    await expect(p.locator(".vlogbox")).toHaveCount(0);
  });
});

test.describe("29-4단계: 화면을 다시 그려도(반 기록 새로 받기, 20초마다) 그림책 읽기가 끊기지 않아요", () => {
  for (const wa of ["1", "0"]) test(`읽는 중에 홈 화면을 여러 번 다시 그려도 끝까지 읽어요 (${wa === "1" ? "웹 오디오" : "오디오 요소"})`, async ({ page: p }) => {
    await rec(p, wa);
    await p.goto(LOCAL); await enter(p, "새로그림");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:sunmoon"]').click();
    await expect.poll(() => p.locator("#stext .rw.rd").count(), { timeout: 10000 }).toBeGreaterThan(0);
    const t = await p.evaluate(() => { const w = window as any; let n = 0; const iv = setInterval(() => { w.__kk.render(); if (++n >= 12) clearInterval(iv); }, 700); return true; });
    expect(t).toBe(true);
    await expect.poll(() => allRd(p, "#stext .rw"), { timeout: 30000 }).toBe(true);
    await expect.poll(() => allRd(p, "#stextEn .rw"), { timeout: 40000 }).toBe(true);
    const log = await p.evaluate(() => ((window as any).__vlog as string[]).join("\n"));
    expect(log).not.toMatch(/hush|지킴이|다시받기|→오디오요소/);
  });
});
