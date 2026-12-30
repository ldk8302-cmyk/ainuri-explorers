import { test, expect, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { enter, goHome, info, LOCAL, noHorizontalOverflow, playStage, solveIx, traceGlyph, openTeacher, subj, passPw, toMap, storyDone } from "./helpers";

const DIR = "shots/phase34";
mkdirSync(DIR, { recursive: true });
const shot = async (p: Page, name: string, full = false) => {
  await p.waitForTimeout(700); // 팝업이 서서히 나타나는 애니메이션이 끝난 뒤 찍어요
  await p.screenshot({ path: `${DIR}/${name}.png`, fullPage: full });
};

async function demo(p: Page, s: string, d: number, t: string) {
  expect(await p.evaluate(([s, d, t]) => (window as any).__kk.demoIx(s, d, t), [s, d, t] as const)).toBe(true);
}
async function startPractice(p: Page, s = "h") {
  await subj(p, s);
  await expect(p.locator(".qtext")).toBeVisible();
}

test.describe("3단계: 학습지형 문제", () => {
  const FORMS: [string, number, string, string][] = [
    ["h", 1, "trace", "따라쓰기-한글"], ["m", 1, "trace", "따라쓰기-숫자"], ["e", 1, "trace", "따라쓰기-영어"],
    ["h", 3, "h:pw", "줄긋기-그림낱말"], ["h", 4, "h:anto", "줄긋기-반대말"], ["m", 2, "m:dots", "줄긋기-수량"],
    ["h", 3, "h:blank", "글자카드-빈칸"], ["h", 5, "h:dict", "받아쓰기"], ["h", 5, "h:sent", "순서-문장"], ["s", 3, "s:grow", "순서-한살이"],
    ["a", 3, "a:notes", "순서-계이름"], ["s", 3, "s:sort2", "분류-과학"], ["h", 2, "h:cat", "분류-낱말"],
    ["m", 2, "m:cnt", "숫자쓰기-세기"], ["m", 4, "m:calc", "숫자쓰기-계산"], ["m", 3, "m:shape", "모두찾기-도형"], ["a", 2, "a:col", "모두찾기-색"],
    ["e", 3, "e:listen", "듣고고르기-영어"], ["a", 3, "a:inst", "듣고고르기-악기"], ["e", 5, "e:spell", "철자카드"]
  ];

  test("모든 형식이 좁은 화면에 들어가고, 눌러서 풀 수 있어요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "형식왕");
    await startPractice(p);
    for (const [s, d, t, label] of FORMS) {
      await demo(p, s, d, t);
      await noHorizontalOverflow(p);
      if (ti.project.name === "w390") await shot(p, `3-${label}`, true);
      const q = (await info(p))!;
      if (q.f === "listen") await p.locator(`[data-act=pick][data-arg="${q.k}"]`).click();
      else await solveIx(p, q, false);
      await expect(p.locator(".fb.good"), label).toBeVisible();
      if (ti.project.name === "w390" && ["줄긋기-그림낱말", "분류-과학", "따라쓰기-한글", "모두찾기-도형"].includes(label)) await shot(p, `3-${label}-정답`, true);
    }
  });

  test("끌어서 놓기(드래그)로도 풀 수 있어요: 글자 카드·줄 긋기·분류", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "드래그");
    await startPractice(p);
    const drag = async (from: string, to: string) => {
      const a = (await p.locator(`[data-drag="${from}"]`).boundingBox())!, b = (await p.locator(to).first().boundingBox())!;
      await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down();
      await p.mouse.move(a.x + a.width / 2 + 20, a.y + a.height / 2 + 20, { steps: 4 });
      await expect(p.locator(".ghost-drag")).toHaveCount(1);
      await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
      await p.mouse.up();
      await expect(p.locator(".ghost-drag")).toHaveCount(0);
    };
    // 글자 카드: 빈칸으로 끌어요
    await demo(p, "h", 3, "h:blank");
    let q = (await info(p))!;
    await drag(`t:${q.x.pool.indexOf(q.x.need[0])}`, "[data-drop=slot]");
    await expect(p.locator(".fb.good")).toBeVisible();
    // 줄 긋기: 왼쪽 카드를 오른쪽 짝으로
    await demo(p, "h", 3, "h:pw");
    q = (await info(p))!;
    for (let i = 0; i < q.x.L.length; i++) await drag(`L:${i}`, `[data-drop="R:${q.x.m[i]}"]`);
    await expect(p.locator(".fb.good")).toBeVisible();
    await expect(p.locator(".mlines path")).toHaveCount(q.x.L.length); // 이은 선이 남아요
    // 분류: 카드를 바구니로
    await demo(p, "m", 2, "m:5");
    q = (await info(p))!;
    for (let i = 0; i < q.x.items.length; i++) await drag(`s:${i}`, `[data-drop="b:${q.x.items[i][1]}"]`);
    await expect(p.locator(".fb.good")).toBeVisible();
  });

  test("따라 쓰기: 손으로 쓰면 통과, 낙서는 다시 쓰기, 다시 쓰기 버튼은 지워요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "글씨왕");
    await startPractice(p);
    await demo(p, "h", 1, "trace");
    await expect(p.locator(".tpad .tnums text").first()).toHaveText("1"); // 획 순서 번호
    // 낙서
    await traceGlyph(p, [[[0, 96], [30, 98], [60, 96]]]);
    await expect(p.locator(".tpad .tink path")).toHaveCount(1);
    await p.locator("[data-act=ix][data-arg='tr:clear']").click();
    await expect(p.locator(".tpad .tink path")).toHaveCount(0);
    await traceGlyph(p, [[[0, 96], [60, 96]]]);
    await p.locator("[data-act=ix][data-arg='tr:check']").click();
    await expect(p.locator(".fb.soft")).toContainText("−3점");
    await expect(p.locator(".tpad .tdemo.again")).toHaveCount(1); // 순서 안내를 다시 보여 줘요
    // 제대로 쓰기
    const g = (await info(p))!.x.g;
    const strokes = await p.evaluate((g) => (window as any).__kk.glyph(g), g);
    await traceGlyph(p, strokes, 3);
    await expect(p.locator(".fb.good")).toContainText("+7점");
  });

  test("세 번 틀리면 정답을 보여 주고 다음으로 넘어가요(학습지형)", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "세번");
    await startPractice(p, "m");
    await demo(p, "m", 4, "m:calc");
    const q = (await info(p))!;
    const bad = String(q.x.n + 1);
    for (let t = 0; t < 3; t++) { for (const c of bad) await p.locator(`[data-arg="k:${c}"]`).click(); await p.locator(`[data-arg="k:ok"]`).click(); }
    await expect(p.locator(".fb.good")).toContainText(`정답은 ${q.x.n}`);
    await expect(p.locator(".kdisp")).toHaveText(String(q.x.n));
    await expect(p.locator("[data-act=next]")).toBeVisible();
    await expect.poll(async () => (await info(p))?.i, { timeout: 5000 }).toBe(q.i + 1);
  });

  test("한 단계에 학습지형 문제가 3~4개 섞여 나오고 끝까지 풀 수 있어요", async ({ page: p }) => {
    test.setTimeout(300_000);
    await p.goto(LOCAL);
    await enter(p, "섞어서");
    for (const s of ["h", "m", "e", "s", "a"]) {
      const fmts: string[] = [];
      await subj(p, s);
      await playStage(p, { wrong: 0.25, fmts });
      const ix = fmts.filter((f) => f !== "mc" && f !== "listen");
      expect(ix.length + fmts.filter((f) => f === "listen").length, `${s}: ${fmts}`).toBeGreaterThanOrEqual(3);
      expect(fmts.length).toBe(10);
      await goHome(p);
    }
    // 선생님 화면: 형식별 정답률이 쌓였어요
    await openTeacher(p);
    await expect(p.locator(".fmtc").first()).toBeVisible();
    await expect(p.locator(".fmtgrid")).not.toContainText("0문제0문제");
  });
});

