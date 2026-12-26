import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, expect, test } from "vitest";
import { ACTIVITY, BADGE, BOOK, GAME_PT, GOAL_PT, LV, MISSION_PT, STAMP, SUBJ_BADGE, TOPIC_BADGE } from "../../src/game/rewards";
import { finishAloud, finishBook, finishPerson } from "../../src/game/activity";
import { giftItem, giveRandomSticker, stampToday, STAMP_GIFTS, takeStkNews } from "../../src/game/extras";
import { MISSIONS } from "../../src/game/missions";
import { blank } from "../../src/game/player";
import { clearDevice } from "../../src/game/account";
import { GAME_NEED, itemNeed, TK_PRICE } from "../../src/game/unlock";
import { GAMES } from "../../src/ui/gameList";
import { GROUPS, GROUP_BY, REG } from "../../src/data/regions";
import { ITEMS, RETIRED, SETS } from "../../src/data/items";
import { STK } from "../../src/data/stickers";
import { SET_POWER } from "../../src/game/hub";
import { MEAL } from "../../src/game/care";
import { PT_RATE } from "../../src/config";
import { STORIES } from "../../src/data/stories";

const mem = new Map<string, string>();
(globalThis as any).localStorage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, String(v)), removeItem: (k: string) => void mem.delete(k), clear: () => mem.clear(), key: (i: number) => [...mem.keys()][i] ?? null, get length() { return mem.size; } };

/**
 * 🎁 보상 자동 점검: 기능을 더하거나 뺐을 때 보상 · 상점 · 스티커가 어긋나면 여기서 알려 줘요.
 * 실패하면 대부분 src/game/rewards.ts 의 표에 한 줄을 더하거나 빼면 돼요.
 */
const files = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : e.name.endsWith(".ts") ? [join(d, e.name)] : []));
const SRC = files("src").map((f) => [f.replace(/\\/g, "/"), readFileSync(f, "utf8")] as const);
const seq = (id: string) => { const p = blank(id, "시험"); return p; };
beforeEach(() => { localStorage.clear(); takeStkNews(); });

