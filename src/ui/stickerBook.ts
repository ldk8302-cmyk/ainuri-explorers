/** 📒 보물 스티커북: 모은 것만 큼직하게 보여 주고, 아직 없는 것은 빈칸 대신 "무엇이 숨어 있을까?"로 (사용자 요청)
 *  - 처음(3개 전)에는 첫 스티커 봉투를 뜯어요(3장) · 새로 받은 것에는 NEW · 다음 보물까지 막대 · 묶음마다 숨은 스티커 그림자 */
import { STK, STK_ON, STK_REST, STK_GROUP, stkPic, tierOf, randomSticker, TIER_NAME, type StkGroup } from "../data/stickers";
import { ITEMS } from "../data/items";
import { GIFT_PATH } from "../game/rewards";
import { SUBJ_INFO } from "../data/regions";
import { giveSticker } from "../game/extras";
import { hardStk, HARD_STK } from "../game/levels";
import type { LvSubj } from "../quiz/levels";
import type { Player } from "../game/player";

/** 봉투를 뜯을 수 있는 때: 스티커가 3개가 안 되는 친구(뜯으면 3장이 늘어 한 번만 나와요) */
export const PACK_N = 3;
export const canPack = (p: Player) => p.stk.length < PACK_N;
/** 첫 봉투 뜯기: 일반 2장 + 특별 이상 1장 */
export function openPack(p: Player, rnd = Math.random): string[] {
  if (!canPack(p)) return [];
  return [0, 0, 1].map((t) => { const id = randomSticker(p.stk, rnd, t); giveSticker(p, id); return id; });
}

// ── 새로 받은 스티커(눌러 보면 NEW가 사라져요) ──
const SEEN = (id: string) => "kk-stkn-" + id;
const fresh: Record<string, Set<string>> = {};
const seenN = (p: Player) => { try { const v = localStorage.getItem(SEEN(p.id)); return v === null ? Math.max(0, p.stk.length - 3) : Math.min(Number(v) || 0, p.stk.length); } catch { return p.stk.length; } };
/** 아래 탭 숫자: 아직 못 본 새 스티커 */
export const newStickers = (p: Player) => p.stk.length - seenN(p);
export const peeled = (pid: string, id: string) => { fresh[pid]?.delete(id); };

const RARE: StkGroup[] = ["lg", "ep", "gold", "uq"];
/** 다음 보물(스티커를 몇 개 모으면 받는 옷) */
const GOALS = ITEMS.filter((i) => GIFT_PATH[i.id]?.startsWith("stk:")).map((i) => ({ id: i.id, name: i.name, n: Number(GIFT_PATH[i.id].slice(4)) })).sort((a, b) => a.n - b.n);

