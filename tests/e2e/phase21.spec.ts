import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, subj, noHorizontalOverflow, info, solveIx, playStage, goHome, toLearn } from "./helpers";

/**
 * 20단계: 학습지 수준 개편 — 새 형식(⭕❌·장면·리듬·코딩·영어 지시문)을 실제 화면에서 풀어 봐요.
 * 화면 사진: shots/phase21/
 */
const demo = (p: Page, s: string, lv: number, t: string) => p.evaluate(([s, lv, t]) => (window as any).__kk.demoLv(s, lv, t), [s, lv, t] as const);
const IX = new Set(["trace", "match", "order", "tiles", "sort", "keypad", "findall", "speak", "dots", "paint", "play", "move", "code", "anim"]);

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
  ["m", 1, "lv:mcnt2"], ["m", 1, "lv:mscn"], ["m", 1, "lv:mframe"], ["m", 1, "lv:mpick"], ["m", 1, "lv:mread"], ["m", 1, "lv:mhear"], ["m", 1, "lv:mox1"], ["m", 1, "trace"], ["m", 1, "trace:count"], ["m", 1, "lv:mdots"], ["m", 1, "lv:mcnt"], ["m", 1, "lv:mord1"], ["m", 1, "lv:mgap"], ["m", 1, "lv:mcmp3"], ["m", 1, "lv:mmore"], ["m", 1, "lv:msay"], ["m", 1, "lv:mzero"], ["m", 1, "lv:mdotg"], ["m", 1, "lv:mdn1"], ["m", 1, "lv:msame"], ["m", 1, "lv:mback"], ["m", 1, "trace:mnext"], ["m", 1, "trace:mhear"], ["m", 1, "lv:mbsort"], ["m", 1, "lv:mord"], ["m", 1, "lv:mteen"], ["m", 1, "lv:mteenk"], ["m", 1, "lv:mread2"], ["m", 1, "lv:mscnk"], ["m", 1, "lv:mtable"], ["m", 1, "lv:mcmpn"], ["m", 1, "trace:mhear2"], ["m", 1, "lv:mtens"], ["m", 1, "trace:mprev"],
  ["m", 2, "lv:mjoin"], ["m", 2, "lv:maddp"], ["m", 2, "lv:msubp"], ["m", 2, "lv:mstrip"], ["m", 2, "lv:mjoin2"], ["m", 2, "lv:msplit"], ["m", 2, "lv:mhide"], ["m", 2, "lv:mexpr"], ["m", 2, "lv:mzero2"], ["m", 2, "lv:msplitk"], ["m", 2, "lv:mpair"], ["m", 2, "lv:mcomb"], ["m", 2, "lv:madd"], ["m", 2, "lv:msub"], ["m", 2, "lv:mox3"], ["m", 2, "lv:m10f"], ["m", 2, "trace:msum"], ["m", 2, "lv:mstory3"], ["m", 2, "lv:mcalc"], ["m", 2, "lv:msum"], ["m", 2, "lv:msayc"], ["m", 2, "lv:msign"], ["m", 2, "lv:m10k"], ["m", 2, "lv:mthree"], ["m", 2, "lv:mmiss"], ["m", 2, "lv:madd2f"], ["m", 2, "lv:msub2"], ["m", 2, "lv:mstep2"],
  ["m", 3, "lv:mflat"], ["m", 3, "lv:modd"], ["m", 3, "lv:mpos"], ["m", 3, "lv:mox2"], ["m", 3, "lv:mhole"], ["m", 3, "lv:mobj"], ["m", 3, "trace:mshape"], ["m", 3, "lv:mlr"], ["m", 3, "lv:mfsh"], ["m", 3, "lv:mshape"], ["m", 3, "lv:mcorner"], ["m", 3, "lv:mround"], ["m", 3, "lv:mfield"], ["m", 3, "lv:mshelf"], ["m", 3, "lv:mhalf"], ["m", 3, "lv:mdotl"], ["m", 3, "lv:mjoinp"], ["m", 3, "lv:mturn"], ["m", 3, "lv:mcube"], ["m", 3, "lv:mline3"],
  ["m", 4, "lv:mpat"], ["m", 4, "lv:mcls"], ["m", 4, "lv:mkind"], ["m", 4, "lv:msz"], ["m", 4, "lv:modkind"], ["m", 4, "lv:mpatm"], ["m", 4, "lv:mpats"], ["m", 4, "lv:mox4"], ["m", 4, "lv:mgcount"], ["m", 4, "lv:mpat2"], ["m", 4, "lv:mpatt"], ["m", 4, "lv:mlong"], ["m", 4, "lv:mcup"], ["m", 4, "lv:mgrow"], ["m", 4, "lv:mday"], ["m", 4, "lv:mpatw"], ["m", 4, "lv:mpatr"], ["m", 4, "lv:mclkp"], ["m", 4, "lv:mskip"], ["m", 4, "trace:mskip"], ["m", 4, "lv:mhow"], ["m", 4, "lv:mbug"], ["m", 4, "lv:mmat"],
  ["m", 5, "lv:mtno"], ["m", 5, "lv:m2ten"], ["m", 5, "lv:msolid"], ["m", 5, "lv:mroll"], ["m", 5, "lv:mtab"], ["m", 5, "lv:mhun"], ["m", 5, "lv:mrd"], ["m", 5, "lv:mdot10"], ["m", 5, "lv:mseq"], ["m", 5, "lv:mbig3"], ["m", 5, "lv:mcol"], ["m", 5, "lv:mhear3"], ["m", 5, "lv:mtho"], ["m", 5, "lv:mplace"], ["m", 5, "lv:mbuildc"], ["m", 5, "lv:mstamp"], ["m", 5, "lv:mord3"], ["m", 5, "lv:mmoney"], ["m", 5, "lv:mbet"], ["m", 5, "lv:mgrp"], ["m", 5, "lv:mhunk"], ["m", 5, "lv:mstory2"], ["m", 5, "lv:mox5"], ["m", 5, "lv:mtop"], ["m", 5, "lv:mcpat"], ["m", 5, "lv:mmat"], ["m", 5, "lv:mriddle"], ["m", 5, "lv:mcolc"], ["m", 5, "lv:msudo"], ["m", 5, "lv:mgrown"], ["m", 5, "lv:mbal"], ["m", 5, "trace:mhear3"],
  ["e", 1, "lv:eaox"], ["e", 1, "lv:easort"], ["e", 1, "lv:eafind"], ["e", 1, "lv:eahear"],
  ["e", 2, "lv:ewpic"], ["e", 2, "lv:ewhear"], ["e", 2, "lv:ewox"], ["e", 2, "lv:ewsort"],
  ["e", 3, "lv:escho"], ["e", 3, "lv:esord"], ["e", 3, "lv:esblank"], ["e", 3, "lv:esox"],
  ["e", 4, "lv:etrep"], ["e", 4, "lv:etmatch"], ["e", 4, "lv:etord"], ["e", 4, "lv:etox"],
  ["e", 4, "lv:etq"], ["e", 4, "lv:etbl"], ["e", 4, "lv:etwea"], ["e", 4, "lv:etmake"],
  ["s", 1, "lv:n1bsense"], ["s", 1, "lv:n1bsensm"], ["s", 1, "lv:n1asound"], ["s", 1, "lv:n1ox"], ["s", 1, "lv:n1asort"], ["s", 1, "lv:n1apetal"],
  ["s", 2, "lv:n2fside"], ["s", 2, "lv:n2fmatch"], ["s", 2, "lv:n2wday"], ["s", 2, "lv:n2ftank"],
  ["s", 3, "lv:n3agrow"], ["s", 3, "lv:n3aneed"], ["s", 3, "lv:n3wrain"], ["s", 3, "lv:n3framp"],
  ["s", 4, "lv:n4fice"], ["s", 4, "lv:n4fmixr"], ["s", 4, "lv:n4fmelt"], ["s", 4, "lv:n4fclip"],
  ["s", 5, "lv:n5borg"], ["s", 5, "lv:n5relec"], ["s", 5, "lv:n5rmach"], ["s", 5, "lv:n5rcirc"],
  ["a", 1, "lv:b1cfind"], ["a", 1, "lv:b1cpaint"], ["a", 1, "lv:b1ccode"], ["a", 1, "lv:b1ctshape"],
  ["a", 2, "lv:b2minst"], ["a", 2, "lv:b2mxylo"], ["a", 2, "lv:b2mcard"], ["a", 2, "lv:b2gmove"], ["a", 2, "lv:b2mclap"],
  ["a", 3, "lv:b3cmix"], ["a", 3, "lv:b3cmixp"], ["a", 3, "lv:b3torig"], ["a", 3, "lv:b3tcut"], ["a", 3, "lv:b3tfree"],
  ["a", 4, "lv:b4gdance"], ["a", 4, "lv:b4gsay"], ["a", 4, "lv:b4gface"], ["a", 4, "lv:b4gorder"],
  ["a", 5, "lv:b5tfree"], ["a", 5, "lv:b5thalf"], ["a", 5, "lv:b5cart"], ["a", 5, "lv:b5cartm"], ["a", 5, "lv:b5mfree"],
  ["c", 1, "lv:c1sfindr"], ["c", 1, "lv:c1dlisten"], ["c", 1, "lv:c1dgo"], ["c", 1, "lv:c1smove"], ["c", 1, "lv:c1story"],
  ["c", 2, "lv:c2dmean"], ["c", 2, "lv:c2sjump"], ["c", 2, "lv:c2sgo"], ["c", 2, "lv:c2sanim"], ["c", 2, "lv:c2sposeo"], ["c", 2, "lv:c2scount"],
  ["c", 3, "lv:c3lpack"], ["c", 3, "lv:c3lnext"], ["c", 3, "lv:c3lcolor"], ["c", 3, "lv:c3lbeat"], ["c", 3, "lv:c3lanim"], ["c", 3, "lv:c3lgo"],
  ["c", 4, "lv:c4fmaze"], ["c", 4, "lv:c4fswap"], ["c", 4, "lv:c4ffix"], ["c", 4, "lv:c4fmany"], ["c", 4, "lv:c4fstar"],
  ["c", 5, "lv:c5sfree"], ["c", 5, "lv:c5iif"], ["c", 5, "lv:c5irule"], ["c", 5, "lv:c5lrep"], ["c", 5, "lv:c5sgame"], ["c", 5, "lv:c5sscore"], ["c", 5, "lv:c5smovie"]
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
    await subj(p, "e", 4);
    await p.evaluate(() => { (window as any).__said = []; const s = window.speechSynthesis; s.speak = ((u: SpeechSynthesisUtterance) => { (window as any).__said.push([u.lang, u.text]); }) as any; });
    expect(await demo(p, "e", 4, "lv:etbl")).toBe(true);
    await expect(p.locator(".qtext")).toContainText("Choose the missing word.");
    await expect(p.locator(".kosub")).toContainText("빈칸에 알맞은 낱말");
    await p.locator("[data-act=speak]").click();
    await expect.poll(() => p.evaluate(() => (window as any).__said.some((x: string[]) => x[0] === "en-US" && /Choose the missing word/.test(x[1])))).toBe(true);
    await p.locator("[data-act=koHelp]").click();
    await expect.poll(() => p.evaluate(() => (window as any).__said.some((x: string[]) => x[0] === "ko-KR" && /빈칸에 알맞은 낱말/.test(x[1])))).toBe(true);
  });

  test("처음 틀리면 힌트가 저절로 나오고(힌트 수는 그대로), 두 번째에는 정답을 보여 줘요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "힌트저절로");
    await subj(p, "m", 2);
    expect(await demo(p, "m", 2, "lv:madd")).toBe(true);
    const hints = await p.locator(".hintb small").textContent();
    const q = (await info(p))!;
    const bad = [...Array(q.n).keys()].filter((x) => x !== q.k);
    await p.locator(`.opts .opt[data-arg="${bad[0]}"]`).click();
    await expect(p.locator(".nhelp .hpic .hb").first()).toBeVisible();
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
    await expect(p.locator(".tmsg")).toContainText("내가 하나 도와줄게");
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
      const top = s === "h" || s === "e" ? 4 : 5; // 국어 5단계(말하기) · 영어 5단계(읽기)는 문제가 아니라 따라 읽기 화면이에요(phase64)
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
