/** 🎨 예체능 1~5단계 수업(화가 고양이). 악기 소리는 진짜 악기 녹음, 명화는 누구나 쓸 수 있는 옛 그림이에요 */
import * as A from "../../art/artArt";
import { HOW, INS, MIXA, MOVE, linePic } from "../../quiz/lvart";
import { MASTER, masterPic } from "../../quiz/masters";
import { POSE_SAY } from "../../quiz/lvcode";
import { NOTE_COL, NOTE_KO, NOTE_MIDI, TUNES } from "../tunes";
import { josa } from "../../core/hangul";
import type { Half } from "../../art/mathArt";
import { cards, drill, now, pic, picks, practice, tag, tiles, type Lesson, type LPage } from "./kit";

const dot = (c: string) => `<i class="lzdot" style="background:${A.HEX[c]}"></i>`;
const dots = (L: string[], at: number, n = 3) => `<div class="lzg n${n}">${L.map((c, i) => `<button data-g="t:${i}" class="${at === i ? "on" : ""}">${dot(c)}<b>${c}</b></button>`).join("")}</div>`;
const CT: [string, string][] = [["빨강", "🍎 사과와 딸기처럼 새콤한 빨강!"], ["노랑", "🐥 병아리와 바나나처럼 밝은 노랑!"], ["초록", "🌿 풀잎과 나무처럼 싱그러운 초록!"], ["파랑", "🐳 바다와 하늘처럼 시원한 파랑!"], ["보라", "🍇 포도와 보석처럼 신비한 보라!"], ["분홍", "🌸 벚꽃과 아기 돼지처럼 포근한 분홍!"]];
const CE = [["🍎", "🍓"], ["🐥", "🍌"], ["🌿", "art/items/it-tree.webp"], ["🌊", "🐳"], ["🍇", "art/quest/cave/cry-purple.webp"], ["🌸", "🐷"]];
const pen = 'stroke="#5b4334" stroke-width="4" stroke-linejoin="round"';
/** 뾰족뾰족 산꼭대기 */
const PEAK = `<svg viewBox="0 0 170 110" width="170" height="110" aria-hidden="true"><path d="M6 102L46 36L74 80L108 18L164 102z" fill="#9ccf8c" ${pen}/><path d="M46 36l-12 20 12-5 11 8zM108 18l-18 32 12-5 8 8 9-8 12 4z" fill="#fff" ${pen}/></svg>`;
/** 동그라미 · 세모 · 네모로만 만든 그림 */
const sh = (g: string) => `<svg viewBox="0 0 110 100" width="104" height="94" aria-hidden="true">${g}</svg>`;
const SHAPES = [
  sh(`<circle cx="55" cy="66" r="29" fill="#fff" ${pen}/><circle cx="55" cy="24" r="19" fill="#fff" ${pen}/><circle cx="48" cy="21" r="2.6"/><circle cx="62" cy="21" r="2.6"/><path d="M48 30q7 6 14 0" fill="none" stroke="#5b4334" stroke-width="3" stroke-linecap="round"/>`),
  sh(`<path d="M12 18h86L55 94z" fill="#ffd45c" ${pen}/><circle cx="38" cy="34" r="7" fill="#f0604d"/><circle cx="68" cy="36" r="7" fill="#f0604d"/><circle cx="54" cy="60" r="7" fill="#f0604d"/>`),
  sh(`<rect x="24" y="44" width="62" height="50" fill="#ffe2b0" ${pen}/><path d="M12 46L55 8l43 38z" fill="#ff8d7a" ${pen}/>`),
  sh(`<path d="M32 42h46L55 96z" fill="#e8b071" ${pen}/><circle cx="55" cy="28" r="23" fill="#ffb3cf" ${pen}/>`)
];
/** 계단을 오르는 랑이 */
const STAIR = `<svg viewBox="0 0 150 110" width="150" height="110" aria-hidden="true"><path d="M8 102V82H42V60H76V38H110V16H142V102z" fill="#ffd9a0" stroke="#8a5a2b" stroke-width="4" stroke-linejoin="round"/><path d="M8 102V82H42V60H76V38H110V16H142" fill="none" stroke="#ec6aa3" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><image href="art/quest/museum/tiger.webp" x="44" y="16" width="34" height="43"/></svg>`;
const LN: [string, string, string][] = [["지그재그", PEAK, "뾰족뾰족! 산꼭대기를 닮았어요."], ["물결", "🌊", "구불구불! 바다의 파도를 닮았어요."], ["계단", STAIR, "꺾고 또 꺾고! 계단을 닮았어요."]];
const HOUSE = A.DRAW_STEPS.find((x) => x.name === "집")!, CAT = A.DRAW_STEPS.find((x) => x.name === "고양이")!;
const a1: Lesson = {
  hello: "야옹! 나는 화가 고양이예요. 알록달록 색의 나라로 가요!", done: "색과 선을 다 배웠어요! 꼬마 화가가 되어 퀴즈로 가요!",
  pages: [
    { k: "col", icon: "🌈", name: "색깔 친구들", lines: ["세상은 색으로 가득해요.", "빨강, 노랑, 초록, 파랑! 어떤 색을 가장 좋아해요?"], ask: "물감을 톡 눌러 봐요!", fig: (s) => (s.t >= 0 ? `<div class="lzmany">${CE[s.t].map((e) => pic(e)).join("")}</div>` : "") + dots(CT.map((c) => c[0]), s.t), taps: CT.map((c) => c[1].replace(/^\S+ /, "")) },
    { k: "warm", icon: "🔥", name: "따뜻한 색, 시원한 색", lines: ["색에는 느낌이 있어요.", "빨강, 주황, 노랑은 불처럼 따뜻해요.", "파랑과 하늘색은 물처럼 시원해요."], ask: "불과 물을 눌러 봐요!",
      fig: (s) => { const k = now(s, [2, 0, 1, 2]), g = (L: string[], on: boolean) => `<div class="${on ? "" : "dim"}">${L.map(dot).join("")}</div>`; return `<div class="lzvs dish">${g(["빨강", "주황", "노랑"], k !== 1)}${g(["파랑", "하늘색", "초록"], k !== 0)}</div>` + cards([["🔥", "따뜻한 색"], ["🌊", "시원한 색"]], s, { n: 2, hot: s.on === 1 ? [0] : s.on === 2 ? [1] : [] }); }, taps: ["빨강, 주황, 노랑! 불이나 해처럼 따뜻한 느낌이에요.", "파랑, 하늘색, 초록! 바다나 숲처럼 시원한 느낌이에요."] },
    { k: "deep", icon: "💧", name: "연하게, 진하게", lines: ["물을 많이 섞으면 색이 연해져요.", "물감을 많이 쓰면 색이 진해져요."], ask: "물의 양을 바꿔 봐요!", fig: (s) => { const k = now(s, [0, 2]); return `<div class="lzbig"><i class="lzdot xl" style="background:${["#cfe0ff", "#86b1ff", "#2f6fe8"][k]}"></i></div>` + picks("t", ["물 많이", "물 보통", "물 조금"], s.t, "q3"); }, taps: ["물을 많이! 아주 연한 하늘빛이 되었어요.", "물을 알맞게! 맑은 파랑이에요.", "물을 조금! 진한 파랑이에요."] },
    { k: "line", icon: "〰️", name: "선이 춤을 춰요", lines: ["그림은 선으로 시작해요.", "뾰족한 선, 구불구불한 선, 꺾인 선!"], ask: "선을 누르고 손가락으로 허공에 그려 봐요!", fig: (s) => cards(LN.map((x) => [linePic(x[0]), ""] as const), s) + (s.t >= 0 ? pic(LN[s.t][1], "l") : ""), taps: LN.map((x) => x[2]) },
    { k: "step", icon: "🐱", name: "쉬운 모양부터 그리기", lines: ["어려운 그림도 쉬운 모양부터 그리면 돼요.", "나를 그려 볼까요? 동그란 얼굴부터!", "하나씩 더하면, 짜잔! 고양이 완성!"], ask: "번호를 눌러 집도 그려 봐요!", fig: (s) => { const d = s.t < 0 ? CAT : HOUSE, k = s.t >= 0 ? s.t : Math.min(d.s.length - 1, s.on ? s.on : 0); return `<div class="lzbig svg">${A.lineCard(d.s[Math.min(k, d.s.length - 1)], "#5c7cfa")}</div>` + picks("t", ["①", "②", "③"], s.t); }, taps: ["먼저 커다란 네모를 그려요.", "그 위에 세모 지붕을 얹어요.", "문을 그리면 집 완성!"] },
    drill("pt", "🖍️", "보기와 똑같이 칠하기", practice("a", 1, "b1cpaint")),
    drill("tr", "✏️", "선 따라 그리기", practice("a", 1, "b1ctline")),
    drill("sh", "⭕", "모양 따라 그리기", practice("a", 1, "b1ctshape"))
  ]
};

