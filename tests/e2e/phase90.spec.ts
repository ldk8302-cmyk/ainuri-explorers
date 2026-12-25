import { expect, test } from "@playwright/test";
import { closeStamp, enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";
import { play, tap } from "./questPlayer";

/** 💎🎒🌋⭐ 90단계: 수정 · 배낭 · 용암 · 별빛 섬 — 24곳 96편의 놀이를 진짜 이야기 속에서 끝까지 해요(그림이 빠지지 않았는지도 함께) */
const NAME = ["별빛 하늘", "지구 지킴이", "퍼즐 동굴", "이야기 도서관", "세계 여행", "지혜왕의 성", "학교 가는 길", "꼬마 시장", "스마트 마을", "튼튼 몸 지킴이", "코딩 로봇 공장", "졸업의 성", "이야기 숲", "추리 탐정 사무소", "큰 수 광산", "꼬마 실험실", "영어 대화 마을", "용암 성", "예절 궁궐", "우주 기지", "셈쟁이 천문대", "코딩 우주선", "세계 영어 항구", "별빛 성"];
for (let r = 12; r < 36; r++) test(`${NAME[r - 12]}(${r}): 네 편의 놀이를 모두 하고 그림이 다 보여요`, async ({ page: p }) => {
  test.setTimeout(200_000);
  const lost: string[] = []; p.on("response", (x) => { if (/art\//.test(x.url()) && (x.status() >= 400 || !/image/.test(x.headers()["content-type"] || ""))) lost.push(x.url()); });
  await p.goto(LOCAL); await enter(p, "섬" + "가나다라마바사아자차카타파하고노도로모보소오조초"[r - 12]); await closeStamp(p);
  await p.evaluate((r) => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = "4".repeat(r) + "3" + "0".repeat(35 - r); P.pg = 4 * r + 3; k.render(); }, r);
  for (let e = 0; e < 4; e++) {
    await toMap(p); await p.locator(`.reg[data-arg="${r}"]`).click(); await expect(p.locator(".qeps li")).toHaveCount(4);
    await p.locator(e < 3 ? `.qeps [data-act=questGo][data-arg="${r}:${e}"]` : "#regm [data-act=regGo]").click({ timeout: 8000 }); await expect(p.locator(".quest .qnext")).toBeVisible();
    const s = await p.evaluate(() => { const x = (window as any).__kk.quest(), i = x.list.findIndex((s: any) => s.part === 2); x.i = i - 1; x.list[i - 1] = x.list[0]; return { at: i, ...JSON.parse(JSON.stringify(x.list[i])) }; });
    await tap(p, "next"); await p.waitForFunction((i) => (window as any).__kk.quest()?.i === i, s.at); await noHorizontalOverflow(p); await expect(p.locator(".quest .qnone")).toHaveCount(0);
    await play(p, s);
    await p.waitForFunction((i) => (window as any).__kk.quest()?.i === i + 1, s.at, { timeout: 14_000 });
    await p.locator("[data-act=qquit]").click(); await expect(p.locator(".v-map")).toBeVisible();
  }
  expect(lost).toEqual([]);
});
