/**
 * 📖 76단계: 이야기 모험 화면(무대 하나에 배경 · 동물 · 문제 · 놀이가 차례로 나와요)
 * 끝나면 지도 한 단계를 깬 것으로 기록하고, 보상은 지금까지의 모험과 똑같이 받아요(game/stage.ts)
 */
import { isWide } from "../wide";
import { cheer } from "../data/cheer";
import { readOpts } from "../data/questKit";
import { questOf, PARTS, type Actor, type Card, type Step } from "../data/quests";
import { FARM_ART, QUEST_ART } from "../data/questArt";
import { NTH, act as pAct, arcSvg, clockSvg, begin, init, isPlay, rate, view, type Api } from "./questPlay";
import { isPlay2, nowSay } from "./questPlay2";
import { billCoin } from "../art/moneyArt";
import { REG } from "../data/regions";
import { startStage, recordDone, gainFor, type Stage } from "../game/stage";
import { steps } from "../game/map";
import { st, get } from "../store";
import { sh } from "../core/util";
import { afterTalk, say, hush } from "../core/speech";
import { animal, instrument, music, prepAnimals, quietBgm, sfx, stopInstrument } from "../core/sound";
import { emojify } from "./emoji";
import { confetti, clearFx } from "./fx";
import * as play from "./play";
import type { Q } from "../quiz/types";

/** 🎁 91단계: 놀이 상자에서 하는 놀이(이야기 없이 놀이만 이어서) */
export interface BoxRun { id: string; lv: number; name: string; icon: string; end: (miss: number) => void }
interface Run { box?: BoxRun; miss: number; ri: number; ep: number; list: Step[]; i: number; S: Stage; w: number; sum: number; qs: number; bad: Set<number>; lock: boolean; sel: number; got: number[]; g: any; end: boolean; tip: string }
let X: Run | null = null;
let tok = 0;
const B = import.meta.env.BASE_URL + "art/";
const app = () => document.getElementById("app")!;
const later = (f: () => void, ms: number) => { const t = tok; setTimeout(() => { if (t === tok && X && document.querySelector(".quest")) f(); }, ms); };
/** 방금 한 말이 끝난 뒤에(적어도 ms) */
const said = (f: () => void, ms: number) => { const t = tok; afterTalk(() => { if (t === tok && X && document.querySelector(".quest")) f(); }, ms); };

