/**
 * 친구·캐릭터 문제(5단계)
 * 우리 반 친구 이름, 티니핑·공주 이야기, 공룡, 자동차(탈것)를 다섯 과목 문제에 섞어요.
 * 캐릭터 그림은 따라 그리지 않고 이름과 이야기만 써요. 공룡·공사 차량은 직접 그린 그림이에요.
 */
import { R, rp, sh } from "../core/util";
import { callName, josa, topic } from "../core/hangul";
import { nums, o4 } from "./common";
import { countRows } from "../art/quizArt";
import { dinoArt, vehArt, VEH_KEYS } from "../art/fun";
import type { Big, QOut, Subj } from "./types";

/** 기존 반(파랑새반) 친구들 */
export const BASE_FRIENDS = ["지아", "유하", "현서", "로운", "시우", "지우", "재이", "주환", "하린", "하율", "채빈", "도현", "소민", "채이"];
/** 친구가 아직 적은 반에서 이야기에 함께 나오는 이름(실제 친구 이름이 아니에요) */
export const STORY_FRIENDS = ["콩이", "별이", "보리", "토리", "나리", "다온", "하람", "새봄"];
/** 문제에 나오는 우리 반 친구들(반이 바뀌면 setClassFriends 가 바꿔요) */
export const FRIENDS: string[] = [...BASE_FRIENDS];
export const MIN_FRIENDS = 6;
const SURNAME = new Set([..."김이박최정강조윤장임한오서신권황안송류유전홍고문양손배백허남심노하곽성차주우구민진나지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국어은편용예봉경사부"]);
const SURNAME2 = ["남궁", "선우", "제갈", "황보", "독고", "사공", "서문"];
/** 문제에 부를 이름: 성을 빼고 이름만(김지아 → 지아). 한글 이름이 아니면 null */
export function givenName(raw: string): string | null {
  const n = String(raw || "").replace(/\s+/g, "");
  if (!/^[가-힣]{2,5}$/.test(n)) return null;
  if (n.length >= 4 && SURNAME2.some((x) => n.startsWith(x))) return n.slice(2);
  if (n.length === 3 && SURNAME.has(n[0])) return n.slice(1);
  return n.length <= 4 ? n : null;
}
/**
 * 반마다 그 반 친구 이름이 나오게: 이 반에 들어온 친구 이름으로 바꿔요.
 * base=true(기존 반)면 원래 명단도 함께 써요. 친구가 MIN_FRIENDS 명보다 적으면 이야기 친구 이름으로 채워요.
 */
