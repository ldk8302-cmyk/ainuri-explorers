/** 📖 책 · 🎤 말하기 · 👑 위인 카드 · 🎮 놀이: 문제 단계(stage.ts)가 아닌 활동을 끝냈을 때 보상 주기 */
import { today, N } from "../core/util";
import { TEACHERS } from "../data/regions";
import { STK_BY } from "../data/stickers";
import { giftItem, giveSticker, luckySticker, stkLabel, goalStep, mixBonus, takeStkNews } from "./extras";
import { giftNews } from "./unlock";
import { missionReward, todayMission, type MissionCtx } from "./missions";
import { rollDay, type Player } from "./player";
import { ALOUD, BOOK, FIRST_PT, gamePt, GUIDE_PT, LESSON_PT, PERSON_ALL, PERSON_PT, PLACE_PT } from "./rewards";

export interface Gain { pt: number; lines: string[] }
/** 포인트와 경험치를 함께(이번 주 점수에도 세요) */
function add(p: Player, n: number) { p.pt = N(p.pt) + n; p.xp = N(p.xp) + n; p.wx = N(p.wx) + n; p.ts = Date.now(); }
/** 오늘 처음이면 true(기기마다 하루 한 번) */
function firstToday(k: string): boolean {
  try { if (localStorage.getItem(k) === today()) return false; localStorage.setItem(k, today()); } catch { /* */ }
  return true;
}
/** 선생님 미션 확인: 성공한 것마다 선물, 둘 다 하면 꾸미기 선물 */
export function checkMissions(p: Player, mc: MissionCtx, noTk = false): string[] {
  const out: string[] = [];
  (["th", "tm"] as const).forEach((k, t) => {
    if (p[k] || !todayMission(t).ok(mc)) return;
    p[k] = 1;
    out.push(`👩‍🏫 ${TEACHERS[t].n} 미션 성공! ${missionReward(p, mc.sc, noTk)}`);
  });
  if (p.th && p.tm && !p.tj) { p.tj = 1; out.push(`💞 두 미션 성공! ${giftItem(p)}`); }
  return out;
}

/** 책 한 권 끝 · first: 처음 다 읽음 · star: 질문 별(0~3) · full: 넘기지 않고 끝까지 들음 · count: 지금까지 다 읽은 책 수 */
export function finishBook(p: Player, o: { first: boolean; star: number; full: boolean; count: number }): Gain {
  rollDay(p);
  const s = Math.max(0, Math.min(3, o.star)), again = !o.first && o.full && firstToday("kk-bd-" + p.id);
  const pt = o.first ? BOOK.first + s * BOOK.firstStar : again ? BOOK.again + s * BOOK.againStar : BOOK.skim + s * BOOK.skimStar;
  add(p, pt);
  const lines: string[] = [];
  if (o.count >= BOOK.badgeAt && giveSticker(p, "xo")) lines.push(`🏅 ${STK_BY.xo[1]} ${STK_BY.xo[2]} 배지!`);
  if (o.first) { const id = luckySticker(p); if (id) lines.push(`🧸 ${stkLabel(id)} 스티커!`); }
  if (o.first || o.full) { // 휙휙 넘긴 책은 오늘의 목표 · 미션으로 세지 않아요
    lines.push(...checkMissions(p, { sub: "x", map: false, mapPass: null, sc: s >= 3 ? 100 : 90, hu: 0, first: 0, book: true }), ...goalStep(p), ...mixBonus(p, "book"));
  }
  return { pt, lines: [...lines, ...takeStkNews(), ...giftNews(p)] };
}

/** 문장 10개 말하기 · 읽기 끝: 하루 첫 번만 포인트와 오늘의 목표 */
export function finishAloud(p: Player, lang: "h" | "e"): Gain {
  rollDay(p);
  if (!firstToday((lang === "e" ? "kk-rae-" : "kk-ra-") + p.id)) return { pt: 0, lines: takeStkNews() };
  const pt = ALOUD[lang]; add(p, pt);
  return { pt, lines: [`${lang === "e" ? "📖 오늘의 영어 읽기" : "🎤 오늘의 말하기"} +${pt}P`, ...goalStep(p), ...mixBonus(p, "aloud"), ...takeStkNews(), ...giftNews(p)] };
}

const CARD_ALL: Record<string, string> = { great: "👑 위인을 모두 만났어요!", world: "🌏 모든 나라를 여행했어요!", spot: "🏛️ 유명한 곳을 모두 가 봤어요!" };
/** 위인 · 나라 · 유명한 곳 카드 한 장의 이야기와 퀴즈를 처음 끝냈을 때(left: 아직 ⭐이 없는 카드 수) */
export function finishPerson(p: Player, left: number, kind = "great"): Gain {
  rollDay(p);
  const pt = PERSON_PT + (left <= 0 ? PERSON_ALL : 0);
  add(p, pt);
  return { pt, lines: [...(left <= 0 ? [`${CARD_ALL[kind]} +${PERSON_ALL}P`] : []), ...mixBonus(p, "cards"), ...giftNews(p)] };
}

/** 시계 · 달력 보는 방법을 처음 끝까지 봤을 때 */
/** 📚 단계별 수업을 처음 끝까지 배웠을 때 */
export function finishLesson(p: Player): Gain { rollDay(p); add(p, LESSON_PT); return { pt: LESSON_PT, lines: [...mixBonus(p, "learn"), ...giftNews(p)] }; }
export function finishGuide(p: Player, first = false): Gain { const n = first ? FIRST_PT : GUIDE_PT; rollDay(p); add(p, n); return { pt: n, lines: [...mixBonus(p, "learn"), ...giftNews(p)] }; }

/** 🗺️ 장소 길을 끝까지 건넜어요: 보물 상자 */
export function finishPlace(p: Player): Gain { rollDay(p); add(p, PLACE_PT); return { pt: PLACE_PT, lines: [giftItem(p), ...takeStkNews(), ...giftNews(p)] }; }

/** 놀이 하나 완성: 오늘 공부한 만큼 더 받아요 */
export function finishGame(p: Player): number { rollDay(p); const pt = gamePt(N(p.dg)); p.pt = N(p.pt) + pt; p.xp = N(p.xp) + pt; p.ts = Date.now(); return pt; }