// ── 그림: 새로 그린 농장 그림(fm-…)이 있으면 그것을, 없으면 지금 있는 그림책 그림을 써요 ──
const OLD: Record<string, string> = {
  hen: "emoji/1f414", chick: "emoji/1f425", cow: "chars/ch-cow", calf: "chars/ch-cow", sheep: "emoji/1f411", lamb: "emoji/1f411", pig: "emoji/1f437",
  carrot: "emoji/1f955", grass: "emoji/1f33e", corn: "emoji/1f33d", milk: "emoji/1f95b", egg: "emoji/1f95a", honey: "emoji/1f36f", socks: "emoji/1f9e6", cap: "emoji/1f9e2", gloves: "emoji/1f9e4", apple: "emoji/1f34e",
  strawberry: "emoji/1f353", cherry: "emoji/1f352", tomato: "emoji/1f345", banana: "emoji/1f34c", lemon: "emoji/1f34b", cucumber: "emoji/1f952", grapes: "emoji/1f347", orange: "emoji/1f34a", broccoli: "emoji/1f966", cornear: "emoji/1f33d",
  donut: "emoji/1f369", candy: "emoji/1f36c", lolly: "emoji/1f36d", cookie: "emoji/1f36a", coin: "items/it-coins", soap: "emoji/1f9fc", ball: "items/it-ball", bed: "emoji/1f6cf", door: "emoji/1f6aa", house: "emoji/1f3e0", tree: "emoji/1f333",
  sun: "emoji/2600", cloud: "emoji/2601", rainbow: "emoji/1f308", fish: "emoji/1f41f", fish2: "emoji/1f420", car: "emoji/1f697", bus: "emoji/1f68c", bike: "emoji/1f6b2", firetruck: "emoji/1f692", ambul: "emoji/1f691",
  ship: "emoji/1f6a2", friends: "emoji/1f91d",
  schoolbag: "emoji/1f392", eyes: "emoji/1f440", foot: "emoji/1f9b6",
  paper: "emoji/1f4c4", plane: "emoji/2708", umbrella: "emoji/2602", pizza: "emoji/1f355", ...Object.fromEntries(["eiffel", "pyramid", "wall", "opera", "liberty", "fuji", "bigben", "namsan"].map((x) => ["lm-" + x, "world/lm-" + x])), // 수정 섬
  janggu: "arts/in-janggu", biker: "emoji/1f6b4", swim: "emoji/1f3ca", skate: "emoji/26f8", drop: "emoji/1f4a7", paw: "quest/farm/print-dog", drum: "arts/in-drum", tambourine: "arts/in-tambourine", triangle: "arts/in-triangle", castanets: "arts/in-castanets", piano: "arts/in-piano", xylo: "arts/in-xylo",
  watermelon: "emoji/1f349", snowman: "emoji/26c4", scarf: "emoji/1f9e3", icecream: "emoji/1f366", snowflake: "emoji/2744", letter: "emoji/2709", mailbox: "emoji/1f4ee", bread: "emoji/1f35e", leaf: "emoji/1f343", "ck-clock": "emoji/23f0", acorn: "emoji/1f330",
  nuri: "start/st-nuri", hay: "items/it-sack", bush: "items/it-tree", crate: "emoji/1f4e6", basket: "items/it-basket"
};
/** 졸업 도장: 빨간 잉크로 찍은 별 도장 */
const STAMP = '<svg class="qstamp" viewBox="0 0 100 100" role="img" aria-label="졸업 도장"><g fill="none" stroke="#d8443c"><circle cx="50" cy="50" r="44" stroke-width="6"/><circle cx="50" cy="50" r="35" stroke-width="2.5" stroke-dasharray="4 3"/></g><path d="m50 22 8.5 18 19.5 2.5-14.500 13.500 4 19.500-17.500-9.500-17.500 9.500 4-19.500L22 42.500 41.500 40z" fill="#d8443c"/></svg>';
const PRINT: Record<string, string> = {
  hen: '<path d="M50 88V50M50 54L22 20M50 54V10M50 54l28-34" />',
  cow: '<path class="f" d="M44 88C14 88 14 40 42 12c6 22 6 52 2 76zM56 88c30 0 30-48 2-76-6 22-6 52-2 76z"/>',
  dog: '<path class="f" d="M50 48c18 0 30 18 26 30-4 11-16 8-26 8s-22 3-26-8c-4-12 8-30 26-30z"/><ellipse class="f" cx="18" cy="44" rx="9" ry="13" transform="rotate(-24 18 44)"/><ellipse class="f" cx="38" cy="24" rx="9" ry="14"/><ellipse class="f" cx="62" cy="24" rx="9" ry="14"/><ellipse class="f" cx="82" cy="44" rx="9" ry="13" transform="rotate(24 82 44)"/>'
};
const LABEL: Record<string, string> = { // 수정 섬
  star: "꼬마 별", "moon-new": "초승달", "moon-half": "반달", "moon-gib": "조금 덜 찬 달", "moon-full": "보름달", "sol-sun": "해", "sol-earth": "지구", "sol-moon": "달", "sol-saturn": "토성", polar: "아기 북극곰", "bin-paper": "종이 통", "bin-plastic": "플라스틱 통", "bin-glass": "유리 통", "bin-can": "캔 통",
  "tap-on": "물이 나오는 꼭지", "tap-off": "잠긴 꼭지", "lamp-on": "켜진 불", "lamp-off": "꺼진 불", bat: "꼬마 박쥐", "cry-pink": "분홍 수정", "cry-yellow": "노란 수정", "cry-blue": "파란 수정", "cry-purple": "보라 수정", "cry-green": "초록 수정", mouse: "생쥐 사서", "book-red": "빨간 책", "book-blank": "빈 책", "book-pop": "이야기책", "book-page": "책 한 쪽",
  goose: "기러기 조종사", "pal-panda": "판다", "pal-roo": "캥거루", "pal-lion": "사자", "pal-moose": "무스", "fd-sushi": "초밥", "fd-pasta": "스파게티", "fd-taco": "타코", "fd-baguette": "바게트", wise: "지혜왕", "wlamp-off": "꺼진 수정 등불", "wlamp-on": "켜진 수정 등불", wkey: "은빛 열쇠", wscroll: "두루마리",
  // 별빛 섬
  crane: "두루미 선비", "crane-bow": "인사하는 두루미", "crane-gift": "두 손으로 드리는 두루미", "fam-gpa": "할아버지", "fam-gma": "할머니", "fam-mom": "엄마", "fam-dad": "아빠", tea: "찻잔", bojagi: "보자기 선물", feast: "생신상", "ho-letter": "편지", monk: "우주인 원숭이", "rk-nose": "로켓 머리", "rk-body": "로켓 몸통", "rk-fin": "로켓 날개", "rk-fire": "로켓 불꽃", "pn-mars": "화성", "pn-jup": "목성", "pn-nep": "해왕성", comet: "혜성",
  gira: "기린 박사", "gira-look": "망원경 보는 기린", onestar: "별", starbag: "별 주머니", starjar: "유리병", shoot: "별똥별", alien: "외계인", srock: "우주 돌", fuel: "연료", satel: "인공위성", ufo: "우주선", seal: "바다사자 선장", passport: "여권", suitcase: "여행 가방", ticket: "배표", camera: "사진기", uni: "유니콘", "bs-miss": "조각이 빠진 별", "bs-full": "큰 별", trophy: "트로피", firework: "불꽃놀이", ship: "배", friends: "친구",
  // 용암 섬
  badg: "오소리 할머니", "mit-1": "장갑을 떨어뜨려요", "mit-2": "손이 시려요", "mit-3": "곰이 주워요", "mit-4": "장갑을 찾았어요", "seed-1": "씨앗을 심어요", "seed-2": "물을 줘요", "seed-3": "싹이 났어요", "seed-4": "꽃이 피었어요", otter: "수달 탐정", "cat-wh": "모자 쓴 하얀 고양이", "cat-wg": "안경 쓴 하얀 고양이", "cat-bh": "모자 쓴 까만 고양이", "cat-bg": "안경 쓴 까만 고양이", "jar-full": "가득 찬 과자 단지", "jar-empty": "빈 과자 단지", redhat: "빨간 모자", scale: "저울",
  mole: "두더지 광부", gold: "금덩이", goldbag: "금 자루", cart: "수레", lantern: "등불", frog: "개구리 박사", "ice-1": "얼음", "ice-2": "녹는 얼음", "ice-3": "물", "ice-4": "김", magnet: "자석", nail: "쇠못", block: "나무토막", rduck: "고무 오리", parr: "앵무새", "act-sleep": "자는 강아지", "act-eat": "먹는 강아지", "act-run": "달리는 강아지", "act-read": "책 읽는 강아지", drag: "아기 용", "em-red": "빨간 불씨", "em-yellow": "노란 불씨", "em-blue": "파란 불씨", "em-pink": "분홍 불씨", "em-white": "하얀 불씨",
  // 배낭 섬
  duck: "아기 오리", "sc-pencil": "필통", "sc-note": "공책", "sc-shoes": "실내화", "sc-bottle": "물통", rac: "너구리 아저씨", "mk-pig": "저금통", "mk-wallet": "지갑", "mk-basket": "장바구니", "mk-tag": "값표", ham: "햄스터", "sm-tablet": "태블릿", "sm-phone": "전화기", "sm-lock": "자물쇠", "sm-shield": "방패",
  roo: "캥거루 코치", "hand-1": "물 묻히기", "hand-2": "비누칠하기", "hand-3": "헹구기", "hand-4": "닦기", bolt: "꼬마 로봇 볼트", "rb-power": "힘 공", "rb-arm": "로봇 팔", "rb-bug": "벌레", "rb-gift": "선물 상자", elep: "코끼리 교장 선생님", "gr-cap": "학사모", "gr-dip": "졸업장", "gr-flower": "꽃다발", "gr-medal": "메달", schoolbag: "책가방", eyes: "눈", foot: "발", stamp: "졸업 도장",
  paper: "종이", plane: "비행기", umbrella: "우산", pizza: "피자", "lm-eiffel": "에펠탑", "lm-pyramid": "피라미드", "lm-wall": "만리장성", "lm-opera": "오페라 하우스", "lm-liberty": "자유의 여신상", "lm-fuji": "후지산", "lm-bigben": "빅 벤", "lm-namsan": "남산 타워",
  // 나침반 섬
  rabbit: "토끼", hedge: "고슴도치", "flower-joy": "기쁜 꽃", "flower-sad": "슬픈 꽃", "flower-angry": "화난 꽃", "flower-scared": "무서운 꽃", owl: "부엉이", gear: "톱니바퀴", "spring-coil": "용수철", pendulum: "시계추", bell: "종",
  "sky-morning": "아침 하늘", "sky-noon": "낮 하늘", "sky-evening": "저녁 하늘", "sky-night": "밤하늘", "ck-clock": "시계", mail: "다람쥐 우체부", letter: "편지", mailbox: "우체통", bread: "빵",
  "pl-hosp": "병원", "pl-fire": "소방서", "pl-post": "우체국", "pl-bread": "빵집", "pl-police": "경찰서", "pl-lib": "도서관", "pl-hair": "미용실", "pl-school": "학교", "job-doc": "의사", "job-fire": "소방관", "job-baker": "제빵사", "job-police": "경찰관",
  deer: "아기 사슴", "bug-egg": "나비 알", larva: "애벌레", pupa: "번데기", butterfly: "나비", maple: "단풍잎", ginkgo: "은행잎", acorn: "도토리", pinecone: "솔방울", leaf: "나뭇잎", watermelon: "수박", snowman: "눈사람", scarf: "목도리", icecream: "아이스크림", snowflake: "눈송이",
  tiger: "꼬마 호랑이", "ko-vase": "도자기", "ko-fan": "부채", "ko-mask": "탈", janggu: "장구", "fd-tteok": "떡국", "fd-song": "송편", "fd-sik": "식혜", "fd-yak": "약과", "pl-yut": "윷", "pl-kite": "연", "pl-top": "팽이", "pl-jegi": "제기",
  fox: "여우 여왕", "comp-off": "고장 난 나침반", comp: "나침반", "map-torn": "찢어진 지도", "map-full": "보물 지도", "gem-red": "빨간 보석", "gem-yellow": "노란 보석", "gem-blue": "파란 보석", "gem-green": "초록 보석", "gem-purple": "보라 보석",
  hen: "닭", chick: "병아리", cow: "소", calf: "송아지", sheep: "양", lamb: "아기 양", pig: "돼지", carrot: "당근", corn: "옥수수 알", grass: "풀", "print-duck": "발자국 넷", milk: "우유", egg: "달걀", honey: "꿀", socks: "양말", cap: "모자", gloves: "장갑", apple: "사과", "print-hen": "발자국 하나", "print-cow": "발자국 둘", "print-dog": "발자국 셋", nuri: "누리",
  strawberry: "딸기", cherry: "체리", tomato: "토마토", banana: "바나나", lemon: "레몬", cucumber: "오이", grapes: "포도", orange: "귤", broccoli: "브로콜리", cornear: "옥수수", donut: "도넛", candy: "사탕", lolly: "막대 사탕", cookie: "과자", coin: "동전",
  soap: "비누", ball: "공", bed: "침대", door: "문", house: "집", tree: "나무", sun: "해", cloud: "구름", rainbow: "무지개", fish: "물고기", fish2: "물고기", car: "자동차", bus: "버스", bike: "자전거", firetruck: "소방차", ambul: "구급차", biker: "자전거 타기", swim: "물놀이", skate: "스케이트", drop: "물방울",
  drum: "북", tambourine: "탬버린", triangle: "트라이앵글", castanets: "캐스터네츠", piano: "피아노", xylo: "실로폰", cat: "고양이", dog: "강아지", bear: "아기 곰", turtle: "엄마 거북", bturtle: "아기 거북", octopus: "문어", crab: "게", whale: "고래", starfish: "불가사리",
  coral: "산호", shell: "조개", weed: "미역", rock: "바위", bottle: "플라스틱 병", can: "캔", bag: "비닐봉지", glass: "유리병", bibim: "비빔밥", soup: "국", grill: "생선구이", fruit: "과일", helmet: "안전모", vest: "구명조끼", pads: "무릎 보호대", exting: "소화기",
  "paint-red": "빨간 물감", "paint-yellow": "노란 물감", "paint-blue": "파란 물감", "paint-white": "하얀 물감", "light-off": "꺼진 신호등", "light-red": "빨간불", "light-yellow": "노란불", "light-green": "초록불", "key-cir": "동그라미 열쇠", "key-tri": "세모 열쇠", "key-sq": "네모 열쇠", "key-star": "별 열쇠", shard: "별 조각", bigstar: "별", king: "새싹 왕" };