export function setClassFriends(names: string[], base: boolean) {
  const own = names.map(givenName).filter((x): x is string => !!x);
  let L = [...new Set(base ? [...BASE_FRIENDS, ...own] : own)];
  if (L.length < MIN_FRIENDS) L = [...new Set([...L, ...STORY_FRIENDS])];
  FRIENDS.splice(0, FRIENDS.length, ...L);
}
/** 티니핑 친구들(이야기 속 이름만 써요) */
export const PING = ["하츄핑", "바로핑", "아자핑", "차차핑", "라라핑"];
/** 동화·영화 속 공주: [이름, 이야기 힌트, 그림] */
export const PRINCESS: [string, string, string][] = [
  ["신데렐라", "유리 구두를 잃어버린 공주", "👠"], ["백설공주", "일곱 난쟁이와 함께 사는 공주", "🍎"], ["라푼젤", "아주 긴 머리를 탑 아래로 내려 준 공주", "🗼"],
  ["아리엘", "바닷속에 사는 인어 공주", "🐚"], ["엘사", "얼음과 눈을 만드는 겨울 왕국의 여왕", "❄️"], ["벨", "책을 좋아하고 야수와 친구가 된 공주", "📚"],
  ["모아나", "배를 타고 넓은 바다를 모험한 소녀", "🌊"], ["자스민", "알라딘과 마법 양탄자를 탄 공주", "🧞"], ["오로라", "물레 바늘에 찔려 깊이 잠든 공주", "💤"]
];
/** 공룡: 그림 키, 이름, 먹이, 특징 */
export interface Dino { k: string; n: string; eat: "고기" | "풀" | ""; clue: string }
export const DINO: Dino[] = [
  { k: "trex", n: "티라노사우루스", eat: "고기", clue: "이빨이 크고 앞발이 아주 짧은 공룡" },
  { k: "tri", n: "트리케라톱스", eat: "풀", clue: "얼굴에 뿔이 3개 있는 공룡" },
  { k: "steg", n: "스테고사우루스", eat: "풀", clue: "등에 커다란 판이 줄지어 있는 공룡" },
  { k: "brachio", n: "브라키오사우루스", eat: "풀", clue: "목이 아주 길어서 높은 나뭇잎을 먹는 공룡" },
  { k: "ankylo", n: "안킬로사우루스", eat: "풀", clue: "갑옷 같은 몸에 꼬리 끝이 망치처럼 생긴 공룡" },
  { k: "ptera", n: "프테라노돈", eat: "", clue: "날개를 펴고 하늘을 날던 익룡" },
  { k: "spino", n: "스피노사우루스", eat: "고기", clue: "등에 커다란 돛이 달린 공룡" },
  { k: "pachy", n: "파키케팔로사우루스", eat: "풀", clue: "머리 꼭대기가 돌처럼 단단하고 둥근 공룡" }
];
/** 탈것: 그림(이모지 또는 그린 그림 키), 이름, 하는 일, 다니는 곳, 소리, 영어 */
export interface Veh { p: string; n: string; job: string; at: "땅" | "하늘" | "물" | "철길"; snd?: string; en?: string }
export const VEH: Veh[] = [
  { p: "🚒", n: "소방차", job: "불을 끄는 차", at: "땅", en: "fire truck" },
  { p: "🚓", n: "경찰차", job: "경찰관이 타고 다니며 우리를 지켜 주는 차", at: "땅", en: "police car" },
  { p: "🚑", n: "구급차", job: "아픈 사람을 병원으로 데려다주는 차", at: "땅", snd: "삐뽀삐뽀", en: "ambulance" },
  { p: "🚌", n: "버스", job: "많은 사람이 함께 타는 큰 차", at: "땅" },
  { p: "🚜", n: "트랙터", job: "밭을 갈고 농사를 돕는 차", at: "땅", en: "tractor" },
  { p: "🏎️", n: "경주용 자동차", job: "아주 빨리 달리는 경주 자동차", at: "땅" },
  { p: "🚚", n: "트럭", job: "짐을 싣고 나르는 차", at: "땅" },
  { p: "dig", n: "포크레인", job: "커다란 팔로 땅을 파는 차", at: "땅" },
  { p: "mix", n: "레미콘", job: "빙글빙글 돌면서 시멘트를 섞는 차", at: "땅" },
  { p: "dump", n: "덤프트럭", job: "짐칸을 번쩍 들어 흙을 쏟아 내리는 차", at: "땅" },
  { p: "crane", n: "크레인", job: "무거운 물건을 높이 들어 올리는 차", at: "땅" },
  { p: "🏍️", n: "오토바이", job: "바퀴 두 개로 부릉부릉 달리는 탈것", at: "땅", snd: "부릉부릉" },
  { p: "🚲", n: "자전거", job: "발로 페달을 밟아 달리는 탈것", at: "땅", snd: "따르릉" },
  { p: "🚂", n: "기차", job: "철길 위를 달리는 긴 탈것", at: "철길", snd: "칙칙폭폭" },
  { p: "🚁", n: "헬리콥터", job: "날개가 빙글빙글 돌며 하늘을 나는 탈것", at: "하늘", snd: "두두두두" },
  { p: "✈️", n: "비행기", job: "하늘 높이 멀리 날아가는 탈것", at: "하늘" },
  { p: "🚀", n: "로켓", job: "우주로 날아가는 탈것", at: "하늘" },
  { p: "🚢", n: "배", job: "바다 위를 떠서 가는 탈것", at: "물", snd: "뿌우" }
];
/** 영어 낱말(캐릭터·장난감) */
export const EWORD: [string, string, string][] = [
  ["🦖", "dinosaur", "공룡"], ["👸", "princess", "공주"], ["👑", "crown", "왕관"], ["🧚", "fairy", "요정"], ["🏰", "castle", "성"],
  ["🚒", "fire truck", "소방차"], ["🚓", "police car", "경찰차"], ["🚑", "ambulance", "구급차"], ["🚜", "tractor", "트랙터"], ["🦄", "unicorn", "유니콘"]
];

/** 말풍선 그림 */
export function bubble(who: [string, string], line: string, ctx = "") {
  return `<div class="talk"><div class="tk-who"><span class="tk-e">${who[0]}</span><small>${who[1]}</small></div><div class="tk-bub">${line}</div>${ctx ? `<div class="tk-ctx">${ctx}</div>` : ""}</div>`;
}

