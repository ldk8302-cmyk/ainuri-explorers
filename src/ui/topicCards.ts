/**
 * 👑 위인 · 🌸 꽃과 식물 · 🦁 동물·공룡 · 🏛️ 유명한 곳: 사진 카드를 먼저 보고 퀴즈를 풀어요
 * - 나라 · 유명한 곳도 위인처럼 이야기 → 카드 퀴즈 3문제 → ⭐(글: data/landStory.ts · placeStory.ts)
 * - 🎭 카드마다 안내 친구가 무대에서 사진을 보여 주며 한 장면씩 이야기하고, 짝꿍이 먼저 물어보고 끝에 다음을 궁금해해요(data/topicStage.ts)
 * - 위인: 목록 → 사진 · 한 일(소리로 읽어 줘요) → 그 사람 퀴즈 3문제 → ⭐
 * - 꽃과 식물 · 동물·공룡: 사진첩 → 누르면 크게 보며 이름과 이야기 듣기(개 · 고양이는 종류까지)
 * - 🌏 세계 여행: 나라 카드 + 국기 · 인사말 · 날씨 · 돈 묶음, 💰 돈 세기: 동전과 지폐 · 마트 · 영수증
 * - ✕ 는 늘 바로 앞 화면으로: 퀴즈 → 카드 → 목록 → 주제 고르기(나라 카드에서 온 유명한 곳은 그 나라 카드로)
 * - 아래 큰 버튼은 지금 탭의 카드로 푸는 10문제 주제 연습(보상은 그대로 stage.ts)
 */
import { isWide } from "../wide";
import { wideCard } from "./wideCards";
import { LAND_STORY } from "../data/landStory";
import { PLACE_STORY } from "../data/placeStory";
import { cheer } from "../data/cheer";
import { say, hush, warmVoice } from "../core/speech";
import { sfx } from "../core/sound";
import { sh } from "../core/util";
import { josa, soft } from "../core/hangul";
import { emojify as emo, plainArrow } from "./emoji";
import { HIDE, LAST, MID, MORE, READY, nextSay } from "../data/topicStage";
import { bar, quiet, speak, teaseBtn, theater } from "./topicStage";
import { DRAWN, DRAWN_CAP, PEOPLE, PERSON, bigPhoto, personPhoto, personPic, type Person } from "../data/people";
import { FLOWERS, flowerPic } from "../data/flowers";
import { PLACES, PLACE_KINDS, placePic, whereAsk } from "../data/places";
import { ANIMALS, ANIMAL_KINDS, SEA_KINDS, DINOS_ON, DINO_KINDS, DINO_OPEN, PETS_ON, PET_KINDS, PET_OPEN, PLANTS, PLANT_KINDS, animalPic, dinoPic, petPic, plantPic } from "../data/nature";
import { FLOWER_MORE } from "../data/tellMore";
import { BUNDLES, COUNTRIES, COUNTRY, WEATHER, flagPic, landPic, type Bundle, type Country, type Weather } from "../data/countries";
import { GOODS, MONEY, RECEIPT_INFO, won } from "../data/money";
import { billCoin } from "../art/moneyArt";
import { slipHtml, type Slip } from "../quiz/moneyq";
import type { Gain } from "../game/activity";
const emojify = (h: string) => emo(plainArrow(h));

