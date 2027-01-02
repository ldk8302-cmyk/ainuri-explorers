/** 🖥️ 가로 큰 화면(16:10 태블릿이 기준 · 4:3도): 꽉 차고, 아무것도 화면 밖으로 나가지 않아요 */
import { expect, test, type Frame, type Page } from "@playwright/test";
import { LOCAL } from "./helpers";

async function enter(p: Page): Promise<Frame> {
  await p.goto(LOCAL + "?wide=on"); await expect(p.locator("iframe[name=kkwide]")).toBeVisible();
  const f = p.frame("kkwide")!;
  await f.locator("#nm, #tapgo").first().waitFor(); if (await f.locator("#tapgo").count()) await f.locator("#tapgo").click().catch(() => { /* */ });
  await f.locator("#nm").fill("하늘이"); await f.locator("[data-act=gender][data-arg=f]").click(); await f.locator("[data-act=enter]").click();
  for (let k = 0; k < 2 && (await f.locator("#pwv").waitFor({ timeout: 3000 }).then(() => true, () => false)); k++) { for (const i of [0, 1, 2]) await f.locator(`#pwv [data-act=pwPick][data-arg="${i}"]`).click(); await p.waitForTimeout(600); }
  await f.locator("[data-act=stampOk]").click({ timeout: 4000 }).catch(() => { /* */ });
  return f;
}
const act = (f: Frame, a: string, arg = "") => f.evaluate(([a, arg]) => { const e = document.createElement("button"); e.dataset.act = a; e.dataset.arg = arg; document.querySelector("#app")!.append(e); e.click(); e.remove(); }, [a, arg]);
/** 보이는 상자들이 모두 화면 안에 있어요 */
const out = (f: Frame, sel: string) => f.evaluate((sel) => [...document.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.left < -3 || r.top < -3 || r.right > innerWidth + 3 || r.bottom > innerHeight + 3); }).map((e) => e.className), sel);

for (const [name, width, height] of [["16:10", 1280, 800], ["4:3", 1024, 768]] as const) test.describe(name, () => {
  test.use({ viewport: { width, height }, isMobile: false });
  test(`홈 · 장소 길 · 수업 · 문제가 ${name} 화면에 꽉 차요`, async ({ page }, info) => {
    test.skip(info.project.name !== "w360", "가로 화면은 한 번만 봐요");
    const errs: string[] = []; page.on("pageerror", (e) => errs.push(e.message));
    const f = await enter(page);
    const shown = (sel: string, n: number) => expect.poll(() => f.evaluate((sel) => [...document.querySelectorAll<HTMLImageElement>(sel)].filter((i) => i.naturalWidth > 100 && i.getBoundingClientRect().width > 60).length, sel)).toBe(n);
    // 홈: 네 친구와 누리가 함께 가는 그림 · 친구가 있는 방 세 개
    await shown(".wgo .wbg, .wroom .wbg", 4); await expect(f.locator(".wroom")).toHaveCount(3); expect(await out(f, ".wgo, .wroom, .wq")).toEqual([]);
    // 장소 길: 네 걸음 카드마다 친구 그림
    await f.evaluate(() => (window as any).__kk.place(7)); await expect(f.locator(".pstep")).toHaveCount(4); await shown(".pstep .ppic > img", 4); expect(await out(f, ".pstep")).toEqual([]);
    // 수업 표지: 친구 비율(언니가 곰보다 커요)
    await act(f, "lvGo", "m:1"); await expect(f.locator(".lzbox .lzteam .two")).toBeVisible(); expect(await out(f, ".lzbox, .lzbox button")).toEqual([]);
    const h = (s: string) => f.locator(s).evaluate((e) => e.getBoundingClientRect().height); expect(await h(".lzteam .two")).toBeGreaterThan(await h(".lzteam .lzpu"));
    await f.evaluate(() => document.querySelectorAll(".modal").forEach((e) => e.remove()));
    // 문제: 보기는 화면 안, 맞힌 뒤에도 문제판 크기는 그대로
    await act(f, "lvQuiz", "m:1"); await expect(f.locator(".card.play")).toBeVisible();
    await f.evaluate(() => (window as any).__kk.demoLv("m", 2, "", "") || (window as any).__kk.any("e", 2)); expect(await out(f, ".card.play, .card.play .opt, .card.play .plate")).toEqual([]);
    const box = () => f.locator(".card.play").evaluate((e) => Math.round(e.getBoundingClientRect().height)), before = await box();
    await f.evaluate(() => { const P = (window as any).__kk.play, S = P.currentStage(); S.ok = Math.max(0, S.q.opts.indexOf(S.q.ans)); S.lock = true; P.draw(); });
    await expect(f.locator(".yaypal .fr")).toBeVisible(); await expect(f.locator(".nextb")).toBeVisible(); expect(await box()).toBe(before);
    // 숨은 그림 · 다른 그림: 그림과 찾을 것이 모두 화면 안 · 끝나면 친구가 단추를 가리지 않아요
    await f.evaluate(() => { const q = (window as any).__kk; Object.assign(q.st.P[q.st.me], { tk: 9, pg: 60, lo: 60 }); });
    await act(f, "gstart", "spot"); await expect(f.locator(".g-spot .spanel")).toHaveCount(2); expect(await out(f, ".g-spot .spanel, .g-spot button:not(.hz):not([data-arg^='i:'])")).toEqual([]);
    await act(f, "gquit"); await act(f, "gstart", "hidden"); await expect(f.locator(".htargets .ht img")).toHaveCount(8); expect(await out(f, ".hfield, .ht, .g-hidden .gtop button")).toEqual([]);
    for (let i = 0; i < 8; i++) await act(f, "g", `i:${i}`);
    await expect(f.locator(".gwin")).toBeVisible({ timeout: 9000 }); await expect(f.locator(".gwfr .fr")).toHaveCount(4); expect(await out(f, ".gwin, .gwin > button, .gwfr .fr")).toEqual([]);
    expect(await f.evaluate(() => { const B = [...document.querySelectorAll(".gwin > button")].map((e) => e.getBoundingClientRect()), F = [...document.querySelectorAll(".gwfr .fr")].map((e) => e.getBoundingClientRect()); return B.some((b) => F.some((r) => Math.min(b.right, r.right) - Math.max(b.left, r.left) > 24 && Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top) > 24)); })).toBe(false);
    expect(errs).toEqual([]);
  });
});

