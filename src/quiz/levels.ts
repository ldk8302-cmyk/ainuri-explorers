/**
 * 과목별 연습 1~5단계(기초 학습)
 * 기초가 부족한 친구도 한 단계씩 익힐 수 있게 과목마다 단계별 문제 은행을 따로 만들어요.
 * - 단계마다 서로 다른 문제가 30개 넘게 나올 수 있어요(테스트로 확인해요).
 * - 승급 기준은 없어요. 아이가 단계를 마음대로 골라요.
 */
import { R, rp, sh } from "../core/util";
import { CHO, cho, hasJong, josa, jo } from "../core/hangul";
import { CONS, VOWS, DIGS, UPS, LOWS, glyphOf } from "../data/strokes";
import { clock, countRows, shape, swatch } from "../art/quizArt";
import { CNAME, NUM_KO, keypad, lab, match, slots, speak, trace } from "./interactive";
import { W, SD } from "./hangul";
import { OBJ, WB } from "./math";
import { ECOL, EW } from "./english";
import type { QOut } from "./types";

export type LvSubj = "h" | "m" | "e" | "s" | "a" | "c";
export const LV_SUBJ: LvSubj[] = ["h", "m", "e"];
/** 1~5단계가 있는 모든 과목(한글·수학·영어는 lp, 과학·예체능·코딩은 lq 에 기록해요) */
export const LV_ALL: LvSubj[] = ["h", "m", "e", "s", "a", "c"];
export const LV_MAX = 5;

/** 단계 안내(레벨 고르기 화면) */
export const LV_INFO: Record<LvSubj, { icon: string; title: string; desc: string }[]> = {
  h: [
    { icon: "✏️", title: "자음·모음 친구", desc: "ㄱ·ㅏ 모양과 소리 · 첫소리가 같은 그림 · 가, 나, 고 따라 쓰기" },
    { icon: "🦋", title: "낱말 읽기", desc: "나비·오리 → 곰·밥 · 받침 붙이기(고+ㅁ=곰) · 몇 글자?" },
    { icon: "🐰", title: "짧은 문장", desc: "문장 읽고 만들기 · 쌍자음 · 반대말 · 흉내 내는 말(깡충깡충)" },
    { icon: "🎧", title: "읽고 듣고 쓰기", desc: "문장 읽고 장면 그림 고르기 · 끝말잇기 · 받아쓰기" },
    { icon: "📖", title: "이야기 읽기", desc: "짧은 이야기 · 이야기 순서 · 문장부호(. ? !) · 소리 나는 대로" }
  ],
  m: [
    { icon: "🔢", title: "1~10 세기", desc: "장면 속 세기 · 숫자 읽고 쓰기 · 위·아래·안·옆 · 첫째, 둘째" },
    { icon: "🤲", title: "모으기·가르기", desc: "모으기·가르기 · 모양 · 길이·무게 비교(시소) · 많고 적음" },
    { icon: "➕", title: "덧셈·뺄셈", desc: "10까지 더하기·빼기 · 15까지 세기 · 왼쪽·오른쪽 · 10원 동전" },
    { icon: "🔟", title: "10 만들기·50까지", desc: "7+3=10 · 20까지 세기 · 10개씩 묶음 · 몇 시 · 동전 세기" },
    { icon: "🧮", title: "20까지 계산", desc: "8+5, 12+5, 17−4 · 그림 이야기 문제 · 몇 시 30분 · 물건 사기" }
  ],
  e: [
    { icon: "🔠", title: "알파벳", desc: "대문자·소문자 읽고 따라 쓰기" },
    { icon: "🍎", title: "첫소리·주제 낱말", desc: "a-apple, b-ball · 가족·몸·옷·탈것·음식 낱말" },
    { icon: "🐱", title: "CVC·사이트 워드", desc: "cat, dog, sun · c_t 모음 · I, the, is, can, like, see, my" },
    { icon: "👂", title: "문장 듣기", desc: "The cat is on the box. · How many? · 11~20" },
    { icon: "💬", title: "묻고 답하기", desc: "I like apples. · It is a red ball. · How do you feel?" }
  ],
  s: [
    { icon: "👀", title: "몸과 감각", desc: "눈·귀·코·혀·손 · 동물 소리 듣기 · 사는 곳" },
    { icon: "🌦️", title: "계절과 날씨", desc: "봄·여름·가을·겨울 장면 · 날씨와 준비물" },
    { icon: "🐣", title: "동식물 한살이", desc: "알→병아리→닭 · 씨앗→싹→꽃 · 알을 낳는 동물" },
    { icon: "💧", title: "물과 뜨고 가라앉기", desc: "얼음·물·김 · 물통 속 뜨는 것·가라앉는 것" },
    { icon: "🧲", title: "자석·빛·그림자", desc: "자석에 붙는 것 · 스스로 빛나는 것 · 그림자" }
  ],
  a: [
    { icon: "🎨", title: "색과 악기", desc: "색 이름 · 악기 소리 듣고 맞히기" },
    { icon: "🥁", title: "색 섞기·리듬", desc: "빨강+노랑=주황 · 리듬 듣고 같은 카드 · 손뼉 세기" },
    { icon: "🎵", title: "악기와 음", desc: "소리 내는 방법 · 도레미파솔 · 4박 리듬" },
    { icon: "🔺", title: "모양으로 그림 만들기", desc: "세모·네모·동그라미로 만든 그림 · 미술 도구" },
    { icon: "🤸", title: "운동과 몸 표현", desc: "운동과 준비물 · 동물 흉내 · 5박 리듬" }
  ],
  c: [
    { icon: "⬆️", title: "화살표와 순서", desc: "화살표 방향 · 한 칸 움직이기 · 순서대로 명령" },
    { icon: "🤖", title: "명령대로 길 찾기", desc: "로봇 길 찾기 · 명령을 따라가면 어디에?" },
    { icon: "🔁", title: "반복 블록", desc: "➡️➡️➡️ = 🔁 ➡️ 3번 · 규칙 반복" },
    { icon: "❓", title: "만약 ~이면", desc: "조건에 맞게 행동하기 · 조건으로 나누기" },
    { icon: "🛠️", title: "틀린 곳 고치기", desc: "디버깅 · 긴 길 찾기 · 종합" }
  ]
};

import { type LRow, pick, opt, NR, sent } from "./lvkit";
import { XH, XM } from "./lv20";
import { XE } from "./lv20e";
import { S_LV, A_LV, C_LV } from "./lv20sac";
import { enInst } from "./eninst";
import { XE2, XE3 } from "./lv23e";

// ═════════════ 한글 ═════════════
const JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const JONG = " ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ";
/** 자음 + 모음 (+ 받침) → 글자 */
export const syl = (c: string, v: string, z = "") => String.fromCharCode(0xac00 + (CHO.indexOf(c) * 21 + JUNG.indexOf(v)) * 28 + Math.max(0, JONG.indexOf(z || " ")));
const V4 = ["ㅏ", "ㅓ", "ㅗ", "ㅜ", "ㅣ"];
/** 받침 없는 기본 글자(가 거 고 구 기 …) */
const BASIC = CONS.flatMap((c) => V4.map((v) => syl(c, v)));
/** 글자의 모음 번호 */
const vow = (ch: string) => Math.floor(((ch.charCodeAt(0) - 0xac00) % 588) / 28);

/** 받침 없는 낱말 [그림, 낱말] */
const NOJ: [string, string][] = [
  ["🦋", "나비"], ["🦆", "오리"], ["🥛", "우유"], ["🧢", "모자"], ["🌳", "나무"], ["🚂", "기차"], ["🍇", "포도"], ["🍌", "바나나"],
  ["🦁", "사자"], ["🦊", "여우"], ["👶", "아기"], ["🦛", "하마"], ["🕷️", "거미"], ["🍕", "피자"], ["🧀", "치즈"], ["🚌", "버스"],
  ["🍅", "토마토"], ["🥒", "오이"], ["🦟", "모기"], ["🐦", "새"], ["🦷", "이"], ["☕", "커피"], ["🏍️", "오토바이"], ["🐮", "소"],
  ["🦀", "게"], ["🦵", "다리"], ["🧃", "주스"], ["🐰", "토끼"], ["🍐", "배"], ["⛸️", "스케이트"]
];
/** 쉬운 받침 낱말 */
const JW: [string, string][] = [
  ["🐻", "곰"], ["🍚", "밥"], ["🚪", "문"], ["🌙", "달"], ["⭐", "별"], ["❄️", "눈"], ["✋", "손"], ["🦶", "발"], ["⚽", "공"], ["🏠", "집"],
  ["📚", "책"], ["🌸", "꽃"], ["🍞", "빵"], ["⛰️", "산"], ["🍊", "귤"], ["🐴", "말"], ["💧", "물"], ["🔥", "불"], ["🥁", "북"], ["🥤", "컵"],
  ["🐸", "개구리"], ["🍉", "수박"], ["🥕", "당근"], ["🦒", "기린"], ["🐘", "코끼리"], ["🎈", "풍선"], ["🍬", "사탕"], ["🧦", "양말"]
].filter((x) => hasJong(x[1])) as [string, string][];
const JW_ALL: [string, string][] = [...JW, ["🐸", "개구리"], ["🐘", "코끼리"]];
const WORDS2 = [...NOJ, ...JW_ALL.filter((x) => !NOJ.some((y) => y[0] === x[0]))];
/** 따라 쓸 수 있는 받침 글자 */
const JTRACE = JW.map((x) => x[1]).filter((w) => w.length === 1 && glyphOf(w));
const SYLS = [...new Set(W.flatMap((x) => [...x[1]]))];
/** 따라 쓸 수 있는 낱말(글자 모양이 다 있는 것만, 4글자까지) */
const canTrace = (w: string) => [...w].length <= 4 && [...w].every((c) => glyphOf(c));
const NOJ_T = NOJ.filter((x) => x[1].length >= 2 && canTrace(x[1]));
const JW_T = JW.filter((x) => x[1].length >= 2 && canTrace(x[1]));
/** 받침 있는 두 글자 낱말(4·5단계 쓰기) */
const WT5: [string, string][] = ([
  ["🧒", "친구"], ["🏫", "학교"], ["🌊", "바다"], ["☁️", "구름"], ["🎵", "노래"], ["🌈", "무지개"], ["🍦", "아이스크림"], ["🌞", "햇님"], ["🌙", "달님"],
  ["🍉", "수박"], ["🥕", "당근"], ["🦒", "기린"], ["🎈", "풍선"], ["🍬", "사탕"], ["🧦", "양말"], ["🌻", "해바라기"], ["🐟", "물고기"], ["🌲", "소나무"], ["🏃", "달리기"],
  ["🍎", "사과"], ["📏", "자"], ["🎨", "그림"], ["🐶", "강아지"], ["🐱", "고양이"], ["🐭", "생쥐"], ["🦔", "고슴도치"], ["🍙", "주먹밥"], ["🌽", "옥수수"], ["🥜", "땅콩"]
] as [string, string][]).filter((x) => x[1].length >= 2 && canTrace(x[1]));
/** 소리를 듣고 받아 쓰기 좋은 낱말 */
const DICT_T = [...NOJ_T, ...JW_T, ...WT5];

