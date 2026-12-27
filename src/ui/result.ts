/**
 * 🏁 81단계: 점수 화면 — 이야기 모험과 같은 무대 하나에 별 · 점수 · 친구들 + 아래에 갈 곳 버튼(한 화면에 다 들어와요)
 * 글은 한 줄만 보여 주고, 무엇을 받았는지는 🎁 버튼을 누르면 나와요
 */
import { REG, isCastle } from "../data/regions";
import { questOf } from "../data/quests";
import { nextReg, steps } from "../game/map";
import { buyable, type Nudge } from "../game/hub";
import { hasHard, STAR_MAX } from "../game/levels";
import { claimable } from "../game/unlock";
import type { LvSubj } from "../quiz/levels";
import type { Result, Stage } from "../game/stage";
import { N } from "../core/util";
import type { Player } from "../game/player";
import { ico } from "../art/icons";

const B = import.meta.env.BASE_URL + "art/";
/** 이야기 지역마다: 끝났을 때 배경 · 함께 기뻐하는 친구 */
const SCENE: [string, string][] = [["rainbow/color", "rainbow/cat"], ["yum/feast", "yum/bear"], ["farm/party", "farm/chick"], ["sea/under", "sea/bturtle"], ["safe/parade", "safe/dog"], ["castle/hall", "castle/king-wow"], // 나침반 섬
  ["heart/ht-bloom", "heart/rabbit"], ["clock/ck-day", "clock/owl"], ["town/tw-street", "town/mail"], ["season/fr-spring", "season/deer"], ["museum/ms-hall", "museum/tiger"], ["compass/cp-hall", "compass/fox"], // 수정 섬
  ["star/sk-hill", "star/star"], ["eco/ec-clean", "eco/polar"], ["cave/pz-cave", "cave/bat"], ["library/lb-hall", "library/mouse"], ["world/wd-plaza", "world/goose"], ["wise/ws-hall", "wise/wise"], // 배낭 섬
  ["school/sc-class", "school/duck"], ["market/mk-street", "market/rac"], ["smart/sm-town", "smart/ham"], ["body/bd-field", "body/roo"], ["robot/rb-yard", "robot/bolt"], ["grad/gr-hall", "grad/elep"], // 용암 섬
  ["tales/tl-wood", "tales/badg"], ["detect/dt-room", "detect/otter"], ["mine/mn-cave", "mine/mole"], ["lab/la-room", "lab/frog"], ["talk/en-plaza", "talk/parr"], ["lava/lv-warm", "lava/drag"], // 별빛 섬
  ["honor/ho-yard", "honor/crane"], ["space/sp-base", "space/monk"], ["observ/ob-hill", "observ/gira"], ["ship/cs-home", "ship/alien"], ["harbor/ha-deck", "harbor/seal"], ["final/fi-light", "final/uni"]];
/** 끝난 놀이 정보(다시 하기에 써요) */
export interface Again { act: string; arg: string }
export const againOf = (S: Stage, ep = -1): Again => S.map ? (questOf(S.ri) && ep >= 0 ? { act: "questGo", arg: `${S.ri}:${ep}` } : { act: "regGo", arg: String(S.ri) }) : S.grp ? { act: "topic", arg: S.grp } : { act: "start", arg: S.sub };

interface Btn { act: string; arg?: string; ic: string; t: string; pics?: string[] }
/** ⭐ 이 단계에서 모은 별 다섯 칸 */
export const starRow = (n: number, now = false) => `<div class="lvstars" role="img" aria-label="별 ${STAR_MAX}개 중 ${n}개">${Array.from({ length: STAR_MAX }, (_, i) => `<i class="${i < n ? "on" : ""}${now && i === n - 1 ? " now" : ""}">★</i>`).join("")}</div>`;
const btn = (b: Btn, cls: string) => `<button class="${cls}" data-act="${b.act}"${b.arg !== undefined ? ` data-arg="${b.arg}"` : ""}><span class="ri">${b.ic}</span><b>${b.t}</b>${b.pics && b.pics.length > 1 ? `<span class="rpics" aria-hidden="true">${b.pics.map((x) => `<i>${x}</i>`).join("")}</span>` : ""}</button>`;