const IK = ["piano", "drum", "guitar", "violin", "trumpet", "xylo", "triangle", "tambourine", "castanets"];
const isnd = (k: string) => (["drum", "triangle", "tambourine", "castanets"].includes(k) ? `hits:0.45:${{ drum: "kung", triangle: "ching", tambourine: "tam", castanets: "ttak" }[k]},${{ drum: "kung", triangle: "ching", tambourine: "tam", castanets: "ttak" }[k]}` : k);
const a2: Lesson = {
  hello: "귀를 쫑긋 세워요! 오늘은 소리로 그림을 그리는 음악 시간이에요.", done: "음악 귀가 활짝 열렸어요! 퀴즈 음악회로 가요!",
  pages: [
    { k: "ins", icon: "🎻", name: "악기 소리 만나기", lines: ["악기마다 목소리가 달라요.", "모두 진짜 악기 소리예요. 눈을 감고 들어도 좋아요!"], ask: "악기를 눌러 소리를 들어 봐요!", fig: (s) => cards(IK.map((k) => [INS[k][0], INS[k][1]] as const), s, { cls: "sm" }), taps: IK.map((k) => ({ t: `${INS[k][1]}!`, s: isnd(k) })) },
    { k: "how", icon: "🥁", name: "두드리고, 불고, 튕기고", lines: ["악기는 저마다 연주하는 방법이 달라요.", "북은 두드리고, 나팔은 불고, 기타는 튕겨요."], ask: "악기를 누르고 연주하는 흉내를 내 봐요!", fig: (s) => (s.t >= 0 ? tag(HOW[s.t][1]) : "") + cards(HOW.slice(0, 6).map(([k]) => [INS[k][0], INS[k][1]] as const), s), taps: HOW.slice(0, 6).map(([k, h]) => `${josa(INS[k][1], "은/는")} ${h}.`) },
    { k: "high", icon: "🐦", name: "높은 소리, 낮은 소리", lines: ["소리에도 키가 있어요.", { t: "코끼리처럼 낮은 소리!", s: "note:piano:48" }, { t: "새처럼 높은 소리!", s: "note:piano:84" }], ask: "계단을 밟으며 도레미를 들어 봐요!", fig: (s) => (s.t < 0 && s.on < 3 && s.on > 0 ? pic(s.on === 1 ? "🐘" : "🐦", "l") : "") + `<div class="lzpipe">${NOTE_KO.map((n, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}" style="--h:${i};background:${NOTE_COL[i]}">${n}</button>`).join("")}</div>`, taps: NOTE_MIDI.map((m) => ({ t: "", s: `note:xylo:${m}` })) },
    { k: "fast", icon: "🐇", name: "빠르게, 느리게", lines: ["같은 노래도 빠르기를 바꾸면 느낌이 달라져요."], ask: "토끼와 거북이를 눌러 견주어 봐요!", fig: (s) => cards([["🐇", "빠르게"], ["🐢", "느리게"]], s, { n: 2 }), taps: [{ t: "토끼처럼 빠르게! 신이 나요.", s: "seq:piano:0.2:60,60,67,67,69,69,67:2" }, { t: "거북이처럼 느리게! 졸음이 와요.", s: "seq:piano:0.6:60,60,67,67,69,69,67:2" }] },
    { k: "long", icon: "📏", name: "길게, 짧게", lines: ["소리에는 길이도 있어요.", "분홍 막대는 길게, 파랑 막대는 짧게 소리 내요."], ask: "리듬을 누르고 손뼉으로 따라 쳐 봐요!", fig: (s) => `<div class="lzcol">${[[2, 1, 1], [1, 1, 2], [2, 2]].map((b, i) => `<button data-g="t:${i}" class="lzbeat ${s.t === i ? "on" : ""}">${A.beatBar(b, 4)}</button>`).join("")}</div>`, taps: [{ t: "길게, 짧게, 짧게!", s: "rhy:LSS" }, { t: "짧게, 짧게, 길게!", s: "rhy:SSL" }, { t: "길게, 길게!", s: "rhy:LL" }] },
    { k: "song", icon: "🎶", name: "가락 듣고 라라라", lines: ["노래의 높고 낮은 흐름을 가락이라고 해요."], ask: "아는 노래가 있나요? 듣고 라라라 불러 봐요!", fig: (s) => cards(["star", "plane", "fly", "bell"].map((k) => [TUNES[k].e, TUNES[k].name] as const), s, { n: 2 }), taps: ["star", "plane", "fly", "bell"].map((k) => ({ t: `${TUNES[k].name}!`, s: `mel:${k}:piano` })) },
    drill("bt", "🥁", "쿵 짝 북 치기", practice("a", 2, "b2mbeat")),
    drill("xy", "🎵", "실로폰 연주하기", practice("a", 2, "b2mxylo"))
  ]
};

const OR = Object.keys(A.ORIG);
const TL: [string, string, string][] = [["🖌️", "붓", "붓은 물감을 묻혀 칠해요. 다 쓰면 물에 씻어요."], ["✂️", "가위", "가위는 종이를 오려요. 천천히, 조심조심!"], ["🧽", "스펀지", "스펀지는 물감을 톡톡 찍어요."], ["🖍️", "크레파스", "크레파스는 쓱쓱 문질러 진하게 칠해요."]];
const a3: Lesson = {
  hello: "뚝딱뚝딱! 오늘은 손으로 만드는 미술 시간이에요.", done: "마법의 손이 되었어요! 퀴즈로 솜씨를 보여 줘요!",
  pages: [
    { k: "mix", icon: "🧪", name: "색 섞기 마법", lines: ["두 물감을 섞으면 새 색이 태어나요.", "노랑과 파랑을 섞으면? 초록!"], ask: "단지를 눌러 섞어 봐요!", fig: (s) => { const m = MIXA[now(s, [1, 1])], on = s.t >= 0 || s.on > 0; return `<div class="lzmix"><i style="background:${A.HEX[m[0]]}"></i><em>+</em><i style="background:${A.HEX[m[1]]}"></i><em>=</em><i class="${on ? "pop" : ""}" style="background:${on ? A.HEX[m[2]] : "#fff"}">${on ? "" : "?"}</i></div>` + cards(MIXA.map((x) => ["", `${x[0]} + ${x[1]}`] as const), s, { n: 2, cls: "sm" }); }, taps: MIXA.map((x) => `${josa(x[0], "과/와")} ${josa(x[1], "을/를")} 섞으면, ${x[2]}!`) },
    ...OR.slice(0, 1).map((o): LPage => ({ k: "ori", icon: "📄", name: "종이접기 비법", lines: ["네모난 종이가 멋진 작품으로 변해요!", "비법은 하나! 차례대로, 모서리를 딱 맞추기."], ask: "번호를 눌러 종이비행기를 접어 봐요!", init: { a: Object.keys(A.ORIG).indexOf("종이비행기") }, fig: (s) => { const k = OR[Math.max(0, s.a)] || o, n = A.ORIG[k].s.length; return `<div class="lzbig svg">${A.origPic(k, s.t >= 0 ? Math.min(s.t, n - 1) : n - 1)}</div>` + picks("t", Array.from({ length: n }, (_, i) => "①②③④⑤"[i]), s.t); }, taps: ["먼저 종이를 길게 놓아요.", "위쪽 두 모서리를 가운데로 접어요.", "양쪽을 한 번 더 접어 뾰족하게!", "날개를 펼치면 완성! 이제 날려 봐요. 슝!"].slice(0, A.ORIG["종이비행기"].s.length) })),
    { k: "tool", icon: "🖌️", name: "미술 도구 친구들", lines: ["미술 도구는 하는 일이 모두 달라요."], ask: "도구를 눌러 봐요!", fig: (s) => cards(TL.map((x) => [x[0], x[1]] as const), s, { n: 2 }), taps: TL.map((x) => x[2]) },
    { k: "cut", icon: "✂️", name: "반만 오려도 하나가 돼요", lines: ["종이를 반으로 접고, 반쪽만 그려서 오려요.", "펼치면? 짜잔! 양쪽이 똑같은 모양이 나와요."], ask: "모양을 골라 펼쳐 봐요!", fig: (s) => { const H: Half[] = ["하트", "나비", "나무"], h = H[now(s, [0, 0])]; return `<div class="lzbig svg">${s.t >= 0 || s.on > 0 ? A.cutOpen(h) : A.cutOpen(h, true)}</div>` + picks("t", H, s.t); }, taps: ["반쪽 하트를 오려서 펼치면, 하트!", "반쪽 나비를 오려서 펼치면, 나비!", "반쪽 나무를 오려서 펼치면, 나무!"] },
    { k: "shape", icon: "🔺", name: "모양으로 그림 만들기", lines: ["동그라미, 세모, 네모만 있으면 무엇이든 만들 수 있어요."], ask: "그림 속 모양을 찾아봐요!", fig: (s) => cards([[SHAPES[0], "눈사람"], [SHAPES[1], "피자 조각"], [SHAPES[2], "집"], [SHAPES[3], "아이스크림"]], s, { n: 2 }), taps: ["눈사람은 큰 동그라미와 작은 동그라미!", "피자 조각은 세모!", "집은 네모 위에 세모!", "아이스크림은 세모 위에 동그라미!"] },
    drill("mp", "🎈", "섞은 색으로 칠하기", practice("a", 3, "b3cmixp")),
    drill("or", "📄", "접는 차례 맞추기", practice("a", 3, "b3torig"))
  ]
};

