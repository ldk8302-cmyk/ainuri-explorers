import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, closeStamp, playStage, openParent, subj, toMap, info, solveIx, storyDone } from "./helpers";

const shot = async (p: Page, name: string) => { await p.waitForTimeout(700); return p.screenshot({ path: `shots/phase11/${name}.png`, fullPage: false }); };
const setMe = (p: Page, o: Record<string, unknown>) => p.evaluate((o) => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], o); k.render(); }, o);
const stage = (p: Page) => p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return S ? { ri: S.ri, re: S.re, hard: S.hard, need: S.need, gs: S.gs, th: S.th, hid: [...S.hid], tmsg: S.tmsg, q: S.q && { opts: S.q.opts, ans: S.q.ans, f: S.q.f || "mc", t: S.q.t } } : null; });

/** 읽어 주기 흉내: 말한 글을 모으고 바로 “다 읽었어요” */
const fakeSpeech = () => {
  const said: string[] = [];
  (window as any).__said = said;
  const ss = { speak: (u: any) => { said.push(u.text); setTimeout(() => u.onend?.(), 30); }, cancel: () => {}, getVoices: () => [], addEventListener: () => {} };
  Object.defineProperty(window, "speechSynthesis", { value: ss, configurable: true });
  (window as any).SpeechSynthesisUtterance = function (this: any, t: string) { this.text = t; };
};