const label = (id: string) => LABEL[id] || LABEL[id.split("-")[0]] || "그림";
export function pic(id: string, mood = ""): string {
  const nm = [mood && `${id}-${mood}`, id].filter(Boolean), q = nm.find((x) => QUEST_ART[x]);
  if (q) return `<img src="${B}quest/${QUEST_ART[q]}/${q}.webp" alt="${label(id)}" draggable="false">`;
  const f = nm.find((x) => FARM_ART.includes(x));
  if (f) return `<img src="${B}quest/farm/${f}.webp" alt="${LABEL[id] || ""}" draggable="false">`;
  if (id.startsWith("print-")) return `<svg class="qprint" viewBox="0 0 100 100" role="img" aria-label="${LABEL[id]}">${PRINT[id.slice(6)]}</svg>`;
  if (id === "stamp") return STAMP;
  if (id === "coin1") return `<span class="qcoin1">${billCoin(100)}</span>`;
  if (id === "sm-phone-bad") return `<span class="qbad">${pic("sm-phone")}<em>!</em></span>`;
  if (!OLD[id]) return `<span class="qnone">${label(id)}</span>`; // 아직 그림이 없는 것(확인용)
  return `<img src="${B}${OLD[id]}.webp" alt="${LABEL[id] || ""}" draggable="false">`;
}
/** 그림이 있는 이름인지(확인용) */
export const hasPic = (id: string) => !!QUEST_ART[id] || FARM_ART.includes(id) || !!OLD[id] || id.startsWith("print-") || ["stamp", "coin1", "sm-phone-bad"].includes(id);
export const picName = (id: string) => LABEL[id];
const bgUrl = (k: string) => (QUEST_ART[k] ? `quest/${QUEST_ART[k]}/${k}` : FARM_ART.includes(k) ? `quest/farm/${k}` : "scenes/sc-g_forest");
/** 무대 배경: bg2 는 위에 겹쳐 놀이를 해낸 만큼 진해져요(색이 돌아오는 마을 · 맑아지는 바다) */
function bg(s: Step) {
  const k = s.bg || "yard", one = (u: string, o = 1, c = "") => `<div class="qbg ${c}" style="background-image:url(${B}${bgUrl(u)}.webp)${o < 1 ? `;opacity:${o.toFixed(2)}` : ""}"></div>`;
  return one(k, 1, "b-" + k) + (s.bg2 ? one(s.bg2[0], s.bg2[1] * (isPlay(s) ? rate(s, X!.g) : 1), "b2") : "") + (s.rainbow ? `<div class="arcs">${arcSvg(7)}</div>` : "");
}
/** cls: 표정(누리는 듣기 listen · 살피기 look · 신남 joy) */
const act = ([id, x, y, w, mv]: Actor, cls = "") => { if (isWide() && X?.list[X.i]?.k === "tell") { const k = Math.min(1, 1.5 / Math.max(1, (innerWidth - 24) / (innerHeight - 92))); x = 40 + (x - 50) * 0.68; y = Math.max(0, y * 0.7 - 3); w *= 0.68 * k; } /* 말풍선에 머리가 닿지 않고 · 오른쪽 아래 다음 단추에 가리지 않게 */ return `<span class="qa ${mv ? "m-" + mv : ""} " style="left:${x}%;bottom:${y}%;width:${w}%">${pic(id, cls || (mv === "sad" ? "sad" : mv ? "joy" : ""))}</span>`; };
const SHAPE: Record<string, string> = { tri: '<path d="M50 12 92 86H8z"/>', cir: '<circle cx="50" cy="50" r="40"/>', sq: '<rect x="13" y="13" width="74" height="74" rx="4"/>', half: '<path d="M8 74a42 42 0 0 1 84 0z"/>', star: '<path d="m50 7 13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 39l31-4z"/>' };
const card = (c: Card) => `${c.shape ? `<svg class="qshape ${c.hole ? "hole" : ""}" viewBox="0 0 100 100" style="--c:${c.col || "#fff"}">${SHAPE[c.shape]}</svg>` : ""}${c.pic ? (c.off || c.gray || c.sil ? `<span class="${c.off ? "coff" : c.sil ? "csil" : "cgray"}">${pic(c.pic)}</span>` : pic(c.pic)) : ""}${c.clk ? clockSvg(...c.clk) : ""}${c.won ? `<span class="qwon n${c.won.length}${c.off ? " coff" : ""}">${c.won.map((v) => billCoin(v)).join("")}</span>` : ""}${c.col && !c.shape ? `<i class="qcol" style="--c:${c.col}"></i>` : ""}${c.n !== undefined && !c.pic ? `<b class="qnum">${c.n}</b>` : ""}${c.txt ? `<b class="qtxt">${c.txt}</b>` : ""}${c.ani ? `<span class="qbox">${pic("crate")}<em>🔊</em></span>` : ""}`;