export function stickerBook(p: Player, EV: boolean, evLine: string, thumb: (id: string) => string): string {
  const own = new Set(EV ? STK.map((s) => s[0]) : p.stk), F = (fresh[p.id] ??= new Set());
  if (!EV) { p.stk.slice(seenN(p)).forEach((x) => F.add(x)); try { localStorage.setItem(SEEN(p.id), String(p.stk.length)); } catch { /* */ } }
  const card = (s: (typeof STK)[number]) => { const t = Math.max(0, tierOf(s[0])), nw = !EV && F.has(s[0]); return `<button class="stk on t${t}${nw ? " nw" : ""}" data-act="stkZoom" data-arg="${s[0]}" aria-label="${s[2]} 크게 보기${nw ? "(새 스티커)" : ""}">${nw ? '<em class="nwt">NEW</em>' : ""}${stkPic(s[0])}<small>${s[2]}</small></button>`; };
  const of = (g: StkGroup) => STK.filter((s) => s[3] === g), has = (g: StkGroup) => of(g).some((s) => own.has(s[0]));
  const page = (g: StkGroup) => {
    const L = of(g), got = L.filter((s) => own.has(s[0])), left = L.filter((s) => !own.has(s[0]) && !STK_REST.has(s[0])).length, t = Math.max(0, tierOf(L[0][0]));
    return `<section class="sgroup sg-${g} tg${t}"><h3>${STK_GROUP.find((x) => x[0] === g)![1]} <small>${got.length}개</small>${left ? "" : '<span class="sdone">🎁 완성!</span>'}</h3>
      <div class="sgrid">${got.map(card).join("")}${left ? `<button class="stk hid" data-act="stkPeek" data-arg="${g}" aria-label="숨은 스티커 ${left}개"><i>?</i><small>${left}개 숨었어요</small></button>` : ""}</div></section>`;
  };
  const rare = RARE.filter(has), common = STK_GROUP.map(([g]) => g).filter((g) => g !== "special" && !RARE.includes(g)), open = common.filter(has), shut = [...common, ...RARE].filter((g) => !has(g));
  // 다음 보물
  const g = GOALS.find((x) => own.size < x.n), prev = g ? GOALS.filter((x) => x.n < g.n).pop()?.n ?? 0 : 0;
  const goal = g ? `<div class="trz"><span class="trzi">${thumb(g.id)}</span><div><b>${g.n - own.size}개 더 모으면<br>🎁 ${g.name} 선물!</b><span class="trzb" role="img" aria-label="${g.n}개 가운데 ${own.size}개"><i style="width:${Math.max(4, Math.round(((own.size - prev) / (g.n - prev)) * 100))}%"></i></span></div></div>` : `<div class="trz all"><b>🏆 스티커 보물을 모두 받았어요!</b></div>`;
  // 배지: 해내면 꼭 받는 것이라 얻는 법을 알려 줘요(접어 둬요)
  const B = of("special"), bg = B.filter((s) => own.has(s[0])), bl = B.filter((s) => !own.has(s[0]));
  const badge = `<section class="sgroup sg-special"><h3>🏅 배지 <small>${bg.length}개</small></h3>${bg.length ? `<div class="sgrid">${bg.map(card).join("")}</div>` : ""}
    ${bl.length ? `<details class="bdgm"><summary>🎯 도전할 배지 ${bl.length}개</summary><div class="bdgl">${bl.map((s) => `<button data-act="stkHow" data-arg="${s[0]}" aria-label="${s[2]} 얻는 법">${stkPic(s[0])}<small>${s[2]}</small></button>`).join("")}</div></details>` : ""}</section>`;
  const hs = (Object.keys(HARD_STK) as LvSubj[]).flatMap((s) => { const a = hardStk(p, s); return HARD_STK[s]!.map((x, i) => (a[i] || EV ? `<button class="stk hst on${i === 5 ? " champ" : ""}" data-act="lvpick" data-arg="${s}" aria-label="${x[1]}"><span class="hste">${x[0]}</span><small>${SUBJ_INFO[s].name} ${x[1]}</small></button>` : "")).filter(Boolean); });
  const hard = `<section class="sgroup sg-hard"><h3>🔥 도전 스티커 <small>${hs.length}개</small></h3>${hs.length ? `<div class="sgrid">${hs.join("")}</div>` : ""}<button class="sgo" data-act="tab" data-arg="learn">🔥 학습방 도전하러 가기</button></section>`;
  return `<div class="card book"><h2>🏆 보물 스티커북 <small>${EV ? `🎄 ${own.size}/${STK.length}` : `${own.size}개`}</small><button class="stkq" data-act="stkHelp" aria-label="스티커 얻는 법">❓</button></h2>${evLine}
    ${!EV && canPack(p) ? `<button class="spack" data-act="stkPack" aria-label="첫 스티커 봉투 뜯기"><span class="spkt"><i>★</i><b>?</b></span><span class="spt"><b>첫 스티커 봉투가 왔어요!</b><small>톡! 뜯어 보세요 · 3장</small></span></button>` : ""}
    ${goal}${rare.map(page).join("")}${open.map(page).join("")}
    ${shut.length ? `<section class="sgroup shut"><h3>🎁 아직 숨어 있는 묶음</h3><div class="shutl">${shut.slice(0, 8).map((_, i) => `<button data-act="stkPeek" data-arg="" aria-label="비밀 묶음" style="--h:${(i * 47) % 360}"><b>?</b></button>`).join("")}</div><button class="sgo" data-act="tab" data-arg="map">🗺️ 찾으러 가기</button></section>` : ""}
    ${badge}${hard}</div>`;
}

/** 숨은 스티커 엿보기: 그림자만 보여 주고 누구인지는 비밀(레어 · 전설은 물음표) */
export function peekModal(p: Player, g: string, rnd = Math.random): string {
  const L = STK_ON.filter((s) => (g ? s[3] === g : s[3] !== "special") && !p.stk.includes(s[0])), s = L[Math.floor(rnd() * L.length)];
  if (!s) return "";
  const t = Math.max(0, tierOf(s[0]));
  return `<div class="mbox stkpeek t${t}"><h2>누구일까요?</h2><div class="stkart">${t >= 3 ? '<b class="qq">?</b>' : stkPic(s[0])}</div>${t ? `<p><span class="tierchip t${t}">${TIER_NAME[t]}</span></p>` : ""}
    <div class="row"><button class="pri" data-act="stkGo" data-arg="tab:map">🗺️ 찾으러 가기</button><button class="ghost" data-act="stkX">닫기</button></div></div>`;
}
/** 봉투 뜯기: 한 장씩 톡톡 */
export const packModal = (ids: string[]) => `<div class="mbox stkpk"><h2>🎉 첫 스티커!</h2><div class="pkl">${ids.map((id, i) => { const s = STK.find((x) => x[0] === id)!; return `<span class="stk on t${Math.max(0, tierOf(id))}" style="animation-delay:${0.25 + i * 0.45}s">${stkPic(id)}<small>${s[2]}</small></span>`; }).join("")}</div><button class="pri wide" data-act="stkX">내 스티커북에 붙이기</button></div>`;