test.describe("11단계: 회전 · 열린 섬 · 도전 섬 · 진짜 힌트 · 보기 읽기 · 찍기 경고 · 리포트 · 소식", () => {
  test("앱은 기기의 화면 회전 설정을 따라요(매니페스트에 강제 회전 없음)", async ({ page: p }) => {
    const r = await p.request.get(LOCAL + "manifest.webmanifest");
    const m = await r.json();
    expect(m.orientation).toBeUndefined();
  });

  test("업데이트 소식은 친구마다 한 번만 보여요", async ({ page: p }, ti) => {
    await p.addInitScript(() => { (window as any).__kkNews = true; });
    await p.goto(LOCAL);
    await enter(p, "소식이");
    await expect(p.locator("#newsm")).toBeVisible();
    await expect(p.locator("#newsm")).toContainText("새로운 소식");
    await expect(p.locator("#newsm .newsl li")).toHaveCount(7); await expect(p.locator("#newsm")).not.toContainText("지난 소식"); // 처음 온 친구에게는 이번 소식만
    if (ti.project.name === "w390") await shot(p, "1-업데이트-소식");
    await p.locator("[data-act=newsOk]").click();
    await expect(p.locator("#newsm")).toHaveCount(0);
    await p.reload();
    await expect(p.locator(".hero")).toBeVisible();
    await closeStamp(p);
    await p.waitForTimeout(400);
    await expect(p.locator("#newsm")).toHaveCount(0);
  });

  test("열린 섬 3개는 아무 지역이나 고르고, 도전 섬 3개는 잠겨 있어요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "섬고르기"); await p.evaluate(() => localStorage.setItem("kk-oldquiz", "1")); // 지도 퀴즈 틀로 봐요
    await toMap(p); await expect(p.locator(".chp")).toHaveCount(6);
    await toMap(p); await expect(p.locator(".chp.lock")).toHaveCount(3);
    await toMap(p); await expect(p.locator(".map .reg.lock")).toHaveCount(0);
    await expect(p.locator(".chname .chfree")).toContainText("75점");
    await expect(p.locator(".card", { hasText: "탐험 지도" }).locator("h2 small")).toHaveText("0/144");
    await toMap(p); if (ti.project.name === "w390") { await p.locator(".mapcard").scrollIntoViewIfNeeded(); await shot(p, "2-열린섬"); }
    await toMap(p); await p.locator(".chp", { hasText: "수정 섬" }).click();
    await toMap(p); await expect(p.locator(".map .reg.lock")).toHaveCount(0);
    await toMap(p); await p.locator(".chp", { hasText: "용암 섬" }).click();
    await toMap(p); await expect(p.locator(".map .reg.lock")).toHaveCount(6);
    await expect(p.locator(".chname .chlock")).toContainText("‘배낭 섬’을 모두 깨면 열려요");
    await p.locator(".chp", { hasText: "배낭 섬" }).click(); await expect(p.locator(".chname .chlock")).toContainText("새싹 섬·나침반 섬·수정 섬");
    await p.locator(".chp", { hasText: "용암 섬" }).click();
    await toMap(p); expect(await p.locator(".map .reg b").allTextContents()).toEqual(["이야기 숲", "추리 탐정 사무소", "큰 수 광산", "꼬마 실험실", "영어 대화 마을", "용암 성"]);
    await toMap(p); if (ti.project.name === "w390") { await p.locator(".mapcard").scrollIntoViewIfNeeded(); await shot(p, "3-도전섬-잠김"); }
    await toMap(p); await p.locator(".map .reg", { hasText: "추리 탐정 사무소" }).click();
    await expect(p.locator("#regm .regstate")).toContainText("깨면 열려요");
    await expect(p.locator("#regm [data-act=regGo]")).toHaveCount(0);
    await p.locator("[data-act=regX]").click();
    // 열린 섬 지역 바로 가기
    await toMap(p); await p.locator(".chp", { hasText: "수정 섬" }).click();
    await toMap(p); await p.locator(".map .reg", { hasText: "세계 여행" }).click();
    await expect(p.locator("#regm [data-act=regGo]")).toContainText("출발");
    if (ti.project.name === "w390") await shot(p, "4-지역안내-바로가기");
    await p.locator("#regm [data-act=regGo]").click();
    await expect(p.locator(".qtext")).toBeVisible();
    const s = await stage(p);
    expect(s!.ri).toBe(16); expect(s!.re).toBe(false); expect(s!.need).toBe(75); expect(s!.th).toEqual(["world"]);
  });

  test("75점을 넘지 못하면 다시 도전, 깬 지역은 다시 하기(포인트 절반)", async ({ page: p }, ti) => {
    test.setTimeout(240_000);
    await p.goto(LOCAL);
    await enter(p, "재도전"); await storyDone(p);
    await toMap(p); await p.locator("[data-act=adventure]").click();
    await playStage(p, { wrong: 1 });
    await expect(p.locator(".result")).toBeVisible();
    await expect(p.locator(".result .rmain[data-act=regGo]")).toContainText("다시 도전");
    await p.locator(".rgift").click(); await expect(p.locator(".result .bonus")).toContainText("75점"); await p.locator(".gok").click(); // 자세한 것은 🎁 선물 상자 안에
    if (ti.project.name === "w390") await shot(p, "5-75점-못넘음");
    await p.locator(".result .rmain[data-act=regGo]").click();
    await expect(p.locator(".qtext")).toBeVisible();
    expect((await stage(p))!.ri).toBe(12);
    await p.locator("[data-act=quit]").click();
    // 다 깬 지역: 다시 하기
    await setMe(p, { rg: "4".repeat(13), pg: 52 });
    await toMap(p); await p.locator(".map .reg", { hasText: "별빛 하늘" }).click();
    await expect(p.locator("#regm .rdots i.d")).toHaveCount(4);
    await expect(p.locator("#regm [data-act=regGo]")).toContainText("다시 하기");
    await p.locator("#regm [data-act=regGo]").click();
    await expect(p.locator(".qtext")).toBeVisible();
    expect((await stage(p))!.re).toBe(true);
  });

  test("도전 섬: 앞 섬을 모두 깨면 열리고, 85점 · 어려운 문제", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "도전왕");
    await setMe(p, { rg: "4".repeat(18), pg: 72 });
    await toMap(p); await expect(p.locator(".chp.ok")).toHaveCount(3);
    await expect(p.locator(".chname")).toContainText("배낭 섬");
    await expect(p.locator(".chname .chhard")).toContainText("85점");
    await toMap(p); await expect(p.locator(".map .reg.lock")).toHaveCount(5); // 섬 안에서는 앞 지역부터
    await toMap(p); await expect(p.locator("[data-act=adventure]")).toContainText("학교 가는 길 1단계");
    await toMap(p); if (ti.project.name === "w390") { await p.locator(".mapcard").scrollIntoViewIfNeeded(); await shot(p, "6-도전섬-열림"); }
    await p.evaluate(() => localStorage.setItem("kk-oldquiz", "1")); // 이야기 모험이 된 뒤에도 어려운 퀴즈 기준은 그대로 확인해요
    await toMap(p); await p.locator(".map .reg", { hasText: "학교 가는 길" }).click();
    await p.locator("#regm [data-act=regGo]").click();
    const s = await stage(p);
    expect(s!.hard).toBe(true); expect(s!.need).toBe(85);
    await expect(p.locator(".qtext")).toBeVisible();
  });

  test("도전 섬 문제 화면: 이야기 · 추리 · 큰 수 · 실험 · 영어 문장", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "어려운문제");
    await subj(p, "m");
    await expect(p.locator(".qtext")).toBeVisible();
    for (const [k, t, name] of [["story", "t:story", "이야기"], ["logic", "t:lline", "줄서기"], ["logic", "t:lbag", "주머니"], ["logic", "t:lscale", "저울"], ["calc", "t:tens", "묶음"], ["calc", "t:change", "거스름돈"], ["lab", "t:lab", "실험"], ["eng2", "t:esen", "영어문장"], ["honor", "t:honor", "높임말"]] as const) {
      expect(await p.evaluate(([k, t]) => (window as any).__kk.demoTheme(k, t), [k, t] as const)).toBe(true);
      await expect(p.locator(".opt").first()).toBeVisible();
      const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(w).toBeLessThanOrEqual(0);
      if (ti.project.name === "w390") await shot(p, `7-도전문제-${name}`);
    }
  });

  test("💡 첫 힌트는 그림으로 보여 주고 보기는 그대로 둬요(그림이 없으면 하나만 지워요 · 정답은 늘 남아요)", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "힌트왕");
    await subj(p, "m");
    let done = false;
    for (let g = 0; g < 10 && !done; g++) {
      await expect(p.locator(".qtext")).toBeVisible();
      const s = await stage(p);
      if (s!.q!.f === "mc" && !(await p.locator(".hintb[disabled]").count())) {
        const before = await p.locator(".tbar .tmsg").textContent();
        await p.locator("[data-act=hint]").click();
        await expect(p.locator(".tbar .tmsg")).not.toHaveText(before || "");
        const pic = await p.locator(".nhelp .hpic, .plate .hdim, .plate .hglow, .plate .hu, .hspot").count();
        const hid = await p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return [...S.hid].map((i: any) => S.q.opts[i] === S.q.ans); });
        expect(hid.length).toBeLessThanOrEqual(pic ? 0 : 1); expect(hid).not.toContain(true);
        if (ti.project.name === "w390") await shot(p, "8-진짜힌트");
        done = true;
      } else await p.evaluate(() => (window as any).__kk.play.advance());
    }
    expect(done).toBe(true);
  });

  test("문제를 읽고 보기도 읽어 줘요. 읽는 중에도 바로 고를 수 있어요", async ({ page: p }) => {
    await p.addInitScript(fakeSpeech);
    await p.goto(LOCAL);
    await enter(p, "읽어줘");
    await subj(p, "s");
    let ok = false;
    for (let g = 0; g < 12 && !ok; g++) {
      await expect(p.locator(".qtext")).toBeVisible();
      const s = await stage(p);
      const plain = s!.q!.opts.map((o: string) => o.replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim());
      if (s!.q!.f === "mc" && plain.every((t: string) => /[가-힣]/.test(t)) && (await p.locator(".sayall").count())) {
        await expect.poll(() => p.evaluate(() => ((window as any).__said as string[]).join(" | ")), { timeout: 4000 }).toContain(plain[plain.length - 1]);
        ok = true;
      } else await p.evaluate(() => (window as any).__kk.play.advance());
    }
    expect(ok).toBe(true);
    // 이야기 문제: 이야기 속에 정답 낱말이 있어도 보기를 읽어 줘요(글을 못 읽는 친구)
    expect(await p.evaluate(() => (window as any).__kk.demoTheme("story", "t:story"))).toBe(true);
    await expect(p.locator(".sayall")).toBeVisible();
    await p.evaluate(() => { (window as any).__said.length = 0; (window as any).__kk.play.readQuestion(); });
    const st2 = await stage(p);
    await expect.poll(() => p.evaluate(() => ((window as any).__said as string[]).join(" | ")), { timeout: 4000 }).toContain(st2!.q!.opts[st2!.q!.opts.length - 1]);
    // 읽어 주는 중(문제가 나오자마자)에도 고를 수 있어요
    await p.evaluate(() => (window as any).__kk.play.advance());
    await expect(p.locator(".opts.think")).toHaveCount(0);
    const s = await stage(p);
    if (s!.q!.f === "mc") {
      await p.locator(`[data-act=pick][data-arg="${s!.q!.opts.indexOf(s!.q!.ans)}"]`).click();
      await expect(p.locator(".fb.good")).toBeVisible();
    }
  });

  test("빠르게 연달아 틀리면(찍기) 경고하고, 쌓이면 놀이 카드를 못 받아요", async ({ page: p }, ti) => {
    await p.addInitScript(() => { (window as any).__kkThink = true; (window as any).__kkGuessX = 3; }); // 테스트 기기가 바빠도 ‘빠른 찍기’로 세어요
    await p.goto(LOCAL);
    await enter(p, "찍기금지");
    await subj(p, "m");
    let warned = false;
    for (let g = 0; g < 30; g++) {
      await expect(p.locator(".qtext")).toBeVisible();
      const s = await stage(p);
      if (s!.gs >= 3) break;
      if (s!.q!.f !== "mc") { const q = await info(p); if (q && !q.lock) await solveIx(p, q, false); await p.waitForTimeout(150); await p.evaluate(() => (window as any).__kk.play.advance()); continue; }
      const bad = s!.q!.opts.map((_: string, i: number) => i).filter((i: number) => s!.q!.opts[i] !== s!.q!.ans);
      await p.locator(`[data-act=pick][data-arg="${bad[0]}"]`).click();
      if (!warned && (await stage(p))!.gs >= 2) {
        await expect(p.locator(".tbar .tmsg")).toContainText("놀이 카드");
        warned = true;
        if (ti.project.name === "w390") await shot(p, "9-찍기경고");
      }
      await p.evaluate(() => (window as any).__kk.play.advance());
    }
    expect(warned).toBe(true);
    await expect(p.locator(".chip.notk")).toBeVisible();
  });

  test("📄 부모님 리포트: 과목별 정답률과 잘하는 것·함께 연습할 것", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "리포트");
    await setMe(p, { hc: 18, ht: 20, mc: 5, mt: 12, q: { e: [7, 8], s: [3, 6], a: [9, 10] }, fq: { mc: [30, 40], trace: [1, 4], match: [5, 5], sort: [4, 5] } });
    await openParent(p);
    await p.locator("#acctm [data-act=report]").click();
    await expect(p.locator("#repm")).toBeVisible();
    await expect(p.locator("#repm .rbar")).toHaveCount(5);
    await expect(p.locator("#repm .rgood")).toContainText("국어");
    await expect(p.locator("#repm .rtips")).toContainText("수학");
    if (ti.project.name === "w390") await shot(p, "10-부모님리포트");
    await p.evaluate(() => { (navigator as any).share = async (d: any) => { (window as any).__shared = d.text; }; });
    await p.locator("#repm [data-act=repShare]").click();
    await expect(p.locator("#rmsg")).not.toBeEmpty();
    const txt = await p.evaluate(() => (window as any).__shared as string);
    expect(txt).toContain("리포트"); expect(txt).toContain("과목별 정답률"); expect(txt).toContain("함께 연습해요");
    await p.locator("[data-act=repX]").click();
    await expect(p.locator("#repm")).toHaveCount(0);
  });

  test("보너스 놀이 기회는 20분 충전 기회에 더해져요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "보너스");
    await setMe(p, { pg: 8, tk: 2 });
    const id = await p.evaluate(() => (window as any).__kk.st.me);
    await p.evaluate((id) => { localStorage.setItem("kk-pb-" + id, "1"); (window as any).__kk.render(); }, id);
    await expect(p.locator(".rooms [data-act=games] .rplay")).toHaveText(/3\//);
  });
});