const PZ = Object.keys(POSE_SAY), FC: [A.Face, string, string][] = [["웃음", "기뻐요", "선물을 받으면 기뻐요. 입꼬리가 올라가요!"], ["슬픔", "슬퍼요", "풍선이 날아가면 슬퍼요. 눈썹이 축 처져요."], ["화남", "화나요", "탑이 무너지면 화가 나요. 눈썹이 뾰족해져요!"], ["놀람", "놀랐어요", "깜짝 놀라면 눈과 입이 동그래져요!"], ["졸림", "졸려요", "졸리면 눈이 스르르 감겨요."], ["무서움", "무서워요", "방이 깜깜하면 무서워요. 몸이 오들오들 떨려요."]];
const DA = ["만세", "손뼉 치기", "허리에 손"];
const a4: Lesson = {
  hello: "자, 일어나 볼까요? 오늘은 온몸으로 표현하는 시간이에요!", done: "몸도 마음도 반짝반짝! 퀴즈 무대로 나가 볼까요?",
  pages: [
    { k: "pose", icon: "🙆", name: "동작 따라 하기", lines: ["팔과 다리로 여러 모양을 만들 수 있어요."], ask: "그림을 누르고 똑같이 해 봐요!", fig: (s) => cards(PZ.map((p, i) => [A.posePic(p, i % 5), p] as const), s, { cls: "sm" }), taps: PZ.map((p) => `${p}! ${POSE_SAY[p]}.`) },
    { k: "face", icon: "😊", name: "얼굴로 말해요", lines: ["말하지 않아도 얼굴을 보면 마음을 알 수 있어요.", "눈썹과 입을 잘 살펴봐요!"], ask: "얼굴을 누르고 거울처럼 따라 해 봐요!", fig: (s) => cards(FC.map((f) => [A.facePic(f[0]), f[1]] as const), s, { cls: "sm" }), taps: FC.map((f) => f[2]) },
    { k: "bal", icon: "🦩", name: "흔들흔들 균형 잡기", lines: ["한 발로 서면 몸이 흔들흔들해요.", "두 팔을 옆으로 벌리면 덜 흔들려요!", "발레를 하는 Pu언니처럼 멋지게 서 볼까요?"], ask: "숫자를 누르고 그동안 한 발로 서 봐요!", fig: (s) => `<div class="lzrow">${pic("art/chars/ch-pu-ballet.webp", "l")}<span class="lzsvg l">${A.posePic(s.on === 0 && s.t < 0 ? "한 발로 서기" : "비행기 자세", 1)}</span></div>` + picks("t", ["셋까지", "다섯까지"], s.t), taps: [["시작!", "하나, 둘, 셋!", "우아, 잘 버텼어요!"], ["시작!", "하나, 둘, 셋, 넷, 다섯!", "우아, 정말 대단해요!"]] },
    { k: "ani", icon: "🐧", name: "동물처럼 움직이기", lines: ["동물 흉내를 내면 몸이 신나요!"], ask: "동물을 누르고 흉내 내 봐요!", fig: (s) => cards(MOVE.slice(0, 6).map((m) => [m[0], m[1]] as const), s), taps: MOVE.slice(0, 6).map((m) => `${josa(m[1], "은/는")} ${m[2]}.`) },
    { k: "dance", icon: "💃", name: "율동은 차례 외우기", lines: ["동작을 이으면 율동이 돼요.", "만세, 손뼉 치기, 허리에 손! 이 차례를 되풀이해요."], ask: "하나씩 누르며 이어서 춰 봐요!", fig: (s) => cards(DA.map((p, i) => [A.posePic(p, i), `${i + 1}. ${p}`] as const), s, { cls: "sm", hot: s.on > 0 ? [0, 1, 2] : [] }), taps: DA.map((p, i) => ({ t: `${["첫째", "둘째", "셋째"][i]}, ${p}!`, s: "hits:0.35:kung,jjak" })) },
    drill("do", "🤸", "그림 보고 따라 하기", practice("a", 4, "b4gdo")),
    drill("fa", "🔗", "표정과 마음 잇기", practice("a", 4, "b4gfacem"))
  ]
};