/** 친구 이름 고르기(같은 문제 안에서 겹치지 않게) */
export function friends(n: number): string[] { return sh(FRIENDS).slice(0, n); }
const cn = callName;
const ga = (n: string) => josa(cn(n), "이/가");
const lab = (e: string, w: string) => `<span class="lab"><span class="le">${e}</span><span class="lw">${w}</span></span>`;
/** 탈것 그림(작게·크게) */
/** 직접 그린 공사 차량인가요? (아니면 이모지) */
export const drawn = (v: Veh) => VEH_KEYS.includes(v.p);
export const vpic = (v: Veh, size = 150) => (drawn(v) ? vehArt(v.p, size, "탈것") : v.p);
export const vlab = (v: Veh) => lab(drawn(v) ? vehArt(v.p, 60, v.n) : v.p, v.n);
export const dlab = (d: Dino) => lab(dinoArt(d.k, 60, d.n), d.n);

type G = (d: number) => QOut | null;
interface Row { t: string; lo: number; hi: number; g: G }

const H: Row[] = [
  { t: "k:first", lo: 1, hi: 3, g: () => {
    const f = rp(FRIENDS), c = f[0];
    const others = sh(FRIENDS.filter((x) => x[0] !== c)).filter((x, i, a) => a.findIndex((y) => y[0] === x[0]) === i).slice(0, 3);
    return { t: "", big: `‘${c}’`, bk: "word", sub: `‘${c}’ 글자로 시작하는 친구 이름은?`, opts: sh([f, ...others]), ans: f };
  } },
  { t: "k:last", lo: 2, hi: 4, g: () => {
    const f = rp(FRIENDS), c = f[f.length - 1];
    const pool = [...new Set(FRIENDS.map((x) => x[x.length - 1]))];
    return { t: "", big: f, bk: "word", sub: `${f} 이름의 마지막 글자는?`, opts: o4(c, pool), ans: c };
  } },
  { t: "k:vname", lo: 1, hi: 5, g: (d) => {
    const pool = d <= 2 ? VEH.filter((v) => v.n.length <= 4) : VEH;
    const v = rp(pool), f = rp(FRIENDS);
    return { t: "", big: vpic(v, 170), bk: drawn(v) ? "svg" : "one", sub: `${ga(f)} 타 보고 싶은 탈것이에요. 이름은 무엇일까요?`, opts: o4(v.n, pool.map((x) => x.n)), ans: v.n };
  } },
  { t: "k:dname", lo: 2, hi: 5, g: () => {
    const dn = rp(DINO), f = rp(FRIENDS);
    return { t: "", big: dinoArt(dn.k, 190, "공룡"), bk: "svg", sub: `${ga(f)} 제일 좋아하는 공룡이에요. 이름은 무엇일까요?`, opts: o4(dn.n, DINO.map((x) => x.n)), ans: dn.n, long: true };
  } },
  { t: "k:ping", lo: 2, hi: 5, g: () => {
    const p = rp(PING), c = p[1];
    const pool = ["츄", "로", "자", "차", "라", "리", "미", "소", "나", "도"];
    return { t: "", big: `${p[0]} ○ ${p[2]}`, bk: "word", sub: `티니핑 친구 이름이에요. ○에 들어갈 글자는?`, opts: o4(c, pool), ans: c, voice: "티니핑 친구 이름이에요. 빈칸에 들어갈 글자는?" };
  } },
  { t: "k:pfirst", lo: 1, hi: 3, g: () => {
    const p = rp(PRINCESS), c = p[0][0];
    const others = sh(PRINCESS.filter((x) => x[0][0] !== c)).slice(0, 3).map((x) => x[0]);
    return { t: "", big: `‘${c}’`, bk: "word", sub: `‘${c}’ 글자로 시작하는 이야기 속 주인공은?`, opts: sh([p[0], ...others]), ans: p[0] };
  } }
];

