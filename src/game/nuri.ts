/**
 * 🥚 키우는 탐험 친구 "누리": 밥과 간식을 먹은 만큼(nu) 알 → 아기 → 꼬마 → 어른 → 왕 누리로 자라요
 * 🎁 간식 상자: 다음 단계까지 가는 길에 상자 3개(이 기기에서 연 상자를 기억해요) · 자랄 때마다 선물
 */
import { LS } from "../store";
import { josa } from "../core/hangul";
import { N } from "../core/util";
import type { Mood } from "./care";
import type { Player } from "./player";
import { GROW_AT, stageAt } from "./grow";
import { GROW_PT, TREAT_PT } from "./rewards";
import { PAINTED_NURI } from "../art/painted-list";
const NU = new Set(PAINTED_NURI);

export const NURI_STEPS = [
  { name: "신비한 알", say: "톡톡… 알 속에서 누가 기다리고 있어요. 밥을 주면 알이 자라요!" },
  { name: "금이 간 알", say: "알에 금이 갔어요! 조금만 더 먹으면 나올 것 같아요!" },
  { name: "아기 누리", say: "안녕! 나는 누리야. 같이 탐험하자!" },
  { name: "꼬마 누리", say: "날개가 생겼어! 이제 조금 날 수 있어!" },
  { name: "어른 누리", say: "훨훨! 하늘 높이 날 수 있어! 고마워!" },
  { name: "왕 누리", say: "반짝반짝 왕관! 우리는 최고의 탐험대야! 👑" }
];
/** nu = 밥·간식을 먹은 횟수(src/game/grow.ts) */
export const nuriStage = stageAt;
/** 다음 단계까지 [지금 진행, 필요한 양] (마지막이면 null) */
export function nuriNext(nu: number): [number, number] | null {
  const s = nuriStage(nu);
  if (s >= NURI_STEPS.length - 1) return null;
  return [nu - GROW_AT[s], GROW_AT[s + 1] - GROW_AT[s]];
}
/** 처음 본 단계를 기억해 둬요(축하 창을 못 띄우는 때에도) */
export function nuriBase(p: Player) { const k = "kk-nr-" + p.id; if (LS.get(k) === null) LS.set(k, String(nuriStage(N(p.nu)))); }
/** 자란 것을 처음 봤을 때만 축하해요(이 기기에서 본 단계) */
export function nuriGrew(p: Player): number | null {
  const k = "kk-nr-" + p.id, now = nuriStage(N(p.nu)), seen = LS.get(k);
  if (seen === null) { LS.set(k, String(now)); return null; } // 처음엔 조용히 기억만
  if (now > Number(seen)) { LS.set(k, String(now)); return now; }
  return null;
}