/** 짧은 문장 [그림, 낱말 카드] */
const S3: [string, string[]][] = [
  ["🐰🍚", ["토끼가", "밥을", "먹어요."]], ["🐶⚽", ["강아지가", "공을", "차요."]], ["🐱🥛", ["고양이가", "우유를", "마셔요."]], ["🐻🍯", ["곰이", "꿀을", "먹어요."]],
  ["🦋🌸", ["나비가", "꽃에", "앉아요."]], ["🐟💧", ["물고기가", "물에서", "헤엄쳐요."]], ["🐦🌳", ["새가", "나무에", "앉아요."]], ["👧📖", ["아이가", "책을", "읽어요."]],
  ["👦🚲", ["동생이", "자전거를", "타요."]], ["🐸💦", ["개구리가", "폴짝", "뛰어요."]], ["🐔🥚", ["닭이", "알을", "낳아요."]], ["🐵🍌", ["원숭이가", "바나나를", "먹어요."]],
  ["🐘💦", ["코끼리가", "물을", "뿌려요."]], ["☀️😎", ["해가", "반짝", "빛나요."]], ["🌙⭐", ["밤하늘에", "별이", "떠요."]], ["❄️⛄", ["눈이", "펑펑", "와요."]],
  ["🌧️☂️", ["비가", "주룩주룩", "와요."]], ["🚂💨", ["기차가", "칙칙폭폭", "달려요."]], ["🐢🐾", ["거북이가", "느릿느릿", "걸어요."]], ["🐝🌻", ["꿀벌이", "꽃을", "찾아요."]],
  ["👩🍞", ["엄마가", "빵을", "구워요."]], ["👨🚗", ["아빠가", "차를", "운전해요."]], ["🧒🎨", ["친구가", "그림을", "그려요."]], ["🐧🧊", ["펭귄이", "얼음 위를", "걸어요."]],
  ["🐮🌾", ["소가", "음매", "울어요."]], ["🐷🐽", ["돼지가", "꿀꿀", "울어요."]], ["🐥🐣", ["병아리가", "삐약삐약", "울어요."]], ["🎈☁️", ["풍선이", "하늘로", "날아가요."]],
  ["🍎🌳", ["사과가", "빨갛게", "익었어요."]], ["🌷🌱", ["꽃이", "활짝", "피었어요."]], ["🐌🍃", ["달팽이가", "천천히", "기어가요."]], ["🦆🌊", ["오리가", "연못에서", "헤엄쳐요."]],
  ["👶💤", ["아기가", "쿨쿨", "자요."]], ["🐿️🌰", ["다람쥐가", "도토리를", "모아요."]], ["🦁🔊", ["사자가", "어흥", "울어요."]], ["🐴🌾", ["말이", "들판을", "달려요."]]
];
const sText = (x: [string, string[]]) => x[1].join(" ");
/** 빈칸 문제 오답: 어떤 문장에 넣어도 말이 안 되는 것만 골라 정답이 하나뿐이도록 해요 */
export const BLANK_WRONG: Record<string, string[]> = {
  "토끼가": ["하늘로", "쿨쿨", "펑펑"],
  "강아지가": ["음매", "주룩주룩", "별이"],
  "고양이가": ["자전거를", "펑펑", "칙칙폭폭"],
  "곰이": ["자전거를", "음매", "주룩주룩"],
  "나비가": ["빵을", "칙칙폭폭", "음매"],
  "물고기가": ["자전거를", "꿀꿀", "빨갛게"],
  "새가": ["우유를", "꿀꿀", "주룩주룩"],
  "아이가": ["음매", "하늘로", "펑펑"],
  "동생이": ["책을", "음매", "펑펑"],
  "개구리가": ["우유를", "책을", "음매"],
  "닭이": ["자전거를", "하늘로", "칙칙폭폭"],
  "원숭이가": ["자전거를", "하늘로", "주룩주룩"],
  "코끼리가": ["음매", "쿨쿨", "삐약삐약"],
  "해가": ["밥을", "꿀꿀", "자전거를"],
  "밤하늘에": ["밥을", "꿀꿀", "자전거를"],
  "눈이": ["밥을", "음매", "책을"],
  "비가": ["꿀을", "음매", "책을"],
  "기차가": ["꿀을", "음매", "우유를"],
  "거북이가": ["밥을", "주룩주룩", "우유를"],
  "꿀벌이": ["음매", "쿨쿨", "주룩주룩"],
  "엄마가": ["음매", "하늘로", "주룩주룩"],
  "아빠가": ["꿀을", "음매", "펑펑"],
  "친구가": ["음매", "주룩주룩", "칙칙폭폭"],
  "펭귄이": ["밥을", "음매", "주룩주룩"],
  "소가": ["꿀꿀", "삐약삐약", "어흥"],
  "돼지가": ["음매", "어흥", "삐약삐약"],
  "병아리가": ["음매", "꿀꿀", "어흥"],
  "사자가": ["음매", "꿀꿀", "삐약삐약"],
  "풍선이": ["밥을", "음매", "책을"],
  "사과가": ["음매", "자전거를", "칙칙폭폭"],
  "꽃이": ["음매", "자전거를", "칙칙폭폭"],
  "달팽이가": ["우유를", "음매", "주룩주룩"],
  "오리가": ["자전거를", "꿀꿀", "빨갛게"],
  "아기가": ["자전거를", "음매", "칙칙폭폭"],
  "다람쥐가": ["음매", "주룩주룩", "칙칙폭폭"],
  "말이": ["꿀을", "음매", "주룩주룩"]
};


/** 이야기(3~4문장) [이야기, 질문, 정답, 오답, 오답, 그림] */
const ST5: [string, string, string, string, string, string][] = [
  ["토끼가 숲에서 빨간 버섯을 찾았어요. 토끼는 버섯을 들고 집으로 갔어요. 엄마 토끼가 활짝 웃었어요.", "토끼가 찾은 것은 무엇인가요?", "버섯", "당근", "사과", "🐰🍄"],
  ["지호는 아침에 일어나 세수를 했어요. 그리고 밥을 먹었어요. 마지막으로 가방을 메고 유치원에 갔어요.", "지호가 마지막에 한 일은?", "유치원에 갔어요", "세수를 했어요", "밥을 먹었어요", "👦🎒"],
  ["하늘에 먹구름이 몰려왔어요. 곧 비가 주룩주룩 내렸어요. 민서는 노란 우산을 썼어요.", "민서가 쓴 우산은 무슨 색인가요?", "노란색", "빨간색", "파란색", "🌧️☂️"],
  ["강아지 뭉치는 공놀이를 좋아해요. 오늘도 공을 물고 달려왔어요. 하지만 공이 소파 밑으로 굴러갔어요.", "공은 어디로 굴러갔나요?", "소파 밑", "침대 위", "마당", "🐶⚽"],
  ["다람쥐가 겨울을 준비해요. 도토리를 모아 나무 구멍에 숨겼어요. 눈이 와도 다람쥐는 배가 고프지 않아요.", "다람쥐는 도토리를 어디에 숨겼나요?", "나무 구멍", "땅속", "연못", "🐿️🌰"],
  ["서아는 할머니 댁에 갔어요. 할머니가 따뜻한 호박죽을 끓여 주셨어요. 서아는 한 그릇을 다 먹었어요.", "할머니가 끓여 주신 것은?", "호박죽", "라면", "미역국", "👵🍲"],
  ["바닷가에 게가 살았어요. 게는 옆으로 걸어요. 파도가 오면 모래 속으로 숨어요.", "게는 어떻게 걸어요?", "옆으로", "앞으로", "뒤로", "🦀🏖️"],
  ["오늘은 준이의 생일이에요. 친구들이 생일 노래를 불러 주었어요. 준이는 촛불을 후 불었어요.", "오늘은 무슨 날인가요?", "준이의 생일", "어린이날", "설날", "🎂🕯️"],
  ["작은 씨앗을 화분에 심었어요. 매일 물을 주었어요. 며칠 뒤에 초록 싹이 났어요.", "씨앗에서 무엇이 났나요?", "싹", "열매", "돌", "🌱💧"],
  ["아기 오리가 엄마를 잃어버렸어요. 아기 오리는 꽥꽥 울었어요. 그때 엄마 오리가 헤엄쳐 왔어요.", "아기 오리는 왜 울었나요?", "엄마를 잃어버려서", "배가 고파서", "졸려서", "🦆💧"],
  ["밤이 되었어요. 하늘에 둥근 달이 떴어요. 부엉이가 부엉부엉 울었어요.", "하늘에 무엇이 떴나요?", "둥근 달", "무지개", "해", "🌕🦉"],
  ["유나는 블록으로 높은 탑을 쌓았어요. 동생이 와서 탑을 툭 쳤어요. 탑이 와르르 무너졌어요.", "탑은 어떻게 되었나요?", "무너졌어요", "더 높아졌어요", "날아갔어요", "🧱"],
  ["봄 소풍날이에요. 우리는 공원에서 김밥을 먹었어요. 그리고 다 같이 보물찾기를 했어요.", "김밥을 먹은 곳은?", "공원", "교실", "바다", "🍙🌳"],
  ["고양이 나비는 창가에 앉아 있어요. 밖에서 참새가 짹짹 울어요. 나비는 꼬리를 살랑살랑 흔들어요.", "밖에서 우는 것은?", "참새", "강아지", "개구리", "🐱🐦"]
];
/** 문장부호 [문장(부호 없이), 부호] */
const PUN: [string, string][] = [
  ["어디 가니", "?"], ["사과가 맛있어요", "."], ["와, 정말 멋지다", "!"], ["이름이 뭐예요", "?"], ["나는 일곱 살이에요", "."], ["앗, 뜨거워", "!"],
  ["같이 놀래", "?"], ["오늘은 날씨가 맑아요", "."], ["우와, 무지개다", "!"], ["몇 시예요", "?"], ["강아지가 잠을 자요", "."], ["불이야, 도와주세요", "!"],
  ["이건 무슨 색이야", "?"], ["엄마가 빵을 구워요", "."], ["야호, 신난다", "!"], ["누가 왔니", "?"], ["나비가 날아가요", "."], ["어머나, 깜짝이야", "!"],
  ["배고프니", "?"], ["꽃이 활짝 피었어요", "."]
];
const PNAME: Record<string, string> = { "?": "? 물음표", ".": ". 마침표", "!": "! 느낌표" };
/** 소리와 글자가 다른 말 [글자, 소리, 헷갈리는 소리] */
const PR: [string, string, string][] = [
  ["음악", "으막", "음마"], ["국어", "구거", "궁어"], ["놀이", "노리", "논이"], ["웃음", "우슴", "웃슴"], ["얼음", "어름", "얼름"], ["먹어요", "머거요", "먹거요"],
  ["할아버지", "하라버지", "할라버지"], ["목욕", "모굑", "목굑"], ["걸음", "거름", "걸름"], ["단어", "다너", "단너"], ["발음", "바름", "발름"], ["옷이", "오시", "옫이"],
  ["밥을", "바블", "밥블"], ["눈이", "누니", "눈니"], ["문어", "무너", "문너"], ["금요일", "그묘일", "금묘일"], ["일요일", "이료일", "일료일"], ["손을", "소늘", "손늘"],
  ["책을", "채글", "책글"], ["꽃이", "꼬치", "꽃시"]
];