const MS = ["starry", "wave", "lily", "mond"].map((k) => MASTER.find((m) => m.k === k)!), MT = ["밤하늘의 별빛이 강물에 비쳐 반짝여요. 고흐 아저씨가 그렸어요.", "산보다 커다란 파도가 철썩! 호쿠사이 할아버지가 그렸어요.", "연못 위에 꽃이 둥둥 떠 있어요. 모네 할아버지가 그렸어요.", "네모와 색만으로도 멋진 그림이 돼요. 몬드리안 아저씨가 그렸어요."];
const MO: [string, string, string, string][] = [["sleep", "잠드는 아기", "mel:sleep:piano:1.25:0.7", "느리고 부드러운 음악은 자장가 같아요."], ["race", "달리는 친구들", "mel:joy:trumpet:0.62", "빠르고 힘찬 음악은 달리기 같아요."]];
const a5: Lesson = {
  hello: "여기는 고양이 미술관이에요. 작품을 보러 어서 들어와요!", done: "이제 꼬마 예술가예요! 마지막 퀴즈로 가 볼까요?",
  pages: [
    { k: "art", icon: "🖼️", name: "명화 산책", lines: ["오래오래 사랑받는 그림을 명화라고 해요.", "무엇이 보이나요? 어떤 느낌이 드나요?"], ask: "그림을 눌러 이야기를 들어 봐요!", fig: (s) => (s.t >= 0 ? `<div class="lzframe">${masterPic(MS[s.t])}</div>` : "") + cards(MS.map((m) => [masterPic(m, true), ""] as const), s, { n: s.t >= 0 ? 4 : 2, cls: "pics" }), taps: MT },
    { k: "title", icon: "🏷️", name: "제목을 지어요", lines: ["그림에는 이름표가 있어요. 바로 제목이에요!", "그림에서 가장 눈에 띄는 것을 넣으면 좋아요."], ask: "이 그림에 어울리는 제목은 무엇일까요?", fig: (s) => `<div class="lzframe">${masterPic(MASTER.find((m) => m.k === "apple")!)}</div>` + picks("t", ["사과 바구니", "바닷가"], s.t), taps: ["맞아요! 사과가 가득하니까 사과 바구니예요.", "바다는 안 보여요. 무엇이 가장 많은지 다시 볼까요?"] },
    { k: "rule", icon: "🥁", name: "리듬의 규칙", lines: ["리듬도 되풀이되는 묶음이 있어요.", { t: "쿵 짝짝, 쿵 짝짝!", s: "hits:0.35:kung,jjak,jjak,kung,jjak,jjak" }], ask: "장단을 눌러 무릎과 손뼉으로 쳐 봐요!", fig: (s) => (s.t === 1 ? tiles("쿵", "쿵", "짝") : s.t === 2 ? tiles("쿵", "짝") : tiles("쿵", "짝", "짝")) + picks("t", ["쿵 짝짝", "쿵쿵 짝", "쿵 짝"], s.t, "q3"), taps: [{ t: "쿵 짝짝!", s: "hits:0.35:kung,jjak,jjak,kung,jjak,jjak" }, { t: "쿵쿵 짝!", s: "hits:0.35:kung,kung,jjak,kung,kung,jjak" }, { t: "쿵 짝!", s: "hits:0.4:kung,jjak,kung,jjak,kung,jjak" }] },
    { k: "mood", icon: "📖", name: "음악으로 만든 그림책", lines: ["음악을 들으면 머릿속에 그림이 떠올라요."], ask: "음악을 듣고 장면을 떠올려 봐요!", fig: (s) => cards(MO.map((m) => [A.moodPic(m[0]), m[1]] as const), s, { n: 2, cls: "wide" }), taps: MO.map((m) => ({ t: m[3], s: m[2] })) },
    { k: "show", icon: "🎤", name: "내 작품 소개하기", lines: ["작품을 만들면 친구들에게 소개해요.", "제목, 재료, 그리고 내 마음! 세 가지만 말하면 돼요."], ask: "하나씩 듣고, 내 작품도 소개해 봐요!", fig: (s) => cards([["🏷️", "제목"], ["🍂", "재료"], ["💖", "내 마음"]], s, { hot: s.on > 0 ? [0, 1, 2] : [] }), taps: ["제목은, 가을 사자예요.", "나뭇잎을 붙여서 만들었어요.", "사자의 갈기가 바람에 날리는 것 같아서 좋아요!"] },
    drill("mt", "🔗", "그림과 제목 잇기", practice("a", 5, "b5cartm")),
    drill("fr", "🎼", "나만의 리듬 만들기", practice("a", 5, "b5mfree"))
  ]
};
export const AR = { a1, a2, a3, a4, a5 };