/** 무대: 배경 + 누리와 친구 */
function stage(r: Result) {
  const ri = r.ri ?? -1, q = !r.prac && ri >= 0 && questOf(ri) ? SCENE[ri] : null, joy = r.sc >= 50;
  // 이야기 지역은 이야기 마지막 배경, 퀴즈 지역은 그 섬, 학습방은 별 섬 하늘
  const bg = q ? `quest/${q[0]}` : !r.prac && ri >= 0 ? `islands/is-${REG[ri].ch + 1}` : "start/st-tall", pal = q ? `quest/${q[1]}` : "start/st-puppy";
  return `<div class="qbg" style="background-image:url(${B}${bg}.webp)"></div>
    <div class="rcast ${joy ? "" : "calm"}" aria-hidden="true"><span class="m-hop"><img src="${B}quest/farm/nuri${joy ? "-joy" : ""}.webp" alt=""></span><span class="m-hop2"><img src="${B}${pal}.webp" alt=""></span></div>`;
}
/** 별 아래 한 줄: 지금 가장 알려 줘야 할 것 하나만 */
function note(r: Result, p: Player) {
  const ri = r.ri ?? -1;
  if (r.noTk) return "👂 다음엔 끝까지 듣고 골라요";
  if (r.prac || ri < 0) return "";
  if (r.mapPass === false) return `🎯 ${(r.need || 75) - r.sc}점만 더 모아요`;
  if (r.lines.some((l) => l.startsWith("⭐ 별 조각"))) return "⭐ 별 조각을 찾았어요!";
  if (r.toy) return `🎁 새 장난감 <b>${r.toy}</b>`;
  const n = Math.min(4, steps(p)[ri] || 0);
  return `<span class="rwhere">${REG[ri].name}</span><span class="rdots" role="img" aria-label="네 개 중 ${n}개 깼어요">${[0, 1, 2, 3].map((i) => `<i class="${i < n ? "d" : ""}"></i>`).join("")}</span>`;
}

/** 큰 버튼 하나(다음으로 가기) + 작은 버튼 줄(지도 · 다시 · 놀이방 · 홈) */
function acts(p: Player, r: Result, nd: Nudge | null, ag: Again, LS: LvSubj | undefined, LL: number, canPlay: boolean, pics: string[]) {
  const ri = r.ri ?? -1, sub: Btn[] = [];
  let main: Btn;
  const gn = claimable(p).length, gf: Btn | null = gn ? { act: "giftTab", ic: "🏅", t: "선물 받기" } : null;
  const again: Btn = { ...ag, ic: "🔁", t: "다시 하기" };
  if (!r.prac && ri >= 0) {
    const a = steps(p), nx = nextReg(a, ri), quest = !!questOf(ri);
    if (r.mapPass === false) main = { act: "regGo", arg: String(ri), ic: "🔁", t: "다시 도전" };
    else if (nx < 0) main = again;
    else main = { act: "regGo", arg: String(nx), ic: nx === ri ? (quest ? "📖" : "▶️") : isCastle(nx) ? "🏰" : "🧭", t: nx === ri ? (quest ? "다음 이야기" : "다음 단계") : REG[nx].name };
    sub.push({ act: "rgo", arg: "map", ic: "🗺️", t: "탐험 지도" });
    if (quest && main !== again) sub.push(again);
    if (gf) sub.push(gf);
    else if (r.toy) sub.push({ act: "toys", ic: "🎁", t: "놀이 상자" });
    else if (nd?.k === "s" && buyable(p) > 0) sub.push({ act: "tab", arg: "shop", ic: "👗", t: "꾸미기" });
    else if (canPlay) sub.push({ act: "games", ic: "🎮", t: "놀이방" });
  } else if (LS) {
    const next: Btn | null = LL < 5 ? { act: "lvGo", arg: `${LS}:${LL + 1}`, ic: "▶️", t: `${LL + 1}단계 도전` } : null, re: Btn = { act: "lvQuiz", arg: `${LS}:${LL}`, ic: "✨", t: "새 문제 10개 더", pics };
    // 별 다섯 개를 모을 때까지는 같은 단계의 새 문제를 먼저 권해요(다음 단계도 언제든 갈 수 있어요)
    main = (r.lvg?.stars ?? 0) >= STAR_MAX && next ? next : re;
    if (main === re) { if (next) sub.push({ ...next, t: `${LL + 1}단계` }); } else sub.push({ ...re, t: "더 풀기", pics: undefined });
    // 기본에서 90점을 넘으면 🔥 도전을 권하고, 도전이 많이 어려웠으면 🌱 기본으로 돌아갈 길을 보여 줘요
    if (!r.lh && r.sc >= 90 && hasHard(LS)) sub.push({ act: "lvTry", arg: `${LS}:${LL}:1`, ic: "🔥", t: "도전" });
    if (r.sc < 80) sub.push({ act: "lvGo", arg: `${LS}:${LL}`, ic: "📖", t: "다시 배우기" }); // 어려웠던 단계는 수업부터 다시
    if (r.lh && r.sc < 60) sub.push({ act: "lvTry", arg: `${LS}:${LL}:0`, ic: "🌱", t: "기본으로" });
    sub.push(gf ?? { act: "rgo", arg: "learn", ic: "📚", t: "학습방" });
  } else {
    main = { ...again, t: "한 번 더" };
    sub.push({ act: "rgo", arg: "map", ic: "🗺️", t: "탐험 지도" }, { act: "rgo", arg: "learn", ic: "📚", t: "학습방" });
  }
  sub.push({ act: "home", ic: "🏠", t: "홈" });
  return `<div class="racts">${btn(main, "rmain")}<div class="rgrid">${sub.map((b) => btn(b, "rsub")).join("")}</div></div>`;
}