const M: Row[] = [
  { t: "k:dino+", lo: 1, hi: 3, g: (d) => {
    const [a, b] = friends(2), mx = d === 1 ? 4 : 7, x = R(1, mx), y = R(1, mx);
    return { t: "", big: `<span class="vs">${countRows("🦖", x, 4)}<b>+</b>${countRows("🦕", y, 4)}</span>`, bk: "html",
      sub: `${ga(a)} 공룡 인형 ${x}마리, ${ga(b)} ${y}마리를 가지고 왔어요. 모두 몇 마리일까요?`, opts: nums(x + y, 1, 20), ans: String(x + y) };
  } },
  { t: "k:ping−", lo: 2, hi: 5, g: (d) => {
    const p = rp(PING), f = rp(FRIENDS), a = R(5, d >= 4 ? 15 : 10), b = R(1, a - 2);
    return { t: "", big: countRows("💖", a, 5), bk: "html", sub: `${josa(p, "이/가")} 하트를 ${a}개 모았어요. ${cn(f)}에게 ${b}개를 나누어 주면 몇 개가 남을까요?`, opts: nums(a - b, 0, 15), ans: String(a - b) };
  } },
  { t: "k:more", lo: 1, hi: 3, g: () => {
    const [a, b] = friends(2), x = R(2, 9); let y = R(2, 9); if (y === x) y = x === 9 ? 8 : x + 1;
    return { t: "", big: `<span class="vs"><span class="vsg">${countRows("⭐", x, 5)}<small>${a}</small></span><b class="vsb" aria-hidden="true"></b><span class="vsg">${countRows("⭐", y, 5)}<small>${b}</small></span></span>`, bk: "html",
      sub: `${topic(cn(a))} 스티커 ${x}장, ${topic(cn(b))} ${y}장을 모았어요. 누가 더 많이 모았을까요?`, opts: [a, b], ans: x > y ? a : b };
  } },
  { t: "k:wheel", lo: 3, hi: 5, g: () => {
    const f = rp(FRIENDS), n = R(2, 4);
    return { t: "", big: countRows("🚗", n, 4), bk: "html", sub: `${ga(f)} 장난감 자동차 ${n}대를 줄 세웠어요. 바퀴는 모두 몇 개일까요?`, opts: nums(n * 4, 4, 20), ans: String(n * 4) };
  } },
  { t: "k:line", lo: 2, hi: 5, g: () => {
    const names = friends(5), k = R(0, 4), f = names[k];
    return { t: "", big: `<div class="kline"><b>앞</b>${names.map((n) => `<span>${n}</span>`).join("")}</div>`, bk: "html",
      sub: `친구들이 줄을 섰어요. ${topic(cn(f))} 앞에서 몇 번째일까요?`, opts: o4(`${k + 1}번째`, ["1번째", "2번째", "3번째", "4번째", "5번째"]), ans: `${k + 1}번째` };
  } },
  { t: "k:share", lo: 4, hi: 5, g: () => {
    const [a, b] = friends(2), each = R(2, 5);
    return { t: "", big: countRows("🍪", each * 2, 5), bk: "html", sub: `${josa(cn(a), "과/와")} ${ga(b)} 쿠키 ${each * 2}개를 똑같이 나누어 먹어요. 한 사람이 몇 개씩 먹을까요?`, opts: nums(each, 1, 10), ans: String(each) };
  } }
];

/** 캐릭터·친구와 영어로 인사하기 */
const GREET: [string, string, string[]][] = [
  ["Hello! I'm {n}.", "Hi, {n}!", ["Good night!", "I'm sorry.", "It's red."]],
  ["Let's play together!", "Okay! Let's play.", ["Good night!", "I'm sorry.", "I'm six."]],
  ["How are you?", "I'm fine, thank you.", ["Happy birthday!", "Goodbye!", "It's sunny."]],
  ["Bye-bye!", "Bye! See you!", ["Good morning!", "Thank you!", "I'm hungry."]],
  ["Do you like dinosaurs?", "Yes, I do.", ["I'm five.", "Good night!", "It's rainy."]]
];
const E: Row[] = [
  { t: "k:etalk", lo: 1, hi: 5, g: (d) => {
    const ch = rp([["🦖", "티라노"], ["👸", "공주님"], ["🧚", rp(PING)], ["🧒", rp(FRIENDS)], ["👧", rp(FRIENDS)]]);
    const nmE = ch[0] === "🦖" ? "T-rex" : ch[0] === "👸" ? "Princess" : ch[1];
    const g = rp(/[가-힣]/.test(nmE) ? GREET.filter((x) => !x[0].includes("{n}")) : GREET); // 한글 이름은 영어 음성으로 읽지 않아요
    const line = g[0].replace("{n}", nmE), ans = g[1].replace("{n}", nmE);
    const opts = sh([ans, ...sh(g[2]).slice(0, d <= 2 ? 2 : 3)]);
    return { t: "", big: bubble([ch[0], ch[1]], line), bk: "html", sub: `${ch[1]}의 말에 알맞은 대답을 골라요`, opts, ans, voice: line, vlang: "en-US", en: ans, long: true };
  } },
  { t: "k:eword", lo: 1, hi: 3, g: () => {
    const w = rp(EWORD), f = rp(FRIENDS);
    return { t: "", big: w[0], sub: `${ga(f)} 좋아하는 ${w[2]}! 영어로 무엇일까요?`, opts: o4(w[1], EWORD.map((x) => x[1])), ans: w[1], en: w[1] };
  } },
  { t: "k:epic", lo: 2, hi: 5, g: () => {
    const w = rp(EWORD), o = new Set([w[0]]);
    for (const x of sh(EWORD)) { if (o.size >= 4) break; o.add(x[0]); }
    return { t: "", big: w[1], bk: "word", sub: `‘${w[1]}’에 맞는 그림을 골라요`, opts: sh([...o]), ans: w[0], voice: w[1], vlang: "en-US", en: w[1] };
  } }
];

