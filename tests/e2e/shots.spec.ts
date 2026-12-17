import { test, expect, type Page } from "@playwright/test";
import { closeStamp, enter, goHome, LOCAL, playStage, SERVER, openTeacher } from "./helpers";

/** 주요 화면 캡처(디자인 확인용) → shots/ 폴더 */
test.use({ deviceScaleFactor: 2 });

const shot = (p: Page, name: string, full = false) => p.screenshot({ path: `shots/${name}.png`, fullPage: full, animations: "disabled" });

test("주요 화면 캡처", async ({ page: p }, info) => {
  const w = info.project.name;
  await p.goto(LOCAL);
  await shot(p, `${w}-01-입장`);
  await p.locator("#nm").fill("하준");
  await p.locator("[data-act=gender][data-arg=m]").click();
  await shot(p, `${w}-02-입장-선택`);
  await p.locator("[data-act=enter]").click();
  await closeStamp(p);
  await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { pt: 2000, xp: 860, stars: 23, pg: 6 }); k.render(); });
  await shot(p, `${w}-03-홈`, true);

  await p.locator("[data-act=start][data-arg=m]").click();
  const types: [string, number, string, string][] = [["m", 4, "clock", "시계"], ["m", 4, "money", "동전"], ["m", 1, "cnt", "개수"], ["m", 3, "dots", "색구슬"], ["h", 1, "pic", "그림이름"], ["h", 4, "sd", "이야기"], ["h", 1, "sil", "그림자"], ["e", 1, "ecol", "영어색"], ["e", 2, "eword", "단어그림"], ["s", 3, "cls", "과학분류"], ["a", 2, "amix", "색섞기"], ["a", 1, "apic", "악기"]];
  for (const [s, d, t, label] of types) {
    const ok = await p.evaluate(([s, d, t]) => (window as any).__kk.demo(s, d, t), [s, d, t] as const);
    expect(ok).toBe(true);
    await shot(p, `${w}-10-문제-${label}`);
  }
  // 오답 → 정답 효과
  const k = await p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return S.q.opts.indexOf(S.q.ans); });
  await p.locator(`[data-act=pick][data-arg="${k === 0 ? 1 : 0}"]`).click();
  await p.waitForTimeout(350);
  await shot(p, `${w}-20-오답`);
  await p.waitForTimeout(800);
  await p.locator(`[data-act=pick][data-arg="${k}"]`).click();
  await p.waitForTimeout(450);
  await shot(p, `${w}-21-정답`);
  await p.locator("[data-act=quit]").click();

  await p.locator("[data-act=start][data-arg=h]").click();
  await playStage(p, { wrong: 0 });
  await p.waitForTimeout(2600);
  await shot(p, `${w}-30-결과-만점`);
  await goHome(p);
  await p.locator("[data-act=start][data-arg=e]").click();
  await playStage(p, { wrong: 0.9 });
  await p.waitForTimeout(2600);
  await shot(p, `${w}-31-결과-노력`);
  await goHome(p);

  await p.locator("[data-act=tab][data-arg=shop]").click();
  for (let c = 0; c < 6; c++) {
    await p.locator(`[data-act=cat][data-arg="${c}"]`).click();
    await shot(p, `${w}-40-꾸미기-${c}`, true);
  }
  await p.locator("[data-act=cat][data-arg='3']").click();
  await p.locator("[data-act=preview][data-arg=a_crown]").click();
  await shot(p, `${w}-41-미리보기`);
  await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].pg = 60; k.render(); }); // 비싼 아이템은 지도를 깨야 살 수 있어요
  await p.locator("[data-act=buy]").click();
  await p.locator("[data-act=tab][data-arg=board]").click();
  await shot(p, `${w}-50-순위`, true);
  await openTeacher(p);
  await shot(p, `${w}-60-선생님`, true);
});

test("다크 모드·학급 코드 화면", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390");
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: "dark", isMobile: true });
  const p = await ctx.newPage();
  await p.goto(LOCAL);
  await enter(p, "서윤", "f");
  // 휴대폰이 다크 모드여도 밝은 화면 그대로예요(글자는 진하게)
  const lum = (c: string) => { const m = c.match(/\d+(\.\d+)?/g)!.map(Number); return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255; };
  const look = await p.evaluate(() => {
    const cs = (sel: string) => getComputedStyle(document.querySelector(sel)!);
    return { scheme: cs(":root").colorScheme, card: cs(".card").backgroundColor, text: cs(".card h2").color, input: "" };
  });
  expect(look.scheme).toContain("only");
  expect(lum(look.card)).toBeGreaterThan(0.85);
  expect(lum(look.text)).toBeLessThan(0.45);
  await shot(p, "w390-70-다크-홈", true);
  await p.locator("[data-act=start][data-arg=a]").click();
  const q = await p.evaluate(() => ({ card: getComputedStyle(document.querySelector(".card.play")!).backgroundColor, text: getComputedStyle(document.querySelector(".qtext")!).color }));
  expect(lum(q.card)).toBeGreaterThan(0.85);
  expect(lum(q.text)).toBeLessThan(0.45);
  await shot(p, "w390-71-다크-문제");
  await ctx.close();
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await c2.route("https://mock.sheet.test/**", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"error":"code"}' }));
  const p2 = await c2.newPage();
  await p2.goto(SERVER);
  await shot(p2, "w390-00-학급코드");
  await c2.close();
});
