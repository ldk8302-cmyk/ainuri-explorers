/**
 * 🎁 91단계: 놀이 상자 화면 — 장난감 선반 · 단계 고르기 · 끝 화면
 * 놀이는 이야기 모험 화면(quest.ts)을 그대로 써요. 문제는 data/playbox.ts, 기록은 game/toybox.ts
 */
import { CHAPTERS, REG } from "../data/regions";
import { BOX_END, BOX_HELLO, BOX_LOCK, makeBox } from "../data/playbox";
import { LV_NAME, TOYS, TOY_BY, isGold, todayToy, toyDone, toyOpen, toyStars, toysOf, type BoxWin, type Toy } from "../game/toybox";
import { pic, startBox } from "./quest";
import { emojify } from "./emoji";
import { confetti, clearFx } from "./fx";
import { STK_BY, stkPic } from "../data/stickers";
import { ico } from "../art/icons";
import { get, saveLocal, st } from "../store";
import { saveMe } from "../api";
import { say, hush } from "../core/speech";
import { music, sfx } from "../core/sound";

const B = import.meta.env.BASE_URL + "art/";
let back: () => void = () => {};
/** 선반으로 돌아가기(main 이 정해요) */
export const setBack = (f: () => void) => { back = f; };
const LV_IC = ["🌱", "🌿", "🔥"];
const LVC = ["#58b862", "#3f8ee8", "#ef6a5b"];