/** 📱 여러 화면: 휴대폰(세로는 돌려 보여 줘요) · 주소창이 뜬 폰 · 작은 폰 · 펼친 폴더블 · 넓은 화면 */
test.describe("여러 화면", () => {
  test.use({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
  test("어떤 크기에서도 틀이 화면을 꼭 채우고 홈이 잘리지 않아요", async ({ page }, info) => {
    test.skip(info.project.name !== "w360", "한 번만 봐요");
    const f = await enter(page); await expect(f.locator(".whome")).toBeVisible();
    const IN = ".wgo, .wroom, .wq, .wplay, .wname, .whome .chips span, .btabs button, .whome svg.av";
    const fits = async (n: string, w: number, h: number) => {
      await expect.poll(() => page.evaluate(() => { const r = document.querySelector("iframe")!.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round).map((x) => x + 0); }).then((r) => r.every((x, i) => Math.abs(x - [0, 0, w, h][i]) <= 2)), { message: n, timeout: 4000 }).toBe(true);
      expect(await out(f, IN), n).toEqual([]); expect(await f.evaluate(() => document.documentElement.scrollHeight - innerHeight), n).toBeLessThanOrEqual(2);
    };
    const S = [[844, 390], [740, 290], [640, 320], [568, 320], [932, 330], [390, 844], [360, 620], [320, 568], [884, 768], [768, 884], [1024, 1366], [1920, 1080], [1400, 600]];
    for (const [w, h] of S) { await page.setViewportSize({ width: w, height: h }); await fits(`${w}×${h}`, w, h); }
    // 알림 줄이 떠도(인터넷 안내 등) 아래가 밀려 잘리지 않아요
    await page.setViewportSize({ width: 740, height: 340 });
    await f.evaluate(() => { const n = document.createElement("div"); n.className = "note warn"; n.textContent = "인터넷을 확인해 주세요."; document.querySelector("#app > .title")!.after(n); });
    await fits("알림 줄", 740, 340);
    // 🛠️ 관리자 줄 · 세로로 든 폰(사용자가 보내 준 사진)
    await f.evaluate(() => { document.querySelector("#app > .note")!.outerHTML = `<div class="note opbar opon"><b>🛠️ 관리자</b><span class="opbt"><button class="ghost">🏫 반 바꾸기</button><button class="ghost">나가기</button></span></div>`; });
    await page.setViewportSize({ width: 412, height: 840 }); await fits("관리자 줄", 412, 840); await page.setViewportSize({ width: 740, height: 340 });
    // 글자판이 올라왔다 내려가도 원래대로 돌아와요
    await f.evaluate(() => { document.querySelector("#app > .note")!.remove(); const i = document.createElement("input"); i.id = "tt"; document.querySelector("#app")!.append(i); i.focus(); });
    await page.setViewportSize({ width: 740, height: 160 }); await page.waitForTimeout(900); await f.evaluate(() => document.getElementById("tt")!.remove());
    await page.setViewportSize({ width: 740, height: 340 }); await fits("글자판 내린 뒤", 740, 340);
  });
});

test.describe("문제판 크기", () => {
  test.use({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
  test("그리기 · 색칠 · 고르기가 휴대폰에서도 문제 자리를 꽉 채워요", async ({ page }, info) => {
    test.skip(info.project.name !== "w360", "한 번만 봐요");
    const f = await enter(page); await act(f, "lvQuiz", "m:1"); await expect(f.locator(".card.play")).toBeVisible();
    const part = (t: [string, number, string], sel: string) => f.evaluate(async ([t, sel]) => { (window as any).__kk.demoLv(t[0], t[1], t[2], ""); await new Promise((r) => setTimeout(r, 450)); const c = document.querySelector(".card.play")!.getBoundingClientRect(), q = document.querySelector(".card.play .qtext")!.getBoundingClientRect(), e = document.querySelector(sel as string)!.getBoundingClientRect(); return e.height / (c.bottom - q.bottom); }, [t, sel] as const);
    expect(await part(["a", 1, "lv:b1ctline"], "#tpad")).toBeGreaterThan(0.5); expect(await f.evaluate(() => { const r = document.querySelector("#tpad")!.getBoundingClientRect(), c = document.querySelector(".card.play > .ix")!.getBoundingClientRect(); return Math.max(r.height / c.height, r.width / (c.width - 220)); })).toBeGreaterThan(0.8);
    // 커진 칸에서도 그린 자리가 꼭 맞아요: 안내선 위를 그리면 같은 자리에 선이 생겨요
    const at = await f.evaluate(() => { const p = document.querySelector<SVGPathElement>("#tpad .tguide path")!, m = p.getScreenCTM()!, L = p.getTotalLength(); return [0, 0.25, 0.5, 0.75, 1].map((t) => { const q = p.getPointAtLength(L * t); return { x: q.x, y: q.y, sx: q.x * m.a + m.e, sy: q.y * m.d + m.f }; }); });
    await f.evaluate((at) => { const e = document.querySelector("#tpad")!, go = (t: string, a: any) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 7, clientX: a.sx, clientY: a.sy })); go("pointerdown", at[0]); at.slice(1).forEach((a) => go("pointermove", a)); }, at);
    const d = (await f.locator("#tcur").getAttribute("d"))!.match(/-?[\d.]+/g)!.map(Number); at.forEach((a, i) => { expect(Math.abs(d[i * 2] - a.x)).toBeLessThan(1); expect(Math.abs(d[i * 2 + 1] - a.y)).toBeLessThan(1); });
    await f.evaluate(() => document.dispatchEvent(new PointerEvent("pointercancel", { pointerId: 7 })));
    expect(await part(["a", 1, "lv:b1ccode"], ".pnt")).toBeGreaterThan(0.6);
    expect(await part(["m", 2, "lv:mjoin"], ".opts")).toBeGreaterThan(0.85); expect(await part(["s", 5, "lv:n5relec"], ".fgrid")).toBeGreaterThan(0.8);
    for (const t of [["a", 1, "lv:b1ctline"], ["c", 5, "lv:c5lrep"], ["h", 4, "lv:hstory"], ["a", 5, "lv:b5mfreem"]] as [string, number, string][]) { await part(t, ".card.play"); expect(await out(f, ".card.play > .ix, .card.play > .opts, .card.play button:not(.quit)"), t[2]).toEqual([]); }
    expect(await f.evaluate(async () => { (window as any).__kk.demoLv("h", 4, "lv:hstory", ""); await new Promise((r) => setTimeout(r, 450)); const q = document.querySelector(".qtext")!; return q.scrollHeight - q.clientHeight; })).toBeLessThanOrEqual(1);
  });
});