const INK = "#3d3355";
/** 누리 그림(단계별) */
/** mood: 돌보기 기분(happy 활짝 · sad 시무룩 · sick 아픔 · rest 주사 맞고 쉬는 중) */
export function nuriArt(stage: number, size = 90, mood: Mood = "ok"): string {
  // 38단계: 그린 그림(알 2장 + 아기·꼬마·어른·왕 누리 × 보통·활짝·시무룩)이 있으면 그것을 써요
  const nk = stage <= 1 ? `nu-${stage}` : `nu-${stage}-${mood}`;
  if (NU.has(nk)) return `<img class="nuri pic" src="art/nuri/${nk}.webp" width="${size}" height="${size}" alt="" aria-hidden="true" draggable="false">`;
  // 아픈 그림이 아직 없으면 시무룩한 그림에 🤒 · 🩹 을 붙여요
  if (mood === "sick" || mood === "rest") return stage <= 1 ? nuriArt(stage, size) : `<span class="nsick">${nuriArt(stage, size, "sad")}<em style="font-size:${Math.round(size * 0.34)}px">${mood === "sick" ? "🤒" : "🩹"}</em></span>`;
  const st = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const egg = (crack: boolean) => `<ellipse cx="50" cy="92" rx="26" ry="5" fill="#000" opacity=".1"/>
    <path d="M50 18C30 18 22 48 22 62c0 17 13 28 28 28s28-11 28-28C78 48 70 18 50 18Z" fill="#fff6e0" ${st}/>
    <circle cx="38" cy="50" r="6" fill="#9be7d8"/><circle cx="62" cy="40" r="4.5" fill="#ffc8dd"/><circle cx="60" cy="70" r="7" fill="#c8b6ff"/><circle cx="36" cy="74" r="3.5" fill="#ffd166"/>
    <path d="M36 28q6-6 12-3" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>
    ${crack ? `<path d="M30 56l8 -6 6 7 7 -8 6 6 7 -5 6 4" fill="none" ${st}/><circle cx="44" cy="62" r="2.4" fill="${INK}"/><circle cx="56" cy="62" r="2.4" fill="${INK}"/>` : ""}`;
  if (stage <= 1) return `<svg class="nuri" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${egg(stage === 1)}</svg>`;
  const body = stage >= 4 ? "#7ad7c5" : "#9be7d8";
  const wings = stage === 3 ? `<path d="M24 54q-16-6-14 8 8 2 16 0Z" fill="#ffffff" ${st}/><path d="M76 54q16-6 14 8-8 2-16 0Z" fill="#ffffff" ${st}/>`
    : stage >= 4 ? `<path d="M26 50q-24-16-22 6 4 8 14 6-4 6 4 8 6-2 8-8Z" fill="#ffffff" ${st}/><path d="M74 50q24-16 22 6-4 8-14 6 4 6-4 8-6-2-8-8Z" fill="#ffffff" ${st}/>` : "";
  const tail = stage >= 3 ? `<path d="M72 78q14 2 16-10 4 8-2 14-6 4-14 2Z" fill="${body}" ${st}/>` : "";
  const crown = stage >= 5 ? `<path d="M36 22l4-10 6 7 4-9 4 9 6-7 4 10Z" fill="#ffd166" ${st}/><circle cx="50" cy="15" r="2" fill="#ff8fab"/>` : "";
  const horn = `<path d="M38 30l-3-9 8 5M62 30l3-9-8 5" fill="#ffd166" ${st}/>`;
  const big = stage >= 3 ? 1 : 0;
  return `<svg class="nuri" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
    <ellipse cx="50" cy="93" rx="${24 + big * 4}" ry="4.5" fill="#000" opacity=".1"/>
    ${wings}${tail}
    <path d="M50 26c-17 0-27 13-27 31 0 20 11 33 27 33s27-13 27-33c0-18-10-31-27-31Z" fill="${body}" ${st}/>
    ${horn}${crown}
    <path d="M38 66c4 12 20 12 24 0" fill="#fff6e0" opacity=".85"/>
    <ellipse cx="41" cy="52" rx="4.6" ry="5.6" fill="${INK}"/><ellipse cx="59" cy="52" rx="4.6" ry="5.6" fill="${INK}"/>
    <circle cx="42.6" cy="50" r="1.7" fill="#fff"/><circle cx="60.6" cy="50" r="1.7" fill="#fff"/>
    <ellipse cx="33" cy="61" rx="4.4" ry="2.8" fill="#ff8fab" opacity=".55"/><ellipse cx="67" cy="61" rx="4.4" ry="2.8" fill="#ff8fab" opacity=".55"/>
    ${mood === "sad" ? `<path d="M45 64q5-5 10 0" fill="none" ${st}/><path d="M36 58q2 4 0 6" fill="#7ec8ff" opacity=".8"/>` : mood === "happy" ? `<path d="M44 60q6 9 12 0Z" fill="#ff8fab" ${st}/>` : `<path d="M45 61q5 5 10 0" fill="none" ${st}/>`}
    <path d="M30 84q-2 6 6 6M70 84q2 6-6 6" fill="none" ${st}/>
    <path d="M36 36q5-6 12-6" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
  </svg>`;
}

