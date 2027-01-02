/** 🗺️ 장소 길 화면(가로): 배우기 → 문제 → 이야기 → 보물 상자를 돌다리처럼 차례로 건너요 */
import { questOf } from "../data/quests";
import { GROUP_BY, REG } from "../data/regions";
import { WAY_SAY } from "../data/placeWay";
import { LV_INFO } from "../quiz/levels";
import { isTopic, nowStone, stones, wayLv, type Stone } from "../game/way";
import { get, st } from "../store";
import { ico } from "../art/icons";
import { FR, friendImg, type Friend } from "../data/friends";
import { REG_SCENE } from "../data/placeArt";

const B = import.meta.env.BASE_URL + "art/";
const nameOf = (i: number, s: Stone): [string, string] => {
  if (s.k === "box") return ["🎁", "보물 상자"];
  if (s.k === "story") { const e = questOf(i)?.ep[+s.ref]; return [e?.icon ?? "🎬", e?.name ?? `${+s.ref + 1}번째 이야기`]; }
  if (s.k === "mix") return ["🧩", "모아 풀기"];
  if (isTopic(s.ref)) { const g = GROUP_BY[s.ref.slice(2)]; return [g.icon, g.name]; }
  const { s: x, lv } = wayLv(s.ref), L = LV_INFO[x][lv - 1];
  return [L.icon, L.title];
};
export const placeLine = (i: number) => { const L = stones(get(st.me!), i), n = nowStone(L); return WAY_SAY[n < 0 ? "end" : L[n].k]; };

/** 큰 네 걸음: 배우기 · 문제 · 이야기 · 보물(돌 여러 개를 묶어요) */
const STEP: [string, Stone["k"][], string, Friend][] = [["배우기", ["learn"], "quest/library/book-red", FR.puWave], ["문제", ["quiz", "mix"], "quest/school/sc-pencil", FR.big], ["이야기", ["story"], "quest/library/book-pop", FR.apple], ["보물", ["box"], "quest/robot/rb-gift", FR.little]];
export function placeView(i: number): string {
  const p = get(st.me!), g = REG[i], L = stones(p, i), now = nowStone(L), [bg, pal] = REG_SCENE[i];
  // 걸음마다 지금 할 것 하나만: 누르면 바로 시작해요. 다 한 걸음은 처음부터 다시
  const cards = STEP.map(([t, ks, pic, who], n) => {
    const at = L.map((s, k) => ({ s, k })).filter(({ s }) => ks.includes(s.k)); if (!at.length) return "";
    const nx = at.find(({ s }) => !s.done) ?? at[0], cur = now >= 0 && at.some(({ k }) => k === now), done = at.every(({ s }) => s.done);
    return `<button class="pstep p${n} ${done ? "done" : ""} ${cur ? "cur" : ""} ${nx.s.open ? "" : "lock"}" data-act="wayGo" data-arg="${i}:${nx.k}" aria-label="${t} ${nameOf(i, nx.s)[1]}"><span class="ppic">${friendImg(who, 206)}<img class="pob" src="${B}${pic}.webp" alt="" draggable="false"></span><b>${t}</b>
      ${at.length > 1 ? `<span class="pdots">${at.map(({ s }) => `<i class="${s.done ? "d" : ""}"></i>`).join("")}</span>` : ""}${done ? `<em>⭐</em>` : nx.s.open ? "" : `<em>🔒</em>`}</button>`;
  }).join("");
  // 누리는 지금 할 걸음 바로 아래에서 두 팔을 들고 아이를 불러요. 장소 친구는 빈 쪽에 서요
  const at = now < 0 ? 1.5 : STEP.findIndex(([, ks]) => ks.includes(L[now].k));
  return `<section class="plcv" style="--rc:${g.color}"><div class="plbg" style="background-image:url(${B}quest/${bg}.webp)"></div>
    <div class="pltop"><button class="plback" data-act="tab" data-arg="map" aria-label="탐험 지도로">◀</button><h2>${/^[a-z]{3,}$/.test(g.icon) ? ico(g.icon, 40) : g.icon} ${g.name}</h2><button class="plback" data-act="waySay" data-arg="${i}" aria-label="다시 듣기">🔊</button></div>
    <div class="psteps">${cards}</div><img class="plpal ${at < 2 ? "r" : "l"}" src="${B}quest/${pal}.webp" alt=""><img class="plnuri" style="left:${at * 25 + 12.5}%" src="${B}quest/farm/nuri-joy.webp" alt=""></section>`;
}
/** 보물 상자를 열었을 때 */
export const boxHtml = (lines: string[]) => `<div class="mbox wbox"><div class="wboxp"><img src="${B}quest/robot/rb-gift.webp" alt=""></div><h2>🎉 보물을 찾았어요!</h2><ul>${lines.map((l) => `<li>${l}</li>`).join("")}</ul><button class="pri big wide" data-act="wayBoxX">좋아요!</button></div>`;
