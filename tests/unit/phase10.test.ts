import { describe, expect, test } from "vitest";
import { REG, GROUPS, CHAPTERS } from "../../src/data/regions";
import { PHOTO_KEYS, THEME_KEYS, themeQ } from "../../src/quiz/themes";
import { finish, validate } from "../../src/quiz";
import { blank, normalize } from "../../src/game/player";
import { finishStage, nextQuestion, recordDone, startStage } from "../../src/game/stage";
import { stampToday, stampSlots, STAMP_GIFTS, giftItem } from "../../src/game/extras";
import { finishBook } from "../../src/game/activity";
import { MISSIONS, todayMission, missionReward } from "../../src/game/missions";
import { itemCond, itemOpen, gameOpen, GAME_COND, condSay } from "../../src/game/unlock";
import { GAMES } from "../../src/ui/games";
import { ITEMS } from "../../src/data/items";
import { GIFT_PATH } from "../../src/game/rewards";
import { today } from "../../src/core/util";

describe("10단계: 배낭 섬 · 주제 연습", () => {
  test("4번째 섬 ‘배낭 섬’과 새 주제 5개", () => {
    expect(CHAPTERS[3].name).toBe("배낭 섬");
    for (const k of ["school", "shop", "digital", "mybody", "coding"]) expect([...THEME_KEYS, ...PHOTO_KEYS]).toContain(k);
    expect(REG.filter((r) => r.ch === 3).map((r) => r.th[0])).toEqual(["school", "shop", "digital", "mybody", "coding", "school"]);
  });
  test("동전 세기 정답은 동전 합과 같아요", () => {
    for (let i = 0; i < 300; i++) {
      const raw = themeQ("shop-coin", 1 + (i % 5));
      if (raw.t !== "t:mcount") continue;
      const sum = [...String(raw.big).matchAll(/art\/money\/(\d+)\.webp/g)].reduce((a, m) => a + Number(m[1]), 0);
      expect(raw.ans).toBe(sum.toLocaleString("en-US") + "원");
    }
  });
  test("로봇 길 찾기: 정답 화살표대로 가면 별에 닿아요", () => {
    for (let i = 0; i < 300; i++) {
      const raw = themeQ("coding", 3);
      if (raw.t !== "t:robot") continue;
      const cells = [...String(raw.big).matchAll(/<i class="([a-z]*)">/g)].map((m) => m[1]);
      const me = cells.indexOf("me"), goal = cells.indexOf("goal");
      let x = me % 3, y = Math.floor(me / 3);
      for (const ch of [...String(raw.ans).replace(/\uFE0F/g, "")]) { if (ch === "➡") x++; if (ch === "⬅") x--; if (ch === "⬆") y--; if (ch === "⬇") y++; }
      expect(y * 3 + x).toBe(goal);
      const q = finish(raw.s, raw); expect(validate(q)).toBeNull();
    }
  });
  test("주제 연습: 10문제 모두 그 묶음 주제에서 나오고, 레벨은 오르지 않아요", () => {
    expect(GROUPS.filter((g) => !g.hide).map((g) => g.k)).toEqual(["clock", "cal", "shop", "world", "spot", "great", "flower", "ani"]);
    for (const g of GROUPS) for (const k of g.th) expect([...THEME_KEYS, ...PHOTO_KEYS]).toContain(k);
    const p = blank("pg1", "주제");
    const S = startStage(p, "x", false, "world-flag");
    for (let i = 0; i < 10; i++) { const q = nextQuestion(S, p); expect(q.t).toMatch(/^t:wf/); S.pts += 10; recordDone(S, p, true); }
    const hL = p.hL; finishStage(S, p); expect(p.hL).toBe(hL);
  });
});

