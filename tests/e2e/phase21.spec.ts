import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, subj, noHorizontalOverflow, info, solveIx, playStage, goHome, toLearn } from "./helpers";

/**
 * 20단계: 학습지 수준 개편 — 새 형식(⭕❌·장면·리듬·코딩·영어 지시문)을 실제 화면에서 풀어 봐요.
 * 화면 사진: shots/phase21/
 */
const demo = (p: Page, s: string, lv: number, t: string) => p.evaluate(([s, lv, t]) => (window as any).__kk.demoLv(s, lv, t), [s, lv, t] as const);
const IX = new Set(["trace", "match", "order", "tiles", "sort", "keypad", "findall", "speak"]);

/** 지금 문제를 정답으로 풀어요(고르기는 정답 보기를 눌러요) */
async function solve(p: Page) {
  const q = (await info(p))!;
  if (IX.has(q.f)) await solveIx(p, q, false);
  else await p.locator(`.opts .opt[data-arg="${q.k}"]`).click();
  await expect(p.locator(".fb.good")).toBeVisible();
}

export const NEW_TYPES: [string, number, string][] = [
  ["h", 1, "lv:hname"], ["h", 1, "lv:hvow"], ["h", 1, "lv:hfirst"], ["h", 1, "lv:hox1"], ["h", 1, "lv:hfmatch"], ["h", 1, "lv:hsort"], ["h", 1, "lv:hfind"], ["h", 1, "lv:hlook"], ["h", 1, "lv:hjoin"], ["h", 1, "lv:hpart"], ["h", 1, "lv:hlisten"], ["h", 1, "lv:hganada"], ["h", 1, "trace:vow"], ["h", 1, "trace:first"],
  ["h", 2, "lv:hpw"], ["h", 2, "lv:hwp"], ["h", 2, "lv:hwm"], ["h", 2, "lv:hlw"], ["h", 2, "lv:hbat"], ["h", 2, "lv:hbatw"], ["h", 2, "lv:hspell"], ["h", 2, "lv:hmiss"], ["h", 2, "lv:hbuild"], ["h", 2, "lv:hsyl"], ["h", 2, "lv:hkind"], ["h", 2, "lv:hodd"], ["h", 2, "lv:hmean"], ["h", 2, "lv:hunit"], ["h", 2, "lv:hopp"], ["h", 2, "lv:hoppm"], ["h", 2, "lv:hchain"], ["h", 2, "trace:word"], ["h", 2, "trace:bat"], ["h", 2, "trace:miss"],
  ["h", 3, "lv:hsent"], ["h", 3, "lv:hps"], ["h", 3, "lv:hsp"], ["h", 3, "lv:hblank"], ["h", 3, "lv:hwho"], ["h", 3, "lv:hjosa"], ["h", 3, "lv:hjosa2"], ["h", 3, "lv:hmim"], ["h", 3, "lv:hhalf"], ["h", 3, "lv:hpun"], ["h", 3, "lv:hpsort"], ["h", 3, "lv:hgreet"], ["h", 3, "lv:hox3"], ["h", 3, "trace:sent"],
  ["h", 4, "lv:hstory"], ["h", 4, "lv:hnote"], ["h", 4, "lv:hox4"], ["h", 4, "lv:hsscene"], ["h", 4, "lv:hstoryl"], ["h", 4, "lv:hriddle"], ["h", 4, "lv:hseq"], ["h", 4, "lv:hdsent"], ["h", 4, "lv:hdtile"], ["h", 4, "lv:hdict"], ["h", 4, "trace:dict"],
  ["m", 1, "lv:mscn"], ["m", 1, "lv:mox1"], ["m", 1, "lv:mpos"], ["m", 1, "lv:modd"],
  ["m", 2, "lv:mmore"], ["m", 2, "lv:mlen"], ["m", 2, "lv:mweight"], ["m", 2, "lv:mshape"], ["m", 2, "lv:mox2"],
  ["m", 1, "lv:mlr"], ["m", 2, "lv:msolids"], ["m", 2, "trace:mjoin"], ["m", 3, "lv:mox3"], ["m", 3, "lv:msubp"], ["m", 3, "trace:msum"], ["m", 3, "lv:mstory3"], ["m", 4, "lv:mscnk"], ["m", 4, "lv:mcoin1"],
  ["m", 4, "lv:mscn20"], ["m", 4, "lv:mcoin2"], ["m", 4, "lv:mcoinm"], ["m", 4, "lv:mmore20"], ["m", 4, "lv:mclkox"],
  ["m", 5, "lv:madd20"], ["m", 5, "lv:msub20"], ["m", 5, "lv:mox5"], ["m", 5, "lv:msum20"], ["m", 5, "trace:msum5"], ["m", 4, "lv:mord20"], ["m", 4, "lv:mshop"],
  ["e", 1, "lv:eox1"], ["e", 1, "lv:esortL"], ["e", 1, "lv:efindL"], ["e", 1, "lv:elisten"],
  ["e", 2, "lv:etheme"], ["e", 2, "lv:ethemeL"], ["e", 2, "lv:eox2"], ["e", 2, "lv:esortF"],
  ["e", 3, "lv:evow"], ["e", 3, "lv:esight"], ["e", 3, "lv:esblank"], ["e", 3, "lv:eox3"],
  ["e", 4, "lv:escene"], ["e", 4, "lv:ecount"], ["e", 4, "lv:enum20"], ["e", 4, "lv:eox4"],
  ["e", 5, "lv:elike"], ["e", 5, "lv:ecolobj"], ["e", 5, "lv:efeel"], ["e", 5, "lv:eweather"], ["e", 5, "lv:eox5"], ["e", 5, "lv:esent2"], ["e", 5, "lv:eqam"],
  ["s", 1, "lv:ssense"], ["s", 1, "lv:ssensem"], ["s", 1, "lv:ssound"], ["s", 1, "lv:sox1"], ["s", 1, "lv:ssort1"], ["s", 1, "lv:sscene1"],
  ["s", 2, "lv:sseason"], ["s", 2, "lv:sseasono"], ["s", 2, "lv:swxm"],
  ["s", 3, "lv:sgrow"], ["s", 3, "lv:segg"], ["s", 3, "lv:sbaby"], ["s", 3, "lv:slive"],
  ["s", 4, "lv:stank"], ["s", 4, "lv:sstate"], ["s", 4, "lv:sfloat"], ["s", 4, "lv:swater"],
  ["s", 5, "lv:smag"], ["s", 5, "lv:smagf"], ["s", 5, "lv:stool"], ["s", 5, "lv:sday"],
  ["a", 1, "lv:ainst"], ["a", 1, "lv:asorti"], ["a", 1, "lv:acolf"],
  ["a", 2, "lv:arhy3"], ["a", 2, "lv:aclap"], ["a", 2, "lv:amix"], ["a", 2, "lv:amixo"],
  ["a", 3, "lv:aplay"], ["a", 3, "lv:anotes5"], ["a", 3, "lv:aox3"], ["a", 3, "lv:arhy5"],
  ["a", 4, "lv:ashapes"], ["a", 4, "lv:atoolm"], ["a", 4, "lv:astep"], ["a", 4, "lv:adraw"], ["a", 4, "lv:athing"], ["a", 4, "lv:ashapen"],
  ["a", 5, "lv:amove"], ["a", 5, "lv:asportm"], ["a", 5, "lv:aball"], ["a", 5, "lv:aspstep"], ["a", 5, "lv:amovel"], ["a", 5, "lv:asafe"],
  ["c", 1, "lv:cdir"], ["c", 1, "lv:cdirl"], ["c", 1, "lv:crobot1"], ["c", 1, "lv:corder"], ["c", 1, "lv:ctrack1"],
  ["c", 2, "lv:cfollow"], ["c", 2, "lv:csort"], ["c", 2, "lv:cfind"], ["c", 2, "lv:cox2"], ["c", 2, "lv:cdirl2"],
  ["c", 3, "lv:cloop"], ["c", 3, "lv:cloopk"], ["c", 3, "lv:cpat"], ["c", 3, "lv:crobotl"], ["c", 3, "lv:cloopL"], ["c", 3, "lv:cpato"],
  ["c", 4, "lv:cif"], ["c", 4, "lv:cifs"], ["c", 4, "lv:cifk"], ["c", 4, "lv:cifm"], ["c", 4, "lv:cifl"],
  ["c", 5, "lv:cdebug"], ["c", 5, "lv:crobot5"], ["c", 5, "lv:cfollow5"], ["c", 5, "lv:cox5"], ["c", 5, "lv:ctrack5"]
];

