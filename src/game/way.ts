/** 🗺️ 장소 길의 진행: 이미 있는 기록(수업 · 단계 · 주제 · 이야기)을 모아 돌마다 했는지 알려 줘요 */
import { WAY } from "../data/placeWay";
import { REG, isCastle } from "../data/regions";
import type { LvSubj } from "../quiz/levels";
import { gradeOf } from "./levels";
import { learned, markLearned } from "./lessonLog";
import { steps } from "./map";
import type { Player } from "./player";

/** 지금 들어와 있는 장소(-1 = 없어요). 배우기 · 문제 · 이야기를 끝내면 그 장소의 길로 돌아와요 */
let at = -1;
export const placeAt = () => at;
export const setPlace = (i: number) => { at = i; };
export type StoneK = "learn" | "quiz" | "mix" | "story" | "box";
export interface Stone { k: StoneK; /** 배우기 · 문제: 수업이나 주제 · 이야기: 몇 번째 */ ref: string; done: boolean; open: boolean }

const list = (k: string, id: string): string[] => { try { const a = JSON.parse(localStorage.getItem(k + id) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } };
/** 카드 주제는 카드 세 장을 들으면 배운 것으로 봐요 */
const CARDS_OK = 3;
export const wayLv = (ref: string) => ({ s: ref[0] as LvSubj, lv: Number(ref[1]) });
export const isTopic = (ref: string) => ref.startsWith("t:");

export function learnDone(p: Player, ref: string): boolean {
  const L = learned(p.id);
  if (L.includes("w:" + ref)) return true;
  if (!isTopic(ref)) return L.includes(ref + ":all");
  const t = ref.slice(2);
  if (t === "clock" || t === "cal") return list("kk-tg-", p.id).includes(t + ":all");
  return new Set([...list("kk-tc-", p.id), ...list("kk-tch-", p.id)].filter((x) => (t === "great" ? !x.includes(":") : x.startsWith(t + ":")))).size >= CARDS_OK;
}
export function quizDone(p: Player, ref: string): boolean {
  if (isTopic(ref)) return learned(p.id).includes("q:" + ref.slice(2));
  const { s, lv } = wayLv(ref);
  return gradeOf(p, s, lv) >= 1;
}
/** 주제 문제를 끝까지 풀었어요 */
export const markQuiz = (id: string, grp: string) => markLearned(id, "q:" + grp);
/** 배우기 화면에서 스스로 문제로 넘어갔어요(이미 아는 친구) */
export const markWay = (id: string, ref: string) => markLearned(id, "w:" + ref);
export const boxTaken = (id: string, i: number) => learned(id).includes("box:" + i);
export const takeBox = (id: string, i: number) => markLearned(id, "box:" + i);
/** 성에서 모아 푸는 문제 묶음(regions.ts GROUPS) */
export const mixKey = (i: number) => "isle-" + (REG[i].ch + 1);

/** 이 장소의 돌들(차례대로). 배우기 · 문제는 언제든, 이야기는 앞의 문제를 한 번씩 풀면 열려요 */
export function stones(p: Player, i: number): Stone[] {
  const a = steps(p)[i] || 0, out: Stone[] = [];
  const add = (k: StoneK, ref: string, done: boolean) => out.push({ k, ref, done, open: true });
  for (const r of WAY[i] ?? []) { const q = quizDone(p, r); add("learn", r, q || learnDone(p, r)); add("quiz", r, q); }
  if (isCastle(i)) add("mix", mixKey(i), a > 0 || learned(p.id).includes("q:" + mixKey(i)));
  const ready = a > 0 || out.every((s) => s.done);
  for (let e = 0; e < 4; e++) { add("story", String(e), e < a); out[out.length - 1].open = e < a || (ready && e === a); }
  const all = out.every((s) => s.done);
  add("box", "", all && boxTaken(p.id, i)); out[out.length - 1].open = all;
  return out;
}
/** 지금 할 돌(-1 = 모두 했어요) */
export const nowStone = (L: Stone[]) => L.findIndex((s) => !s.done);
/** 지도에 보여 줄 만큼: 한 돌 / 모든 돌(상자는 빼고) */
export const wayCount = (p: Player, i: number): [number, number] => { const L = stones(p, i).filter((s) => s.k !== "box"); return [L.filter((s) => s.done).length, L.length]; };