describe("10단계: 출석 도장판 · 선생님 미션", () => {
  test("도장판은 1칸부터 7칸까지 차례로, 7칸 뒤에는 다시 1칸", () => {
    expect([1, 2, 7, 8, 14, 15].map(stampSlots)).toEqual([1, 2, 7, 1, 7, 1]);
    expect(STAMP_GIFTS.length).toBe(7);
  });
  test("칸마다 선물: 2번째 칸 힌트 +1, 5번째 칸 티켓, 7번째 칸 꾸미기 선물", () => {
    const p = blank("ps", "도장"); p.ac = 1; p.att = ["2026-10-01"];
    stampToday(p, "2026-10-05"); expect(p.ac).toBe(2); expect(p.bh).toBe(1);
    p.ac = 4; stampToday(p, "2026-10-08"); expect(p.tk).toBe(1);
    p.ac = 6; const n = p.own.length; stampToday(p, "2026-10-11"); expect(p.own.length).toBe(n + 1);
  });
  test("예전 기록은 출석한 날 수로 도장판을 시작해요", () => {
    const p = blank("po", "예전"); p.att = ["2026-10-01", "2026-10-02", "2026-10-03"];
    const s = stampToday(p, "2026-10-09"); expect(p.ac).toBe(4); expect(s.slot).toBe(4);
  });
  test("bh·ac는 저장·불러오기 때 지켜져요", () => {
    const p = normalize("p1", { n: "가", bh: 3, ac: 12 }); expect(p.bh).toBe(3); expect(p.ac).toBe(12);
    expect(normalize("p1", { n: "가", bh: 999 }).bh).toBe(20);
  });
  test("오늘의 미션은 날짜마다 정해지고, 두 선생님 모두 여러 가지 중 하나", () => {
    expect(MISSIONS[0].length).toBeGreaterThanOrEqual(6); expect(MISSIONS[1].length).toBeGreaterThanOrEqual(6);
    expect(todayMission(0, "2026-12-01").id).toBe(todayMission(0, "2026-12-01").id);
    const ids = new Set(["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07"].map((d) => todayMission(1, d).id));
    expect(ids.size).toBeGreaterThan(1);
  });
  test("미션 보상은 성과에 따라: 100점 티켓+40P(28단계: 스티커는 드물게), 90점 티켓+20P, 그 외 힌트 2개+10P", () => {
    const a = blank("pa"); const pt0 = a.pt; missionReward(a, 100); expect(a.tk).toBe(1); expect(a.stk.length).toBe(0); expect(a.pt).toBe(pt0 + 40);
    const b = blank("pb"); missionReward(b, 92); expect(b.tk).toBe(1); expect(b.stk.length).toBe(0); expect(b.pt).toBe(20);
    const c = blank("pc"); missionReward(c, 75); expect(c.tk).toBe(0); expect(c.bh).toBe(2); expect(c.pt).toBe(10);
  });
  test("‘바로 하기’ 단계를 100점으로 끝내면 두 미션 + 공동 미션(꾸미기 선물)", () => {
    const p = blank("pm", "미션"); p.day = today();
    let boxItems = 0;
    for (const t of [0, 1]) {
      const g = todayMission(t).go;
      if (g.book) { finishBook(p, { first: true, star: 3, full: true, count: 1 }); continue; } // 📖 책 읽기 미션
      const S = startStage(p, g.sub, !!g.map, g.grp);
      for (let i = 0; i < 10; i++) { nextQuestion(S, p); S.pts += 10; recordDone(S, p, true); }
      const r = finishStage(S, p);
      if (r.box?.includes("꾸미기 선물")) boxItems++; // 깜짝 상자에서 나온 아이템은 따로 세요
    }
    expect(p.th).toBe(1); expect(p.tm).toBe(1); expect(p.tj).toBe(1);
    expect(p.own.length - boxItems).toBe(1);
  });
});

describe("10단계: 지도 진행으로 열기", () => {
  test("싼 아이템은 처음부터, 비싼 아이템은 지도를 깨야", () => {
    const at = (rg: string) => normalize("pmap", { n: "가", rg, lo: 0 });
    const cheap = ITEMS.filter((i) => !i.ss && i.price < 80 && !GIFT_PATH[i.id]), dear = ITEMS.filter((i) => !i.ss && i.price >= 300 && !GIFT_PATH[i.id]);
    expect(cheap.length).toBeGreaterThan(10); expect(dear.length).toBeGreaterThan(0);
    for (const i of cheap) expect(itemOpen(i, at("0"))).toBe(true);
    for (const i of dear) { expect(itemOpen(i, at("0"))).toBe(false); expect(itemOpen(i, at("4".repeat(18)))).toBe(true); expect(itemCond(i)).toBe("ch:2"); }
    // 섬은 어느 섬이든 먼저 가도 돼요: 수정 섬만 다 깨도 수정 섬 물건이 열려요
    for (const i of dear) expect(itemOpen(i, at("0".repeat(12) + "444444"))).toBe(true);
  });
  test("꾸미기 선물은 열린 아이템 중에서", () => {
    const p = blank("pgf"); const g = giftItem(p); expect(g).toContain("꾸미기 선물");
    const it = ITEMS.find((i) => i.id === p.own[0])!; expect(itemOpen(it, blank("pgf0"))).toBe(true);
  });
  test("놀이 11가지는 모두 여는 길이 있고, 모험 · 책 · 학습방을 골고루 하면 열려요", () => {
    expect(GAMES.length).toBe(11);
    const p = blank("pgo"); for (const [k] of GAMES) { expect(GAME_COND[k]).toBeTruthy(); expect(gameOpen(k, p)).toBe(false); }
    expect(new Set(Object.values(GAME_COND).map((c) => c.split(":")[0]))).toEqual(new Set(["go", "reg", "ch", "book", "star"]));
    const q = normalize("pgo2", { n: "가", rg: "1", lo: 0 }); expect(gameOpen("memory", q)).toBe(true); expect(gameOpen("run", q)).toBe(false); expect(gameOpen("bubble", q)).toBe(false);
    q.bk = { jungle: 3 }; expect(gameOpen("bubble", q)).toBe(true);
    expect(condSay("reg:0")).toBe("무지개 마을을 통과하면"); expect(condSay("ch:0")).toBe("새싹 섬을 모두 통과하면"); expect(condSay("book:3")).toBe("책 3권을 다 읽으면"); expect(condSay("")).toBe("");
  });
});
