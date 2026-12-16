import { esc, N } from "../core/util";
import { av } from "../art/avatar";
import { ico } from "../art/icons";
import { BASE, CATS, IT, ITEMS, PAL, type Look } from "../data/items";
import { REG, MAP_TOTAL, SUBJ_INFO, TEACHERS } from "../data/regions";
import { st, get, players, serverMode } from "../store";
import { accuracy, lookOf, missionState, rankScore, totalTries, type Player } from "../game/player";
import { THUMB_VB } from "../art/avatar";

export const ui = { view: "home", cat: 0, pv: null as string | null, ln: "", lg: "" as "" | "m" | "f" };

/** 선생님 NPC: 젊고 날씬한 모습 */
const TEA_LOOK: Look[] = [
  { sk: "#ffe0c8", hs: "long", hc: "#6b3f2a", ot: "dress", oc: "#ff8fb8", dc: "flower", st: "shoe", sh: "#ff6fa5", bl: 1, lp: 1, pn: "flower" },
  { sk: "#fbd5bd", hs: "pony", hc: "#3b2a20", ot: "tee", oc: "#7bd8c0", dc: "star", st: "sneaker", sh: "#ffffff", bl: 1, lp: 1, ac: "g" }
];

export function header() {
  const notes: string[] = [];
  if (st.msg) notes.push(`<div class="note">${esc(st.msg)}</div>`);
  if (serverMode() && st.net) notes.push(`<div class="note warn">${esc(st.net)}</div>`);
  if (!serverMode()) notes.push(`<div class="note soft">📱 이 기기에만 저장돼요 (친구들과 점수 공유 꺼짐)</div>`);
  return `<header class="title"><span class="t1">아이누리</span><span class="t2">탐험대</span><span class="spark s1">✦</span><span class="spark s2">✦</span></header>${notes.join("")}`;
}

export function codeView() {
  return `${header()}<div class="card center">
    <div class="keyart">🔑</div>
    <p class="lead">우리 반 코드를 입력해요</p>
    <input id="cc" class="inp" autocomplete="off" autocapitalize="off" inputmode="text" maxlength="30" placeholder="학급 코드">
    <button class="pri big wide" data-act="setCode">들어가기 ▶</button>
  </div>`;
}

export function entryView() {
  const gb = (g: "m" | "f", t: string) => `<button class="gsel ${ui.lg === g ? "on" : ""}" data-act="gender" data-arg="${g}" aria-pressed="${ui.lg === g}">${av(BASE[g], { size: 110, bg: true })}<span>${t}</span></button>`;
  return `${header()}<div class="card center">
    <p class="lead">🌟 이름을 써 주세요</p>
    <input id="nm" class="inp" value="${esc(ui.ln)}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="내 이름 (8글자까지)" data-input="name">
    <p class="sub">나는 어떤 친구일까요?</p>
    <div class="grid2">${gb("m", "남자 친구")}${gb("f", "여자 친구")}</div>
    <button class="pri big wide" data-act="enter">🚪 입장하기</button>
    <p class="tiny">같은 이름으로 들어오면 내 기록이 이어져요</p>
  </div>`;
}

export function tabs() {
  const T = [["home", "🏠", "놀이터"], ["shop", "👗", "꾸미기"], ["board", "🏆", "순위"], ["admin", "📋", "선생님"]];
  return `<nav class="tabs">${T.map((t) => `<button class="${ui.view === t[0] ? "on" : ""}" data-act="tab" data-arg="${t[0]}"><span class="ti">${t[1]}</span><span>${t[2]}</span></button>`).join("")}</nav>`;
}

function chips(p: Player) {
  return `<div class="chips"><span>${ico("xp", 22)} ${N(p.xp)} XP</span><span>${ico("star", 22)} ${N(p.stars)}</span><span>${ico("coin", 22)} ${N(p.pt)}P</span></div>`;
}