describe("빠진 보상이 없어요", () => {
  test("눌러서 여는 활동 화면은 모두 보상 표(ACTIVITY)에 있어요", () => {
    const main = SRC.find(([f]) => f === "src/main.ts")![1], ui = new Set(Object.values(ACTIVITY).map((a) => a.ui));
    const open = [...main.matchAll(/import\("\.\/ui\/(\w+)"\)/g)].map((m) => m[1]);
    expect(open.length).toBeGreaterThan(3);
    expect(open.filter((x) => !ui.has(x)), "새 활동 → rewards.ts 의 ACTIVITY 에 한 줄 더하기").toEqual([]);
    for (const u of ui) expect(existsSync(`src/ui/${u}.ts`), `없어진 활동 → ACTIVITY 에서 ${u} 빼기`).toBe(true);
  });
  test("주제마다 박사 배지가 있고, 없어진 주제의 배지는 없어요", () => {
    expect(Object.keys(TOPIC_BADGE).filter((k) => !k.includes("-")).sort()).toEqual(GROUPS.map((g) => g.k).filter((k) => !k.includes("-")).sort());
    for (const k of Object.keys(TOPIC_BADGE)) expect(GROUP_BY[k], k).toBeTruthy(); // "주제-탭" 배지도 진짜 있는 탭만
  });
  test("배지마다 얻는 길과 얻는 법 글 · 그림이 있어요", () => {
    const code = SRC.filter(([f]) => f !== "src/data/stickers.ts" && f !== "src/game/rewards.ts").map((x) => x[1]).join("\n");
    const given = new Set([...Object.values(TOPIC_BADGE), ...Object.values(SUBJ_BADGE)]);
    const ids = STK.filter((s) => s[3] === "special").map((s) => s[0]);
    expect(Object.keys(BADGE).sort()).toEqual([...ids].sort());
    for (const id of ids) {
      expect(given.has(id) || code.includes(`"${id}"`), `${id} 배지를 주는 곳이 없어요`).toBe(true);
      expect(existsSync(`public/art/stickers/${id}.webp`), id).toBe(true);
      const [, a, v] = BADGE[id]; if (a === "topic") expect(TOPIC_BADGE[v]).toBe(id);
    }
  });
  test("선생님 미션은 지금 있는 주제만 가리키고, 주제마다 미션이 있어요", () => {
    const all = MISSIONS.flat(), grp = all.map((m) => m.go.grp).filter(Boolean) as string[];
    for (const g of grp) expect(GROUP_BY[g], `없어진 주제 미션: ${g}`).toBeTruthy();
    for (const g of GROUPS.filter((x) => !x.k.includes("-"))) expect(grp, `미션이 없는 주제: ${g.name}`).toContain(g.k);
    expect(all.some((m) => m.go.book)).toBe(true);
    expect(new Set(all.map((m) => m.id)).size).toBe(all.length);
  });
  test("놀이방 놀이와 열리는 조건이 똑같이 맞아요", () => {
    expect(Object.keys(GAME_NEED).sort()).toEqual(GAMES.map((g) => g[0]).sort());
  });
  test("아이템 세트에는 모두 효과가 있어요", () => {
    expect(Object.keys(SET_POWER).sort()).toEqual(SETS.map((s) => s.id).sort());
  });
  test("아이마다 저장하는 기록은 '처음부터 다시 하기'에서 모두 지워져요", () => {
    const keys = new Set(SRC.flatMap(([, s]) => [...s.matchAll(/"(kk-[a-z0-9]+-)"/g)].map((m) => m[1]))); keys.delete("kk-rt-"); // 읽는 빠르기는 기기 것
    for (const k of keys) localStorage.setItem(k + "zz", "1");
    clearDevice("zz", true);
    expect([...keys].filter((k) => localStorage.getItem(k + "zz") !== null), "account.ts 의 DEV_KEYS 에 더하기").toEqual([]);
  });
  test("보상 숫자는 rewards.ts 한 곳에만 있어요", () => {
    const bad = SRC.flatMap(([f, s]) => s.split("\n").filter((l) => /\.pt\s*(\+=|=\s*N\([^)]*\.pt\)\s*\+)\s*\d/.test(l)).map((l) => `${f}: ${l.trim().slice(0, 80)}`));
    expect(bad, "포인트 숫자를 rewards.ts 로 옮기기").toEqual([]);
  });
});

describe("화면에 보이는 것 = 진짜 받는 것", () => {
  test("출석 사탕 7칸", () => {
    expect(STAMP_GIFTS.length).toBe(7);
    STAMP.forEach((g, i) => {
      localStorage.clear(); const p = seq("s" + i); p.ac = i; p.att = []; p.stk = [];
      // 이벤트 날이 아닌 날(배지가 섞이지 않게)
      const s = stampToday(p, "2026-10-08");
      expect(s.slot).toBe(i + 1); expect(p.pt, g.name).toBe(g.pt ?? 0); expect(p.bh).toBe(g.bh ?? 0); expect(p.tk).toBe(g.tk ?? 0);
      expect(p.stk.length).toBe(g.stk ? 1 : 0); expect(p.own.length).toBe(g.item ? 1 : 0);
    });
  });
  test("없앤 아이템은 선물로 나오지 않아요 · 다 모은 친구는 포인트로 받아요", () => {
    const p = seq("g1"); p.pg = 144; for (let i = 0; i < ITEMS.length; i++) giftItem(p, 400);
    for (const id of RETIRED) expect(p.own).not.toContain(id);
    const pt = p.pt; expect(giftItem(p, 400)).toContain("P"); expect(p.pt).toBeGreaterThan(pt);
    const q = seq("g2"); q.stk = STK.map((s) => s[0]); giveRandomSticker(q); expect(q.pt).toBeGreaterThan(0);
  });
  test("서버가 기억하는 칸을 넘지 않아요(지금 배포된 서버: 스티커 140 · 아이템 200)", () => {
    const gs = readFileSync("apps-script-code.gs", "utf8");
    // 코드는 스티커 300 · 아이템 500까지 늘렸어요. 사용자가 Apps Script를 다시 배포했다고 알려 주면 LIVE 를 바꿔요
    // (그 전에 넘기면 먼저 산 아이템부터 서버에서 사라져요!)
    const LIVE = { stk: 140, own: 200 };
    expect(STK.length).toBeLessThanOrEqual(LIVE.stk); expect(ITEMS.length).toBeLessThanOrEqual(LIVE.own);
    expect(STK.length).toBeLessThanOrEqual(Number(/strArr_\(d\.stk, 4, (\d+)\)/.exec(gs)![1]));
    expect(ITEMS.length).toBeLessThanOrEqual(Number(/strArr_\(d\.own, 20, (\d+)\)/.exec(gs)![1]));
  });
});