// ── 시작 · 끝 ──
export function start(ri: number, ep = -1) {
  const Qs = questOf(ri), p = get(st.me!);
  if (!Qs) return;
  const done = steps(p)[ri], e = ep >= 0 && ep < 4 && ep <= done ? ep : done < 4 ? done : Math.floor(Math.random() * 4);
  hush(); tok++;
  const S = startStage(p, "x", true, undefined, ri);
  S.re = e < done; S.boss = e === 3; S.need = 1; // 이야기는 끝까지 하면 통과예요(점수는 별로만)
  X = { ri, ep: e, list: Qs.ep[e].make(), i: 0, S, w: 0, sum: 0, qs: 0, bad: new Set(), lock: false, sel: -1, got: [], g: null, end: false, tip: "", miss: 0 };
  st.playing = true; st.hold = true;
  music("advq"); prepAnimals(sounds(X.list));
  open();
}
/** 이번 이야기에 나오는 진짜 소리 파일(미리 받아 둬요) */
const sounds = (l: Step[]) => [...new Set(l.flatMap((s) => (s.k === "listen" ? s.opts.map((o) => o.ani!) : s.k === "tell" && s.snd ? [s.snd] : s.k === "band" && !s.snds ? s.who : [])))].filter((x) => !x.includes(":"));
/** 소리 하나: 동물 · 생활 소리는 녹음 파일, note: · hit: · inst: 는 진짜 악기 소리 */
const play1 = (k: string, max = 0) => (k.includes(":") ? instrument(k.replace("inst:", "")) : animal(k, max));
const api: Api = {
  pic, card, label, redraw: () => paint(), later: (f, ms) => later(f, ms), said: (f, ms) => said(f, ms), done: (t) => played(t),
  tip: (t) => { if (X) { X.tip = t; if (/^(💡|🖐)/.test(t)) X.miss++; } }, miss: () => { if (X) X.miss++; }
};
export const questState = () => X;
function close() { tok++; X = null; quietBgm(false); hush(); stopInstrument(); clearFx(); }
/** 놀이 상자: 고른 장난감의 판을 이어서 해요 */
export function startBox(box: BoxRun, ri: number, list: Step[]) {
  hush(); tok++;
  X = { box, miss: 0, ri, ep: 0, list, i: 0, S: startStage(get(st.me!), "x", false), w: 0, sum: 0, qs: 0, bad: new Set(), lock: false, sel: -1, got: [], g: null, end: false, tip: "" };
  st.playing = true; st.hold = true;
  music("playroom"); prepAnimals(sounds(list));
  open();
}
function quit() { close(); st.hold = false; play.quit(); }
function finish() {
  if (!X) return;
  if (X.box) { const { box, miss } = X; close(); st.playing = false; st.hold = false; return box.end(miss); }
  const S = X.S, ep = X.ep;
  S.pts = Math.round((X.sum / Math.max(1, X.qs * 10)) * 100);
  close(); play.finishQuest(S, ep);
}