export function homeView() {
  const p = get(st.me!);
  const ms = missionState(p);
  const pg = N(p.pg), all = pg >= MAP_TOTAL, r = Math.min(REG.length - 1, Math.floor(pg / 4)), boss = !all && pg % 4 === 3;
  const mission = TEACHERS.map((t, i) => {
    const ok = ms[t.key];
    return `<div class="npc ${ok ? "ok" : ""}"><div class="npcav">${av(TEA_LOOK[i], { size: 64, slim: true, vb: "8 -2 84 84" })}</div><div class="bubble"><b>${t.n}</b><span>${t.mission} <em>+30P</em></span></div><span class="check">${ok ? "✅" : "⬜"}</span></div>`;
  }).join("");
  const region = REG.map((g, i) => {
    const done = Math.min(4, Math.max(0, pg - i * 4)), lock = i > r && !all, cur = i === r && !all;
    const dots = [0, 1, 2, 3].map((k) => `<i class="${k < done ? "d" : ""} ${k === 3 ? "b" : ""}"></i>`).join("");
    return `<div class="reg ${cur ? "cur" : ""} ${lock ? "lock" : ""}" style="--rc:${g.color}">${cur ? '<span class="here">지금 여기!</span>' : ""}<div class="ri">${ico(lock ? "lock" : g.icon, 44)}</div><b>${g.name}</b><div class="rdots">${dots}</div></div>`;
  }).join("");
  const adv = all ? "🏆 모든 지역 클리어! 또 도전하기" : boss ? `👑 ${REG[r].name} 보스 도전!` : `🗺️ ${REG[r].name} 모험 가기`;
  const subjBtn = (s: "h" | "m" | "e" | "s" | "a", lv: string) => `<button class="subj s-${s}" data-act="start" data-arg="${s}"><span class="si">${SUBJ_INFO[s].icon}</span><b>${SUBJ_INFO[s].name}</b><small>${lv}</small></button>`;
  return `<section class="hero">
      <div class="stage">${av(lookOf(p), { size: 170, label: esc(p.n) + " 캐릭터" })}</div>
      <div class="ribbon"><span>${esc(p.n)}</span></div>
      ${chips(p)}
    </section>
    <div class="card"><h2>📣 오늘의 선생님 미션</h2>${mission}<p class="tiny">${ms.tj ? "💞 공동 미션까지 모두 성공했어요!" : "둘 다 하면 공동 미션 보너스 +30P"}</p></div>
    <div class="card"><h2>🗺️ 탐험 지도 <small>${pg}/${MAP_TOTAL}</small></h2><div class="map">${region}</div></div>
    <button class="pri big wide adv ${boss ? "boss" : ""}" data-act="adventure">${adv}</button>
    <h2 class="sec">✏️ 과목별 연습</h2>
    <div class="subjs">${subjBtn("h", "Lv." + N(p.hL))}${subjBtn("m", "Lv." + N(p.mL))}${subjBtn("e", "ABC")}${subjBtn("s", "왜 그럴까?")}${subjBtn("a", "음악·미술·체육")}</div>
    <p class="center"><button class="ghost" data-act="notMe">🙋 내가 아니에요</button></p>`;
}

/** 썸네일: 내 캐릭터가 그 아이템을 입은 모습을 잘라서 */
function thumb(id: string, p: Player) {
  const it = IT[id];
  const look = lookOf(p, id);
  if (["ot", "sh", "cp"].includes(it.slot)) { look.dl = undefined; look.bg = undefined; }
  if (it.slot === "ot") look.cp = undefined;
  return av(look, { vb: THUMB_VB[it.slot], fill: true });
}

export function shopView() {
  const p = get(st.me!);
  const slots = CATS[ui.cat][1];
  const items = ITEMS.filter((i) => slots.includes(i.slot));
  const pv = ui.pv && IT[ui.pv] ? IT[ui.pv] : null;
  const owned = pv && p.own.includes(pv.id);
  const wearing = pv && p.eq[pv.slot] === pv.id;
  let action = `<p class="sub">아이템을 누르면 먼저 입어 볼 수 있어요 👀</p>`;
  if (pv) {
    action = owned
      ? `<div class="pvbar"><b>${pv.name}</b><button class="${wearing ? "" : "pri"}" data-act="wear" data-arg="${pv.id}">${wearing ? "벗기" : "입기 ✨"}</button></div>`
      : `<div class="pvbar"><b>${pv.name} 미리보기</b><button class="pri buy" data-act="buy" data-arg="${pv.id}" ${p.pt < pv.price ? "disabled" : ""}>${ico("coin", 22)} ${pv.price}P 사기</button></div>${p.pt < pv.price ? `<p class="tiny">포인트가 ${pv.price - p.pt}P 더 필요해요. 문제를 풀고 모아 볼까요? 💪</p>` : ""}`;
  }
  const sw = ui.cat === 1 ? `<div class="card"><h2>🎨 옷 색깔 바꾸기</h2><div class="swatches">${PAL.map((c) => `<button class="sw ${p.ocol === c ? "on" : ""}" style="--c:${c}" data-act="color" data-arg="${c}" aria-label="옷 색깔"></button>`).join("")}<button class="swr ${p.ocol ? "" : "on"}" data-act="color" data-arg="">원래 색</button></div></div>` : "";
  const grid = items.map((i) => {
    const own = p.own.includes(i.id), on = p.eq[i.slot] === i.id;
    const tag = on ? `<span class="tag on">착용 중</span>` : own ? `<span class="tag own">내 것</span>` : `<span class="tag price">${ico("coin", 16)}${i.price}</span>`;
    return `<button class="item ${ui.pv === i.id ? "sel" : ""} ${on ? "worn" : ""}" data-act="preview" data-arg="${i.id}"><span class="thumb">${thumb(i.id, p)}</span><span class="iname">${i.name}</span>${tag}</button>`;
  }).join("");
  return `<div class="card shopstage">
      <div class="stage small">${av(lookOf(p, pv && !wearing ? pv.id : null), { size: 150 })}</div>
      <div class="chips"><span>${ico("coin", 22)} ${N(p.pt)}P</span></div>
      ${action}
    </div>
    <div class="cats">${CATS.map((c, i) => `<button class="${ui.cat === i ? "on" : ""}" data-act="cat" data-arg="${i}">${c[0]}</button>`).join("")}</div>
    ${sw}
    <div class="g3">${grid}</div>`;
}