test.describe("20단계: 학습지 수준 개편", () => {
  test("새 문제 형식이 화면에 잘 나오고 정답으로 풀려요(형식별 화면 사진)", async ({ page: p }, ti) => {
    test.setTimeout(600_000);
    await p.goto(LOCAL);
    await enter(p, "개편");
    await subj(p, "m", 1);
    for (const [s, lv, t] of NEW_TYPES) {
      expect(await demo(p, s, lv, t), t).toBe(true);
      await expect(p.locator(".card.play .qtext")).toBeVisible();
      await noHorizontalOverflow(p);
      if (ti.project.name === "w390") { await p.waitForTimeout(250); await p.screenshot({ path: `shots/phase21/${s}${lv}-${t.replace("lv:", "")}.png` }); }
      await solve(p);
    }
  });

  test("영어 지시문은 영어로 읽고 🇰🇷 버튼은 한국어 도움말을 읽어요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "영어지시");
    await subj(p, "e", 3);
    await p.evaluate(() => { (window as any).__said = []; const s = window.speechSynthesis; s.speak = ((u: SpeechSynthesisUtterance) => { (window as any).__said.push([u.lang, u.text]); }) as any; });
    expect(await demo(p, "e", 3, "lv:esblank")).toBe(true);
    await expect(p.locator(".qtext")).toContainText("Choose the word for the blank.");
    await expect(p.locator(".kosub")).toContainText("빈칸에 알맞은 낱말");
    await p.locator("[data-act=speak]").click();
    await expect.poll(() => p.evaluate(() => (window as any).__said.some((x: string[]) => x[0] === "en-US" && /Choose the word/.test(x[1])))).toBe(true);
    await p.locator("[data-act=koHelp]").click();
    await expect.poll(() => p.evaluate(() => (window as any).__said.some((x: string[]) => x[0] === "ko-KR" && /빈칸에 알맞은 낱말/.test(x[1])))).toBe(true);
  });

  test("처음 틀리면 힌트가 저절로 나오고(힌트 수는 그대로), 두 번째에는 정답을 보여 줘요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "힌트저절로");
    await subj(p, "m", 3);
    expect(await demo(p, "m", 3, "lv:madd")).toBe(true);
    const hints = await p.locator(".hintb small").textContent();
    const q = (await info(p))!;
    const bad = [...Array(q.n).keys()].filter((x) => x !== q.k);
    await p.locator(`.opts .opt[data-arg="${bad[0]}"]`).click();
    await expect(p.locator('.tmsg img[alt="💡"]')).toHaveCount(1);
    await expect(p.locator(".hintb small")).toHaveText(hints!);
    if (ti.project.name === "w390") await p.screenshot({ path: "shots/phase21/zz-첫오답-힌트.png" });
    await p.waitForTimeout(1100);
    await p.locator(`.opts .opt[data-arg="${bad[1]}"]`).click();
    await expect(p.locator(".opts .opt.right")).toHaveCount(1);
    // 정답을 보여 준 뒤 다음 문제로 넘어가요
    await expect.poll(async () => (await info(p))?.key !== q.key, { timeout: 6000 }).toBe(true);
  });

  test("학습지형: 두 번째로 틀리면 정답 한 조각을 놓아 줘요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "조각힌트");
    await subj(p, "h", 1);
    expect(await demo(p, "h", 1, "lv:hsort")).toBe(true);
    const q = (await info(p))!;
    for (let k = 0; k < 2; k++) {
      await p.locator(`[data-act=ix][data-arg="s:${k}"]`).first().click();
      await p.locator(`[data-arg="b:${1 - q.x.items[k][1]}"]`).click();
      await p.waitForTimeout(1100);
    }
    await expect(p.locator(".tmsg")).toContainText("정답 한 개를 살짝");
  });

  test("과학·예체능·코딩도 1~5단계를 고르고 기록이 남아요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "새과목");
    for (const s of ["s", "a", "c"]) {
      await toLearn(p); await p.locator(`.subjs [data-act=lvpick][data-arg=${s}]`).click();
      await expect(p.locator("#lvm .lvc")).toHaveCount(5);
      await p.locator("[data-act=lvX]").click();
    }
    await subj(p, "c", 2);
    await expect(p.locator(".lvchip")).toContainText("2단계");
    await playStage(p);
    await goHome(p);
    await toLearn(p); await expect(p.locator(".subjs [data-arg=c] .lvtag")).toContainText("Lv.2");
    const lq = await p.evaluate(() => { const k = Object.keys(localStorage).find((x) => x.startsWith("kk-lq-")); return k ? localStorage.getItem(k) : ""; });
    expect(lq).toMatch(/^[1-5]{3}[0-3]{15}$/);
    expect(lq![2]).toBe("2");
    expect(+lq![3 + 10 + 1]).toBeGreaterThan(0);
  });
});

test.describe("20단계: 과목·단계마다 끝까지 풀어 보기", () => {
  for (const s of ["h", "m", "e", "s", "a", "c"]) {
    test(`${s}: 1~${s === "h" ? 4 : 5}단계 모두 처음부터 끝까지(가끔 틀리면서) 풀면 결과 화면이 나와요`, async ({ page: p }, ti) => {
      test.skip(ti.project.name !== "w390", "한 화면 크기에서만 길게 풀어 봐요");
      test.setTimeout(900_000);
      await p.goto(LOCAL);
      await enter(p, "끝까지" + s);
      const top = s === "h" ? 4 : 5; // 국어 5단계(말하기)는 문제가 아니라 따라 읽기 화면이에요(phase64)
      for (let lv = 1; lv <= top; lv++) {
        await subj(p, s, lv);
        const fmts: string[] = [];
        await playStage(p, { wrong: 0.25, fmts });
        await expect(p.locator(".result .score")).toBeVisible();
        if (lv === top) await p.screenshot({ path: `shots/phase21/zz-결과-${s}.png` });
        await goHome(p);
      }
    });
  }
});
