import { test, expect, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { closeStamp, enter, info, LOCAL, noHorizontalOverflow, playStage } from "./helpers";

const DIR = "shots/phase6";
mkdirSync(DIR, { recursive: true });
const shot = async (p: Page, name: string, full = false) => {
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${DIR}/${name}.png`, fullPage: full });
};
/** 읽어 준 말 기록(가짜 speechSynthesis) */
const fakeSpeech = () => {
  const log: any[] = [];
  (window as any).__said = log;
  class U { text: string; lang = ""; rate = 1; pitch = 1; volume = 1; voice: any = null; onend: any; onerror: any; constructor(t: string) { this.text = t; } }
  Object.defineProperty(window, "SpeechSynthesisUtterance", { value: U, configurable: true, writable: true });
  Object.defineProperty(window, "speechSynthesis", { configurable: true, value: {
    getVoices: () => [{ name: "Samantha", lang: "en-US" }, { name: "Yuna", lang: "ko-KR" }], cancel() {}, addEventListener() {},
    speak(u: any) { log.push({ text: u.text, lang: u.lang }); setTimeout(() => u.onend?.(), 30); }
  } });
};
const lastSaid = (p: Page) => p.evaluate(() => (window as any).__said.at(-1));
const stage = (p: Page) => p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return S ? { hints: S.hints, hu: S.hu, hq: S.hq, hid: [...S.hid], bad: [...S.bad], w: S.w, lock: S.lock, tmsg: S.tmsg, got: S.ix.got.length, ans: S.q.opts.indexOf(S.q.ans), pts: S.pts } : null; });

test.describe("6단계: 공부 시간 한도 · 영어 보기 듣기 · 선생님 힌트", () => {
  test("영어 문제: 보기마다 🔊 버튼으로 읽어 주고, 눌러도 답이 골라지지 않아요", async ({ page: p }, ti) => {
    await p.addInitScript(fakeSpeech);
    await p.goto(LOCAL);
    await enter(p, "영어듣기");
    await p.locator("[data-act=start][data-arg=e]").click();
    await expect(p.locator(".qtext")).toBeVisible();
    for (const [d, t, name] of [[1, "c:reply", "대답"], [2, "c:feel", "기분"], [3, "c:like", "좋아해"]] as const) {
      expect(await p.evaluate(([d, t]) => (window as any).__kk.demo("e", d, t), [d, t] as const)).toBe(true);
      const n = await p.locator(".opt").count();
      await expect(p.locator(".sayopt")).toHaveCount(n);
      await expect(p.locator(".sayall")).toBeVisible();
      for (let i = 0; i < n; i++) {
        await p.locator(`.sayopt[data-arg="${i}"]`).click();
        const s = await lastSaid(p);
        const want = await p.evaluate((i) => (window as any).__kk.play.plain((window as any).__kk.play.currentStage().q.opts[i]), i);
        expect(s.text).toBe(want);
        expect(s.lang).toBe(/[가-힣]/.test(want) ? "ko-KR" : "en-US");
      }
      const st = await stage(p);
      expect(st!.lock).toBe(false);
      expect(st!.bad.length).toBe(0);
      await p.locator(".sayall").click();
      const all = await lastSaid(p);
      expect(all.text.length).toBeGreaterThan(5);
      await noHorizontalOverflow(p);
      if (ti.project.name === "w360") await shot(p, `영어-보기듣기-${name}`);
    }
    // 수학 문제에는 보기 듣기 버튼이 없어요
    await p.goto(LOCAL);
    await closeStamp(p);
    await p.locator("[data-act=start][data-arg=m]").click();
    await expect(p.locator(".qtext")).toBeVisible();
    await expect(p.locator(".sayopt")).toHaveCount(0);
  });

  test("선생님 힌트: 틀린 보기를 지워 주고, 한 단계에 3번까지 써요", async ({ page: p }, ti) => {
    await p.addInitScript(fakeSpeech);
    await p.goto(LOCAL);
    await enter(p, "힌트왕");
    await p.locator("[data-act=start][data-arg=h]").click();
    await expect(p.locator(".tbar")).toBeVisible();
    await expect(p.locator(".tbar .tbub b")).toHaveText("소미 선생님");
    expect((await p.locator(".tbar .tmsg").textContent())!.trim().length).toBeGreaterThan(3);
    await expect(p.locator(".hintb small")).toHaveText("힌트 3/3");
    let used = 0;
    for (let guard = 0; guard < 40 && used < 3; guard++) {
      if (await p.locator(".result").count()) break;
      const q = await info(p);
      if (!q || q.lock) { await p.waitForTimeout(80); continue; }
      if (q.f !== "mc" || q.n < 3) {
        expect(await p.evaluate(() => (window as any).__kk.demo("h", 1, "first"))).toBeTruthy();
        continue;
      }
      await p.locator(".hintb").click();
      used++;
      const s = await stage(p);
      expect(s!.hints).toBe(3 - used);
      expect(s!.hid.length).toBe(1);
      expect(s!.hid[0]).not.toBe(s!.ans);
      await expect(p.locator(".opt.hoff")).toHaveCount(1);
      await expect(p.locator(".hintb")).toBeDisabled(); // 한 문제에 한 번
      expect((await lastSaid(p)).text.length).toBeGreaterThan(3);
      if (used === 1 && ti.project.name === "w360") await shot(p, "힌트-보기지우기");
      // 지운 보기는 눌러도 틀린 것이 아니에요
      await p.locator(`[data-act=pick][data-arg="${s!.hid[0]}"]`).click({ force: true });
      expect((await stage(p))!.w).toBe(0);
      await p.locator(`[data-act=pick][data-arg="${q.k}"]`).click();
      await expect(p.locator(".fb.good")).toBeVisible();
      await p.locator("[data-act=next]").click({ timeout: 2000 }).catch(() => {});
      await expect.poll(async () => (await info(p))?.i).toBe(q.i + 1);
    }
    expect(used).toBe(3);
    await expect(p.locator(".hintb small")).toHaveText("힌트 0/3");
    await expect(p.locator(".hintb")).toBeDisabled();
  });

  test("선생님 힌트(학습지형): 한 걸음을 대신 해 줘요 · 틀리면 응원해요", async ({ page: p }, ti) => {
    await p.addInitScript(fakeSpeech);
    await p.goto(LOCAL);
    await enter(p, "응원왕");
    await p.locator("[data-act=start][data-arg=m]").click();
    await expect(p.locator(".tbar")).toBeVisible();
    await expect(p.locator(".tbar .tbub b")).toHaveText("향경 선생님");
    // 틀리면 선생님이 응원해요(말풍선 + 목소리)
    const q = (await info(p))!;
    const bad = [...Array(q.n).keys()].find((x) => x !== q.k)!;
    await p.locator(`[data-act=pick][data-arg="${bad}"]`).click();
    const s1 = await stage(p);
    expect(s1!.tmsg.length).toBeGreaterThan(3);
    expect(s1!.tmsg).not.toContain("힌트를 눌러요");
    await expect(p.locator(".tbar .tmsg")).not.toHaveText(/힌트를 눌러요/);
    const said = await lastSaid(p);
    expect(said.text.length).toBeGreaterThan(3);
    if (ti.project.name === "w360") { await p.waitForTimeout(1200); await shot(p, "응원-틀렸을때"); }
    // 줄 긋기: 힌트로 하나 이어 줘요
    expect(await p.evaluate(() => (window as any).__kk.demoIx("m", 1, "m:dots"))).toBe(true);
    await p.locator(".hintb").click();
    const s2 = await stage(p);
    expect(s2!.got).toBe(1);
    expect(s2!.w).toBe(0);
    await expect(p.locator(".tbar .tmsg")).toContainText("이어 줬어요");
    if (ti.project.name === "w360") { await p.waitForTimeout(300); await shot(p, "힌트-줄긋기"); }
    // 순서 맞추기·나누기·찾기·숫자 입력도 한 걸음 도와줘요
    for (const t of ["order", "sort", "findall", "keypad", "tiles"]) {
      let ok = false;
      for (const s of ["m", "h", "s", "e"]) { if (await p.evaluate(([s, t]) => (window as any).__kk.demoIx(s, 3, t), [s, t])) { ok = true; break; } }
      if (!ok) continue;
      await p.evaluate(() => { const k = (window as any).__kk; k.play.currentStage().hints = 3; k.play.draw(); });
      await p.locator(".hintb").click();
      const ix = await p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return { got: S.ix.got.length, fill: S.ix.fill.length, typed: S.ix.typed, solved: S.ix.solved, hq: S.hq, f: S.q.f, n: S.q.x?.n }; });
      expect(ix.hq).toBe(true);
      if (t === "order" || t === "tiles") expect(ix.fill).toBe(1);
      else if (t === "keypad") expect(ix.typed).toBe(String(ix.n).length > 1 ? String(ix.n)[0] : "");
      else expect(ix.got).toBe(1);
    }
  });

  test("결과 화면에서 선생님이 한마디 해 줘요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "결과보기");
    await p.locator("[data-act=start][data-arg=s]").click();
    await playStage(p);
    await expect(p.locator(".result .tres")).toBeVisible();
    await expect(p.locator(".result .tres .tmsg")).toContainText("향경 선생님");
    if (ti.project.name === "w360") { await p.waitForTimeout(2500); await shot(p, "결과-선생님한마디"); }
  });

  test("공부 시간 한도: 50분에 알려 주고, 60분이 되면 단계가 끝난 뒤 30분 쉬어요", async ({ page: p }, ti) => {
    test.setTimeout(240_000);
    await p.addInitScript(fakeSpeech);
    await p.goto(LOCAL);
    await enter(p, "쉬는시간");
    await expect(p.locator(".goal.study")).toBeVisible();
    await expect(p.locator(".goal.study em")).toHaveText(/0\/60분/);
    // 50분: 선생님이 미리 알려 줘요
    await p.evaluate(() => (window as any).__kk.study.set(49.999));
    await p.waitForTimeout(150);
    await p.evaluate(() => (window as any).__kk.study.tick());
    await expect(p.locator("#ttoast")).toBeVisible();
    await expect(p.locator("#ttoast")).toContainText("10분 뒤");
    if (ti.project.name === "w360") await shot(p, "공부시간-50분알림");
    await p.evaluate(() => (window as any).__kk.render());
    await expect(p.locator(".goal.study em")).toContainText("분 뒤 쉬는 시간");
    if (ti.project.name === "w360") { await p.locator(".goal.study").scrollIntoViewIfNeeded(); await shot(p, "공부시간-홈막대"); }
    // 60분이 되어도 풀던 단계는 끝까지 해요
    await p.locator("[data-act=start][data-arg=m]").click();
    await expect(p.locator(".qtext")).toBeVisible();
    await p.evaluate(() => (window as any).__kk.study.set(60));
    await p.evaluate(() => (window as any).__kk.study.tick());
    await expect(p.locator("#brk")).toHaveCount(0);
    await playStage(p);
    // 단계가 끝나면 쉬는 시간
    await p.evaluate(() => (window as any).__kk.study.tick());
    await expect(p.locator("#brk")).toBeVisible();
    await expect(p.locator("#brkBtn")).toBeDisabled();
    await expect(p.locator("#brkLeft")).toHaveText(/^(30:00|29:5\d)$/);
    await expect(p.locator("#brk .btea")).toHaveCount(2);
    if (ti.project.name === "w360") await shot(p, "쉬는시간-화면");
    // 새로 열어도 쉬는 시간 화면이 다시 나와요
    await p.goto(LOCAL);
    await expect(p.locator("#brk")).toBeVisible();
    // 창을 억지로 지워도 공부·놀이를 시작할 수 없어요
    await p.evaluate(() => document.getElementById("brk")?.remove());
    await closeStamp(p);
    await p.locator("[data-act=adventure]").click();
    await expect(p.locator("#brk")).toBeVisible();
    expect(await p.evaluate(() => !!(window as any).__kk.play.currentStage())).toBe(false);
    // 다른 친구로 바꿔도 같은 시계예요
    await p.evaluate(() => document.getElementById("brk")?.remove());
    await p.locator("[data-act=notMe]").click();
    await enter(p, "다른친구", "f");
    await p.locator("[data-act=start][data-arg=h]").first().click();
    await expect(p.locator("#brk")).toBeVisible();
    // 쉬는 시간이 끝나면 다시 할 수 있어요
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("kk-study")!); s.until = Date.now() - 1; localStorage.setItem("kk-study", JSON.stringify(s)); });
    await expect(p.locator("#brkBtn")).toBeEnabled({ timeout: 3000 });
    await p.locator("#brkBtn").click();
    await expect(p.locator("#brk")).toHaveCount(0);
    await p.locator("[data-act=start][data-arg=h]").first().click();
    await expect(p.locator(".qtext")).toBeVisible();
  });
});