const H: LRow[][] = [
  // 1단계: 자음·모음 모양과 소리, 받침 없는 글자
  [
    { g: () => { const s = rp(BASIC); return speak("lv:hsay", "🎤 이 글자를 소리 내어 읽어요", s, "ko-KR", { big: s, bk: "word", voice: "이 글자를 소리 내어 읽어 봐요" }); } },
    { g: () => { const c = rp([...CONS, ...VOWS]); return trace(c, `‘${c}’ 글자를 따라 써 봐요`, `${josa(CNAME[c], "을/를")} 따라 써 봐요`); }, w: 2 },
    { g: () => { const s = rp(BASIC); return trace(s, `‘${s}’ 글자를 따라 써 봐요`, `${josa(s, "을/를")} 따라 써 봐요`); }, w: 2 },
    { g: () => { const w = rp(NOJ_T), a = w[1][0]; return trace(a, `‘${w[1]}’의 첫 글자 ‘${a}’${jo(a, "을/를")} 따라 써요`, `${w[1]}. 첫 글자 ${josa(a, "을/를")} 따라 써요`, { big: w[0], t: "trace:first" }); } },
    { g: () => { const c = rp(CONS); return { t: "lv:hname", big: "🔍", sub: `‘${CNAME[c]}’ 글자를 찾아요`, voice: `${CNAME[c]} 글자를 찾아요`, opts: opt(c, CONS), ans: c, x: NR }; } },
    { g: () => { const c = rp([...CONS, ...VOWS]); const pool = (CONS.includes(c) ? CONS : VOWS).map((k) => CNAME[k]); return { t: "lv:hsnd", big: c, bk: "word", sub: "이 글자의 이름은 무엇일까요?", opts: opt(CNAME[c], pool), ans: CNAME[c] }; } },
    {
      g: () => {
        const c = rp(CONS), v = rp(V4), a = syl(c, v);
        const pool = [...V4.filter((x) => x !== v).map((x) => syl(c, x)), ...sh(CONS.filter((x) => x !== c)).slice(0, 3).map((x) => syl(x, v))];
        return { t: "lv:hjoin", big: `${c} + ${v}`, bk: "word", sub: "자음과 모음을 합치면 어떤 글자가 될까요?", voice: `${CNAME[c]}에 ${CNAME[v]}를 합치면 어떤 글자가 될까요?`, opts: opt(a, pool), ans: a };
      }
    },
    { g: () => { const s = rp(BASIC); return { t: "lv:hlisten", f: "listen", x: { say: s, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 들은 글자를 골라요", voice: s, opts: opt(s, BASIC.filter((x) => cho(x) === cho(s) || vow(x) === vow(s))), ans: s }; } },
    {
      g: () => {
        const w = rp(NOJ.filter((x) => x[1].length >= 2)), a = w[1][0];
        return { t: "lv:hfirst", big: w[0], sub: "그림 이름은 어떤 글자로 시작할까요?", voice: `${w[1]}. ${w[1]}${jo(w[1], "은/는")} 어떤 글자로 시작할까요?`, opts: opt(a, BASIC), ans: a };
      }
    }
  ],
  // 2단계: 받침 없는 낱말 → 쉬운 받침 낱말
  [
    { g: () => { const w = rp(BAT)[1], b = setJong(w, ""), j = jongOf(w); const ws = pick([..."ㄱㄴㄹㅁㅂㅇ"].filter((x) => x !== j).map((x) => setJong(w, x)), 2); return { t: "lv:hbat", big: `${b} + ${j}`, bk: "word", sub: "글자 아래에 받침을 붙이면 어떤 글자가 될까요?", voice: `${b}에 받침 ${josa(CNAME[j], "을/를")} 붙이면 어떤 글자가 될까요?`, opts: sh([w, b, ...ws]), ans: w }; }, w: 2 },
    { g: () => { const w = rp([...NOJ, ...JW_ALL]); return { t: "lv:hsyl", big: w[0], sub: "그림 이름은 몇 글자일까요? 손뼉을 치며 세어 봐요", voice: `${w[1]}. 손뼉을 치며 몇 글자인지 세어 봐요`, opts: ["1글자", "2글자", "3글자", "4글자"], ans: `${[...w[1]].length}글자` }; } },
    { g: () => { const w = rp(WORDS2); return speak("lv:hsayp", "🎤 그림 이름을 말해요", w[1], "ko-KR", { big: w[0], voice: "이 그림의 이름을 말해 봐요" }); } },
    { g: () => { const w = rp(WORDS2); return speak("lv:hsayw", "🎤 낱말을 소리 내어 읽어요", w[1], "ko-KR", { big: w[1], bk: "word", voice: "이 낱말을 소리 내어 읽어 봐요" }); } },
    { g: () => { const w = rp(JW.filter((x) => JTRACE.includes(x[1]))), s = w[1]; return trace(s, `받침 글자 ‘${s}’${jo(s, "을/를")} 따라 써 봐요`, `${josa(s, "을/를")} 따라 써 봐요. 받침도 잊지 말아요`, { big: w[0] }); }, w: 2 },
    { g: () => { const w = rp(NOJ_T); return trace(w[1], `그림 이름 ‘${w[1]}’${jo(w[1], "을/를")} 따라 써요`, `${josa(w[1], "을/를")} 따라 써요`, { big: w[0], t: "trace:word" }); }, w: 2 },
    { g: () => { const w = rp(WORDS2); return { t: "lv:hpw", big: w[0], sub: "그림에 맞는 낱말을 골라요", voice: "그림을 보고 알맞은 낱말을 골라요", opts: opt(w[1], WORDS2.map((x) => x[1])), ans: w[1], x: NR }; }, w: 2 },
    { g: () => { const w = rp(WORDS2); return { t: "lv:hwp", big: w[1], bk: "word", sub: "낱말을 읽고 알맞은 그림을 골라요", voice: "낱말을 읽고 알맞은 그림을 골라요", opts: opt(w[0], WORDS2.map((x) => x[0])), ans: w[0] }; } },
    {
      g: () => {
        const w = rp(WORDS2.filter((x) => x[1].length >= 2 && x[1].length <= 3)), ch = [...w[1]];
        const extra = sh(SYLS.filter((c) => !ch.includes(c))).slice(0, 2);
        return slots("lv:hbuild", "tiles", "그림을 보고 글자 카드로 낱말을 만들어요", ch.map(() => null), ch, extra, { big: w[0], voice: "그림을 보고 글자 카드로 낱말을 만들어요" });
      }, w: 2
    },
    { g: () => { const w = rp(WORDS2); return { t: "lv:hlw", f: "listen", x: { say: w[1], lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 들은 낱말을 골라요", voice: w[1], opts: opt(w[1], WORDS2.filter((x) => x[1].length === w[1].length).map((x) => x[1])), ans: w[1] }; } },
    { g: () => { const a = rp(JW); return { t: "lv:hjong", big: "🔍", sub: "받침이 있는 낱말을 골라요", opts: sh([a[1], ...pick(NOJ.map((x) => x[1]), 3)]), ans: a[1] }; } }
  ],
  // 3단계: 짧은 문장 읽기·쓰기
  [
    { g: () => { const p = rp(SSANG); return { t: "lv:hssang", big: `${p[0]} + ${p[0]}`, bk: "word", sub: "같은 자음 두 개를 나란히 쓰면 어떤 글자가 될까요?", voice: `${josa(CNAME[p[0]], "을/를")} 두 번 나란히 쓰면 어떤 글자가 될까요?`, opts: sh(pick(SSANG.filter((x) => x !== p), 3).map((x) => x[1]).concat(p[1])), ans: p[1] }; } },
    { g: () => { const a = rp(SSW); return { t: "lv:hssw", big: "🔍", sub: "쌍자음(ㄲ ㄸ ㅃ ㅆ ㅉ)이 들어 있는 낱말을 골라요", opts: sh([a[1], ...pick(WORDS2.map((x) => x[1]).filter((x) => !hasSsang(x)), 3)]), ans: a[1] }; } },
    { g: () => { const s = rp(S3); return speak("lv:hsays", "🎤 문장을 소리 내어 읽어요", sText(s), "ko-KR", { big: sent(sText(s)), bk: "html", voice: "문장을 소리 내어 읽어 봐요" }); } },
    { g: () => { const w = rp([...NOJ_T, ...JW_T]); return trace(w[1], "잘 듣고 들은 낱말을 따라 써요", w[1], { big: "🎧", t: "trace:hear" }); }, w: 2 },
    {
      g: () => {
        const w = rp(NOJ_T), ch = [...w[1]], k = R(0, ch.length - 1);
        const shown = ch.map((c, i) => (i === k ? "□" : c)).join("");
        return trace(ch[k], `${w[0]} ‘${shown}’ 빈칸에 들어갈 글자를 써요`, `${w[1]}. 빈칸에 들어갈 글자 ${josa(ch[k], "을/를")} 써요`, { t: "trace:miss" });
      }
    },
    { g: () => { const s = rp(S3); return slots("lv:hsent", "order", "낱말 카드를 차례대로 놓아 문장을 만들어요", s[1].map(() => null), s[1], [], { big: s[0], wide: true, voice: `${sText(s)} 문장을 만들어요` }); }, w: 3 },
    { g: () => { const s = rp(S3); return { t: "lv:hps", big: s[0], sub: "그림에 맞는 문장을 골라요", voice: "그림을 보고 알맞은 문장을 골라요", opts: sh([sText(s), ...pick(S3.filter((x) => x !== s).map(sText), 2)]), ans: sText(s), long: true, x: NR }; }, w: 2 },
    {
      g: () => {
        const s = rp(S3), k = s[1].length - 2, a = s[1][k];
        const shown = s[1].map((w, i) => (i === k ? "____" : w)).join(" ");
        return { t: "lv:hblank", big: s[0], sub: `빈칸에 알맞은 말을 골라요<br><b class="lvq">${shown}</b>`, voice: `그림을 보고 빈칸에 알맞은 말을 골라요. ${shown.replace("____", "…")}`, opts: sh([a, ...BLANK_WRONG[s[1][0]]]), ans: a };
      }, w: 2
    },
    {
      g: () => {
        const s = rp(S3.filter((x) => x[1][0].length <= 3)), w = s[1][0], ch = [...w];
        const extra = sh(SYLS.filter((c) => !ch.includes(c))).slice(0, 2);
        return slots("lv:hsw", "tiles", `문장의 첫 낱말을 써요<br><b class="lvq">____ ${s[1].slice(1).join(" ")}</b>`, ch.map(() => null), ch, extra, { big: s[0], voice: `${sText(s).replace(/\.$/, "")}. 첫 낱말을 글자 카드로 써요` });
      }
    }
  ],
  // 4단계: 문장 읽고 그림 고르기 · 받아쓰기
  [
    { g: () => { const s = rp(S3); return speak("lv:hsays4", "🎤 그림을 보고 문장을 읽어요", sText(s), "ko-KR", { big: `<span class="spic">${s[0]}</span>${sent(sText(s))}`, bk: "html", voice: "그림을 보고 문장을 소리 내어 읽어 봐요" }); } },
    { g: () => { const w = rp(DICT_T); return trace(w[1], "잘 듣고 들은 낱말을 따라 써요", w[1], { big: "🎧", t: "trace:dict" }); }, w: 2 },
    { g: () => { const w = rp(WT5); return trace(w[1], `그림 이름 ‘${w[1]}’${jo(w[1], "을/를")} 써요`, `${josa(w[1], "을/를")} 써요`, { big: w[0], t: "trace:word5" }); } },
    { g: () => { const s = rp(S3); return { t: "lv:hsp", big: sent(sText(s)), bk: "html", sub: "문장을 읽고 알맞은 그림을 골라요", voice: "문장을 읽고 알맞은 그림을 골라요", opts: sh([s[0], ...pick(S3.filter((x) => x !== s).map((x) => x[0]), 3)]), ans: s[0] }; }, w: 3 },
    {
      g: () => {
        const w = rp(W.filter((x) => [...x[1]].length >= 2 && [...x[1]].length <= 3)), ch = [...w[1]];
        const extra = sh(SYLS.filter((c) => !ch.includes(c))).slice(0, 2);
        return slots("lv:hdict", "tiles", "🔊 잘 듣고 낱말을 써요 (받아쓰기)", ch.map(() => null), ch, extra, { big: "🎧", voice: `받아쓰기! ${w[1]}. ${w[1]}` });
      }, w: 3
    },
    {
      g: () => {
        const w = rp(W.filter((x) => x[1].length >= 2 && x[1].length <= 3)), a = w[1];
        const near = W.map((x) => x[1]).filter((x) => x !== a && (x[0] === a[0] || x.length === a.length));
        return { t: "lv:hdl", f: "listen", x: { say: a, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 들은 낱말을 골라요", voice: a, opts: opt(a, near), ans: a };
      }, w: 2
    },
    { g: () => { const s = rp(S3); const short = (t: string) => t.replace(/\.$/, ""); return { t: "lv:hsl", f: "listen", x: { say: sText(s), lang: "ko-KR" }, big: "🎧", sub: "문장을 잘 듣고 알맞은 그림을 골라요", voice: short(sText(s)), opts: sh([s[0], ...pick(S3.filter((x) => x !== s).map((x) => x[0]), 3)]), ans: s[0] }; } }
  ],
  // 5단계: 이야기 · 문장부호 · 소리 나는 대로
  [
    { g: () => { const w = rp(PR); return speak("lv:hsaypr", `🎤 ‘${w[0]}’${jo(w[0], "을/를")} 소리 내어 읽어요`, w[0], "ko-KR", { big: w[0], bk: "word", voice: "이 낱말을 소리 내어 읽어 봐요. 소리 나는 대로 읽어요" }); } },
    { g: () => { const w = rp(WT5); return trace(w[1], "잘 듣고 들은 낱말을 따라 써요", w[1], { big: "🎧", t: "trace:dict" }); }, w: 2 },
    { g: () => { const s = rp(ST5); return { t: "lv:hstory", big: s[5], sub: `<span class="lvstory">${s[0]}</span><br><b>${s[1]}</b>`, voice: `${s[0]} ${s[1]}`, opts: sh([s[2], s[3], s[4]]), ans: s[2], long: true, x: { rd: 1 } }; }, w: 3 },
    { g: () => { const b = rp(SD); return { t: "lv:hsd", big: b[4] || "📖", sub: b[0], opts: sh([b[1], b[2], b[3]]), ans: b[1], long: [b[1], b[2], b[3]].some((x) => x.length > 5) }; } },
    { g: () => { const p = rp(PUN); return { t: "lv:hpun", big: sent(`${p[0]} <span class="lvbox"></span>`), bk: "html", sub: "문장 끝에 알맞은 문장부호를 골라요", voice: `${p[0]}. 문장 끝에 알맞은 문장부호를 골라요`, opts: sh(Object.values(PNAME)), ans: PNAME[p[1]] }; }, w: 2 },
    { g: () => { const r = rp(PR); return { t: "lv:hpr", big: r[0], bk: "word", sub: `‘${r[0]}’${jo(r[0], "은/는")} 어떻게 소리 날까요?`, voice: `${r[0]}${jo(r[0], "은/는")} 어떻게 소리 날까요?`, opts: sh([`[${r[1]}]`, `[${r[0]}]`, `[${r[2]}]`]), ans: `[${r[1]}]`, x: NR }; } },
    { g: () => { const r = rp(PR); return { t: "lv:hpr2", big: `[${r[1]}]`, bk: "word", sub: "이렇게 소리 나는 말을 바르게 쓴 것은?", voice: "이렇게 소리 나는 말을 바르게 쓴 것은 무엇일까요?", opts: sh([r[0], r[1], r[2]]), ans: r[0], x: NR }; } }
  ]
];

// ═════════════ 학습지 순서로 더한 문제(19단계) ═════════════
/** 받침을 떼거나 바꿔요: setJong("곰", "") → "고" */
export const setJong = (ch: string, j: string) => String.fromCharCode(ch.charCodeAt(0) - ((ch.charCodeAt(0) - 0xac00) % 28) + Math.max(0, JONG.indexOf(j || " ")));
const jongOf = (ch: string) => JONG[(ch.charCodeAt(0) - 0xac00) % 28].trim();
/** 받침 붙이기 낱자(대표 받침 7개 중 하나로 끝나는 한 글자 낱말) */
export const BAT = JW.filter((x) => x[1].length === 1 && "ㄱㄴㄷㄹㅁㅂㅇ".includes(jongOf(x[1])));
const SSANG: [string, string, string][] = [["ㄱ", "ㄲ", "쌍기역"], ["ㄷ", "ㄸ", "쌍디귿"], ["ㅂ", "ㅃ", "쌍비읍"], ["ㅅ", "ㅆ", "쌍시옷"], ["ㅈ", "ㅉ", "쌍지읒"]];
/** 쌍자음이 들어 있는 낱말 */
export const SSW: [string, string][] = [["🐰", "토끼"], ["🍓", "딸기"], ["🍞", "빵"], ["👨", "아빠"], ["🐦", "까치"], ["🥜", "땅콩"], ["🌱", "씨앗"], ["🍡", "떡"], ["🦌", "뿔"], ["🐿️", "꼬리"]];
const hasSsang = (w: string) => [...w].some((c) => "ㄲㄸㅃㅆㅉ".includes(cho(c)) || "ㄲㅆ".includes(jongOf(c) || "-"));
const ORD = ["첫째", "둘째", "셋째", "넷째", "다섯째"];
const LINE = ["🐶", "🐱", "🐰", "🐻", "🐼", "🐸", "🐷", "🐵", "🦊", "🐯"];
const SOLID: [string, string][] = [["📦", "상자 모양"], ["🎁", "상자 모양"], ["🎲", "상자 모양"], ["🥫", "둥근기둥 모양"], ["🧻", "둥근기둥 모양"], ["🥁", "둥근기둥 모양"], ["⚽", "공 모양"], ["🏀", "공 모양"], ["⚾", "공 모양"], ["🎾", "공 모양"]];
const FLAT: [number, string][] = [[3, "세모"], [4, "네모"], [0, "동그라미"]];
const OPP: Record<string, string> = { "무거운": "가벼운", "큰": "작은", "키가 큰": "키가 작은", "높은": "낮은", "긴": "짧은" };
const PAT_EM = ["🍎", "🍌", "⭐", "🌙", "🐶", "🐱", "🌸", "🍀", "🚗", "🐟"];
const TENS_KO = ["열", "스물", "서른", "마흔", "쉰"];
const TENS_SINO = ["십", "이십", "삼십", "사십", "오십"];
/** 끝소리가 같은 영어 낱말 가족(라임) */
export const FAM: Record<string, string[]> = {
  at: ["cat", "hat", "bat", "mat", "rat"], en: ["hen", "pen", "ten", "men"], ig: ["pig", "dig", "wig", "big"],
  op: ["mop", "top", "hop", "pop"], ug: ["bug", "mug", "rug", "hug"], un: ["sun", "run", "bun", "fun"]
};

// ═════════════ 수학 ═════════════
const NW = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
const SINO = ["일", "이", "삼", "사", "오", "육", "칠", "팔", "구", "십"];
const numOpts = (a: number, lo: number, hi: number, n = 4) => {
  const s = new Set([a]);
  for (let t = 0; s.size < n && t < 80; t++) { const v = a + R(-3, 3); if (v >= lo && v <= hi) s.add(v); }
  for (let v = lo; s.size < n && v <= hi; v++) s.add(v);
  return sh([...s]).map(String);
};
const dotsCard = (n: number) => `<span class="dotcard">${"●".repeat(n)}</span>`;
const two = (e: string, a: number, b: number, op = "+") => `<span class="lvgrp">${countRows(e, a)}<b class="lvop">${op}</b>${countRows(e, b)}</span>`;
const splitArt = (top: string, l: string, r: string) => `<span class="lvsplit"><b>${top}</b><span class="lvlegs"><i></i><i></i></span><span class="lvbot"><b>${l}</b><b>${r}</b></span></span>`;
/** 10개씩 묶음과 낱개 */
const tensArt = (t: number, o: number) => `<span class="lvtens">${[...Array(t)].map(() => `<span class="ten">${"<i></i>".repeat(10)}</span>`).join("")}${o ? `<span class="ones">${"<i></i>".repeat(o)}</span>` : ""}</span>`;
const plusVoice = (a: number, b: number, plus: boolean) => `${a} ${plus ? "더하기" : "빼기"} ${josa(String(b), "은/는")} 얼마일까요?`;

const M: LRow[][] = [
  // 1단계: 1~10
  [
    { g: () => { const up = Math.random() < 0.5, n = up ? R(1, 9) : R(2, 10), a = up ? n + 1 : n - 1; return { t: up ? "lv:mup1" : "lv:mdn1", big: String(n), bk: "expr", sub: up ? `${n}보다 1 큰 수는 무엇일까요?` : `${n}보다 1 작은 수는 무엇일까요?`, opts: numOpts(a, 0, 10), ans: String(a) }; } },
    { g: () => { const row = pick(LINE, 5), k = R(0, 4); return { t: "lv:mord1", big: `<span class="lvline">🚩${row.map((e) => `<i>${e}</i>`).join("")}</span>`, bk: "html", sub: `깃발 쪽(왼쪽)부터 세어요. ${ORD[k]}에 있는 동물은?`, opts: sh(pick(row.filter((_, i) => i !== k), 3).concat(row[k])), ans: row[k] }; } },
    { g: () => { const o = rp(OBJ), n = R(1, 10); return speak("lv:msay", `🎤 ${josa(o[1], "은/는")} 몇 ${o[2]}일까요? 말로 대답해요`, NW[n - 1], "ko-KR", { big: countRows(o[0], n), bk: "html", voice: `${josa(o[1], "은/는")} 몇 ${o[2]}일까요? 세어 보고 말로 대답해요`, alt: [String(n), SINO[n - 1], ...(n <= 4 ? [["한", "두", "세", "네"][n - 1] + " " + o[2]] : [])] }); } },
    { g: () => { const o = rp(OBJ), n = R(1, 10); return keypad("lv:mcnt", `${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요? 세어서 숫자를 눌러요`, n, countRows(o[0], n), undefined, "html"); }, w: 2 },
    { g: () => { const o = rp(OBJ), n = R(1, 10); return { t: "lv:mcnt2", big: countRows(o[0], n), bk: "html", sub: `${josa(o[1], "은/는")} 몇 ${o[2]}일까요?`, opts: numOpts(n, 1, 10), ans: String(n) }; }, w: 2 },
    { g: () => { const n = rp(DIGS.filter((d) => d !== "0")); return trace(n, `숫자 ${n}${jo(NUM_KO[+n], "을/를")} 따라 써 봐요`, `숫자 ${NUM_KO[+n]}${jo(NUM_KO[+n], "을/를")} 따라 써 봐요`); }, w: 2 },
    { g: () => { const o = rp(OBJ), n = R(1, 9); return trace(String(n), `${josa(o[1], "을/를")} 세어 보고 숫자를 써요`, `${josa(o[1], "을/를")} 세어 보고 숫자를 써요`, { big: countRows(o[0], n), t: "trace:count" }); } },
    { g: () => { const n = R(1, 10); return { t: "lv:mread", big: String(n), bk: "expr", sub: "이 숫자를 바르게 읽은 것은?", opts: opt(NW[n - 1], NW), ans: NW[n - 1] }; } },
    { g: () => { const n = R(1, 10); return { t: "lv:mhear", f: "listen", x: { say: NW[n - 1], lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 숫자를 골라요", voice: NW[n - 1], opts: numOpts(n, 1, 10), ans: String(n) }; } },
    { g: () => { const s = new Set<number>(); while (s.size < 3) s.add(R(1, 10)); return match("lv:mdots", "숫자와 같은 개수를 이어요", [...s].map((n) => [String(n), dotsCard(n)])); } }
  ],
  // 2단계: 모으기·가르기
  [
    { g: () => { const f = rp(FLAT); return { t: "lv:mflat", big: shape(f[0]), bk: "svg", sub: "어떤 모양일까요?", opts: FLAT.map((x) => x[1]), ans: f[1] }; } },
    { g: () => { const o = rp(SOLID); return { t: "lv:msolid", big: o[0], sub: "어떤 모양일까요?", opts: ["상자 모양", "둥근기둥 모양", "공 모양"], ans: o[1] }; } },
    { g: () => { const n = R(1, 9); return trace(String(n), "잘 듣고 들은 숫자를 써요", NW[n - 1], { big: "🎧", t: "trace:mhear" }); }, w: 2 },
    { g: () => { const e = rp(OBJ)[0], a = R(1, 5), b = R(1, 5); return { t: "lv:mjoin", big: two(e, a, b), bk: "html", sub: `${josa(String(a), "과/와")} ${josa(String(b), "을/를")} 모으면 얼마일까요?`, opts: numOpts(a + b, 2, 10), ans: String(a + b) }; }, w: 2 },
    { g: () => { const n = R(3, 10), a = R(1, n - 1); return { t: "lv:msplit", big: splitArt(String(n), String(a), "?"), bk: "html", sub: `${josa(String(n), "은/는")} ${josa(String(a), "과/와")} 몇으로 가를 수 있을까요?`, opts: numOpts(n - a, 1, 9), ans: String(n - a) }; }, w: 2 },
    { g: () => { const n = R(3, 10), a = R(1, n - 1); return keypad("lv:msplitk", `${josa(String(n), "은/는")} ${josa(String(a), "과/와")} 몇으로 가를 수 있을까요?`, n - a, splitArt(String(n), String(a), "?"), undefined, "html"); } },
    { g: () => { const a = R(1, 6), b = R(1, 4), n = a + b; return { t: "lv:mjoin2", big: splitArt("?", String(a), String(b)).replace("lvsplit", "lvsplit up"), bk: "html", sub: `${josa(String(a), "과/와")} ${josa(String(b), "을/를")} 모으면 몇이 될까요?`, opts: numOpts(n, 2, 10), ans: String(n) }; } },
    {
      g: () => {
        const n = R(4, 10), ls = sh([...Array(n - 1)].map((_, i) => i + 1)).slice(0, Math.min(3, n - 1));
        return match("lv:mpair", `모아서 ${josa(String(n), "이/가")} 되는 짝을 이어요`, ls.map((a) => [String(a), String(n - a)] as [string, string]));
      }
    }
  ],
  // 3단계: 한 자리 수 덧셈·뺄셈(10까지)
  [
    { g: () => { const n = R(1, 9); return trace(String(n + 1), `${n} 다음에 오는 수를 써요`, `${n} 다음에 오는 수를 써요`, { big: `${n} → ?`, t: "trace:mnext" }); } },
    { g: () => { const b = rp(WB), rev = Math.random() < 0.5, adj = rev ? OPP[b[4]] : b[4], ans = rev ? b[2] : b[0]; return { t: rev ? "lv:mcmp-" : "lv:mcmp", big: `${b[0]} ${b[2]}`, sub: `${josa(b[1], "과/와")} ${b[3]} 중에서 더 ${adj} 것은?`, opts: sh([b[0], b[2]]), ans }; } },
    {
      g: () => {
        const unit = rp([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]), em = pick(PAT_EM, 3), len = unit.length * 2 + R(0, unit.length - 1);
        const seq = [...Array(len + 1)].map((_, i) => em[unit[i % unit.length]]);
        const used = [...new Set(unit)].map((i) => em[i]), extra = pick(PAT_EM.filter((x) => !used.includes(x)), 1);
        return { t: "lv:mpat", big: `${seq.slice(0, len).join(" ")} ❓`, sub: "규칙을 찾아서 ❓에 올 것을 골라요", opts: sh([...used, ...extra]), ans: seq[len] };
      }
    },
    { g: () => { const a = R(1, 9), b = R(1, 10 - a), n = a + b; return speak("lv:msayc", "🎤 계산해서 답을 말해요", String(n), "ko-KR", { big: `${a} + ${b} = ?`, voice: `${plusVoice(a, b, true)} 말로 대답해요`, alt: [NW[n - 1], SINO[n - 1]] }); } },
    { g: () => { const a = R(1, 9), b = R(1, 10 - a); return { t: "lv:madd", big: `${a} + ${b} = ?`, sub: "더하면 얼마일까요?", voice: plusVoice(a, b, true), opts: numOpts(a + b, 0, 10), ans: String(a + b) }; }, w: 2 },
    { g: () => { const a = R(2, 10), b = R(1, a - 1); return { t: "lv:msub", big: `${a} − ${b} = ?`, sub: "빼면 얼마일까요?", voice: plusVoice(a, b, false), opts: numOpts(a - b, 0, 10), ans: String(a - b) }; }, w: 2 },
    { g: () => { const o = rp(OBJ), a = R(1, 5), b = R(1, 5); return { t: "lv:maddp", big: two(o[0], a, b), bk: "html", sub: `${o[1]} ${a}${o[2]}와 ${b}${o[2]}를 더하면 모두 몇 ${o[2]}일까요?`, opts: numOpts(a + b, 2, 10), ans: String(a + b) }; } },
    { g: () => { const plus = Math.random() < 0.5; let a = R(1, 9), b = R(1, 9); if (plus) b = R(1, 10 - a); else { a = R(2, 10); b = R(1, a - 1); } const n = plus ? a + b : a - b; return keypad("lv:mcalc", "계산해서 답을 숫자로 써요", n, `${a} ${plus ? "+" : "−"} ${b} = ?`, plusVoice(a, b, plus), "expr"); }, w: 2 },
    {
      g: () => {
        const s = new Map<number, string>();
        for (let t = 0; s.size < 3 && t < 60; t++) { const a = R(1, 8), b = R(1, 10 - a); if (!s.has(a + b)) s.set(a + b, `${a} + ${b}`); }
        return match("lv:msum", "식과 답을 이어요", [...s].map(([n, e]) => [e, String(n)] as [string, string]));
      }
    }
  ],
  // 4단계: 10 만들기 · 50까지의 수 · 크기 비교
  [
    { g: () => { const t = R(1, 5); return { t: "lv:mtenx", big: tensArt(t, 0), bk: "html", sub: `10개씩 묶음이 ${t}개예요. 모두 몇일까요?`, opts: sh(pick([10, 20, 30, 40, 50].filter((v) => v !== t * 10), 3).concat(t * 10)).map(String), ans: String(t * 10) }; } },
    { g: () => { const t = R(1, 5); return { t: "lv:mtenr", big: String(t * 10), bk: "expr", sub: `‘${TENS_SINO[t - 1]}’을 우리말로 다르게 읽으면?`, voice: `${TENS_SINO[t - 1]}을 우리말로 다르게 읽으면 무엇일까요?`, opts: sh(pick(TENS_KO.filter((x) => x !== TENS_KO[t - 1]), 3).concat(TENS_KO[t - 1])), ans: TENS_KO[t - 1] }; } },
    { g: () => { const h = R(1, 12); return { t: "lv:mclk", big: clock(h, 0), bk: "svg", sub: "몇 시일까요? (짧은 바늘이 ‘시’를 가리켜요)", opts: numOpts(h, 1, 12).map((x) => x + "시"), ans: h + "시" }; } },
    { g: () => { const t = R(1, 4), o = R(1, 9), n = t * 10 + o; return trace(String(n), `10개씩 묶음 ${t}개와 낱개 ${o}개! 숫자 ${n}${jo(String(n), "을/를")} 써요`, `10개씩 묶음 ${t}개와 낱개 ${o}개는 ${n}! ${josa(String(n), "을/를")} 써요`, { big: tensArt(t, o), t: "trace:tens" }); }, w: 2 },
    { g: () => { const a = R(1, 9); return { t: "lv:m10", big: `${a} + ? = 10`, sub: "10이 되려면 얼마를 더해야 할까요?", voice: `${a}에 얼마를 더하면 10이 될까요?`, opts: numOpts(10 - a, 1, 9), ans: String(10 - a) }; }, w: 2 },
    { g: () => { const a = R(1, 9); return keypad("lv:m10k", "10이 되려면 얼마를 더해야 할까요?", 10 - a, `${a} + ? = 10`, `${a}에 얼마를 더하면 10이 될까요?`, "expr"); } },
    { g: () => { const t = R(1, 4), o = R(0, 9), n = t * 10 + o; return { t: "lv:mtens", big: tensArt(t, o), bk: "html", sub: `10개씩 묶음 ${t}개와 낱개 ${o}개는 모두 몇일까요?`, opts: numOpts(n, 10, 50), ans: String(n) }; }, w: 2 },
    { g: () => { const t = R(1, 4), o = R(0, 9), n = t * 10 + o; return keypad("lv:mtensk", "10개씩 묶음과 낱개를 세어 숫자로 써요", n, tensArt(t, o), `10개씩 묶음 ${t}개와 낱개 ${o}개는 모두 몇일까요?`, "html"); } },
    { g: () => { let a = R(1, 50), b = R(1, 50); while (b === a) b = R(1, 50); const big = Math.random() < 0.5; const ans = String(big ? Math.max(a, b) : Math.min(a, b)); return { t: big ? "lv:mbig" : "lv:msmall", big: big ? "🐘" : "🐜", sub: big ? "더 큰 수를 골라요" : "더 작은 수를 골라요", opts: [String(a), String(b)], ans }; }, w: 2 },
    { g: () => { const set = new Set<number>(); while (set.size < 4) set.add(R(1, 50)); const ns = [...set].sort((a, b) => a - b).map(String); return slots("lv:mord", "order", "작은 수부터 차례로 놓아요", ns.map(() => null), ns, []); } }
  ],
  // 5단계: 10을 넘는 덧셈·뺄셈 · 그림 이야기 문제
  [
    { g: () => { const n = R(12, 50); return trace(String(n - 1), `${n}보다 1 작은 수를 써요`, `${n}보다 1 작은 수를 써요`, { big: `? ← ${n}`, t: "trace:mprev" }); } },
    { g: () => { const h = R(1, 12); return { t: "lv:mclk30", big: clock(h, 30), bk: "svg", sub: "몇 시 몇 분일까요? (긴 바늘이 6을 가리키면 30분)", opts: numOpts(h, 1, 12).map((x) => x + "시 30분"), ans: h + "시 30분" }; } },
    { g: () => { const up = Math.random() < 0.5, n = up ? R(11, 49) : R(12, 50), a = up ? n + 1 : n - 1; return { t: up ? "lv:mup2" : "lv:mdn2", big: String(n), bk: "expr", sub: up ? `${n}보다 1 큰 수는 무엇일까요?` : `${n}보다 1 작은 수는 무엇일까요?`, opts: numOpts(a, 10, 50), ans: String(a) }; } },
    { g: () => { const n = R(11, 50); return trace(String(n), "잘 듣고 들은 수를 써요", `${n}`, { big: "🎧", t: "trace:mhear2" }); }, w: 2 },
    { g: () => { let a = R(2, 9), b = R(2, 9); while (a + b <= 10) { a = R(2, 9); b = R(2, 9); } return { t: "lv:madd2", big: `${a} + ${b} = ?`, sub: "10을 넘는 덧셈! 얼마일까요?", voice: plusVoice(a, b, true), opts: numOpts(a + b, 10, 18), ans: String(a + b) }; }, w: 2 },
    { g: () => { const a = R(11, 18), b = R(a - 9, 9); return { t: "lv:msub2", big: `${a} − ${b} = ?`, sub: "받아내림 뺄셈! 얼마일까요?", voice: plusVoice(a, b, false), opts: numOpts(a - b, 1, 12), ans: String(a - b) }; }, w: 2 },
    {
      g: () => {
        const plus = Math.random() < 0.5;
        let a: number, b: number;
        if (plus) { a = R(2, 9); b = R(2, 9); while (a + b <= 10) { a = R(2, 9); b = R(2, 9); } } else { a = R(11, 18); b = R(a - 9, 9); }
        const n = plus ? a + b : a - b;
        return keypad("lv:mcalc2", "계산해서 답을 숫자로 써요", n, `${a} ${plus ? "+" : "−"} ${b} = ?`, plusVoice(a, b, plus), "expr");
      }, w: 2
    },
    {
      g: () => {
        const o = rp(OBJ), plus = Math.random() < 0.5, nm = o[1], u = o[2];
        if (plus) {
          const a = R(4, 9), b = R(3, 9);
          return { t: "lv:mstory+", big: two(o[0], a, b), bk: "html", sub: `${josa(nm, "이/가")} ${a}${u} 있어요. ${b}${u}를 더 받았어요. 모두 몇 ${u}일까요?`, opts: numOpts(a + b, 7, 18), ans: String(a + b) };
        }
        const a = R(11, 15), b = R(a - 9, 8);
        return { t: "lv:mstory-", big: countRows(o[0], a), bk: "html", sub: `${josa(nm, "이/가")} ${a}${u} 있어요. 친구에게 ${b}${u}를 주었어요. 남은 ${josa(nm, "은/는")} 몇 ${u}일까요?`, opts: numOpts(a - b, 1, 12), ans: String(a - b) };
      }, w: 2
    },
    { g: () => { const a = R(6, 9), b = R(11 - a, 9); return { t: "lv:m10p", big: `${a} + ${b} = 10 + ?`, sub: "10을 먼저 만들어요. ?에 알맞은 수는?", voice: `${a} 더하기 ${josa(String(b), "은/는")} 10 더하기 얼마일까요?`, opts: numOpts(a + b - 10, 1, 9), ans: String(a + b - 10) }; } }
  ]
];

// ═════════════ 영어 ═════════════
const lowJo = (c: string) => ("LMNR".includes(c.slice(-1).toUpperCase()) ? "을" : "를");
const lowWa = (c: string) => ("LMNR".includes(c.slice(-1).toUpperCase()) ? "과" : "와");
/** 첫소리 낱말 [글자, 낱말, 그림] */
const ABC: [string, string, string][] = [
  ["a", "apple", "🍎"], ["a", "ant", "🐜"], ["b", "ball", "⚽"], ["b", "bear", "🐻"], ["b", "banana", "🍌"], ["c", "cat", "🐱"], ["c", "car", "🚗"], ["c", "cake", "🎂"],
  ["d", "dog", "🐶"], ["d", "duck", "🦆"], ["e", "egg", "🥚"], ["e", "elephant", "🐘"], ["f", "fish", "🐟"], ["f", "frog", "🐸"], ["g", "grapes", "🍇"], ["g", "gift", "🎁"],
  ["h", "hat", "🎩"], ["h", "horse", "🐴"], ["i", "ice cream", "🍦"], ["j", "juice", "🧃"], ["k", "key", "🔑"], ["k", "kite", "🪁"], ["l", "lion", "🦁"], ["l", "lemon", "🍋"],
  ["m", "moon", "🌙"], ["m", "monkey", "🐵"], ["n", "nose", "👃"], ["o", "octopus", "🐙"], ["o", "orange", "🍊"], ["p", "pig", "🐷"], ["p", "pizza", "🍕"], ["q", "queen", "👸"],
  ["r", "rabbit", "🐰"], ["r", "rainbow", "🌈"], ["s", "sun", "☀️"], ["s", "star", "⭐"], ["t", "tree", "🌳"], ["t", "tiger", "🐯"], ["u", "umbrella", "☂️"], ["v", "violin", "🎻"],
  ["w", "whale", "🐳"], ["w", "watch", "⌚"], ["y", "yo-yo", "🪀"], ["z", "zebra", "🦓"]
];
/** 세 글자 낱말 */
const CVC: [string, string][] = [
  ["🐱", "cat"], ["🐶", "dog"], ["☀️", "sun"], ["🐷", "pig"], ["🚌", "bus"], ["🎩", "hat"], ["☕", "cup"], ["🛏️", "bed"], ["📦", "box"], ["🦊", "fox"],
  ["🥚", "egg"], ["🐝", "bee"], ["🐮", "cow"], ["🐜", "ant"], ["🦇", "bat"], ["🚗", "car"], ["🔑", "key"], ["🖊️", "pen"], ["🗺️", "map"], ["🐔", "hen"]
];
const ANI = EW.filter((x) => x[3] === "a" && x[1].length <= 8);
const ENUM = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
/** 색깔 구 [영어, 그림] */
const CPH: [string, string][] = [
  ["a red heart", "❤️"], ["a blue heart", "💙"], ["a yellow heart", "💛"], ["a green heart", "💚"], ["a purple heart", "💜"], ["a black heart", "🖤"], ["an orange heart", "🧡"],
  ["a red apple", "🍎"], ["a green apple", "🍏"], ["a red car", "🚗"], ["a blue car", "🚙"], ["a yellow star", "⭐"], ["a pink flower", "🌸"], ["a red balloon", "🎈"]
];
/** 수량 구에 쓰는 낱말 [그림, 한 개, 여러 개] */
const PL: [string, string, string][] = [["🐱", "cat", "cats"], ["🐶", "dog", "dogs"], ["🍎", "apple", "apples"], ["⭐", "star", "stars"], ["🐟", "fish", "fish"], ["🎈", "balloon", "balloons"], ["🚗", "car", "cars"], ["🐝", "bee", "bees"], ["🍌", "banana", "bananas"], ["🐸", "frog", "frogs"]];
const phraseOf = (n: number, w: [string, string, string]) => (n === 1 ? `${/^[aeiou]/.test(w[1]) ? "an" : "a"} ${w[1]}` : `${ENUM[n - 1]} ${w[2]}`);
/** 자주 쓰는 낱말 [영어, 뜻] */
const SW: [string, string][] = [["I", "나"], ["you", "너"], ["we", "우리"], ["my", "나의"], ["it", "그것"], ["he", "그 남자아이"], ["she", "그 여자아이"], ["yes", "네"], ["no", "아니요"], ["big", "큰"], ["small", "작은"], ["go", "가다"], ["stop", "멈추다"], ["see", "보다"], ["like", "좋아하다"], ["is", "~이에요"], ["and", "그리고"], ["up", "위로"], ["down", "아래로"], ["happy", "행복한"]];
/** 색깔 묻고 답하기 [그림, 색깔] */
const CQ: [string, string][] = [["🍎", "red"], ["🍌", "yellow"], ["🍇", "purple"], ["🥦", "green"], ["🍊", "orange"], ["🐸", "green"], ["🍓", "red"], ["🌽", "yellow"], ["🐷", "pink"], ["🐻", "brown"], ["⛄", "white"], ["🖤", "black"], ["💙", "blue"], ["🌸", "pink"], ["🍆", "purple"]];
const E5W = ["cat", "dog", "fish", "bird", "rabbit", "lion", "monkey", "bear", "pig", "cow", "horse", "duck", "frog", "tiger", "fox", "panda", "whale", "crab", "apple", "banana", "lemon", "orange", "peach", "car", "bus", "train", "ship", "taxi", "truck", "rocket", "star", "tree", "flower", "cloud", "house", "book", "ball", "clock", "gift", "key", "bed", "drum"];
const E5N = E5W.map((w) => EW.find((x) => x[1] === w)).filter((x): x is (typeof EW)[number] => !!x);
const an = (w: string) => (/^[aeiou]/.test(w) ? "an" : "a");

const E: LRow[][] = [
  // 1단계: 알파벳
  [
    { g: () => { const c = rp(UPS); return trace(c, `대문자 ${c}${lowJo(c)} 따라 써 봐요`, `대문자 ${c}${lowJo(c)} 따라 써 봐요`); }, w: 2 },
    { g: () => { const c = rp(LOWS); return trace(c, `소문자 ${c}${lowJo(c)} 따라 써 봐요`, `소문자 ${c}${lowJo(c)} 따라 써 봐요`); }, w: 2 },
    { g: () => { const c = rp(UPS); return trace(c + c.toLowerCase(), `대문자 ${c}${lowWa(c)} 소문자 ${c.toLowerCase()}${lowJo(c)} 이어서 써요`, `대문자 ${c}${lowWa(c)} 소문자 ${c.toLowerCase()}${lowJo(c)} 이어서 써요`, { t: "trace:pair" }); } },
    { g: () => { const ls = sh(UPS).slice(0, 3); return match("lv:ecase", "대문자와 소문자를 이어요", ls.map((c) => [c, c.toLowerCase()] as [string, string])); } },
    { g: () => { const c = rp(UPS); return { t: "lv:elisten", f: "listen", x: { say: c, lang: "en-US" }, big: "🎧", sub: "잘 듣고 들은 알파벳을 골라요", voice: c, vlang: "en-US", opts: opt(c, UPS), ans: c }; } },
    { g: () => { const c = rp(UPS); return { t: "lv:eul", big: c, bk: "word", sub: `대문자 ${c}의 소문자를 골라요`, voice: `대문자 ${c}의 소문자를 골라요`, opts: opt(c.toLowerCase(), LOWS), ans: c.toLowerCase(), en: c }; } },
    { g: () => { const c = rp(LOWS); return { t: "lv:elu", big: c, bk: "word", sub: `소문자 ${c}의 대문자를 골라요`, voice: `소문자 ${c}의 대문자를 골라요`, opts: opt(c.toUpperCase(), UPS), ans: c.toUpperCase(), en: c }; } }
  ],
  // 2단계: 첫소리 · 그림 보고 낱말 읽기
  [
    { g: () => { const w = rp(ABC.filter((x) => /^[a-z]+$/.test(x[1]))); return speak("lv:esay", "🎤 잘 듣고 영어로 따라 말해요", w[1], "en-US", { big: w[2], voice: w[1], vlang: "en-US" }); } },
    { g: () => { const w = rp(ABC); return trace(w[0], `‘${w[1]}’의 첫 글자를 써요`, `${w[1]}. 첫 글자를 써요`, { big: w[2], t: "trace:efirst" }); }, w: 2 },
    { g: () => { const w = rp(ABC); return { t: "lv:efirst", big: w[2], sub: `‘${w[1]}’의 첫 글자는 무엇일까요?`, voice: `${w[1]}. 첫 글자는 무엇일까요?`, opts: opt(w[0], [...new Set(ABC.map((x) => x[0]))]), ans: w[0], en: w[1] }; }, w: 3 },
    { g: () => { const w = rp(ABC); return { t: "lv:ehear", f: "listen", x: { say: w[1], lang: "en-US" }, big: "🎧", sub: "잘 듣고 알맞은 그림을 골라요", voice: w[1], vlang: "en-US", opts: opt(w[2], ABC.filter((x) => x[0] !== w[0]).map((x) => x[2])), ans: w[2] }; }, w: 2 },
    { g: () => { const w = rp(ABC); return { t: "lv:epw", big: w[2], sub: "그림에 맞는 영어 낱말을 골라요", voice: "그림에 맞는 영어 낱말을 골라요", opts: opt(w[1], ABC.filter((x) => x[0] !== w[0]).map((x) => x[1])), ans: w[1], en: w[1] }; }, w: 2 },
    { g: () => { const ws = pick(ABC.filter((x, i, a) => a.findIndex((y) => y[0] === x[0]) === i), 3); return match("lv:eabc", "첫 글자와 그림을 이어요", ws.map((x) => [x[0], x[2]] as [string, string])); } }
  ],
  // 3단계: 세 글자 낱말 · 색깔·동물·숫자
  [
    {
      g: () => {
        const ks = Object.keys(FAM), k = rp(ks), [w, a] = pick(FAM[k], 2), others = pick(ks.filter((x) => x !== k && x[0] !== k[0] && x[1] !== k[1]), 2);
        return { t: "lv:erhyme", big: w, bk: "word", sub: "끝소리가 같은(라임) 낱말을 골라요", voice: w, vlang: "en-US", opts: sh([a, ...others.map((o) => rp(FAM[o]))]), ans: a };
      }
    },
    { g: () => { const w = rp(CVC); return speak("lv:esayp", "🎤 그림을 영어로 말해요", w[1], "en-US", { big: w[0], voice: "이 그림을 영어로 말해 봐요" }); } },
    { g: () => { const w = rp(CVC); return trace(w[1], `그림의 영어 이름을 써요 · ${w[1]}`, `${w[1]}`, { big: w[0], t: "trace:cvc", vlang: "en-US" }); }, w: 2 },
    {
      g: () => {
        const w = rp(CVC), ch = [...w[1]];
        const extra = sh([..."abcdefghijklmnoprstuwy"].filter((c) => !ch.includes(c))).slice(0, 2);
        if (Math.random() < 0.5) return slots("lv:espell", "tiles", "그림을 보고 철자를 차례대로 놓아요", ch.map(() => null), ch, extra, { big: w[0], voice: w[1], vlang: "en-US" });
        const k = R(0, 2);
        return slots("lv:emiss", "tiles", "빈칸에 알맞은 알파벳을 놓아요", ch.map((c, i) => (i === k ? null : c)), [ch[k]], extra, { big: w[0], voice: w[1], vlang: "en-US" });
      }, w: 3
    },
    { g: () => { const c = rp(ECOL); return { t: "lv:ecol", big: swatch(c[2], 110), bk: "svg", sub: "무슨 색깔일까요? 영어로 골라요", voice: "무슨 색깔일까요? 영어로 골라요", opts: opt(c[0], ECOL.map((x) => x[0])), ans: c[0], en: c[0] }; }, w: 2 },
    { g: () => { const a = rp(ANI); return { t: "lv:eani", big: a[0], sub: "이 동물은 영어로 무엇일까요?", voice: "이 동물은 영어로 무엇일까요?", opts: opt(a[1], ANI.map((x) => x[1])), ans: a[1], en: a[1] }; }, w: 2 },
    { g: () => { const n = R(1, 10), e = rp(["🍎", "⭐", "🐥", "🎈", "🐟", "🌸"]); return { t: "lv:enum", big: countRows(e, n), bk: "html", sub: "몇 개일까요? 영어로 골라요", voice: "몇 개일까요? 영어로 골라요", opts: opt(ENUM[n - 1], ENUM), ans: ENUM[n - 1], en: ENUM[n - 1] }; }, w: 2 },
    { g: () => { const cs = pick(ECOL.filter((c) => c[0] !== "white"), 3); return match("lv:ecolm", "색깔과 영어 낱말을 이어요", cs.map((c) => [swatch(c[2], 40), c[0]] as [string, string])); } }
  ],
  // 4단계: 듣고 그림 고르기 · 짧은 구 · 자주 쓰는 낱말
  [
    { g: () => { const c = rp(CPH); return speak("lv:esayph", "🎤 잘 듣고 따라 말해요", c[0], "en-US", { big: `<span class="spic">${c[1]}</span>${sent(c[0])}`, bk: "html", voice: c[0], vlang: "en-US" }); } },
    { g: () => { const w = rp(CVC); return trace(w[1], "잘 듣고 들은 낱말을 써요", w[1], { big: "🎧", t: "trace:ehear", vlang: "en-US" }); }, w: 2 },
    { g: () => { const w = rp(EW.filter((x) => /^[a-z]+$/.test(x[1]))); return { t: "lv:elw", f: "listen", x: { say: w[1], lang: "en-US" }, big: "🎧", sub: "잘 듣고 알맞은 그림을 골라요", voice: w[1], vlang: "en-US", opts: opt(w[0], EW.filter((x) => x[0] !== w[0]).map((x) => x[0])), ans: w[0] }; }, w: 2 },
    {
      g: () => {
        const w = rp(PL), n = R(1, 5), ph = phraseOf(n, w);
        const other = rp(PL.filter((x) => x !== w));
        const m = n === 1 ? R(2, 4) : n - 1;
        const opts = [w[0].repeat(n), w[0].repeat(n === 5 ? 3 : n + 1), w[0].repeat(m), other[0].repeat(n)];
        const u = [...new Set(opts)];
        while (u.length < 3) u.push(rp(PL.filter((x) => x !== w && !u.includes(x[0].repeat(n))))[0].repeat(n));
        return { t: "lv:ephr", big: sent(ph), bk: "html", sub: `‘${ph}’에 맞는 그림을 골라요`, voice: ph, vlang: "en-US", opts: sh(u.slice(0, 4)), ans: w[0].repeat(n), en: ph };
      }, w: 2
    },
    { g: () => { const c = rp(CPH); return { t: "lv:ecph", big: sent(c[0]), bk: "html", sub: `‘${c[0]}’에 맞는 그림을 골라요`, voice: c[0], vlang: "en-US", opts: opt(c[1], CPH.map((x) => x[1])), ans: c[1], en: c[0] }; }, w: 2 },
    { g: () => { const s = rp(SW); return { t: "lv:esw", f: "listen", x: { say: s[0], lang: "en-US" }, big: "🎧", sub: "잘 듣고 들은 낱말을 골라요", voice: s[0], vlang: "en-US", opts: opt(s[0], SW.map((x) => x[0])), ans: s[0] }; }, w: 2 },
    { g: () => { const s = rp(SW); return { t: "lv:eswm", big: s[0], bk: "word", sub: `‘${s[0]}’의 뜻은 무엇일까요?`, voice: `${s[0]}. 뜻은 무엇일까요?`, opts: opt(s[1], SW.map((x) => x[1])), ans: s[1], en: s[0] }; }, w: 2 }
  ],
  // 5단계: 짧은 문장 · 묻고 답하기
  [
    { g: () => { const w = rp(E5N); const s = `I see ${an(w[1])} ${w[1]}.`; return speak("lv:esays", "🎤 문장을 영어로 읽어요", s, "en-US", { big: `<span class="spic">${w[0]}</span>${sent(s)}`, bk: "html", voice: "문장을 영어로 소리 내어 읽어 봐요" }); } },
    { g: () => { const w = rp(SW.filter((x) => /^[a-z]{2,4}$/.test(x[0]))); return trace(w[0], `‘${w[1]}’라는 뜻의 영어 낱말을 써요 · ${w[0]}`, w[0], { t: "trace:esw", vlang: "en-US" }); } },
    {
      g: () => {
        const w = rp(E5N), tpl = rp(["I see {a} {w}.", "It is {a} {w}."]);
        const mk = (x: string) => tpl.replace("{a}", an(x)).replace("{w}", x);
        const others = pick(E5N.filter((x) => x[3] !== w[3] || x[1] !== w[1]).map((x) => x[1]).filter((x) => x !== w[1]), 2);
        return { t: "lv:esp", big: w[0], sub: "그림에 맞는 문장을 골라요", voice: "그림에 맞는 문장을 골라요", opts: sh([mk(w[1]), ...others.map(mk)]), ans: mk(w[1]), long: true, en: mk(w[1]) };
      }, w: 2
    },
    { g: () => { const w = rp(E5N); const ws = ["I", "see", an(w[1]), w[1] + "."]; return slots("lv:esent", "order", "낱말 카드를 차례대로 놓아 문장을 만들어요", ws.map(() => null), ws, [], { big: w[0], wide: true, voice: `I see ${an(w[1])} ${w[1]}.`, vlang: "en-US" }); }, w: 2 },
    { g: () => { const c = rp(CQ); return { t: "lv:ecq", big: c[0], sub: "What color is it? <small>(무슨 색이에요?)</small>", voice: "What color is it?", vlang: "en-US", opts: opt(`It's ${c[1]}.`, [...new Set(CQ.map((x) => `It's ${x[1]}.`))], 3), ans: `It's ${c[1]}.`, en: `It's ${c[1]}.` }; }, w: 2 },
    { g: () => { const w = rp(PL), n = R(2, 6); const A = (k: number) => `${ENUM[k - 1][0].toUpperCase()}${ENUM[k - 1].slice(1)} ${w[2]}.`; return { t: "lv:ehow", big: countRows(w[0], n), bk: "html", sub: `How many ${w[2]}? <small>(몇 개예요?)</small>`, voice: `How many ${w[2]}?`, vlang: "en-US", opts: sh([A(n), A(n + 1), A(n > 2 ? n - 1 : n + 2)]), ans: A(n), en: A(n) }; } },
    { g: () => { const w = rp(E5N); const A = (x: string) => `It's ${an(x)} ${x}.`; return { t: "lv:ewhat", big: w[0], sub: "What is it? <small>(이것은 무엇이에요?)</small>", voice: "What is it?", vlang: "en-US", opts: sh([A(w[1]), ...pick(E5N.filter((x) => x[1] !== w[1]).map((x) => A(x[1])), 2)]), ans: A(w[1]), long: true, en: A(w[1]) }; }, w: 2 },
    { g: () => { const w = rp(E5N); const s = `I see ${an(w[1])} ${w[1]}.`; return { t: "lv:els", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "문장을 잘 듣고 알맞은 그림을 골라요", voice: s, vlang: "en-US", opts: opt(w[0], E5N.filter((x) => x[1] !== w[1]).map((x) => x[0])), ans: w[0] }; } }
  ]
];

const join = (a: LRow[][], b: LRow[][]) => a.map((rows, i) => [...rows, ...(b[i] || [])]);
export const LV: Record<LvSubj, LRow[][]> = { h: join(H, XH), m: join(M, XM), e: join(join(join(E, XE), XE2), XE3), s: S_LV, a: A_LV, c: C_LV };

/**
 * 단계 문제 하나(형식이 고루 섞이게 가중치로 골라요)
 * prog(0~1): 단계 안에서 몇 번째 문제인지. 은행 앞쪽(쉬운 문제)부터 뒤쪽(어려운 문제)으로 창을 옮겨요.
 */
/** 문제 형식으로 어림한 어려움(⭕❌·고르기 → 잇기·찾기·나누기 → 쓰기·순서·말하기) */
function hardOf(r: LRow): number {
  try {
    const q = r.g();
    if (q.x?.ox) return 1;
    if (!q.f || q.f === "mc" || q.f === "listen") return q.opts.length <= 3 ? 1.5 : 2;
    if (q.f === "match" || q.f === "findall" || q.f === "sort") return 2.5;
    return 3;
  } catch { return 2; }
}
const SORTED = new Map<string, LRow[]>();
/** 쉬운 것부터 어려운 것 순서로 줄 세운 문제 은행(처음 한 번만 계산) */
export function rowsOf(s: LvSubj, lv: number): LRow[] {
  const k = s + lv;
  let r = SORTED.get(k);
  if (!r) {
    const base = LV[s][Math.max(1, Math.min(LV_MAX, lv)) - 1];
    const d = new Map(base.map((x) => [x, hardOf(x)]));
    r = [...base].sort((a, b) => d.get(a)! - d.get(b)!);
    SORTED.set(k, r);
  }
  return r;
}
export function genLevel(s: LvSubj, lv: number, prog = -1): QOut {
  let rows = prog >= 0 ? rowsOf(s, lv) : LV[s][Math.max(1, Math.min(LV_MAX, lv)) - 1];
  if (prog >= 0 && rows.length >= 6) {
    const n = rows.length, w = Math.max(4, Math.ceil(n * 0.6)), st = Math.round(Math.min(1, Math.max(0, prog)) * (n - w));
    rows = rows.slice(st, st + w);
  }
  const q = rp(rows.flatMap((r) => Array(r.w || 1).fill(r) as LRow[])).g();
  return s === "e" ? enInst(q) : q;
}