for (const [name, W, H] of [["세로로 든 휴대폰", 412, 840], ["가로 휴대폰", 840, 412]] as [string, number, number][]) test.describe("밀기 · 창 " + name, () => {
  test.use({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true });
  test("섬은 한 번 밀면 한 섬 넘어가 그대로 있고, 놀이방은 위아래로 밀려요", async ({ page }, info) => {
    test.skip(info.project.name !== "w360", "한 번만 봐요");
    const f = await enter(page), cdp = await page.context().newCDPSession(page), up = H > W, fw = Math.max(W, H), fh = Math.min(W, H);
    // 틀 안에서 본 방향(가로 · 세로)으로 진짜 손가락처럼 밀어요
    const drag = async (x: number, y: number, dx: number, dy: number) => {
      const at = (t: number) => { const a = fw * x + dx * t, b = fh * y + dy * t; return up ? { x: W - b, y: a } : { x: a, y: b }; };
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [at(0)] });
      for (let i = 1; i <= 10; i++) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [at(i / 10)] }); await page.waitForTimeout(16); }
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await page.waitForTimeout(900);
    };
    const isle = () => f.evaluate(() => { const r = document.getElementById("isrow")!, on = [...r.children].findIndex((c) => c.classList.contains("on")), c = r.children[on] as HTMLElement; return [on, Math.abs(c.offsetTop + c.offsetHeight / 2 - r.clientHeight / 2 - r.scrollTop) < 4]; });
    await act(f, "tab", "map"); await expect(f.locator("#isrow")).toBeVisible();
    await drag(0.3, 0.6, 0, -130); expect(await isle()).toEqual([1, true]);
    await drag(0.3, 0.6, 0, -130); expect(await isle()).toEqual([2, true]);
    await drag(0.3, 0.4, 0, 130); expect(await isle()).toEqual([1, true]);
    await act(f, "games"); await expect(f.locator(".pgv")).toBeVisible();
    await drag(0.4, 0.8, 0, -150); expect(await f.evaluate(() => document.querySelector(".pgv")!.scrollTop)).toBeGreaterThan(100);
    // 상점: 물건도 종류 단추도 위아래로(사용자 요청). 옆으로 넘치는 것이 없고, 고른 종류와 화살표가 가려지지 않아요
    await act(f, "tab", "shop"); await act(f, "cat", "4"); await expect(f.locator(".v-shop .pgv")).toBeVisible(); expect(await f.locator(".v-shop .pgr").count()).toBe(0);
    const shop = await f.evaluate(() => { const q = (s: string) => document.querySelector<HTMLElement>(".v-shop " + s)!, v = q(".pgv"), c = q(".cats"), on = q(".cats .on").getBoundingClientRect(), C = c.getBoundingClientRect(), V = v.getBoundingClientRect(), b = q(".pgb.r").getBoundingClientRect(); return { side: v.scrollWidth - v.clientWidth + c.scrollWidth - c.clientWidth, on: on.top >= C.top - 1 && on.bottom <= C.bottom + 1, arrow: b.top >= V.bottom - 1 }; });
    expect(shop).toEqual({ side: 0, on: true, arrow: true });
    await drag(0.8, 0.6, 0, -120); expect(await f.evaluate(() => document.querySelector(".v-shop .pgv")!.scrollTop)).toBeGreaterThan(60);
    const c0 = await f.evaluate(() => document.querySelector(".cats")!.scrollTop), cx = await f.evaluate(() => { const r = document.querySelector(".cats")!.getBoundingClientRect(); return (r.left + r.width / 2) / innerWidth; });
    await drag(cx, 0.6, 0, -120); expect(Math.abs((await f.evaluate(() => document.querySelector(".cats")!.scrollTop)) - c0)).toBeGreaterThan(40);
    await expect(f.locator(".game")).toHaveCount(0); // 밀었을 뿐 놀이가 열리지는 않아요
  });
  test("창은 밀지 않아도 한 화면에 다 들어와요", async ({ page }, info) => {
    test.skip(info.project.name !== "w360", "한 번만 봐요");
    const f = await enter(page); await f.evaluate(() => { (window as any).__kkFx = 1; (window as any).__kk.parent.pass(); });
    await act(f, "tab", "map"); const me = await f.evaluate(() => (window as any).__kk.st.me as string);
    for (const [a, g] of [["reg", "0"], ["friend", me], ["report", me], ["lvpick", "h"], ["acct", ""], ["settings", ""], ["install", ""], ["stkHelp", ""], ...["gate", "share", "reset", "del", "bak", "priv", "guide", "more", "out"].map((k) => ["acctStep", k])]) {
      await act(f, a, g); await expect(f.locator(".modal > .mbox").last(), a + g).toBeVisible();
      await expect.poll(() => f.evaluate(() => { const m = [...document.querySelectorAll<HTMLElement>(".modal > .mbox")].pop()!, r = m.getBoundingClientRect(); return [m, ...m.querySelectorAll<HTMLElement>(".fscr")].every((e) => e.scrollHeight <= e.clientHeight + 3 && e.scrollWidth <= e.clientWidth + 3) && r.top >= 0 && r.bottom <= innerHeight + 1; }), { message: a + ":" + g, timeout: 2500 }).toBe(true);
      await f.evaluate(() => document.querySelectorAll(".modal").forEach((e) => e.remove()));
    }
  });
});