/** 한 걸음 열기 */
function open() {
  if (!X) return;
  tok++;
  const s = X.list[X.i];
  Object.assign(X, { w: 0, bad: new Set(), lock: false, sel: -1, got: [], g: null, tip: "", end: false });
  quietBgm(s.k === "listen" || s.k === "band");
  if (s.k === "hide") X.g = { at: hideAt(s.n), found: [], miss: [] };
  if (s.k === "trail") X.g = { next: 1, tr: s.mess ? sh(TR.slice(0, s.n)) : TR };
  if (s.k === "jump") X.g = { ok: 0, x: 0, up: false };
  if (s.k === "band") X.g = { len: s.len?.[0] || 2, seq: [], my: 0, show: -1, busy: true };
  if (isPlay(s)) X.g = init(s);
  paint();
  window.scrollTo(0, 0);
  speak();
  if (isPlay(s)) { const t = tok, g = X.g; begin(s, g, api, () => t === tok && !!X && X.g === g && !!document.querySelector(".quest")); }
  if (s.k === "jump") run();
  if (s.k === "band") later(() => bandNew(), 3600);
}
let reads = 0; // 읽어 주기를 다시 시작한 수(먼저 읽던 것은 멈춰요)
/** 이야기 · 문제 읽어 주기(소리가 있으면 이어서) */
function speak() {
  if (!X) return;
  const s = X.list[X.i], t = tok;
  const then = () => {
    if (t !== tok || !X) return;
    if (s.k === "pick" && s.en) say(s.en, "en-US");
    if (s.k === "tell" && s.snd) animal(s.snd, 3.5);
    if (s.k === "tell" && s.inst) instrument(s.inst);
    if (s.k === "clock" && X.g) say(s.todo[X.g.i].say);
    if (s.k === "sort" && s.items[X.g?.i]?.txt) say(s.items[X.g.i].txt!);
    if ((s.k === "place" || s.k === "pay") && s.todo[X.g?.i]) say(s.todo[X.g.i].say);
    if (isPlay2(s) && X.g) { const w = nowSay(s, X.g); if (w) say(w[0], w[1] as "ko-KR"); }
    const l = readOpts(s), on = (i: number) => document.querySelectorAll(".quest .qopt").forEach((e, j) => e.classList.toggle("reading", i === j));
    const n0 = reads; // 보기를 하나씩 읽어 줘요(읽는 보기가 빛나고, 읽는 동안에도 고를 수 있어요)
    const one = (i: number) => {
      if (t !== tok || !X || X.lock || X.w || n0 !== reads) return on(-1);
      if (i >= l.length) return on(-1);
      if (X.got.length) return on(-1);
      on(i); let gone = false; const go = () => { if (!gone) { gone = true; clearTimeout(fb); one(i + 1); } }, fb = setTimeout(go, 2500 + l[i].length * 260);
      say(l[i], "ko-KR", go);
    };
    if (l.length) one(0);
  };
  reads++;
  say(s.say, "ko-KR", then);
}

const HIDE: [string, number, number, number][] = [["hay", 18, 30, 30], ["bush", 50, 34, 32], ["crate", 82, 30, 28], ["basket", 20, 4, 28], ["bush", 52, 4, 30], ["crate", 83, 3, 28]];
function hideAt(n: number) { return sh([0, 1, 2, 3, 4, 5]).slice(0, n); }