const pips = (s: number[]) => `<span class="tbst" aria-label="별 ${s[0] + s[1] + s[2]}개">${s.map((n, i) => `<i class="n${n}" style="--c:${LVC[i]}">${n >= 3 ? "★" : ""}</i>`).join("")}</span>`;
function toy(id: string, t: Toy, open: boolean, now: string) {
  if (!open) return `<button class="tby lock" data-act="tbLock" data-arg="${t.id}" aria-label="아직 못 찾은 장난감. ${REG[t.at[0]].name}"><span class="tbp">${pic(t.pic)}</span><b>🔒</b><small>${REG[t.at[0]].name}</small></button>`;
  const s = toyStars(id, t.id);
  return `<button class="tby ${isGold(s) ? "gold" : ""} ${now === t.id ? "now" : ""}" data-act="tbPick" data-arg="${t.id}">${now === t.id ? '<em class="tbx">오늘 ×2</em>' : ""}<span class="tbp">${pic(t.pic)}</span><b>${t.name}</b>${pips(s)}</button>`;
}
export function shelf() {
  const p = get(st.me!), mine = toysOf(p), now = todayToy(p);
  const rows = CHAPTERS.map((c, k) => { const l = TOYS.filter((t) => REG[t.at[0]].ch === k), n = l.filter((t) => toyOpen(p, t)).length;
    return `<section class="tbrow"><h3>${c.icon} ${c.name} <small>${n}/${l.length}</small></h3><div class="tbs">${l.map((t) => toy(p.id, t, toyOpen(p, t), now)).join("")}</div></section>`; }).join("");
  return `<div class="tbox"><div class="tbhead"><span aria-hidden="true">🎁</span><h2>놀이 상자</h2><b>${mine.length}<small>/${TOYS.length}</small></b></div>${mine.length ? "" : `<p class="tbno">🗺️ 이야기 모험을 하면 장난감이 모여요!</p>`}${rows}
    <p class="center"><button class="ghost" data-act="tab" data-arg="map">🗺️ 탐험 지도로</button></p></div>`;
}
export const hello = () => say(BOX_HELLO);
/** 단계 고르기 창 */
export function pickSheet(id: string) {
  const t = TOY_BY[id], p = get(st.me!); if (!t || !toyOpen(p, t)) return;
  closeSheet(); const s = toyStars(p.id, id), d = document.createElement("div");
  d.id = "tbm"; d.className = "modal tbm"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", t.name);
  d.innerHTML = emojify(`<div class="mbox tbsheet ${isGold(s) ? "gold" : ""}"><button class="regx" data-act="tbX" aria-label="닫기">✕</button><span class="tbig">${pic(t.pic)}</span><h2>${t.name}</h2><div class="tblv">${LV_NAME.map((n, i) => `<button style="--c:${LVC[i]}" data-act="tbGo" data-arg="${id}:${i}"><i>${LV_IC[i]}</i><b>${n}</b><span aria-label="별 ${s[i]}개">${[1, 2, 3].map((k) => `<u class="${k <= s[i] ? "on" : ""}">★</u>`).join("")}</span></button>`).join("")}</div></div>`);
  document.body.appendChild(d); sfx("tap");
}
export const closeSheet = () => document.getElementById("tbm")?.remove();
export function locked(id: string) { const t = TOY_BY[id]; if (!t) return ""; sfx("tap"); say(BOX_LOCK); return `🔒 ${REG[t.at[0]].name} · ${t.at[1] + 1}번째 이야기에서 만나요`; }
export function go(id: string, lv: number) {
  const t = TOY_BY[id]; closeSheet(); if (!t || !toyOpen(get(st.me!), t)) return back();
  startBox({ id, lv, name: `${t.name} ${LV_IC[lv]}`, icon: t.pic, end: (miss) => done(id, lv, miss) }, t.at[0], makeBox(id, lv));
}
function done(id: string, lv: number, miss: number) {
  const p = get(st.me!), w = toyDone(p, id, lv, miss);
  saveLocal(); saveMe().catch(() => {});
  st.hold = true; clearFx(); hush(); sfx("fanfare"); music("playroom");
  document.getElementById("app")!.innerHTML = emojify(confetti(w.gold ? 90 : 20 + w.stars * 14) + endHtml(id, lv, w));
  say(w.gold ? BOX_END[3] : BOX_END[w.stars - 1]);
}
const star = (on: boolean) => `<svg viewBox="0 0 40 40" width="64" height="64" aria-hidden="true"><polygon points="20,3 25.5,14.5 38,16 29,24.5 31.5,37 20,31 8.5,37 11,24.5 2,16 14.5,14.5" fill="${on ? "#ffd23f" : "#e6e2f0"}" stroke="${on ? "#f0a800" : "#cfc8e2"}" stroke-width="2" stroke-linejoin="round"/></svg>`;
function endHtml(id: string, lv: number, w: BoxWin) {
  const t = TOY_BY[id], s = w.stk ? STK_BY[w.stk] : null, up = lv < 2 && w.stars > 1;
  const b = (act: string, arg: string, ic: string, n: string, cls = "rsub") => `<button class="${cls}" data-act="${act}" data-arg="${arg}"><span class="ri">${ic}</span><b>${n}</b></button>`;
  return `<div class="result rs2 tbend"><div class="rstage"><div class="qbg" style="background-image:url(${B}start/st-tall.webp)"></div>
    <div class="rcast" aria-hidden="true"><span class="m-hop"><img src="${B}quest/farm/nuri-joy.webp" alt=""></span><span class="m-hop2 tbwin ${w.gold ? "gold" : ""}">${pic(t.pic)}</span></div>
    <div class="rtop"><div class="cong">${w.gold ? "황금 장난감!" : w.stars === 3 ? "최고예요!" : w.stars === 2 ? "잘했어요!" : "해냈어요!"}</div>
      <div class="stars" role="img" aria-label="별 ${w.stars}개">${[1, 2, 3].map((k) => `<span class="${k <= w.stars ? "on" : "off"}" style="animation-delay:${(0.3 + k * 0.35).toFixed(2)}s">${star(k <= w.stars)}</span>`).join("")}</div>
      <div class="rnote">${t.name} · ${LV_IC[lv]} ${LV_NAME[lv]}</div>
      <div class="rwds">${w.pt ? `<span class="rwd pt">${ico("coin", 24)} +${w.pt}P</span>` : ""}${s ? `<span class="rwd">${stkPic(s[0])} ${s[2]}</span>` : ""}</div></div></div>
    <div class="racts">${up ? b("tbGo", `${id}:${lv + 1}`, LV_IC[lv + 1], LV_NAME[lv + 1] + " 도전", "rmain") : b("tbGo", `${id}:${lv}`, "🔁", "한 번 더", "rmain")}<div class="rgrid">${up ? b("tbGo", `${id}:${lv}`, "🔁", "한 번 더") : ""}${b("toys", "", "🎁", "놀이 상자")}${b("rgo", "map", "🗺️", "탐험 지도")}${b("home", "", "🏠", "홈")}</div></div></div>`;
}