/** 이름은 낱말만 뚝 읽지 않고 문장으로("수국이에요.") */
export const nameSay = (n: string) => josa(n, "이에요/예요") + ".";
/** 위인 카드에서 읽어 주는 글: 이름과 소개 → 한 일 → (상상 그림이면) 함께 보여 주는 진짜 사진 */
export const introSay = (p: Person) => `${p.name}, ${josa(p.who, "이에요/예요")}.`;
export const objSay = (p: Person) => `사진은 ${josa(p.cap, "이에요/예요")}.`;
export const doneSay = (p: Person) => `${p.name} 이야기를 다 들었어요! 별을 받았어요!`;
export const NO_SAY = "다시 생각해 봐요";
export type CardTopic = "great" | "flower" | "ani" | "spot" | "world" | "shop";
const TITLE: Record<CardTopic, string> = { great: "👑 위인", flower: "🌸 꽃과 식물", ani: DINO_OPEN ? "🦁 동물·공룡" : "🦁 동물 친구", spot: "🏛️ 유명한 곳", world: "🌏 세계 여행", shop: "💰 돈 세기" };
export const HELLO: Record<CardTopic, string> = { great: "만나고 싶은 위인을 골라요!", flower: "꽃과 식물을 누르면 이야기를 들려줘요!", ani: "만나고 싶은 동물을 골라요!", spot: "가 보고 싶은 곳을 골라요!", world: "어느 나라로 떠나 볼까요?", shop: "진짜 돈과 영수증을 살펴봐요!" };
/** 위쪽 탭: 탭마다 그 묶음만 묻는 퀴즈가 있어요(주제 열쇠 "주제-탭") */
type Tab = readonly [string, string, string, string]; // 열쇠, 그림, 이름, 퀴즈 버튼
export const TABS: Partial<Record<CardTopic, readonly Tab[]>> = {
  great: [["kr", "🇰🇷", "국내", "👑 국내 위인 퀴즈"], ["w", "🌍", "해외", "👑 해외 위인 퀴즈"]],
  spot: [["kr", "🇰🇷", "국내", "🏛️ 국내 어디일까? 퀴즈"], ["w", "🌍", "해외", "🏛️ 해외 어디일까? 퀴즈"]],
  flower: [["flo", "🌸", "꽃", "🌸 꽃 이름 퀴즈"], ["pla", "🌿", "식물", "🌿 식물 이름 퀴즈"]],
  ani: ([["all", "🦁", "동물", "🦁 동물 퀴즈"], ["sea", "🐠", "수중동물", "🐠 수중동물 퀴즈"], ["pet", "🐶", "개·고양이", "🐶 개·고양이 퀴즈"], ["din", "🦖", "공룡", "🦖 공룡 퀴즈"]] as Tab[]).filter(([k]) => (k === "pet" ? PET_OPEN : k === "din" ? DINO_OPEN : true)),
  world: BUNDLES.map(([k, i, n]) => [k, i, n, `${i} ${n} 퀴즈`] as const),
  shop: [["coin", "🟡", "동전과 지폐", "🟡 동전과 지폐 퀴즈"], ["mart", "🛒", "마트", "🛒 마트 장보기 퀴즈"], ["slip", "🧾", "영수증", "🧾 영수증 퀴즈"]]
};
/** 나라 카드에서 읽어 주는 글 */
export const flagSay = (c: Country) => `${c.name} 국기예요. ${c.flag}`;
export const helloSay = (c: Country) => `${c.name}에서는 ${c.hello}, 하고 인사해요.`;
export const weaSay = (c: Country) => `${c.name}의 날씨예요. ${c.weather}`;
export const monSay = (c: Country) => `${c.name} 돈은 ${josa(c.money, "이에요/예요")}.`;
const FACT: Record<Exclude<Bundle, "all">, (c: Country) => string> = { flag: flagSay, hello: helloSay, weather: weaSay, money: monSay };
/** 나라 이야기: 수도 · 고마워요 */
export const capSay = (c: Country) => `수도는 ${josa(LAND_STORY[c.k].cap, "이에요/예요")}. ${LAND_STORY[c.k].city}`;
export const thxSay = (c: Country) => `고마울 때는 ${LAND_STORY[c.k].thx}, 하고 말해요.`;
export const landSay = (c: Country) => { const s = LAND_STORY[c.k]; return [nameSay(c.name), c.feat, capSay(c), s.eat, s.wild, s.fun, s.wow, flagSay(c), helloSay(c), thxSay(c), weaSay(c), monSay(c)]; };
export const placeSay = (k: string) => { const p = PLACES.find((x) => x.k === k)!; return [nameSay(p.name), p.tell, ...PLACE_STORY[k].did]; };
/** 나라 · 유명한 곳 카드 퀴즈를 마쳤을 때 */
export const CARD_DONE = "이야기를 다 들었어요! 별을 받았어요!";
/** 카드 퀴즈 3문제: 위인은 적어 둔 3문제, 나라는 수도 + 2문제, 유명한 곳은 어디에 있는지 + 2문제 */
type Quiz = [string, string, string][];
export const capAsk = (name: string) => `${name}의 수도는 어디일까요?`;
export const cardQuiz = (k: CardTopic, id: string): Quiz => {
  if (k === "great") return PERSON[id].quiz;
  if (k === "world") { const o = sh(COUNTRIES.filter((c) => c.k !== id)).slice(0, 2).map((c) => LAND_STORY[c.k].cap); return [[capAsk(COUNTRY[id].name), LAND_STORY[id].cap, o.join("|")], ...LAND_STORY[id].quiz]; }
  const p = PLACES.find((x) => x.k === id)!;
  return [...(p.name.includes(p.at) ? [] : [[whereAsk(p), p.at, sh([...new Set(PLACES.filter((x) => x.kr === p.kr && x.at !== p.at && !(p.near ?? []).includes(x.at)).map((x) => x.at))]).slice(0, 2).join("|")] as [string, string, string]]), ...PLACE_STORY[id].quiz];
};
/** 공룡은 사진을 찍을 수 없어서, 화석을 보고 그린 그림이라고 알려 줘요 */
const DINO_CAP = "화석을 보고 살아 있던 모습을 그린 그림이에요.";
/** 돈 · 마트 · 영수증에서 읽어 주는 글 */
export const goodSay = (g: (typeof GOODS)[number]) => `${josa(g[1], "은/는")} ${won(g[2])}이에요.`;
export const MART_STEP: [string, string][] = [["📝", "살 물건을 미리 적어 가요."], ["🏷️", "가격표를 보고 값을 알아봐요."], ["🧺", "살 물건을 바구니에 담아요."], ["💳", "계산대에서 돈이나 카드로 값을 내요."], ["🧾", "거스름돈과 영수증을 받아 확인해요."]];
/** 영수증 예시(늘 같은 것) */
const SLIP: Slip = { items: [[GOODS[0], 1], [GOODS[8], 2], [GOODS[4], 1]], total: 8000, paid: 10000, day: "5월 5일" };
/** 사진첩(누르면 크게 보며 이름 듣기) */
interface Card { k: string; name: string; src: string; sub: string; tell: string; more: string[]; tab: string; kind?: string }
type Album = "flower" | "ani" | "spot";
const ALBUM: Record<Album, Card[]> = {
  flower: [
    ...FLOWERS.map((f) => ({ k: f.k, name: f.name, src: flowerPic(f.k), sub: `🗓️ ${f.when}`, tell: f.look, more: FLOWER_MORE[f.k] ?? [], tab: "flo" })),
    ...PLANTS.map((f) => ({ k: f.k, name: f.name, src: plantPic(f.k), sub: `🌱 ${f.sub}`, tell: f.look, more: f.more, tab: "pla", kind: f.kind }))
  ],
  ani: [
    ...ANIMALS.map((a) => ({ k: a.k, name: a.name, src: animalPic(a.k), sub: "", tell: a.look, more: a.more, tab: SEA_KINDS.some((x) => x[0] === a.kind) ? "sea" : "all", kind: a.kind })),
    ...PETS_ON.map((a) => ({ k: a.k, name: a.name, src: petPic(a.k), sub: `🏠 고향: ${a.from}`, tell: a.look, more: a.more, tab: "pet", kind: a.kind })),
    ...DINOS_ON.map((a) => ({ k: a.k, name: a.name, src: dinoPic(a.k), sub: `📏 ${a.size}`, tell: a.look, more: a.more, tab: "din", kind: a.kind }))
  ],
  spot: PLACES.map((p) => ({ k: p.k, name: p.name, src: placePic(p.k), sub: `📍 ${p.at}`, tell: p.tell, more: PLACE_STORY[p.k].did, tab: p.kr ? "kr" : "w", kind: p.kind }))
};
/** 사진첩을 나누는 묶음(없으면 한꺼번에) */
const KINDS: Record<string, readonly (readonly [string, string, string])[]> = { kr: PLACE_KINDS, w: PLACE_KINDS, pla: PLANT_KINDS, all: ANIMAL_KINDS, sea: SEA_KINDS, pet: PET_KINDS, din: DINO_KINDS };
/** 지금 탭에 보이는 사진 카드(보이는 차례대로) */
const album = () => { const L = ALBUM[C!.k as Album].filter((p) => p.tab === C!.tab), K = KINDS[C!.tab]; return K ? K.flatMap(([d]) => L.filter((p) => p.kind === d)) : L; };
/** 사진 카드에서 읽어 주는 글 */
export const cardSay = (f: { name: string; tell: string; more: string[] }) => [nameSay(f.name), f.tell, ...f.more];
export const ALL_CARDS = Object.values(ALBUM).flat();
interface State { who: string; go: (grp: string) => void; k: CardTopic; tab: string; /** 지금 카드 퀴즈 */ quiz: Quiz; /** 나라 카드에서 유명한 곳으로 건너왔을 때 돌아갈 나라 */ from?: string; at: string; page: "list" | "card" | "quiz" | "done"; /** 목록에서 보던 자리 */ top: number; qi: number; opts: string[]; wrong: Set<string>; ok: boolean; run: number; reward?: Reward; gain?: Gain; /** 방금 짝꿍이 물어본 카드(열 때 되묻지 않아요) */ asked?: string; /** 카드를 새로 열었을 때만 친구들이 걸어 들어와요 */ fresh?: boolean; /** 지금 카드 이야기를 끝까지 들었어요 */ heard?: boolean; /** 지금 보는 장면(이야기 길의 몇 번째 칸, -1: 아직) · 넘기는 쪽 */ cut?: number; dir?: number }
export type Reward = (kind: CardTopic, left: number) => Gain;
let C: State | null = null;
const KEY = (id: string) => "kk-tc-" + id;
const seen = (id: string): string[] => { try { const a = JSON.parse(localStorage.getItem(KEY(id)) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } };
/** ⭐ 이름표: 위인은 예전부터 쓰던 그대로, 나라와 유명한 곳은 앞에 주제를 붙여요 */
const sid = (k: string, t: CardTopic = C!.k) => (t === "great" ? k : `${t}:${k}`);
const allOf = (t: CardTopic): string[] => (t === "great" ? PEOPLE : t === "world" ? COUNTRIES : PLACES).map((x) => x.k);
const left = (t: CardTopic) => { const S = new Set(seen(C!.who)); return allOf(t).filter((k) => !S.has(sid(k, t))).length; };
const mark = (id: string, k: string) => { try { localStorage.setItem(KEY(id), JSON.stringify([...new Set([...seen(id), k])])); } catch { /* */ } };
/** 👂 끝까지 들은 카드(예고할 때 안 들은 것부터) */
const HEARD = (id: string) => "kk-tch-" + id;
const heard = (id: string): string[] => { try { const a = JSON.parse(localStorage.getItem(HEARD(id)) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } };
const markHeard = (id: string, k: string) => { try { localStorage.setItem(HEARD(id), JSON.stringify([...new Set([...heard(id), k])])); } catch { /* */ } };
/** 이야기를 듣기 전에 짝꿍이 묻는 말: 그 카드의 퀴즈 한 문제(답이 이야기 속에 있어요) */
export const hookQ = (k: CardTopic, id: string): string => (k === "great" ? PERSON[id].quiz[0][0] : k === "world" ? LAND_STORY[id].quiz[0][0] : k === "spot" ? PLACE_STORY[id].quiz[0][0] : "");
const root = () => document.getElementById("tcm");
const pic = (src: string, cls = "") => `<img class="tcpic ${cls}" src="${src}" alt="" draggable="false" loading="lazy">`;

/** tab: 주제 연습을 그만두고 돌아올 때 보던 탭(이때는 인사말을 다시 하지 않아요) */
/** 주제를 열 때마다 다른 번호에서 시작해요: 앞 주제의 이야기가 새 카드에서 이어지지 않게 */
let runs = 0;
export function openCards(k: CardTopic, who: string, go: (grp: string) => void, reward?: Reward, tab = "") {
  root()?.remove();
  C = { who, go, k, tab: TABS[k]?.find((t) => t[0] === tab)?.[0] ?? TABS[k]?.[0][0] ?? "", quiz: [], at: "", page: "list", top: 0, qi: 0, opts: [], wrong: new Set(), ok: false, run: (runs += 10000), reward };
  const m = document.createElement("div");
  m.id = "tcm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", TITLE[k].replace(/^\S+ /, ""));
  m.addEventListener("click", onClick); m.addEventListener("pointerdown", swipe);
  document.body.appendChild(m);
  paint();
  if (!tab) { sfx("sparkle"); const s = suggest(), q = s && (starred() || heard(C.who).length ? invite(s) : ""); if (q) C.asked = s!.k; tell([{ t: HELLO[k], who: "h", i: -1, face: "hi" }, ...(q ? [{ t: q, who: "k" as const, i: -1 }] : [])]); }
}
export function closeCards() { if (!C) return; C = null; hush(); root()?.remove(); }
/** ✕: 바로 앞 화면으로(퀴즈 → 카드 → 목록 → 주제 고르기) */
function back() {
  if (!C || C.page === "list") return closeCards();
  if (C.page !== "quiz" && C.from) return home();
  C.page = C.page === "quiz" ? "card" : "list"; sfx("tap"); paint();
}
/** 유명한 곳에서 나라 카드로 */
function home() { const f = C!.from!; C!.from = undefined; C!.k = "world"; C!.tab = "all"; show(f); }

/** 내려 보는 상자(가로 화면은 오른쪽 목록 칸) */
const scr = (m: HTMLElement) => m.querySelector<HTMLElement>(".tcscr") ?? m;
function paint() {
  const m = root(); if (!m || !C) return;
  m.innerHTML = emojify(`<div class="mbox tcbox tk-${C.k}">${C.page === "list" ? list() : C.page === "quiz" ? quiz() : C.page === "done" ? done() : C.k === "world" ? land() : C.k === "shop" ? coinCard() : C.k !== "great" ? photo() : person()}</div>`);
  if (C.tab === "sea") m.querySelectorAll<HTMLElement>(".lzst, .tcset").forEach((e) => { e.style.backgroundImage = "url(art/quest/sea/beach.webp)"; }); // 🐠 바다 친구는 농장 대신 바닷가에서 만나요
  wideCard(m); scr(m).scrollTop = C.page === "list" ? C.top : 0; // 목록으로 돌아오면 보던 자리부터
}
const X = `<button class="mx" data-tc="x" aria-label="닫기">✕</button>`; // 카드에서는 목록으로 돌아가요
const h3 = (t: string) => `<h3 class="tch3">${t}</h3>`, grid = (L: string[], c = "") => `<div class="tcgrid ${c}">${L.join("")}</div>`;
const tabs = () => { const L = TABS[C!.k]; return L && L.length > 1 ? `<div class="tctabs" role="tablist">${L.map(([k, i, n]) => `<button role="tab" aria-selected="${k === C!.tab}" class="${k === C!.tab ? "on" : ""}" data-tc="tab:${k}"><i>${i}</i>${n}</button>`).join("")}</div>` : ""; };
function list() {
  const t = TABS[C!.k]?.find((x) => x[0] === C!.tab);
  const body = C!.k === "great" ? greatList() : C!.k === "world" ? landList() : C!.k === "shop" ? shopList() : (C!.k === "spot" ? prog() : "") + albumList();
  const s = suggest();
  return `${X}<h2>${TITLE[C!.k]}</h2>${bar(C!.k, HELLO[C!.k])}${tabs()}${s ? teaseBtn(`data-tc="sug:${s.k}"`, n0(), `${s.name} 이야기 듣기`, s.src) : ""}${body}<div class="tcfoot"><button class="pri big wide" data-tc="go">${t![3]} ▶</button></div>`;
}
/** 목록에서 먼저 권하는 카드: 아직 ⭐이 없거나 안 들은 것 */
type Next = { k: string; name: string; src: string };
function suggest(): Next | undefined {
  const S = seen(C!.who), H = heard(C!.who), no = (k: string) => (starred() ? !S.includes(sid(k)) : !H.includes(sid(k)));
  if (C!.k === "great") { const p = PEOPLE.find((x) => x.kr === (C!.tab === "kr") && no(x.k)); return p && { k: p.k, name: p.name, src: personPic(p.k) }; }
  if (C!.k === "world") { const c = C!.tab === "all" ? COUNTRIES.find((x) => no(x.k)) : undefined; return c && { k: c.k, name: c.name, src: landPic(c.k) }; }
  return C!.k === "shop" ? undefined : album().find((x) => no(x.k));
}
const n0 = () => (C!.at || seen(C!.who).length || heard(C!.who).length ? "다음 이야기" : "여기서 시작해요");
const starred = () => C!.k === "great" || C!.k === "world" || C!.k === "spot";
const invite = (s: { k: string; name: string }) => hookQ(C!.k, s.k) || nextSay(s.name);
const star = (k: string) => (seen(C!.who).includes(sid(k)) ? `<i class="tcstar">⭐</i>` : "");
/** ⭐ 모은 만큼 */
const prog = () => { const n = allOf(C!.k).length, g = n - left(C!.k); return `<p class="tcprog">⭐ ${g} / ${n}<span><i style="width:${Math.round((g / n) * 100)}%"></i></span></p>`; };
const cell = (f: Card) => `<button class="tcc" data-tc="open:${f.k}">${pic(f.src)}<b>${soft(f.name)}</b>${C!.k === "spot" ? star(f.k) : ""}</button>`;
/** 카드가 많은 수중동물은 묶음 단추로 바로 내려가요(고래 · 상어 · 문어 …). 단추에는 짧은 이름, 위 4칸 · 아래 3칸으로 가지런히 */
const JUMP_NAME: Record<string, string> = { whale: "고래", octo: "문어", seal: "물범·거북", shell: "게·조개" };
const jumps = (K: readonly (readonly [string, string, string])[]) => `<div class="tckinds">${K.map(([d, i, n]) => `<button data-tc="jump:${d}" aria-label="${n}"><i>${i}</i>${JUMP_NAME[d] || n}</button>`).join("")}</div>`;
const albumList = () => { const L = album(), K = KINDS[C!.tab]; return K ? (C!.tab === "sea" ? jumps(K) : "") + K.map(([d, i, n]) => h3(`${i} ${n}`) + grid(L.filter((p) => p.kind === d).map(cell))).join("") : grid(L.map(cell)); };
function greatList() {
  const P = PEOPLE.filter((p) => p.kr === (C!.tab === "kr"));
  return prog() + [false, true].map((now) => h3(now ? "🌟 요즘 위인" : "📜 옛날 위인") + grid(P.filter((p) => p.now === now).map((p) => `<button class="tcc" data-tc="open:${p.k}">${pic(personPic(p.k))}<b>${p.name}</b>${star(p.k)}</button>`))).join("");
}
const PARTS = [...new Set(COUNTRIES.map((c) => c.part))];
const flag = (c: Country, cls = "") => `<img class="tcflag ${cls}" src="${flagPic(c.k)}" alt="" draggable="false" loading="lazy">`;
function landList() {
  const t = C!.tab, tap = (c: Country, mid: string) => `<button class="tcl" data-tc="fact:${c.k}">${flag(c)}<span><small>${c.name}</small><b>${mid}</b></span><i>🔊</i></button>`;
  if (t === "all") return prog() + PARTS.map((p) => h3(p) + grid(COUNTRIES.filter((c) => c.part === p).map((c) => `<button class="tcc" data-tc="open:${c.k}">${pic(landPic(c.k))}<b>${flag(c, "sm")} ${c.name}</b>${star(c.k)}</button>`))).join("");
  if (t === "flag") return PARTS.map((p) => h3(p) + grid(COUNTRIES.filter((c) => c.part === p).map((c) => `<button class="tcc" data-tc="fact:${c.k}">${flag(c, "lg")}<b>${c.name}</b></button>`))).join("");
  if (t === "weather") return (Object.keys(WEATHER) as Weather[]).map((w) => h3(WEATHER[w].join(" ")) + `<div class="tcls">${COUNTRIES.filter((c) => c.w === w).map((c) => tap(c, c.weather)).join("")}</div>`).join("");
  return `<div class="tcls two">${COUNTRIES.map((c) => tap(c, t === "hello" ? `${c.hello}${c.native === c.hello ? "" : `<em>${c.native}</em>`}` : c.money)).join("")}</div>`;
}
function shopList() {
  if (C!.tab === "coin") return [false, true].map((b) => h3(b ? "💵 지폐" : "🟡 동전") + grid(MONEY.filter((m) => m.bill === b).map((m) => `<button class="tcc" data-tc="open:${m.v}">${billCoin(m.v)}<b>${m.name}</b></button>`), "two")).join("");
  if (C!.tab === "mart") return h3("🛍️ 이렇게 장을 봐요") + `<ol class="tcdid">${MART_STEP.map(([i, t], n) => `<li data-tc="mart:${n}" data-i="${n}">${i} ${t}</li>`).join("")}</ol>` + h3("🏷️ 가격표를 눌러 봐요") + grid(GOODS.map((g, i) => `<button class="tcc good" data-tc="good:${i}"><span class="gi">${g[0]}</span><b>${g[1]}</b><small>${won(g[2])}</small></button>`));
  return `<p class="tcwho">영수증을 한 줄씩 눌러 봐요</p><div class="tcslip">${slipHtml(SLIP)}</div><p class="tclook" id="tcslipt">${RECEIPT_INFO[0][2]}</p>`;
}
/** 🌏 나라 카드: 사진 3장 · 이런 나라예요(특징 · 수도 · 먹거리 · 자연 · 문화 · 신기한 이야기) · 국기 · 인사 · 날씨 · 돈 · 유명한 곳 */
function land() {
  const c = COUNTRY[C!.at], s = LAND_STORY[c.k], L = landSay(c);
  const pics = ([[landPic(c.k), c.thing], [landPic(c.k + "-eat"), s.pic[0]], [landPic(c.k + "-see"), s.pic[1]]] as const).map(([u, n]) => `<figure>${pic(u)}<figcaption>${n}</figcaption></figure>`).join("");
  const spots = PLACES.filter((p) => (c.k === "kr" ? p.kr : p.at === c.name)).slice(0, 6);
  const ic = [["✨", "특징"], ["🏙️", "수도"], ["🍽️", "먹거리"], ["🌿", "자연"], ["🎉", "문화"], ["💡", "신기해"], [flag(c, "sm"), "국기"], ["👋", "인사말"], ["🙏", "고마워요"], [WEATHER[c.w][0], "날씨"], ["💰", "돈"]];
  return `${X}<h2>${flag(c)} ${c.name}</h2>${theater("world", L[0], `<div class="tcpics" tabindex="0" aria-label="사진 넘겨 보기">${pics}</div><div class="tcshow" id="tcshow"></div>${GLASS}`, { fresh: C!.fresh, nav: true })}
    ${path(ic.map(([a, b], i) => [i + 1, a, b, L[i + 1]]), "world")}${after()}
    ${spots.length ? h3("📸 이 나라의 유명한 곳") + grid(spots.map((p) => `<button class="tcc" data-tc="visit:${p.k}">${pic(placePic(p.k))}<b>${p.name}</b></button>`)) : ""}`;
}
/** 나라 이야기에서 말에 맞춰 액자에 크게 보여 주는 것: 국기 · 인사말 · 고마워요 · 날씨 · 돈 */
function board(i: number): string {
  const c = COUNTRY[C!.at], s = LAND_STORY[c.k];
  return i === 2 ? `<small>수도</small><b>${s.cap}</b>` : i === 7 ? flag(c, "xl") : i === 8 ? `<small>안녕하세요</small><b>${c.hello}</b>${c.native === c.hello ? "" : `<em>${c.native}</em>`}` : i === 9 ? `<small>고마워요</small><b>${s.thx}</b>` : i === 10 ? `<i>${WEATHER[c.w][0]}</i><b>${WEATHER[c.w][1]}</b>` : i === 11 ? `<i>💰</i><b>${c.money}</b>` : "";
}
/** 이야기 길: 누르면 그 장면부터 다시 들려줘요(글은 말풍선에 나와요) */
const path = (L: (string | number)[][], cls = "") => `${L.length > 1 ? `<p class="tccut" id="tccut">이야기 ${L.length}개 · 눌러서 골라 들어요</p>` : ""}<ol class="tcdid path keys ${cls}">${L.map(([i, ic, t, say]) => `<li data-tc="line:${i}" data-i="${i}" role="button" tabindex="0" aria-label="${String(say).replace(/"/g, "&quot;")}"><i>${ic}</i>${t ? `<small>${t}</small>` : ""}</li>`).join("")}</ol>`;
/** 이야기 다음에 할 것: 퀴즈(있으면) 또는 다음 카드 예고, 그리고 아래 단추 줄 */
const after = () => `${starred() ? `<button class="pri big wide tcqz ${C!.heard ? "bob" : ""}" data-tc="quiz">⭐ 카드 퀴즈 풀기 ▶</button>` : `<div id="tcnext">${C!.heard ? nextBtn() : ""}</div>`}${steps()}`;
const nextBtn = () => { const n = follow(); return n ? teaseBtn(`data-tc="sug:${n.k}"`, "다음 이야기", `${n.name} 만나러 가기`, n.src) : ""; };
/** 사진첩에서 이 카드 바로 다음 카드 */
const follow = (): Next | undefined => { if (C!.k === "shop") return undefined; const L = album(), i = L.findIndex((x) => x.k === C!.at), H = heard(C!.who); return [...L.slice(i + 1), ...L.slice(0, i)].find((x) => !H.includes(sid(x.k))) ?? L[(i + 1) % L.length]; };
function coinCard() {
  const m = MONEY.find((x) => String(x.v) === C!.at)!;
  return `${X}<h2>${m.name}</h2>${theater("shop", nameSay(m.name), `<div class="tcmny">${billCoin(m.v)}<img class="mny ${m.bill ? "bill" : "coin"}" src="art/money/${m.v}b.webp" alt="" draggable="false"></div>${GLASS}`, { fresh: C!.fresh, cls: "money" })}${m.bill ? `<p class="tccap">한국은행이 만든 진짜 돈 그림이에요. ‘보기’는 연습용이라는 표시예요.</p>` : ""}<p class="tcwho">${won(m.v)}</p>${path([[1, "🔍", "살펴보기", m.tell]])}${steps()}`;
}
const steps = () => C!.from ? `<div class="tcrow"><button class="ghost" data-tc="back">◀ ${COUNTRY[C!.from].name}</button><button class="ghost" data-tc="read">🔊 듣기</button></div>` : `<div class="tcrow"><button class="ghost" data-tc="step:-1" aria-label="앞 카드">◀<small>앞 카드</small></button><button class="ghost" data-tc="list">목록</button><button class="ghost" data-tc="read">🔊 듣기</button><button class="ghost" data-tc="step:1" aria-label="다음 카드">▶<small>다음 카드</small></button></div>`;
/** ◀ ▶ 로 넘기는 차례 */
const order = (): string[] => (C!.k === "world" ? COUNTRIES.map((c) => c.k) : C!.k === "shop" ? MONEY.map((m) => String(m.v)) : album().map((f) => f.k));
/** 이 카드가 몇 번째인지(짝꿍이 하는 말을 돌아가며 고르려고) */
const order2 = (id: string) => [...id].reduce((s, c) => s + c.charCodeAt(0), 0);
/** 지금 카드에서 읽을 줄 */
const lines = (): string[] => {
  if (C!.k === "world") return landSay(COUNTRY[C!.at]);
  if (C!.k === "shop") { const m = MONEY.find((x) => String(x.v) === C!.at)!; return [nameSay(m.name), m.tell]; }
  return cardSay(album().find((x) => x.k === C!.at)!);
};
function person() {
  const p = PERSON[C!.at];
  return `${X}<h2>${p.name}</h2>${theater("great", introSay(p), pic(personPic(p.k), "big") + GLASS, { fresh: C!.fresh, nav: true })}<p class="tcwhen">${p.when} · ${p.who}</p><p class="tccap">${DRAWN.includes(p.k) ? DRAWN_CAP : p.cap}</p>
    ${DRAWN.includes(p.k) ? `<div class="tcobj" data-tc="zoom:${p.k}" role="button" tabindex="0" aria-label="진짜 사진 크게 보기">${pic(personPhoto(p.k))}<span><b>진짜 사진</b>${p.cap}<em>🔍 눌러서 크게 봐요</em></span></div>` : ""}
    ${path(p.did.map((t, i) => [i, i + 1, "", t]))}${after()}`;
}
/** 지금 카드의 이름 · 사진 */
const now = () => C!.k === "great" ? { name: PERSON[C!.at].name, src: personPic(C!.at) } : C!.k === "world" ? { name: COUNTRY[C!.at].name, src: landPic(C!.at) } : { name: ALBUM.spot.find((x) => x.k === C!.at)!.name, src: placePic(C!.at) };
function quiz() {
  const q = C!.quiz[C!.qi];
  return `${X}<div class="tcdots">${C!.quiz.map((_, i) => `<i class="${i < C!.qi ? "d" : i === C!.qi ? "c" : ""}"></i>`).join("")}</div>
    ${theater(C!.k, "", pic(now().src, "mid"), { cls: C!.ok ? "small yay" : "small", face: C!.ok ? "joy" : C!.wrong.size ? "oops" : "ask", pal: C!.ok ? 2 : 0, say: `<p class="tcq tcbub">${q[0]} <button class="tcear" data-tc="hear" aria-label="문제와 보기 다시 듣기">🔊</button></p>` })}
    <div class="tcopts">${C!.opts.map((o, i) => `<button class="opt ${C!.ok && o === q[1] ? "right" : C!.wrong.has(o) ? "wrong" : ""}" data-tc="pick:${i}" ${C!.ok || C!.wrong.has(o) ? "disabled" : ""}>${o}</button>`).join("")}</div>
    ${C!.ok ? `<button class="pri big wide" data-tc="next">다음 ▶</button>` : `<button class="ghost" data-tc="card">◀ 다시 읽어 보기</button>`}`;
}
/** 다음에 볼 카드: 같은 묶음에서 아직 ⭐이 없는 것 */
function nextCard(): { k: string; name: string } | undefined {
  const no = (k: string) => !seen(C!.who).includes(sid(k));
  if (C!.k === "great") return PEOPLE.find((x) => x.kr === PERSON[C!.at].kr && no(x.k));
  if (C!.k === "world") return COUNTRIES.find((x) => x.part === COUNTRY[C!.at].part && no(x.k)) ?? COUNTRIES.find((x) => no(x.k));
  return album().find((x) => no(x.k));
}
const faceOf = (k: string) => (C!.k === "great" ? personPic(k) : C!.k === "world" ? landPic(k) : placePic(k));
/** 🎉 다 마친 무대: 안내 친구 · Pu언니 · 짝꿍이 함께 축하해요 */
const party = (src: string) => theater(C!.k, starred() && C!.k === "great" ? doneSay(PERSON[C!.at]) : CARD_DONE, pic(src, "mid"), { cls: "small yay party", face: "joy", pal: 2, fresh: true }).replace(/<\/div><\/div>$/, `<img class="tcpu" src="art/chars/ch-pu-heart.webp" alt="" draggable="false">${["⭐", "🎉", "✨", "⭐", "💛", "✨"].map((e, i) => `<i class="tcfly" style="--i:${i}">${e}</i>`).join("")}</div></div>`);
const DONE: Record<string, [string, string]> = { great: ["다음 위인", "👑 위인 퀴즈"], world: ["다음 나라", "🌏 나라 퀴즈"], spot: ["다음 갈 곳", "🏛️ 어디일까? 퀴즈"] };
function done() {
  const n = now(), rest = C!.from ? undefined : nextCard(), [nx, all] = DONE[C!.k];
  return `${X}<h2>⭐ ${n.name} 이야기 끝!</h2>${party(n.src)}${C!.k === "great" ? `<p class="tcwho">${PERSON[C!.at].who}</p>` : prog()}${C!.gain ? `<p class="tcgain">💰 +${C!.gain.pt}P${C!.gain.lines.map((l) => `<br>${l}`).join("")}</p>` : ""}
    ${C!.from ? `<button class="pri big wide" data-tc="back">◀ ${COUNTRY[C!.from].name} 카드로</button>` : `${rest ? `${teaseBtn(`data-tc="open:${rest.k}"`, nx, `${rest.name} 이야기 듣기`, faceOf(rest.k))}` : `<button class="pri big wide" data-tc="go">${all} ▶</button>`}<button class="ghost wide" data-tc="list">목록으로</button>`}`;
}
function photo() {
  const k0 = C!.k as Album, spot = k0 === "spot", f = album().find((x) => x.k === C!.at)!, kd = spot ? PLACE_KINDS.find((x) => x[0] === f.kind) : undefined;
  const kin = C!.k === "ani" && C!.tab === "all" && PET_OPEN ? PET_KINDS.find((x) => x[0] === f.k) : undefined; // 개 · 고양이는 종류로 이어져요
  return `${X}<h2>${f.name}</h2>${theater(k0, nameSay(f.name), pic(f.src, "big") + GLASS, { fresh: C!.fresh, nav: true })}${C!.tab === "din" ? `<p class="tccap">${DINO_CAP}</p>` : ""}${f.sub ? `<p class="tcwho">${f.sub}${kd ? ` · ${kd[1]} ${kd[2]}` : ""}</p>` : ""}
    ${path([f.tell, ...f.more].map((t, i) => [i + 1, i + 1, "", t]))}${kin ? `<button class="pri wide" data-tc="kin">${kin[1]} ${kin[2]} 보기 ▶</button>` : ""}${after()}`;
}
/** 🔍 진짜 사진 크게 보기: 자르지 않은 큰 사진(한 번 더 누르면 두 배) */
const zoom = (k: string) => enlarge(bigPhoto(k), PERSON[k].cap);
/** 🔍 액자 속 사진 크게 보기: 위인 · 나라(지금 보이는 사진) · 유명한 곳 · 동물 · 꽃과 식물 · 돈 */
const GLASS = `<button class="tczb" data-tc="pz" aria-label="사진 크게 보기">🔍</button>`;
function zoomPic(t: Element) {
  const f = document.getElementById("tcfr"), P = [...(f?.querySelectorAll<HTMLImageElement>("img.tcpic, img.mny") ?? [])]; if (!P.length) return;
  const box = f!.querySelector<HTMLElement>(".tcpics"), i = P.includes(t as HTMLImageElement) ? P.indexOf(t as HTMLImageElement) : box ? Math.round(box.scrollLeft / Math.max(1, box.clientWidth)) : 0, g = P[i] ?? P[0];
  const cap = g.closest("figure")?.querySelector("figcaption")?.textContent || (C!.k === "great" && !DRAWN.includes(C!.at) ? PERSON[C!.at].cap : root()?.querySelector("h2")?.textContent?.trim()) || "";
  enlarge(g.getAttribute("src")!, cap, "full");
}
function enlarge(src: string, cap: string, cls = "") {
  sfx("tap"); unzoom();
  root()?.insertAdjacentHTML("beforeend", emojify(`<div class="tczoom" role="dialog" aria-label="사진 크게 보기"><button class="tczx" data-tc="zx" aria-label="사진 닫기">✕</button><div class="tczs" data-tc="zx"><img class="${cls}" src="${src}" alt="${cap}" draggable="false" data-tc="zbig"></div><p>${cap}<small>🔍 사진을 누르면 더 커져요</small></p></div>`));
}
const unzoom = () => root()?.querySelector(".tczoom")?.remove();
/** 여러 줄을 차례로 읽으며 읽는 줄을 밝혀요 */
function read(lines: string[], i = 0, run = ++C!.run, on: (i: number) => void = light) {
  if (!C || C.run !== run || i >= lines.length) { if (C?.run === run) on(-1); return; }
  on(i);
  if (lines[i + 1]) warmVoice(lines[i + 1], "ko");
  say(lines[i], "ko-KR", () => read(lines, i + 1, run, on));
}
/** 🎬 무대에서 차례로 말하기. i: 이야기 길의 몇 번째 장면(-1: 없음) */
interface Beat { t: string; who: "h" | "k"; i: number; face?: "hi" | "tell" | "ask" | "joy"; obj?: boolean }
function tell(B: Beat[], end?: () => void) {
  read(B.map((b) => b.t), 0, undefined, (n) => {
    const m = root(); if (!C || !m) return;
    if (n < 0) { quiet(m); light(-1); end?.(); return; }
    const b = B[n]; speak(m, C.k, b.t, b.who, b.face); light(b.i); if (b.i >= 0) cut(b.i);
    m.querySelector(".tcobj")?.classList.toggle("on", !!b.obj);
    if (b.i >= 0) scene(b.i);
  });
}
const cells = () => [...(root()?.querySelectorAll<HTMLElement>(".tcdid.keys li") ?? [])];
/** 몇 번째 장면인지 알려 주고, 말풍선이 넘긴 쪽에서 미끄러져 들어와요 */
function cut(i: number) {
  const L = cells(), n = L.findIndex((e) => Number(e.dataset.i) === i), p = document.getElementById("tccut"), s = document.getElementById("tcsay"); if (n < 0) return;
  C!.cut = n; if (p) p.innerHTML = `이야기 <b>${n + 1}</b> / ${L.length}`;
  root()!.querySelector<HTMLElement>(".tcnav.l")!.hidden = n < 1; root()!.querySelector<HTMLElement>(".tcnav.r")!.hidden = n >= L.length - 1;
  if (s) { s.classList.remove("pop", "fl", "fr"); void s.offsetWidth; s.classList.add((C!.dir ?? 1) < 0 ? "fl" : "fr"); }
  C!.dir = 1;
}
/** 화살표 · 옆으로 밀기: 앞뒤 장면으로(거기서부터 이어서 들려줘요) */
function turn(d: number) {
  if (C?.page !== "card") return;
  try { localStorage.setItem("kk-swipe", "1"); } catch { /* */ }
  root()?.querySelector(".tchand")?.remove();
  const e = cells()[(C.cut ?? -1) + d]; if (!e) return;
  C.dir = d; sfx("tap"); from(Number(e.dataset.i));
}
const from = (i: number) => { const B = story(); tell(B.slice(B.findIndex((b) => b.i === i)), finish); };
/** 무대를 손가락으로 밀어 넘기기 */
let swiped = 0;
function swipe(ev: PointerEvent) {
  if (C?.page !== "card" || !(ev.target as Element).closest(".tcset, .tcbub")) return;
  const x = ev.clientX, y = ev.clientY, off = () => { removeEventListener("pointerup", up); removeEventListener("pointercancel", off); };
  const up = (e: PointerEvent) => { off(); const dx = e.clientX - x, dy = e.clientY - y, d = isWide() && Math.abs(dy) > Math.abs(dx) ? dy : dx, o = d === dx ? dy : dx; /* 가로 큰 화면: 위아래로 밀어도 넘어가요 */ if (Math.abs(d) > 36 && Math.abs(d) > Math.abs(o) * 1.4) { swiped = Date.now(); turn(d < 0 ? 1 : -1); } else if (Math.hypot(dx, dy) > 12) swiped = Date.now(); /* 조금 밀린 손가락은 사진을 키우지 않아요 */ };
  addEventListener("pointerup", up); addEventListener("pointercancel", off);
}
/** 장면마다 사진을 조금씩 다르게 비춰요. 나라는 사진과 이름표도 바뀌어요 */
function scene(i: number) {
  const f = document.getElementById("tcfr"); if (!f || !C) return;
  f.className = `tcfr z${i % 4}`;
  if (C.k !== "world") return;
  const s = document.getElementById("tcshow"), h = board(i), p = f.querySelector<HTMLElement>(".tcpics"), n = i === 3 ? 1 : i === 5 || i === 6 ? 2 : 0;
  if (s) { s.innerHTML = emojify(h); s.classList.toggle("on", !!h); }
  if (p) p.scrollTo?.({ left: p.clientWidth * n, behavior: "smooth" });
}
const light = (i: number) => root()?.querySelectorAll<HTMLElement>(".tcdid li").forEach((e) => { const on = Number(e.dataset.i) === i; if (on || (i >= 0 && e.classList.contains("on"))) e.classList.add("ok"); e.classList.toggle("on", on); });
const stop = () => { if (C) C.run++; hush(); };
function ask() {
  const q = C!.quiz[C!.qi];
  C!.opts = sh([q[1], ...q[2].split("|")]); C!.wrong = new Set(); C!.ok = false; C!.page = "quiz";
  paint(); readQuiz();
}
/** 퀴즈: 질문 → 보기를 차례로 읽으며 읽는 보기를 밝혀요(읽는 중에도 고를 수 있어요) */
function readQuiz() {
  const left = C!.opts.map((_, i) => i).filter((i) => !C!.wrong.has(C!.opts[i]));
  read([C!.quiz[C!.qi][0], ...left.map((i) => C!.opts[i])], 0, undefined, (n) => root()?.querySelectorAll<HTMLElement>(".tcopts .opt").forEach((e, i) => e.classList.toggle("reading", n > 0 && left[n - 1] === i)));
}
function onClick(ev: Event) {
  if (Date.now() - swiped < 250) return; // 밀어서 넘긴 손가락이 버튼까지 누르지 않게
  const m = root(); if (!C || !m) return;
  if (ev.target === m) { stop(); return back(); }
  const r = C.page === "list" ? (ev.target as HTMLElement).closest<HTMLElement>("[data-r]") : null;
  if (r) { // 🧾 영수증 한 줄 누르기
    const t = RECEIPT_INFO.find((v) => v[0] === r.dataset.r)![2];
    m.querySelectorAll("[data-r]").forEach((e) => e.classList.toggle("on", e === r)); m.querySelector("#tcslipt")!.textContent = t; stop(); say(t); return;
  }
  const el = (ev.target as HTMLElement).closest<HTMLElement>("[data-tc]");
  if (C.page === "card" && (el?.dataset.tc === "pz" || (!el && (ev.target as HTMLElement).closest("#tcfr")))) { ev.stopPropagation(); return zoomPic(ev.target as Element); } // 이야기 소리는 멈추지 않아요
  if (!el) return;
  ev.stopPropagation();
  const [a, x = ""] = el.dataset.tc!.split(":");
  if (a === "zoom") return zoom(x); if (a === "zbig") return void el.classList.toggle("big"); if (a === "zx") { sfx("tap"); return unzoom(); } // 이야기 소리는 멈추지 않아요
  stop(); m.querySelectorAll(".tcl.on,.tcc.on,.tcdid li.on").forEach((e) => e.classList.remove("on"));
  if (a === "x") return back();
  if (C.page === "list") C.top = scr(m).scrollTop;
  if (a === "go") { const { go, k, tab } = C; closeCards(); return go(tab ? `${k}-${tab}` : k); }
  if (a === "tab") { C.tab = x; C.top = 0; sfx("tap"); return paint(); }
  if (a === "fact") { const c = COUNTRY[x]; el.classList.add("on"); say(FACT[C.tab as Exclude<Bundle, "all">](c), "ko-KR", () => el.classList.remove("on")); return; }
  if (a === "good" || a === "mart") { el.classList.add("on"); say(a === "good" ? goodSay(GOODS[Number(x)]) : MART_STEP[Number(x)][1], "ko-KR", () => el.classList.remove("on")); return; }
  if (a === "list") { C.page = "list"; sfx("tap"); return paint(); }
  if (a === "kin") { const d = C.at; C.tab = "pet"; C.page = "list"; C.top = 0; sfx("tap"); paint(); if (d === "cat") root()?.querySelectorAll(".tch3")[1]?.scrollIntoView?.({ block: "start" }); return; }
  if (a === "jump") { const i = KINDS[C.tab].findIndex((k) => k[0] === x); sfx("tap"); m.querySelectorAll(".tch3")[i]?.scrollIntoView?.({ block: "start", behavior: "smooth" }); return; }
  if (a === "step") { const L = order(), n = L.length; return show(L[(L.indexOf(C.at) + Number(x) + n) % n]); }
  if (a === "open" || a === "sug") return show(x);
  if (a === "card") { C.page = "card"; return paint(); }
  if (a === "read") return readNow();
  if (a === "line") { root()?.querySelector(".tcbox")?.scrollTo?.({ top: 0, behavior: "smooth" }); /* 말풍선과 사진이 보이게 */ const i = cells().findIndex((e) => e.dataset.i === x); C.dir = i < (C.cut ?? -1) ? -1 : 1; return from(Number(x)); }
  if (a === "turn") return turn(Number(x));
  if (a === "hear") return readQuiz();
  if (a === "quiz") { C.qi = 0; C.quiz = cardQuiz(C.k, C.at); return ask(); }
  if (a === "visit") { C.from = C.at; C.k = "spot"; C.tab = PLACES.find((p) => p.k === x)!.kr ? "kr" : "w"; return show(x); }
  if (a === "back") return home();
  if (a === "pick") {
    const o = C.opts[Number(x)];
    if (o === C.quiz[C.qi][1]) { C.ok = true; sfx("ok"); paint(); root()?.querySelector("[data-pal]")?.classList.add("hop"); read([cheer("ok"), o], 0, undefined, () => { /* */ }); } else { C.wrong.add(o); sfx("no"); paint(); say(NO_SAY); }
    return;
  }
  if (a === "next") {
    if (++C.qi < C.quiz.length) return ask();
    const first = !seen(C.who).includes(sid(C.at)); mark(C.who, sid(C.at));
    C.gain = first ? C.reward?.(C.k, left(C.k)) : undefined; C.page = "done"; sfx("sparkle"); paint();
    const n = C.from ? undefined : nextCard(); if (n) C.asked = n.k;
    tell([{ t: C.k === "great" ? doneSay(PERSON[C.at]) : CARD_DONE, who: "h", i: -1, face: "joy" }, ...(n ? [{ t: MORE, who: "h" as const, i: -1, face: "joy" as const }, { t: hookQ(C.k, n.k), who: "k" as const, i: -1 }] : C.from ? [] : [{ t: LAST, who: "k" as const, i: -1 }])]);
  }
}
function show(k: string) { C!.at = k; C!.page = "card"; C!.heard = false; C!.cut = -1; C!.fresh = true; sfx("tap"); paint(); C!.fresh = false; readNow(); }
/** 카드 이야기(안내 친구가 읽는 줄만) */
function story(): Beat[] {
  if (C!.k !== "great") return lines().map((t, i) => ({ t, who: "h" as const, i: i || -1 }));
  const p = PERSON[C!.at]; return [{ t: introSay(p), who: "h", i: -1 }, ...p.did.map((t, i) => ({ t, who: "h" as const, i })), ...(DRAWN.includes(p.k) ? [{ t: objSay(p), who: "h" as const, i: -1, obj: true }] : [])];
}
/** 끝까지 들었을 때: 퀴즈 단추가 통통 뛰거나, 다음 카드를 예고해요 */
function finish() {
  if (!C || C.page !== "card") return;
  C.heard = true; markHeard(C.who, sid(C.at)); root()?.querySelector(".tcqz")?.classList.add("bob");
  const b = document.getElementById("tcnext"); if (b && !b.innerHTML) b.innerHTML = emojify(nextBtn());
}
function readNow() {
  C!.cut = -1;
  try { if (localStorage.getItem("kk-swipe")) root()?.querySelector(".tchand")?.remove(); } catch { /* */ }
  // 이름 → 짝꿍의 물음(이 카드 퀴즈 하나) → 이야기 → 한가운데에서 짝꿍이 한마디 → 끝
  const B = story(), id = C!.at, q = starred() && !seen(C!.who).includes(sid(id)) ? hookQ(C!.k, id) : "", mid = 1 + Math.ceil((B.length - 1) / 2), n = order2(id);
  const out: Beat[] = [B[0], ...(q ? [...(C!.asked === id ? [] : [{ t: q, who: "k" as const, i: -1 }]), { t: HIDE, who: "h" as const, i: -1, face: "ask" as const }] : []), ...B.slice(1, mid), ...(B.length > 4 && !C!.heard ? [{ t: MID[n % MID.length], who: "k" as const, i: -1 }] : []), ...B.slice(mid)];
  C!.asked = undefined;
  if (q) out.push({ t: READY, who: "k", i: -1 }); else if (!starred()) { const f = follow(); if (f) out.push({ t: nextSay(f.name), who: "k", i: -1 }); }
  tell(out, finish);
}