// ── 🎁 누리 간식 상자: 누리가 다음 단계로 자라는 길(먹은 횟수 막대)에 상자 3개 ──
// (28단계: 📅 이번 주 상자를 없애고 누리 키우기 하나로 합쳤어요. 처음 단계는 짧아서 자주, 뒤로 갈수록 천천히 열려요)
export const NURI_TREATS = [
  { at: 0.25, icon: "💡", name: "힌트 1개" },
  { at: 0.5, icon: "🎟️", name: "티켓 1장" },
  { at: 0.75, icon: "💰", name: `${TREAT_PT}포인트` }
];
/** 🔊 알일 때 · 간식 상자를 읽는 말. 몇 번 · 몇 포인트처럼 바뀌는 수는 말풍선에만 보여 주고, 소리는 녹음이 있는 말로 읽어요(기기 목소리로 나오지 않게) */
export const EGG = {
  talk: ["톡톡! 따뜻해요. 밥을 주면 알이 자라요!", "알이 살짝 흔들렸어요! 누가 나올까요?"],
  money: "포인트가 모자라요. 문제를 풀고 모아 와요!", snack: "알이 간식을 다 먹었어요. 내일 또 줘요!", full: "알이 배불러요! 이따 또 줘요", toilet: "알은 화장실에 안 가요!",
  food: "냠냠! 알이 들썩들썩해요", play: "알이 데굴데굴 신났어요!", gift: " 하트를 열 개 모아서 티켓을 받았어요!"
};
export const growSay = (stage: number) => `밥이나 간식을 더 먹으면 ${josa(NURI_STEPS[stage + 1].name, "이/가")} 돼요!`;
export const boxSay = (k: number, how: "had" | "wait" | "got") => how === "had" ? `벌써 열었어요! 안에 ${josa(NURI_TREATS[k].name, "이/가")} 들어 있었어요` : how === "wait" ? `간식 상자예요! 밥을 더 먹으면 ${josa(NURI_TREATS[k].name, "이/가")} 나와요` : `냠냠! 누리가 간식 상자를 열었어요! ${josa(NURI_TREATS[k].name, "을/를")} 받았어요!`;
export const GREW = "누리가 자랐어요!";
/** 누리가 자랄 때 받는 선물: 🎟️ 티켓 1장 + 💰 (단계 × 50)포인트 */
export const growGift = (stage: number) => ({ tk: 1, pt: stage * GROW_PT });
const ntKey = (id: string) => "kk-nt-" + id;
/** 지금 단계에서 연 간식 상자 수 */
export function treatsGot(p: Player): number {
  const [s, n] = (LS.get(ntKey(p.id)) || "").split("|");
  return Number(s) === nuriStage(N(p.nu)) && s !== undefined && s !== "" ? Math.max(0, Math.min(NURI_TREATS.length, Number(n) || 0)) : 0;
}
/** 열 수 있는 다음 간식 상자(없으면 -1) */
export function treatReady(p: Player): number {
  const nx = nuriNext(N(p.nu)), c = treatsGot(p);
  if (!nx || c >= NURI_TREATS.length) return -1;
  return nx[0] >= NURI_TREATS[c].at * nx[1] ? c : -1;
}
export function markTreat(p: Player, n: number) { LS.set(ntKey(p.id), `${nuriStage(N(p.nu))}|${n}`); }

// ── 🏝️ 섬 이야기 컷: 그 섬의 지역을 처음 누를 때 한 번 ──
export const CH_STORY: { lines: string[] }[] = [
  { lines: ["큰일 났어요! 별빛 섬의 큰 별이 빛을 잃었어요.", "여섯 섬에 흩어진 별 조각을 모으면 다시 반짝일 거예요.", "첫 번째는 새싹 섬! 누리와 함께 첫걸음을 떼어 봐요."] },
  { lines: ["두 번째는 나침반 섬이에요.", "마을과 숲에서 길을 찾다 보면 별 조각이 보일 거예요.", "길을 잃으면 누리랑 천천히 살펴봐요!"] },
  { lines: ["세 번째는 반짝반짝 수정 섬이에요.", "곰곰이 생각하면 수정 속 별 조각을 찾을 수 있어요.", "천천히 생각해도 괜찮아요. 힘내요!"] },
  { lines: ["네 번째는 배낭 섬이에요.", "학교 갈 준비를 하나씩 하며 배낭을 채워요.", "조금 어려워져요. 틀려도 다시 하면 쑥쑥 자라요!"] },
  { lines: ["앗, 뜨거워! 다섯 번째는 용암 섬이에요.", "아주 어려운 문제에는 용기가 필요해요.", "누리와 함께라면 무섭지 않아요!"] },
  { lines: ["드디어 별빛 섬이에요!", "마지막 별 조각이 별빛 성에서 기다려요.", "큰 별을 다시 반짝이게 해 줘요!"] }
];
/** 77단계에 이야기가 바뀌어서, 새 이야기를 본 섬은 n0 · n1 … 로 적어요(예전 이야기를 본 아이도 한 번 더 들어요) */
const csKey = (id: string) => "kk-cs-" + id;
export const chSeen = (id: string, ch: number) => (LS.get(csKey(id)) || "").split(",").includes("n" + ch);
export const markCh = (id: string, ch: number) => { const s = new Set((LS.get(csKey(id)) || "").split(",").filter(Boolean)); s.add("n" + ch); LS.set(csKey(id), [...s].join(",")); };