/** 아이마다 가장 잘하는 점을 찾아 칭찬 배지를 줘요(순위가 낮아도 모두 받아요) */
function praise(p: Player, L: Player[]) {
  const max = (f: (x: Player) => number) => Math.max(1, ...L.map(f));
  const cand: [number, string][] = [
    [p.hc / max((x) => x.hc), "📖 한글 박사"], [p.mc / max((x) => x.mc), "🔢 수학 박사"], [p.done / max((x) => x.done), "💪 꾸준이"],
    [p.wx / max((x) => x.wx), "🌱 쑥쑥 성장"], [(p.q.e[0] + p.q.s[0] + p.q.a[0]) / max((x) => x.q.e[0] + x.q.s[0] + x.q.a[0]), "🌈 척척 탐험가"],
    [p.own.length / max((x) => x.own.length), "👗 멋쟁이"]
  ];
  cand.sort((a, b) => b[0] - a[0]);
  return cand[0][0] > 0 ? cand[0][1] : "🌟 새싹 탐험가";
}

export function boardView() {
  const L = players().sort((a, b) => rankScore(b) - rankScore(a));
  const top = (f: (x: Player) => number) => {
    const m = Math.max(0, ...L.map(f));
    return m > 0 ? L.filter((r) => f(r) === m).map((r) => esc(r.n)).join(" · ") : "—";
  };
  const medal = (i: number) => (i < 3 ? `<span class="medal m${i}">${i + 1}</span>` : `<span class="rk">${i + 1}</span>`);
  return `<div class="card"><h2>🏆 친구들 순위 <small>경험치 + 별</small></h2>
    ${L.map((r, i) => `<div class="row ${r.id === st.me ? "me" : ""}">${medal(i)}<span class="rav">${av(lookOf(r), { size: 46, vb: "12 -4 76 76" })}</span><span class="nm">${esc(r.n)}${r.id === st.me ? " <em>나</em>" : ""}<small>${praise(r, L)}</small></span><b class="sc">${rankScore(r)}<small>⭐ ${N(r.stars)}</small></b></div>`).join("") || '<p class="sub">아직 친구가 없어요</p>'}
    </div>
    <div class="card awards"><h2>🎖️ 특별상</h2>
      <div class="aw"><span>📖</span><b>한글왕</b><em>${top((x) => x.hc)}</em></div>
      <div class="aw"><span>🔢</span><b>수학왕</b><em>${top((x) => x.mc)}</em></div>
      <div class="aw"><span>💪</span><b>꾸준함 왕</b><em>${top((x) => x.done)}</em></div>
      <div class="aw"><span>🔥</span><b>도전왕</b><em>${top(totalTries)}</em></div>
      <div class="aw"><span>🌱</span><b>최고 성장왕</b><em>${top((x) => x.wx)}</em></div>
      <p class="tiny">모든 친구가 칭찬 배지를 받아요. 끝까지 하면 노력 보너스 포인트도 있어요! 👏</p>
    </div>`;
}

export function adminView() {
  const pc = (v: number) => (v < 0 ? "–" : `<span class="pct ${v >= 80 ? "hi" : v < 50 ? "lo" : ""}">${v}%</span>`);
  const L = players().sort((a, b) => a.n.localeCompare(b.n, "ko"));
  return `<div class="card"><h2>📋 선생님 화면</h2>
    <div class="wrap"><table>
      <thead><tr><th>이름</th><th>한글</th><th>수학</th><th>영어</th><th>과학</th><th>예체능</th><th>완료</th><th>지도</th></tr></thead>
      <tbody>${L.map((x) => { const a = accuracy(x); return `<tr><td class="nm">${esc(x.n)}</td><td>${pc(a.h)}<small>Lv.${N(x.hL)}</small></td><td>${pc(a.m)}<small>Lv.${N(x.mL)}</small></td><td>${pc(a.e)}</td><td>${pc(a.s)}</td><td>${pc(a.a)}</td><td>${N(x.done)}</td><td>${N(x.pg)}/${MAP_TOTAL}</td></tr>`; }).join("")}</tbody>
    </table></div>
    <p class="tiny">정답률은 <b>처음 시도</b>에 맞힌 비율이에요. 빨간 칸(50% 미만) 영역을 함께 연습해 주세요.</p></div>`;
}