test.describe("홈 배경", () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  test("산 배경은 이름표 뒤까지 꽉 찬 카드로 보이고, 말풍선은 얼굴을 가리지 않아요", async ({ page }, info) => {
    test.skip(info.project.name !== "w360", "한 번만 봐요");
    const f = await enter(page); await f.evaluate(() => { const k = (window as any).__kk, p = k.st.P[k.st.me]; p.own.push("g_castle"); p.eq.sc = "g_castle"; k.render(); });
    await expect(f.locator(".whome .stage.hasbg > svg.scene")).toBeVisible();
    await expect.poll(() => f.evaluate(() => { const q = (s: string) => document.querySelector(s)!.getBoundingClientRect(), h = q(".whome .hero"), b = q(".whome .stage > svg.scene"), w = q(".whome .wtop"), g = q(".whome .wquick"); return b.top <= w.top + 2 && b.left <= h.left + 2 && b.right >= h.right - 2 && b.bottom < g.top && [...document.querySelectorAll(".whome .wq")].every((e) => e.getBoundingClientRect().right <= h.right + 1); })).toBe(true);
    const low = await f.evaluate(() => { const b = document.getElementById("sbub")!, a = document.querySelector(".whome .stage > svg.av")!.getBoundingClientRect(); b.textContent = "소미 선생님 미션 같이 해 볼까?"; b.style.display = "block"; return (b.getBoundingClientRect().bottom - a.top) / a.height; });
    expect(low).toBeLessThan(0.27); // 눈은 머리 아래쪽(키의 3분의 1)에 있어요
  });
});

