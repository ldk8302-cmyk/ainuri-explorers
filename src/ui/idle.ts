import { eqOf } from "../game/xmas";
import { hasJong } from "../core/hangul";
import { rp } from "../core/util";
import { say } from "../core/speech";
import { sfx } from "../core/sound";
import { lookOf, type Player } from "../game/player";
import { isKo } from "../art/shopPics";
import { ITEMS, wornSets } from "../data/items";
import { TEACHERS } from "../data/regions";

/**
 * 놀이터(대기화면) 캐릭터
 * - 숨쉬기·눈 깜빡임은 CSS로, 손 흔들기·점프·두리번은 가끔 JS로 class를 붙여요.
 * - 말풍선은 7초마다 바뀌어요(소리 없이). 캐릭터를 누르면 대사를 소리로 들려줘요.
 */

const BUBBLE_MS = 7000;
let bubbleT: ReturnType<typeof setInterval> | undefined;
let actT: ReturnType<typeof setTimeout> | undefined;
let idx = 0;
let last = "";
const flags: { wear?: boolean; score?: number } = {};

/** 부르는 이름: 민준 → 민준아, 서아 → 서아야 */
export function voc(n: string) {
  if (!/[가-힣]$/.test(n)) return n;
  return n + (hasJong(n) ? "아" : "야");
}

/** 지금 상황에 맞는 말풍선 대사 목록 */
export function lines(p: Player, hour = new Date().getHours()): string[] {
  const v = voc(p.n);
  const L = ["안녕?", "뭘 할까?", "신난다!", "오늘도 탐험 가자!", `${v}, 반가워!`, "같이 문제 풀어 볼까?", "나를 눌러 봐!", "두근두근, 어디로 갈까?"];
  if (hour < 11) L.push("좋은 아침이야!", "아침 먹었어?");
  else if (hour < 17) L.push("오늘 재미있는 일 있었어?", "점심 맛있게 먹었어?");
  else L.push("저녁 먹었어?", "오늘 하루도 최고였어!");
  if (!p.th) L.push(`${TEACHERS[0].n} 미션 같이 해 볼까?`);
  if (!p.tm) L.push(`${TEACHERS[1].n} 미션도 있어!`);
  if (p.pt >= 60) L.push("포인트로 예쁜 옷 사러 갈까?");
  if (p.done >= 5) L.push("벌써 많이 했네, 대단해!");
  if (p.stars >= 10) L.push(`별이 ${p.stars}개나 있어!`);
  for (const s of wornSets(eqOf(p))) L.push(s.line, s.line);
  const pe = lookOf(p).pe;
  if (pe) L.push(`${PET_NAME[pe] || "동물 친구"}도 같이 놀자!`);
  return L;
}

/** 지금 바로 보여 줄 대사(특별한 일이 있으면 먼저) */
function special(p: Player): string | null {
  if (flags.wear) { flags.wear = false; const ws = wornSets(eqOf(p)); return ws.length ? ws[0].line : "어때? 멋지지?"; }
  if (flags.score != null) {
    const s = flags.score; flags.score = undefined;
    if (s === 100) return "백 점! 정말 최고야!";
    if (s >= 80) return `${s}점! 정말 잘했어!`;
    return "끝까지 해서 멋져!";
  }
  void p;
  return null;
}

export const flag = {
  wear() { flags.wear = true; },
  score(s: number) { flags.score = s; }
};

function pickLine(p: Player) {
  const L = lines(p).filter((x) => x !== last);
  // 처음 두 번은 인사 → 그다음부터 무작위
  const t = idx < 2 ? (idx === 0 ? "안녕?" : "뭘 할까?") : rp(L);
  idx++;
  last = t;
  return t;
}

function setBubble(t: string) {
  const b = document.getElementById("sbub");
  if (!b) return;
  b.textContent = t;
  b.classList.remove("pop");
  void b.offsetWidth; // 애니메이션 다시 시작
  b.classList.add("pop");
}

function act(name: "wave" | "jump" | "look") {
  const s = document.querySelector(".stage.alive");
  if (!s) return;
  s.classList.remove("wave", "jump", "look");
  void (s as HTMLElement).offsetWidth;
  s.classList.add(name);
  setTimeout(() => s.classList.remove(name), 1400);
}

function loopAct() {
  clearTimeout(actT);
  actT = setTimeout(() => {
    if (!document.querySelector(".stage.alive")) return;
    act(rp(["wave", "wave", "jump", "look"] as const));
    loopAct();
  }, 5000 + Math.random() * 4000);
}

/** 놀이터 화면을 그린 뒤 호출 */
export function startIdle(p: Player) {
  stopIdle();
  setBubble(special(p) || pickLine(p));
  bubbleT = setInterval(() => {
    if (!document.getElementById("sbub")) return stopIdle();
    setBubble(pickLine(p));
  }, BUBBLE_MS);
  // 들어오자마자 손 인사
  setTimeout(() => act("wave"), 600);
  loopAct();
}

export function stopIdle() {
  clearInterval(bubbleT); bubbleT = undefined;
  clearTimeout(actT); actT = undefined;
}

/** 🔊 대사를 읽는 말: 아이 · 선생님 이름과 별의 수는 녹음할 수 없어서(이름은 밖으로 보내지 않아요) 말풍선에만 보여 주고 소리는 이름 없이 읽어요 */
export function idleSay(t: string, p: Player): string {
  if (t === `${voc(p.n)}, 반가워!`) return "반가워!";
  if (t === `${TEACHERS[0].n} 미션 같이 해 볼까?`) return "선생님 미션 같이 해 볼까?";
  if (t === `${TEACHERS[1].n} 미션도 있어!`) return "선생님 미션도 있어!";
  return /^별이 \d+개나 있어!$/.test(t) ? "별이 정말 많아!" : t;
}
/** 캐릭터를 눌렀을 때 */
export function poke(p: Player) {
  const t = pickLine(p);
  setBubble(t);
  act(Math.random() < 0.6 ? "jump" : "wave");
  sfx("pop");
  say(idleSay(t, p));
}

export const PET_NAME: Record<string, string> = { puppy: "강아지", kitty: "고양이", bunny: "토끼", chick: "병아리", dragon: "아기 용", ...Object.fromEntries(ITEMS.filter((i) => isKo(i.id)).map((i) => [i.v, i.name])) };
export const PET_SAY: Record<string, string> = { puppy: "멍멍!", kitty: "야옹!", bunny: "깡충깡충!", chick: "삐약삐약!", dragon: "크앙!" };

/** 동물 친구를 눌렀을 때 */
export function petPoke(p: Player) {
  const pe = lookOf(p).pe;
  if (!pe) return;
  const w = document.querySelector(".petwrap");
  if (w) { w.classList.remove("hop"); w.getBoundingClientRect(); w.classList.add("hop"); }
  const t = PET_SAY[pe] || (pe.startsWith("ko") ? "야옹!" : "안녕!");
  setBubble(`${PET_NAME[pe]}: ${t}`);
  sfx("pop");
  say(t);
}