/** 문제를 풀 때 아래에서 함께 생각하는 누리(맞히면 신나요) */
const guide = (m: string) => `<span class="qguide${X!.lock ? " m-joy" : ""}">${pic("nuri", X!.lock ? "joy" : m)}</span>`;
function body(s: Step): string {
  const x = X!;
  if (isPlay(s)) return view(s, x.g, api);
  const wide = (l: Card[]) => (l.some((c) => !c.pic && ((c.txt || "").length > 6 || (c.txt || "").split(" ").some((w) => w.length > 4))) ? "wide" : "");
  const opt = (c: Card, i: number) => `<button class="qopt ${x.bad.has(i) ? "bad" : ""} ${x.sel === i ? "sel" : ""} ${x.lock && (s.k === "pick" || s.k === "listen") && s.ans === i ? "good" : ""} ${x.w > 1 && (s.k === "pick" || s.k === "listen") && s.ans === i ? "glow" : ""} ${c.txt && !c.pic ? "tx" : ""}" data-act="q" data-arg="o:${i}" ${x.bad.has(i) ? "disabled" : ""} aria-label="${c.ani ? `${i + 1}번 소리 상자` : c.txt || (c.n ?? (c.pic ? label(c.pic) : c.shape ? "모양" : "색깔"))}">${card(c)}</button>`;
  const show = (l?: Card[]) => (l?.length ? `<div class="qshow n${l.length > 6 ? "x" : l.length}">${l.map((c) => `<span class="${c.n !== undefined ? "plank" : ""}">${card(c)}</span>`).join("")}</div>` : "");
  switch (s.k) {
    case "tell": return (s.cast || []).map(([a, x, y, w, m]) => act([a, x, y + 15, w, m])).join("") + `<button class="pri big qnext" data-act="q" data-arg="next">${s.end ? "🏁 다 했어요!" : "다음 ▶"}</button>`;
    case "listen": return guide("listen") + `<div class="qwork"><div class="qopts ${wide(s.opts)}">${s.opts.map(opt).join("")}</div><button class="pri big qok" data-act="q" data-arg="ok" ${x.sel < 0 || x.lock ? "disabled" : ""}>✅ 이 소리예요!</button></div>`;
    case "pick": return guide("look") + `<div class="qwork">${show(s.show)}${s.en ? `<button class="qen" data-act="q" data-arg="en">🔊 다시 듣기</button>` : ""}<div class="qopts ${wide(s.opts)}">${s.opts.map(opt).join("")}</div></div>`;
    case "order": return guide("") + `<div class="qwork"><div class="qslots">${s.seq.map((_, i) => `<span>${x.got[i] !== undefined ? card({ ...s.opts[x.got[i]], ...(s.opts[x.got[i]].pic ? {} : { n: undefined }) }) : i + 1}</span>`).join("")}</div>
      <div class="qopts ${wide(s.opts)}">${s.opts.map((c, i) => `<button class="qopt ${c.pic && s.t === "q:size" ? "sz" + c.n : ""} ${c.txt ? "tx" : ""} ${/^\d+$/.test(c.txt || "") ? "dg" : ""}" data-act="q" data-arg="o:${i}" ${x.got.includes(i) ? "disabled" : ""} aria-label="${c.txt || (c.pic ? label(c.pic) : "색깔")}">${card({ ...c, n: undefined })}</button>`).join("")}</div></div>`;
    case "give": { const g = x.got.length; return `<div class="qwork">${show(s.show)}<button class="qplate" data-act="q" data-arg="back" aria-label="접시. 누르면 하나 빼요">${Array.from({ length: g }, () => pic(s.food)).join("") || "<small>여기에 담아요</small>"}</button>
      <div class="qpool">${Array.from({ length: s.pool }, (_, i) => `<button data-act="q" data-arg="f:${i}" ${x.got.includes(i) ? 'class="gone" disabled' : ""} aria-label="${LABEL[s.food]} 담기">${pic(s.food)}</button>`).join("")}</div>
      <button class="pri big qok" data-act="q" data-arg="ok" ${!g || x.lock ? "disabled" : ""}>✅ 다 담았어요</button></div>`; }
    case "hide": return HIDE.map(([p0, a, b, w], i) => {
      const p = s.props ? s.props[i] : p0, baby = s.babies ? s.babies[Math.max(0, x.g.at.indexOf(i))] : s.baby;
      const has = x.g.at.includes(i), f = x.g.found.includes(i);
      return `<button class="qh ${has ? "has" : ""} ${f ? "found" : ""} ${x.g.miss.includes(i) ? "miss" : ""}" style="left:${a}%;bottom:${b}%;width:${w}%;--d:${(i * 0.37).toFixed(2)}s" data-act="q" data-arg="h:${i}" aria-label="${i + 1}번 숨은 곳">${has ? `<span class="baby">${pic(baby, "joy")}</span>` : ""}<span class="prop">${pic(p)}</span></button>`;
    }).join("");
    case "trail": { const n = x.g.next; const pt = (x.g.tr as typeof TR).slice(0, s.n); const c = pt[Math.max(0, n - 2)];
      return pt.map(([a, b], i) => `<button class="qt ${s.marks ? "mk" : ""} ${i + 1 < n ? "on" : ""}" style="left:${a}%;bottom:${b}%" data-act="q" data-arg="t:${i + 1}">${!s.marks && (s.mark || !s.by) ? pic(s.mark || "print-cow") : ""}<b>${s.marks ? s.marks[i] : s.nums ? s.nums[i] : (i + 1) * (s.by || 1)}</b></button>`).join("") + `<span class="qa walk" style="left:${n > 1 ? c[0] : 10}%;bottom:${n > 1 ? c[1] + 3 : 0}%;width:20%">${pic(s.walker || "nuri", s.walker ? "" : "look")}</span>` + `<span class="qa ${n > s.n ? "m-hop" : "peek"}" style="left:80%;bottom:66%;width:24%">${pic(s.who, n > s.n ? "joy" : "sad")}</span>`; }
    case "jump": return `<div class="fence"><i></i><i></i><i></i><i></i></div>${Array.from({ length: x.g.ok }, (_, i) => act([s.who, 62 + (i % 3) * 14, i > 2 ? 40 : 28, 17, "hop"])).join("")}${x.g.ok < s.n ? `<span class="qa runner" id="qrun" style="left:-10%;bottom:19%;width:24%"><span class="rj">${pic(s.who, "joy")}</span></span>` : ""}<button class="pri big qnext qj" data-act="q" data-arg="j">폴짝!</button>`;
    case "band": return `<div class="qwork"><div class="qdots">${Array.from({ length: bandTo(s) - (s.len?.[0] || 2) + 1 }, (_, i) => i + (s.len?.[0] || 2)).map((n) => `<i class="${x.g.len > n || x.g.win ? "on" : ""}">💡</i>`).join("")}</div><p class="qturn">${x.g.busy ? "👂 잘 들어요" : "👆 똑같이 눌러요"}</p><div class="qband">${s.who.map((w, i) => `<button class="${x.g.show === i ? "sing" : ""} ${s.names ? "nm" : ""}" data-act="q" data-arg="b:${i}" aria-label="${s.names?.[i] || label(w)}">${pic(w, "joy")}${s.names ? `<b>${s.names[i]}</b>` : ""}</button>`).join("")}</div></div>`;
  }
}
/** 수를 섞어 놓은 징검다리에서 틀렸을 때 */
export const NEXT = "다음은 어떤 수일까요?";
const TR: [number, number][] = [[22, 8], [42, 12], [63, 9], [80, 18], [62, 27], [42, 32], [24, 41], [42, 50], [62, 57]];

