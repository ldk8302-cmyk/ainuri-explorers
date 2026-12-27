import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, subj } from "./helpers";

/** 🔊 말이 끝난 뒤에 넘어가기 · 보기 끝까지 읽기. 소리는 길이를 정한 가짜 오디오로 바꿔 언제 시작하고 끝났는지 적어요 */
const LEN = 2600;
async function fake(p: Page, tts: "rec" | "noend" | "none") {
  await p.addInitScript(({ LEN, tts }) => {
    const w = window as any, log: any[] = (w.__a = []);
    localStorage.setItem("kk-wa", "0"); if (tts === "rec") localStorage.setItem("kk-vo", "1");
    w.Audio = class { paused = true; ended = false; _a = 0; duration = LEN / 1000; playbackRate = 1; _s = ""; _t: any; onended: any; onplaying: any; onpause: any; onerror: any;
      get currentTime() { return this.paused ? 0 : (Date.now() - this._a) / 1000; } set currentTime(_v: number) { /* */ }
      get src() { return this._s; } set src(v: string) { this._s = v; this.ended = false; clearTimeout(this._t); this.paused = true; }
      load() { /* */ } addEventListener() { /* */ } removeEventListener() { /* */ } removeAttribute() { /* */ }
      pause() { clearTimeout(this._t); this.paused = true; }
      play() { if (!this._s.includes("voice/")) return Promise.resolve(); this.paused = false; this._a = Date.now(); const e = { u: this._s.split("/").pop(), a: Date.now(), z: 0 }; log.push(e); setTimeout(() => this.onplaying?.(), 5);
        this._t = setTimeout(() => { e.z = Date.now(); this.ended = true; this.paused = true; this.onended?.(); }, LEN); return Promise.resolve(); } };
    if (tts === "none") { Object.defineProperty(window, "speechSynthesis", { value: undefined }); return; }
    let T: any; const ss: any = { speaking: false, pending: false, getVoices: () => [], addEventListener() { /* */ }, resume() { /* */ }, pause() { /* */ },
      cancel() { clearTimeout(T); ss.speaking = false; }, speak(u: any) { log.push({ u: u.text, a: Date.now(), z: 0 }); ss.speaking = true; T = setTimeout(() => { ss.speaking = false; }, 700); } }; // 끝 알림(onend)을 안 주는 기기
    Object.defineProperty(window, "speechSynthesis", { value: ss });
  }, { LEN, tts });
}
const setQ = (p: Page, q: object) => p.evaluate((q) => { const k = (window as any).__kk, S = k.play.currentStage(); Object.assign(S.q, { f: "mc", x: {}, ko: "", en: "", voice: "", vlang: "", rv: false }, q); (window as any).__a.length = 0; }, q);
const cur = (p: Page) => p.evaluate(() => (window as any).__kk.play.currentStage()?.q?.key);

test("정답 칭찬이 끝난 뒤에 다음 문제로 넘어가요", async ({ page: p }) => {
  await fake(p, "rec"); await p.goto(LOCAL); await enter(p, "끝까지"); await subj(p, "m");
  await p.waitForTimeout(900); // 녹음 목록 받기
  await setQ(p, { t: "z", key: "z1", s: "m", sub: "더해요", opts: ["1", "2", "3"], ans: "2" });
  await p.evaluate(() => (window as any).__kk.play.draw());
  const i0 = await cur(p), t0 = Date.now();
  await p.evaluate(() => { const w = window as any; w.__kk.play.pick(1); });
  await p.waitForTimeout(1900); expect(await cur(p), JSON.stringify(await p.evaluate(() => (window as any).__a))).toBe(i0); // 예전에는 1.3초에 넘어갔어요
  await expect.poll(() => cur(p), { timeout: 6000 }).not.toBe(i0);
  const took = Date.now() - t0; expect(took).toBeGreaterThan(LEN); expect(took).toBeLessThan(LEN + 2500);
  const a = await p.evaluate(() => (window as any).__a); expect(a[0].z - a[0].a).toBeGreaterThanOrEqual(LEN - 50); // 칭찬이 잘리지 않았어요
});

for (const mode of ["noend", "none"] as const) test(`질문을 읽은 뒤 보기도 차례로 빛나요(${mode === "noend" ? "끝 알림이 안 오는 기기" : "기기 목소리가 없는 기기"})`, async ({ page: p }) => {
  test.setTimeout(60_000); await fake(p, mode); await p.goto(LOCAL); await enter(p, "보기왕"); await subj(p, "m");
  await p.waitForTimeout(300);
  await setQ(p, { t: "z", key: "z2", s: "m", sub: "무엇일까요?", opts: ["하나", "둘", "셋"], ans: "둘" });
  await p.evaluate(() => (window as any).__kk.play.draw());
  await p.evaluate(() => { const w = window as any, seen: Set<string> = (w.__seen = new Set()); setInterval(() => document.querySelectorAll(".opt.reading").forEach((e) => seen.add((e as HTMLElement).dataset.arg!)), 40); w.__kk.play.stopReading(); w.__kk.play.readQuestion(); });
  await expect.poll(() => p.evaluate(() => [...(window as any).__seen].sort().join("")), { timeout: 25_000 }).toBe("012");
  if (mode === "noend") { const u = await p.evaluate(() => (window as any).__a.map((x: any) => x.u)); expect(u.slice(0, 4)).toEqual(["무엇일까요?", "하나", "둘", "셋"]); }
});