test.describe("상점 벗기", () => {
  test.use({ viewport: { width: 412, height: 840 }, isMobile: true, hasTouch: true });
  test("망토와 가방을 벗으면 상점 캐릭터에서도 바로 사라지고, 가방은 망토 밑으로 들어요", async ({ page }, info) => {
    test.skip(info.project.name !== "w360", "한 번만 봐요");
    const f = await enter(page); await f.evaluate(() => { const k = (window as any).__kk, p = k.st.P[k.st.me]; p.own.push("k_red", "b_bag", "a_glass"); p.eq = { cp: "k_red", bg: "b_bag" }; k.render(); });
    await act(f, "tab", "shop"); await act(f, "cat", String(await f.evaluate(() => [...document.querySelectorAll<HTMLElement>(".cats button")].find((e) => e.textContent!.includes("신발"))!.dataset.arg)));
    const on = () => f.evaluate(() => [...document.querySelectorAll(".shopstage svg.av image")].map((e) => e.getAttribute("href")!).filter((h) => /k_red|b_bag/.test(h)).map((h) => (h.includes("k_red") ? "망토" : "가방")));
    expect(await on()).toEqual(["가방", "망토"]); // 가방을 먼저 그려요 = 망토 밑
    for (const [id, left] of [["k_red", ["가방"]], ["b_bag", []]] as [string, string[]][]) {
      const t = f.locator(`.item[data-arg="${id}"]`).first(); await t.scrollIntoViewIfNeeded(); await page.waitForTimeout(300); await t.tap();
      await f.locator(".shopstage [data-act=wear]").tap(); await expect.poll(on).toEqual(left);
      expect(await f.evaluate((id) => Object.values((window as any).__kk.st.P[(window as any).__kk.st.me].eq).includes(id), id)).toBe(false);
    }
  });
});