describe("책 · 말하기 · 위인 카드 보상", () => {
  test("책: 처음 크게, 끝까지 다시 들으면 하루 한 번 넉넉히, 휙휙 넘기면 조금만", () => {
    const p = seq("b1"), a = finishBook(p, { first: true, star: 3, full: false, count: 1 });
    expect(a.pt).toBe(BOOK.first + 3 * BOOK.firstStar); expect(p.dg).toBe(1); expect(p.stk).not.toContain("xo");
    expect(finishBook(p, { first: false, star: 3, full: false, count: 1 }).pt).toBe(BOOK.skim + 3 * BOOK.skimStar); expect(p.dg).toBe(1);
    expect(finishBook(p, { first: false, star: 3, full: true, count: 1 }).pt).toBe(BOOK.again + 3 * BOOK.againStar); expect(p.dg).toBe(2);
    expect(finishBook(p, { first: false, star: 3, full: true, count: 1 }).pt).toBeLessThan(BOOK.again);
    finishBook(p, { first: true, star: 1, full: true, count: BOOK.badgeAt }); expect(p.stk).toContain("xo"); expect(p.gk).toBe(1);
  });
  test("책 배지는 누구나 받을 수 있어요(파랑새반이 아니어도 책이 충분해요)", () => {
    expect(STORIES.filter((s) => s.cat !== "blue" && !s.pre).length).toBeGreaterThanOrEqual(BOOK.badgeAt);
  });
  test("말하기는 하루 첫 번만, 위인은 다 만나면 더", () => {
    const p = seq("a1"); expect(finishAloud(p, "h").pt).toBeGreaterThan(0); expect(finishAloud(p, "h").pt).toBe(0); expect(finishAloud(p, "e").pt).toBeGreaterThan(0); expect(p.dg).toBe(2);
    expect(finishPerson(p, 0).pt).toBeGreaterThan(finishPerson(p, 3).pt);
  });
});

describe("균형", () => {
  test("걸리는 시간에 비슷하게 받아요(1분에 2~15P)", () => {
    for (const a of Object.values(ACTIVITY)) { const r = a.pt / a.min; expect(r, a.name).toBeGreaterThanOrEqual(2); expect(r, a.name).toBeLessThanOrEqual(15); }
    expect(TK_PRICE, "티켓을 사서 놀이만 되풀이하면 손해여야 해요").toBeGreaterThan(GAME_PT);
  });
  test("하루 30분쯤 하는 친구: 밥을 주고도 며칠에 하나씩 살 수 있고, 상점은 두 달에서 일곱 달 동안 즐겨요", () => {
    const day = 3 * (85 * PT_RATE + 5) + GOAL_PT + MISSION_PT + STAMP.reduce((a, g) => a + (g.pt ?? 0), 0) / 7, left = day - 4 * MEAL.price;
    const shop = ITEMS.filter((i) => !i.ss && !RETIRED.has(i.id)), sum = shop.reduce((a, i) => a + i.price, 0), mid = shop.map((i) => i.price).sort((a, b) => a - b)[shop.length >> 1];
    expect(mid / left).toBeLessThan(3); expect(sum / left).toBeGreaterThan(60); expect(sum / left).toBeLessThan(210);
    expect(LV.hardFirst).toBeGreaterThan(LV.first * 2);
  });
  test("상점 아이템은 모두 탐험 지도 안에서 열려요", () => {
    for (const i of ITEMS) expect(itemNeed(i), i.name).toBeLessThanOrEqual(REG.length * 4);
  });
});