export function resultHtml(o: { p: Player; r: Result; nd: Nudge | null; ag: Again; lvWin: string; stars: string; er: string; canPlay: boolean; LS?: LvSubj; LL: number; pics?: string[] }) {
  const { p, r } = o, ev = !!(r.ev && r.ev.length && !r.noTk);
  const head = r.sc === 100 ? "만점이에요!" : r.win ? "축하해요!" : r.sc >= 50 ? "잘했어요!" : "끝까지 해냈어요!", nt = note(r, p);
  const gifts = `${ev && r.tk ? `<span class="rwd">🎟️ +1</span>` : ""}${ev && r.box ? `<span class="rwd">${r.box}</span>` : ""}`;
  const more = r.lines.length || ev;
  return `<div class="result rs2">
    <div class="rstage">${stage(r)}
      <div class="rtop">
        <div class="cong">${head}</div>
        <div class="stars">${o.stars}</div>
        <div class="score ${r.sc === 100 ? "red" : ""}" id="sc">0<small>점</small></div>
        ${o.lvWin}${nt ? `<div class="rnote">${nt}</div>` : ""}
        <div class="rwds"><span class="rwd pt">${ico("coin", 24)} +${r.pt ?? r.got}P</span><span class="rwd xp">${ico("xp", 20)} +${r.got} XP</span>${gifts}</div>
        ${o.er ? `<div class="err">⚠ ${o.er}</div>` : ""}
      </div>
      ${more ? `<button class="rgift" data-act="rgift" aria-label="받은 것 자세히 보기">🎁</button>
      <div class="rsheet" id="rsheet" hidden><h2>🎁 받은 것</h2>
        ${r.lines.length ? `<ul class="bonus">${r.lines.map((l) => `<li>${l}</li>`).join("")}</ul>` : ""}
        ${ev ? `<div class="evbox">${r.ev!.join(" · ")}<br>${r.tk ? "🎟️ +1" : "🎟️ 오늘은 이미 받았어요"}${r.box ? `<div class="boxopen"><span class="gbox">🎁</span> 깜짝 상자: <b>${r.box}</b></div>` : ""}</div>` : ""}
        ${r.levelUp ? `<button data-act="cert">📜 인증서 보기</button>` : ""}
        <button class="pri" data-act="rgift">닫기</button></div>` : ""}
    </div>
    ${acts(p, r, o.nd, o.ag, o.LS, o.LL, o.canPlay || N(p.tk) > 0, o.pics || [])}
  </div>`;
}