const S: Row[] = [
  { t: "k:deat", lo: 1, hi: 5, g: () => {
    const dn = rp(DINO.filter((x) => x.eat));
    return { t: "", big: dinoArt(dn.k, 190, dn.n), bk: "svg", sub: `${dn.n}! 이 공룡은 무엇을 먹었을까요?`, opts: ["🥩 고기", "🌿 풀"], ans: dn.eat === "고기" ? "🥩 고기" : "🌿 풀" };
  } },
  { t: "k:dclue", lo: 2, hi: 5, g: () => {
    const dn = rp(DINO), others = sh(DINO.filter((x) => x !== dn)).slice(0, 3);
    return { t: "", big: "🦕", sub: `${topic(dn.clue)} 누구일까요?`, opts: sh([dn, ...others].map(dlab)), ans: dlab(dn) };
  } },
  { t: "k:job", lo: 1, hi: 5, g: () => {
    const v = rp(VEH), others = sh(VEH.filter((x) => x !== v)).slice(0, 3);
    return { t: "", big: "🛣️", sub: `${topic(v.job)} 무엇일까요?`, opts: sh([v, ...others].map(vlab)), ans: vlab(v) };
  } },
  { t: "k:where", lo: 1, hi: 3, g: () => {
    const at = rp(["하늘", "물"] as const), hit = rp(VEH.filter((x) => x.at === at)), miss = sh(VEH.filter((x) => x.at === "땅")).slice(0, 3);
    return { t: "", big: at === "하늘" ? "☁️" : "🌊", sub: at === "하늘" ? "하늘을 나는 탈것은?" : "물 위로 다니는 탈것은?", opts: sh([hit, ...miss].map(vlab)), ans: vlab(hit) };
  } }
];

const A: Row[] = [
  { t: "k:story", lo: 1, hi: 5, g: () => {
    const p = rp(PRINCESS), f = rp(FRIENDS);
    return { t: "", big: p[2], sub: `${ga(f)} 좋아하는 이야기예요. ${topic(p[1])} 누구일까요?`, opts: o4(p[0], PRINCESS.map((x) => x[0])), ans: p[0] };
  } },
  { t: "k:sound", lo: 1, hi: 4, g: () => {
    const pool = VEH.filter((x) => x.snd), v = rp(pool), others = sh(pool.filter((x) => x !== v)).slice(0, 3);
    return { t: "", big: "🔊", sub: `‘${v.snd}’ 소리를 내는 것은?`, opts: sh([v, ...others].map(vlab)), ans: vlab(v) };
  } },
  { t: "k:dance", lo: 1, hi: 3, g: () => {
    const p = rp(PING), f = rp(FRIENDS), n = R(2, 4), r = R(2, 3);
    return { t: "", big: `<span class="cgrid">${[...Array(r)].map(() => `<span class="crow">${[...Array(n)].map(() => "<i>👏</i>").join("")}</span>`).join("")}</span>`, bk: "html",
      sub: `${josa(cn(f), "과/와")} ${josa(p, "이/가")} 박수를 ${n}번씩 ${r}줄 쳤어요. 박수는 모두 몇 번일까요?`, opts: nums(n * r, 2, 12), ans: String(n * r) };
  } }
];

export const FUN: Record<Subj, Row[]> = { h: H, m: M, e: E, s: S, a: A, c: [] };

/** 과목·레벨에 맞는 친구·캐릭터 문제(없으면 null) */
export function funQ(s: Subj, d: number): QOut | null {
  const rows = FUN[s].filter((r) => d >= r.lo && d <= r.hi);
  if (!rows.length) return null;
  const r = rp(rows), q = r.g(d);
  return q ? { ...q, t: r.t, bk: q.bk as Big | undefined } : null;
}