function paint() {
  if (!X) return;
  const s = X.list[X.i], b = X.box, nm = b ? b.name : questOf(X.ri)!.ep[X.ep].name;
  app().innerHTML = emojify(`<div class="quest" style="--rc:${REG[X.ri].color}">
    <div class="qtop">${b ? `<div class="qbox1"><span>${pic(b.icon)}</span><b>${b.name}</b><p role="img" aria-label="${X.list.length}판 가운데 ${X.i + 1}판">${X.list.map((_, i) => `<i class="${i < X!.i || (i === X!.i && X!.lock) ? "d" : i === X!.i ? "on" : ""}"></i>`).join("")}</p></div>` : `<div class="qpath" role="img" aria-label="${PARTS[s.part]}">${PARTS.map((n, i) => `<span class="${i < s.part ? "d" : i === s.part ? "on" : ""}"><i>${["📖", "🔍", "🎈", "🧩", "🎁"][i]}</i><small>${n}</small></span>`).join("")}</div>`}<button class="ghost qx" data-act="qquit" aria-label="그만하기">✕</button></div>
    <div class="qstage k-${s.k}" aria-label="${nm}">${bg(s)}
      <button class="qsay ${X.tip ? "tip" : ""}" data-act="q" data-arg="say" aria-label="다시 듣기"><span>${X.tip || s.say}</span><em>🔊</em></button>
      ${isWide() && !["tell", "pick", "listen", "order"].includes(s.k) ? `<div class="qin">${body(s)}</div>` : body(s)}</div></div>`);
}

// ── 맞힘 · 틀림 ──
function right() {
  if (!X || X.lock) return;
  const s = X.list[X.i] as Extract<Step, { s: string }>;
  X.lock = true; X.tip = ""; X.qs++; X.sum += gainFor(X.w);
  X.S.q = { key: "fb:quest", s: s.s, t: s.t } as unknown as Q; // 이야기 문제는 복습 상자에는 넣지 않고 과목 기록만 남겨요
  recordDone(X.S, get(st.me!), X.w === 0);
  sfx("ok"); paint();
  document.querySelector(".qstage")?.insertAdjacentHTML("beforeend", emojify('<span class="qyes">⭐</span>'));
  say(cheer("ok"));
  said(next, 1700);
}
function wrong(i = -1) {
  if (!X || X.lock) return;
  const s = X.list[X.i] as Extract<Step, { hint: string }>;
  X.w++; if (i >= 0) X.bad.add(i); X.sel = -1; X.tip = "💡 " + s.hint;
  hush(); sfx("no"); paint(); say(s.hint);
}
function next() { if (!X) return; if (++X.i >= X.list.length) return finish(); open(); }
function played(done: string) {
  if (!X || X.lock) return;
  X.lock = true; X.tip = done; sfx("fanfare"); paint();
  document.querySelector(".qstage")?.insertAdjacentHTML("beforeend", confetti(26));
  say(done); said(next, 2800);
}