test.describe("4단계: 이벤트·미니게임·스티커·출석", () => {
  test("처음 들어오면 출석 도장 + 티켓, 놀이 상자에서 카드 짝 맞추기 → 스티커", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await p.locator("#nm").fill("출석왕");
    await p.locator("[data-act=gender][data-arg=f]").click();
    await p.locator("[data-act=enter]").click();
    await passPw(p);
    await expect(p.locator(".stampart")).toBeVisible();
    await expect(p.locator(".mbox")).toContainText("모으면"); // 출석만으로는 티켓을 주지 않아요
    if (ti.project.name === "w390") await shot(p, "4-출석도장");
    await p.locator("[data-act=stampOk]").click();
    await expect(p.locator(".aday.today.on")).toHaveCount(1);
    if (ti.project.name === "w390") await shot(p, "4-홈", true);
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].tk = 1; k.st.P[k.st.me].lo = 60; k.st.P[k.st.me].pg = Math.max(k.st.P[k.st.me].pg || 0, 60); }); // 목표를 달성했다고 치고
    await p.locator(".rooms [data-act=games]").click();
    await expect(p.locator(".gmenu")).toContainText("티켓 1장");
    if (ti.project.name === "w390") await shot(p, "4-놀이상자", true);
    await p.locator("[data-act=gstart][data-arg=memory]").click();
    await expect(p.locator(".mcard")).toHaveCount(12);
    if (ti.project.name === "w390") await shot(p, "4-카드짝");
    const cards: string[] = await p.evaluate(() => (window as any).__kk.games.gameState().cards);
    const done = new Set<number>();
    // 한 번 틀려 보기(실패는 없어요)
    const a = 0, b = cards.findIndex((c, i) => i > 0 && c !== cards[0]);
    await p.locator(`[data-arg="m:${a}"]`).click(); await p.locator(`[data-arg="m:${b}"]`).click();
    await expect(p.locator(".mcard.up")).toHaveCount(0, { timeout: 3000 });
    for (let i = 0; i < cards.length; i++) {
      if (done.has(i)) continue;
      const j = cards.findIndex((c, k) => k !== i && c === cards[i]);
      await p.locator(`[data-arg="m:${i}"]`).click(); await p.locator(`[data-arg="m:${j}"]`).click();
      done.add(i); done.add(j);
    }
    await expect(p.locator(".gwin")).toBeVisible();
    await expect(p.locator(".stkwin")).toContainText("스티커를 받았어요");
    if (ti.project.name === "w390") await shot(p, "4-보상");
    await p.locator(".gwin [data-act=book]").click();
    await expect(p.locator(".stk.on")).toHaveCount(await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].stk.length; }));
    if (ti.project.name === "w390") await shot(p, "4-스티커북", true);
    // 티켓을 다 쓰면 놀이 버튼이 잠겨요(그림 그리기는 무료)
    await p.locator(".tabs [data-act=tab][data-arg=home]").click();
    await p.locator(".rooms [data-act=games]").click();
    await expect(p.locator(".gbtn.off")).toHaveCount(10); // 11가지 중 그림 그리기만 무료
    await p.locator("[data-act=gstart][data-arg=spot]").click({ force: true }); // 잠긴 버튼(aria-disabled)을 눌러도
    await expect(p.locator(".note", { hasText: "티켓이 필요해요" })).toBeVisible();
  });

  test("다른 그림·숨은 그림·카드 짝·비눗방울·그림 그리기 모두 끝까지 할 수 있어요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "놀이왕");
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].tk = 10; k.st.P[k.st.me].lo = 60; k.st.P[k.st.me].pg = Math.max(k.st.P[k.st.me].pg || 0, 60); });
    const open = async (g: string) => {
      // 놀이 기회(한 번에 2번)는 따로 시험해요: 여기서는 매번 채워 둬요
      await p.evaluate(() => { const k = (window as any).__kk; localStorage.removeItem("kk-play-" + k.st.me); });
      await p.locator(".rooms [data-act=games]").first().click();
      await p.locator(`[data-act=gstart][data-arg=${g}]`).click();
      await expect(p.locator(`.g-${g}`)).toBeVisible();
    };
    const G = () => p.evaluate(() => (window as any).__kk.games.gameState());
    const finish = async () => { await expect(p.locator(".gwin")).toBeVisible({ timeout: 8000 }); await p.locator(".gwin [data-act=home]").click(); await expect(p.locator(".hero")).toBeVisible(); };

    await open("spot");
    if (ti.project.name === "w390") await shot(p, "4-다른그림");
    await noHorizontalOverflow(p);
    const sp = (await G()).items as unknown[]; expect(sp).toHaveLength(5);
    for (let i = 0; i < sp.length; i++) await p.locator(`.sphit[data-arg="c:${i}"]`).first().click({ force: true });
    await finish();

    await open("hidden");
    if (ti.project.name === "w390") await shot(p, "4-숨은그림");
    const items = (await G()).items as { t: number }[];
    for (let t = 0; t < 8; t++) await p.locator(`[data-arg="i:${items.findIndex((x) => x.t === t)}"]`).click({ force: true });
    await finish();

    await open("memory");
    const cards = (await G()).cards as string[];
    for (const c of new Set(cards)) for (const i of cards.map((x, k) => (x === c ? k : -1)).filter((x) => x >= 0)) await p.locator(`[data-arg="m:${i}"]`).click({ force: true });
    await finish();

    await open("bubble");
    await expect(p.locator(".bub").first()).toBeVisible({ timeout: 6000 });
    await p.evaluate(() => { (window as any).__kk.games.arc().left = 0.3; });
    await finish();
    expect(await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].stk.filter((x: string) => !x.startsWith("x")).length; })).toBe(4); // 배지(이벤트) 빼고 · 처음엔 판마다 꼭, 하루 6개까지(그 뒤 놀이는 포인트만)

    await open("draw");
    await expect(p.locator(".sk")).toHaveCount(16); // 그림책 장면 16가지
    await p.locator(".sk").first().click();
    await p.locator("[data-arg='o:brush']").click();
    const box = (await p.locator("#dcv").boundingBox())!;
    await p.mouse.move(box.x + 60, box.y + 60); await p.mouse.down(); await p.mouse.move(box.x + 200, box.y + 160, { steps: 10 }); await p.mouse.up();
    await p.locator("[data-arg='c:#3a86ff']").click();
    await p.mouse.move(box.x + 80, box.y + 220); await p.mouse.down(); await p.mouse.move(box.x + 240, box.y + 230, { steps: 10 }); await p.mouse.up();
    if (ti.project.name === "w390") await shot(p, "4-그림그리기", true);
    await p.locator("[data-arg='x:save']").click();
    await expect(p.locator(".gwin")).toBeVisible();
    await p.locator(".gwin [data-act=book]").click();
    await expect(p.locator(".gal figure")).toHaveCount(1);
    expect(await p.locator(".gal .galz img").getAttribute("src")).toMatch(/^data:image\/jpeg/);
    // 그림은 서버로 가는 기록에 들어가지 않아요
    expect(await p.evaluate(() => { const k = (window as any).__kk; return JSON.stringify(k.st.P[k.st.me]).includes("data:image"); })).toBe(false);
  });

  test("100점이면 이벤트(티켓), 레벨이 오르면 인증서", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "인증서"); await storyDone(p);
    // 날짜마다 바뀌는 ‘오늘의 미션’ 티켓은 빼고 확인해요
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].th = 1; k.st.P[k.st.me].tm = 1; });
    await toMap(p); await p.locator("[data-act=adventure]").click(); // 이벤트는 본게임(탐험 모험)에서
    await playStage(p, { wrong: 0 });
    await p.locator(".rgift").click(); // 받은 것은 🎁 선물 상자 안에
    await expect(p.locator(".evbox")).toContainText("100점");
    await expect(p.locator(".evbox")).not.toContainText("레벨 업"); // 모험은 학습방에서 고른 단계를 올리지 않아요
    await expect(p.locator("[data-act=cert]")).toHaveCount(0);
    if (ti.project.name === "w390") await shot(p, "4-이벤트결과", true);
    const me = () => p.evaluate(() => { const k = (window as any).__kk, q = k.st.P[k.st.me]; return { tk: q.tk, lv: [q.hL, q.mL], xl: q.stk.includes("xl") }; });
    expect(await me()).toEqual({ tk: 1, lv: [1, 1], xl: false }); // 이벤트 1장(출석은 티켓 없음)
    // 레벨 업 = 학습방 단계를 처음 습득했을 때
    await p.locator(".gok").click(); await goHome(p); await subj(p, "m", 1); await playStage(p, { wrong: 0 });
    await p.locator(".rgift").click();
    expect(await me()).toEqual({ tk: 2, lv: [1, 1], xl: true }); // 2단계째 응원 티켓 1장
    await p.locator("[data-act=cert]").click();
    await expect(p.locator(".certimg")).toBeVisible({ timeout: 8000 });
    expect(await p.locator(".certimg").getAttribute("src")).toMatch(/^data:image\/png/);
    await expect(p.locator("a[download]")).toHaveAttribute("download", /탐험가인증서/);
    if (ti.project.name === "w390") await shot(p, "4-인증서", true);
    await p.locator("[data-act=home]").click();
    await expect(p.locator(".hero")).toBeVisible();
  });

  test("틀린 문제는 다음 날 ‘복습’으로 나와요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "복습");
    await subj(p, "m");
    await playStage(p, { wrong: 1 });
    await goHome(p);
    // 하루가 지난 것처럼 날짜를 옮겨요
    await p.evaluate(() => {
      const k = (window as any).__kk, key = "kk-rv-" + k.st.me;
      const rows = JSON.parse(localStorage.getItem(key) || "[]");
      rows.forEach((r: any) => { r.d = "2000-01-01"; });
      localStorage.setItem(key, JSON.stringify(rows));
      k.render();
    });
    await expect(p.locator(".rvnote")).toBeVisible();
    await subj(p, "m");
    await expect(p.locator(".rvchip")).toBeVisible();
    await playStage(p, { wrong: 0 });
    await goHome(p);
  });

  test("20분이 지나면 ‘눈 쉬어요’ 창(잠깐 기다려야 닫혀요)", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "눈쉬기");
    await p.evaluate(() => (window as any).__kk.rest(2));
    await expect(p.locator("#rest")).toBeVisible();
    await expect(p.locator("#restBtn")).toBeDisabled();
    if (ti.project.name === "w390") await shot(p, "4-눈쉬기");
    // 글이 칸 밖으로 넘치거나 두 줄로 나뉘지 않아요
    expect(await p.locator("#rest .rdo li").evaluateAll((l) => l.filter((x) => x.scrollWidth > x.clientWidth + 1).length)).toBe(0);
    expect(await p.locator("#rest h2").evaluate((h) => h.getBoundingClientRect().height)).toBeLessThan(45);
    await expect(p.locator("#restBtn")).toBeEnabled({ timeout: 4000 });
    await expect(p.locator("#rest .rdo li.ok")).toHaveCount(3);
    await p.locator("#restBtn").click();
    await expect(p.locator("#rest")).toHaveCount(0);
  });

  test("계절 한정 아이템: 12월에는 크리스마스, 7월에는 안 보여요", async ({ page: p }, ti) => {
    await p.clock.setFixedTime(new Date("2026-12-16T10:00:00"));
    await p.goto(LOCAL);
    await enter(p, "산타");
    await expect(p.locator(".today .seasonbar")).toContainText("크리스마스");
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].pt = 3000; k.st.P[k.st.me].lo = 60; k.st.P[k.st.me].pg = Math.max(k.st.P[k.st.me].pg || 0, 60); k.render(); });
    await p.locator(".tabs [data-arg=shop]").click();
    await p.locator("[data-act=cat][data-arg=\"4\"]").click();
    await expect(p.locator(".item.season")).toHaveCount(2);
    for (const [cat, id] of [["4", "t_santa"], ["1", "o_santa"], ["8", "g_snow"]]) {
      await p.locator(`[data-act=cat][data-arg="${cat}"]`).click();
      await p.locator(`[data-act=preview][data-arg=${id}]`).click();
      await p.locator("[data-act=buy]").click();
      await expect(p.locator(`[data-act=preview][data-arg=${id}] .tag.on`)).toBeVisible();
    }
    await p.locator(`[data-act=cat][data-arg=\"9\"]`).click();
    await expect(p.locator(".setcard.done")).toContainText("크리스마스");
    if (ti.project.name === "w390") await shot(p, "4-크리스마스", true);
    await p.clock.setFixedTime(new Date("2027-07-01T10:00:00"));
    await p.locator("[data-act=cat][data-arg=\"1\"]").click();
    await expect(p.locator("[data-arg=o_hanbok]")).toHaveCount(0);   // 설날 한정은 안 보여요
    await expect(p.locator("[data-arg=o_santa]")).toHaveCount(1);    // 이미 산 건 보여요
  });
});