test("메뉴는 얇게 · 제목은 설정 창에, 만지지 않아도 화면이 꺼지지 않게 해요", async ({ page }, info) => {
  test.skip(info.project.name !== "w360", "한 번만 봐요");
  // 기기의 "화면 켜 두기"를 흉내 내서 언제 걸고 다시 거는지 세어요
  await page.addInitScript(() => { const T = window.top as any; T.__wl ??= []; Object.defineProperty(navigator, "wakeLock", { configurable: true, value: { request: async () => { const l: any = new EventTarget(); l.released = false; T.__wl.push(l); return l; } } }); });
  await page.setViewportSize({ width: 1280, height: 800 }); const f = await enter(page), held = () => page.evaluate(() => (window as any).__wl.filter((l: any) => !l.released).length);
  await expect.poll(held).toBe(1);
  await page.evaluate(() => (window as any).__wl.forEach((l: any) => { l.released = true; l.dispatchEvent(new Event("release")); })); expect(await held()).toBe(0); // 기기가 풀어 버려도
  await f.locator('.tabs [data-arg="shop"]').click(); await expect.poll(held).toBe(1); // 만지면 다시
  await expect(f.locator("header.title")).toBeHidden();
  const r = await f.evaluate(() => { const n = document.querySelector(".btabs")!.getBoundingClientRect(); return { w: n.width, cut: [...document.querySelectorAll<HTMLElement>(".btabs .tl, .btabs .ti")].filter((e) => { const b = e.getBoundingClientRect(); return b.left < n.left || b.right > n.right || b.bottom > n.bottom; }).length }; });
  expect(r.w).toBeLessThanOrEqual(80); expect(r.cut).toBe(0);
  await f.locator(".tset").click(); await expect(f.locator(".setlogo")).toContainText("아이누리 탐험대"); await page.waitForTimeout(400);
  for (let i = 0; i < 5; i++) await f.locator(".setlogo").click(); // 선생님 화면으로 가는 길은 그대로
  await expect(f.locator("#acctm")).toHaveCount(0); await expect(f.locator('[data-act="tpin"]')).toBeVisible();
});

test("상점 무대: 배경이 칸 끝까지 꽉 차고 캐릭터는 바닥에 서요", async ({ page }, info) => {
  test.skip(info.project.name !== "w360", "한 번만 봐요");
  await page.setViewportSize({ width: 1280, height: 800 }); const f = await enter(page);
  await f.evaluate(() => { const k = (window as any).__kk, p = k.st.P[k.st.me]; p.own.push("g_class"); p.eq = { sc: "g_class" }; k.render(); }); await act(f, "tab", "shop"); await act(f, "cat", "8");
  for (const pv of [false, true]) {
    if (pv) await act(f, "preview", "g_class"); await page.waitForTimeout(300);
    const g = await f.evaluate(() => { const R = (s: string) => document.querySelector(s)!.getBoundingClientRect(), c = R(".shopstage"), b = R(".shopstage svg.scene"), a = R(".shopstage svg.av"), chip = R(".shopstage .chips"), bar = document.querySelector(".shopstage .pvbar")?.getBoundingClientRect(); const end = bar ? bar.top : c.bottom - 6; return { side: b.left <= c.left + 7 && b.right >= c.right - 7, top: b.top <= c.top + 7, bottom: b.bottom >= end - 1, feet: Math.abs(a.bottom - chip.top) < 16, bar: !bar || bar.bottom <= c.bottom }; });
    expect(g, String(pv)).toEqual({ side: true, top: true, bottom: true, feet: true, bar: true });
  }
});

for (const [w, h] of [[412, 840], [840, 412], [1280, 800], [1024, 768], [768, 884]]) test(`첫 화면 ${w}×${h}: 제목은 크게, 시작 단추는 가운데 크게`, async ({ page }, info) => {
  test.skip(info.project.name !== "w360", "한 번만 봐요");
  await page.addInitScript(() => { (window as any).__tapStart = true; }); await page.setViewportSize({ width: w, height: h }); await page.goto(LOCAL + "?wide=on");
  const f = page.frame("kkwide")!; await expect(f.locator("#tapgo .stbtn")).toBeVisible(); await page.waitForTimeout(1500);
  const g = await f.evaluate(() => { const W = innerWidth, H = innerHeight, R = (s: string) => { const e = document.querySelector(s)!, r = document.createRange(); r.selectNodeContents(e); return s === ".stt" ? r.getBoundingClientRect() : e.getBoundingClientRect(); }, t = R(".stt"), b = R(".stbtn"), s = R(".stsub");
    const inside = [".stt", ".stbtn", ".stnuri", ".stf.f1", ".stf.f3"].filter((q) => { const r = R(q); return r.left < -6 || r.top < -6 || r.right > W + 6 || r.bottom > H + 6; });
    return { off: Math.abs(b.left + b.width / 2 - W / 2) < 6 && Math.abs(t.left + t.width / 2 - W / 2) < 6, title: t.width / W > 0.58, btn: b.width / W > 0.35 && b.height > 120, apart: t.bottom <= s.bottom && s.bottom < b.top && b.top - s.bottom < 60 && s.top - t.bottom < 60, inside }; });
  expect(g).toEqual({ off: true, title: true, btn: true, apart: true, inside: [] });
});