// ── 놀이 ──
const PASS = 2100; // 양이 울타리까지 뛰어오는 시간
function run() {
  const s = X?.list[X.i]; if (!X || s?.k !== "jump") return;
  const g = X.g; g.t0 = performance.now(); g.up = false;
  const e = document.getElementById("qrun"); if (!e) return;
  const t = tok;
  const step = () => {
    if (t !== tok || !X || !e.isConnected) return;
    if (!g.up) {
      const k = (performance.now() - g.t0) / ((s as { ms?: number }).ms || PASS) / 1.6;
      g.x = -10 + k * 46;
      if (g.x >= 36) { g.up = true; X.miss++; sfx("no"); e.classList.add("stop"); setTimeout(() => { if (t === tok && X) { e.classList.remove("stop"); run(); } }, 800); return; }
      e.style.left = g.x + "%";
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
}
function jump() {
  const s = X!.list[X!.i]; if (s.k !== "jump") return;
  const g = X!.g, e = document.getElementById("qrun");
  if (g.up || !e || X!.lock) return;
  if (g.x < 12) { e.classList.remove("bop"); void e.offsetWidth; e.classList.add("bop"); return; } // 너무 멀면 제자리 콩
  g.up = true; sfx("pop"); e.classList.add("fly"); e.style.left = "66%";
  later(() => { g.ok++; sfx("sparkle"); paint(); if (g.ok >= s.n) played(s.done); else { say(["", "하나!", "둘!", "셋!", "넷!", "다섯!"][g.ok]); run(); } }, 900);
}
const bandTo = (s: Step) => (s.k === "band" && s.len?.[1]) || 4;
function bandNew() {
  const s = X?.list[X.i]; if (!X || s?.k !== "band") return;
  const g = X.g; g.seq = Array.from({ length: g.len }, () => 0); g.seq.forEach((_: number, i: number) => { do g.seq[i] = Math.floor(Math.random() * 4); while (i && g.seq[i] === g.seq[i - 1]); });
  bandShow();
}
function bandShow() {
  const s = X?.list[X.i]; if (!X || s?.k !== "band") return;
  const g = X.g; g.busy = true; g.my = 0; let at = 300;
  paint();
  for (const i of g.seq as number[]) { later(() => { g.show = i; play1(s.snds ? s.snds[i] : s.who[i], 1.3); paint(); }, at); later(() => { g.show = -1; paint(); }, at + 1350); at += 1600; }
  later(() => { g.busy = false; paint(); }, at);
}
function bandTap(i: number) {
  const s = X?.list[X.i]; if (!X || s?.k !== "band" || X.g.busy || X.lock) return;
  const g = X.g; play1(s.snds ? s.snds[i] : s.who[i], 1.3); g.show = i; const keep = (g.taps = (g.taps || 0) + 1);
  if (g.seq[g.my] !== i) { g.busy = true; X.miss++; X.tip = "다시 들어 볼까요?"; paint(); later(() => { g.show = -1; X!.tip = ""; bandShow(); }, 1500); return; }
  g.my++;
  const full = g.my >= g.seq.length; if (full) g.busy = true;
  paint();
  later(() => {
    if (g.taps === keep) { g.show = -1; paint(); }
    if (!full) return;
    sfx("ok");
    if (g.len >= bandTo(s)) { g.win = true; played(s.done); } else { g.len++; later(bandNew, 900); }
  }, 1300);
}

/** 화면 동작(data-act="q") */
export function qAct(arg: string) {
  if (!X) return;
  const s = X.list[X.i], [k, v] = arg.split(":"), n = Number(v);
  if (k === "say") { if (X.tip && "hint" in s) say(s.hint); else speak(); return; }
  if (X.lock) return;
  if (k === "next" && s.k === "tell") {
    if (s.end) return finish(); // 점수 화면에서 이야기 한마디 · 별 · 선물 상자를 한꺼번에 보여 줘요
    sfx("tap"); return next();
  }
  if (s.k === "pick") { if (k === "en") return say(s.en!, "en-US"); if (k === "o" && !X.bad.has(n)) return n === s.ans ? right() : wrong(n); }
  if (s.k === "listen") {
    if (k === "o" && !X.bad.has(n)) { X.sel = n; hush(); paint(); play1(s.opts[n].ani!, 4); return; }
    if (k === "ok" && X.sel >= 0) return X.sel === s.ans ? right() : wrong(X.sel);
  }
  if (s.k === "order" && k === "o" && !X.got.includes(n)) {
    if (s.opts[n].n !== s.seq[X.got.length]) return wrong();
    X.got.push(n); sfx("pop"); X.tip = ""; if (X.got.length === s.seq.length) return right(); return paint();
  }
  if (s.k === "give") {
    if (k === "f" && !X.got.includes(n)) { X.got.push(n); sfx("pop"); return paint(); }
    if (k === "back" && X.got.length) { X.got.pop(); sfx("tap"); return paint(); }
    if (k === "ok" && X.got.length) return X.got.length === s.n ? right() : wrong();
  }
  if (s.k === "hide" && k === "h") {
    const g = X.g; if (g.found.includes(n)) return;
    if (!g.at.includes(n)) { g.miss = [n]; sfx("tap"); paint(); later(() => { g.miss = []; paint(); }, 700); return; }
    g.found.push(n); sfx("pop"); paint();
    if (g.found.length >= s.n) return later(() => played(s.done), 700);
    return say(["", "하나!", "둘!", "셋!", "넷!"][g.found.length]);
  }
  if (s.k === "trail" && k === "t") {
    const g = X.g; if (n !== g.next) { if (n > g.next) { X.miss++; sfx("no"); say(s.nums ? NEXT : s.marks ? `${s.marks[g.next - 1]}요일은 어디 있을까요?` : `${NTH[g.next * (s.by || 1)]} 번은 어디 있을까요?`); } return; }
    g.next++; sfx("pop"); paint(); if (s.marks) say(s.marks[n - 1] + "요일!"); if (g.next > s.n) later(() => played(s.done), 500); return;
  }
  if (isPlay(s)) return pAct(s, X.g, k, n, api);
  if (s.k === "jump" && k === "j") return jump();
  if (s.k === "band" && k === "b") return bandTap(n);
}
export { quit };