/** 사용자 요청: 윗줄이 겹치지 않고, 오락실 · 생각 놀이터 · 놀이 상자가 따로 한 단락씩 */
for (const [w, h] of [[840, 412], [1280, 800], [1024, 768]]) test(`놀이방 ${w}×${h}: 윗줄이 겹치지 않고 세 단락으로 나뉘어요`, async ({ page }, info) => {
  test.skip(info.project.name !== "w360", "한 번만 봐요"); await page.setViewportSize({ width: w, height: h });
  const f = await enter(page); await f.evaluate(() => { const k = (window as any).__kk; k.rg("4".repeat(36)); k.render(); }); await act(f, "games"); await expect(f.locator(".v-games .pgv > .fzone")).toHaveCount(3);
  const g = await f.evaluate(() => { const R = (e: Element) => e.getBoundingClientRect(), P = document.querySelector(".v-games .pgv")!, top = [".fhead", ".ftk", ".pchance"].map((s) => R(document.querySelector(".v-games " + s)!));
    const over = top.some((a, i) => top.some((b, j) => i < j && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)), W = R(P).width;
    const box = R(document.querySelector(".v-games .pgv > .tbgo")!), toyIn = [...document.querySelectorAll(".v-games .pgv > .tbgo *")].every((e) => R(e).right <= box.right + 1);
    return { over, right: top.every((a) => a.right <= innerWidth && a.bottom <= R(P).top + 1), rows: [...document.querySelectorAll(".v-games .pgv > .fzone")].every((e) => R(e).width > W * 0.8), cards: [...document.querySelectorAll(".v-games .pgv .gbtn")].every((e) => e.scrollWidth <= e.clientWidth + 2), toyIn }; });
  expect(g).toEqual({ over: false, right: true, rows: true, cards: true, toyIn: true });
  await f.locator(".v-games .tbgo").click(); await expect(f.locator(".tbox")).toBeVisible();
});

/** 사용자 요청: 그림책 종이 말고는 모두 위아래로 넘겨요 */
test("옆으로 미는 칸이 없어요: 지도 · 스티커북 · 놀이 상자 · 카드 목록 · 그림 고르기", async ({ page }, info) => {
  test.skip(info.project.name !== "w360", "한 번만 봐요"); await page.setViewportSize({ width: 1280, height: 800 });
  const f = await enter(page); await f.evaluate(() => { const k = (window as any).__kk; k.rg("4".repeat(36)); k.st.P[k.st.me].tk = 9; k.render(); });
  for (const [a, g, sel] of [["tab", "map", "#isrow"], ["tab", "book", ".v-book .pgv"], ["toys", "", ".v-toys .pgv"], ["topic", "world", ".tcscr .pgv"], ["topic", "great", ".tcscr .pgv"], ["topic", "ani", ".tcscr .pgv"], ["topic", "shop", ".tcscr .pgv"], ["gstart", "draw", ".g-draw .pgv"]]) {
    await f.evaluate(() => document.querySelectorAll(".modal").forEach((e) => e.remove())); await act(f, a, g); await expect(f.locator(sel), a + g).toBeVisible();
    const r = await f.evaluate((sel) => { const e = document.querySelector(sel)!; return { down: e.scrollHeight > e.clientHeight + 20, side: [...document.querySelectorAll("*")].filter((x) => x.clientWidth > 120 && x.scrollWidth > x.clientWidth + 6 && /auto|scroll/.test(getComputedStyle(x).overflowX)).map((x) => x.className) }; }, sel);
    expect(r, a + ":" + g).toEqual({ down: true, side: [] });
  }
});
