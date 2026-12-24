/**
 * 20단계: 과학 · 예체능 · 코딩 1~5단계(누리과정 자연탐구·예술경험 + 언플러그드 코딩)
 * 과학: 1 몸과 감각·동물 → 2 계절과 날씨 → 3 동식물 한살이 → 4 물의 상태·뜨고 가라앉기 → 5 자석·빛·그림자
 * 예체능: 1 색·악기 → 2 색 섞기·리듬 → 3 악기 소리·음 → 4 모양으로 그림 만들기·도구 → 5 운동·몸 표현
 * 코딩: 1 화살표·순서 → 2 명령대로 길 찾기 → 3 반복 블록 → 4 만약 ~이면 → 5 디버깅·종합
 */
import { R, rp, sh } from "../core/util";
import { josa, jo, topic } from "../core/hangul";
import { swatch, mix, countRows, INSTR } from "../art/quizArt";
import { crowd, qpic, scene, SHAPE_PICS, rhythmCard, INK, type Item } from "../art/scene";
import { lab, match, slots, sort, findall, keypad, sortCats } from "./interactive";
import { HABIT, BIRTH, PLANT, SEASON, FLOAT, MAG, LIGHT, LIVE, GROW, FOOD as SFOOD, HOME, SENSE, WEATHER, TEMPDAY, apartRows } from "./science";
import { INSTRS, PLAY, KCOL, NOTES, TEMPC, COLCAT, SAFE, SPN } from "./arts";
import { ANIM } from "./hangul";
import { bank, classify, nums, o4, type BankRow } from "./common";
import { type LRow, pick, opt, ox } from "./lvkit";
import type { QOut } from "./types";

const L = (x: readonly [string, string]) => lab(x[0], x[1]);
const OXB = (t: string, B: [string, boolean, string][]) => () => { const b = rp(B); return ox(t, b[0], b[1], b[2]); };
const bk = (t: string, B: readonly BankRow[]) => () => ({ ...bank(B), long: true, t });
const growLab = (x: string) => { const [e, ...w] = x.split(" "); return lab(e, w.join(" ")); };

// ═════════════ 과학 ═════════════
const SENSE_Q: [string, string, string][] = [["소리를 들어요", "👂", "귀"], ["냄새를 맡아요", "👃", "코"], ["맛을 봐요", "👅", "혀"], ["색깔과 모양을 봐요", "👀", "눈"], ["말랑한지 만져 봐요", "✋", "손"]];
const S1_OX: [string, boolean, string][] = [
  ["물고기는 물속에서 살아요.", true, "🐟"], ["새는 날개가 있어요.", true, "🐦"], ["코끼리는 코가 길어요.", true, "🐘"], ["혀로 맛을 봐요.", true, "👅"], ["귀로 소리를 들어요.", true, "👂"],
  ["토끼는 알을 낳아요.", false, "🐰"], ["개구리는 하늘을 날아요.", false, "🐸"], ["눈으로 냄새를 맡아요.", false, "👀"], ["뱀은 다리가 네 개예요.", false, "🐍"], ["거북이는 아주 빨리 달려요.", false, "🐢"],
  ["코로 냄새를 맡아요.", true, "👃"], ["기린은 목이 길어요.", true, "🦒"], ["오리는 물에서 헤엄칠 수 있어요.", true, "🦆"], ["박쥐는 날개가 있어요.", true, "🦇"], ["고래는 땅 위에서 걸어 다녀요.", false, "🐳"], ["물고기는 하늘을 날아요.", false, "🐟"], ["귀로 맛을 봐요.", false, "👂"], ["사자는 물속에서만 살아요.", false, "🦁"], ["달팽이는 아주 빨리 달려요.", false, "🐌"]
];
const S2_OX: [string, boolean, string][] = [
  ["여름에는 날씨가 더워요.", true, "☀️"], ["겨울에는 눈이 내려요.", true, "❄️"], ["봄에는 꽃이 피어요.", true, "🌸"], ["가을에는 나뭇잎이 알록달록 물들어요.", true, "🍁"], ["비 오는 날에는 우산을 써요.", true, "☂️"],
  ["겨울에는 수영복을 입고 바다에 가요.", false, "🩱"], ["여름에는 두꺼운 외투를 입어요.", false, "🧥"], ["가을 다음은 봄이에요.", false, "🍂"], ["눈사람은 여름에 만들어요.", false, "⛄"], ["해가 쨍쨍하면 장화를 꼭 신어요.", false, "👢"],
  ["여름에는 시원한 수박을 먹어요.", true, "🍉"], ["겨울에는 장갑과 목도리를 해요.", true, "🧤"], ["가을에는 도토리와 밤이 열려요.", true, "🌰"], ["봄 다음은 여름이에요.", true, "🌱"], ["천둥이 치면 번개가 번쩍해요.", true, "⛈️"], ["겨울에는 나무에 꽃이 가득 피어요.", false, "🌸"], ["봄에는 눈이 펑펑 쏟아져요.", false, "🌷"], ["비가 오면 해가 쨍쨍해요.", false, "🌧️"], ["가을에는 얼음 위에서 썰매를 타요.", false, "🛷"], ["여름 다음은 겨울이에요.", false, "☀️"]
];
const S3_OX: [string, boolean, string][] = [
  ["올챙이가 자라면 개구리가 돼요.", true, "🐸"], ["병아리가 자라면 닭이 돼요.", true, "🐔"], ["씨앗을 심으면 싹이 나요.", true, "🌱"], ["식물이 자라려면 물과 햇빛이 필요해요.", true, "🌻"], ["애벌레가 자라면 나비가 돼요.", true, "🦋"],
  ["애벌레가 자라면 새가 돼요.", false, "🐛"], ["강아지는 알에서 태어나요.", false, "🐶"], ["꽃은 물을 주지 않아도 쑥쑥 자라요.", false, "🍂"], ["닭이 자라면 병아리가 돼요.", false, "🐣"], ["씨앗은 하늘에서 자라요.", false, "☁️"],
  ["새는 알을 낳아요.", true, "🐦"], ["강아지는 엄마 배 속에서 태어나요.", true, "🐶"], ["사과 속에는 씨가 있어요.", true, "🍎"], ["꽃이 지면 열매가 생겨요.", true, "🌸"], ["송아지가 자라면 소가 돼요.", true, "🐮"], ["올챙이가 자라면 물고기가 돼요.", false, "🐟"], ["고양이는 알에서 태어나요.", false, "🐱"], ["나무는 하루 만에 다 자라요.", false, "🌳"], ["병아리는 나무에서 열려요.", false, "🐥"], ["식물은 깜깜한 곳에서 더 잘 자라요.", false, "🌙"]
];
const S4_OX: [string, boolean, string][] = [
  ["얼음이 녹으면 물이 돼요.", true, "🧊"], ["물을 얼리면 얼음이 돼요.", true, "❄️"], ["물을 끓이면 김이 나요.", true, "♨️"], ["나뭇잎은 물에 둥둥 떠요.", true, "🍃"], ["쇠못은 물에 가라앉아요.", true, "🔩"],
  ["돌멩이는 물에 둥둥 떠요.", false, "🌊"], ["얼음은 뜨거운 곳에서 더 단단해져요.", false, "🧊"], ["고무 오리는 물에 가라앉아요.", false, "🦆"], ["젖은 빨래는 햇볕에 두어도 안 말라요.", false, "👕"],
  ["눈사람은 따뜻해지면 녹아요.", true, "⛄"], ["물은 담는 그릇에 따라 모양이 달라져요.", true, "🥛"], ["풍선은 물에 둥둥 떠요.", true, "🎈"], ["열쇠는 물에 가라앉아요.", true, "🔑"], ["물이 얼면 단단해져요.", true, "🧊"], ["종이배는 물에 바로 가라앉아요.", false, "⛵"], ["얼음은 뜨거운 물에 넣어도 안 녹아요.", false, "🧊"], ["닻은 물에 둥둥 떠요.", false, "⚓"], ["김은 아래로 내려가요.", false, "♨️"], ["물은 손으로 꽉 잡을 수 있어요.", false, "💧"]
];
const S5_OX: [string, boolean, string][] = [
  ["자석은 쇠로 된 클립을 끌어당겨요.", true, "📎"], ["빛을 가리면 그림자가 생겨요.", true, "🔦"], ["해는 스스로 빛을 내요.", true, "☀️"], ["돋보기로 보면 작은 것이 크게 보여요.", true, "🔍"],
  ["자석은 종이를 끌어당겨요.", false, "📄"], ["자석은 나무 연필을 끌어당겨요.", false, "✏️"], ["깜깜한 방에서도 그림자가 잘 보여요.", false, "🔦"], 
  ["자석은 쇠숟가락을 끌어당겨요.", true, "🥄"], ["거울에 내 모습이 비쳐요.", true, "✨"], ["밤에는 손전등으로 길을 밝혀요.", true, "🔦"], ["자석은 고무지우개를 끌어당겨요.", false, "🧽"], ["자석은 유리컵을 끌어당겨요.", false, "🥛"], ["그림자는 무지개 색이에요.", false, "🌈"], ["돋보기로 보면 큰 것이 작게 보여요.", false, "🔍"], 
];
const WATER_B: BankRow[] = [
  ["얼음을 따뜻한 곳에 두면 어떻게 될까요?", "녹아서 물이 돼요", "돌이 돼요", "더 커져요", "🧊"], ["물을 냉동실에 넣으면 무엇이 될까요?", "얼음", "모래", "구름", "❄️"],
  ["물을 끓이면 위로 올라가는 것은?", "김(수증기)", "얼음", "모래", "♨️"], ["젖은 빨래를 햇볕에 말리면 물은 어디로 갈까요?", "공기 중으로 날아가요", "옷 속에 그대로 있어요", "얼음이 돼요", "👕"],
  ["눈사람이 녹으면 무엇이 될까요?", "물", "모래", "나무", "⛄"], ["물을 컵에 담으면 물은 어떤 모양이 될까요?", "컵 모양", "별 모양", "세모 모양", "🥛"],
  ["비가 그친 뒤 웅덩이 물이 사라졌어요. 왜 그럴까요?", "햇볕에 말랐어요", "얼음이 됐어요", "땅이 먹었어요", "☀️"], ["추운 겨울 연못 물은 어떻게 될까요?", "꽁꽁 얼어요", "끓어요", "사라져요", "🧊"], ["주전자 물을 끓이면 뚜껑 위로 나오는 것은?", "김(수증기)", "모래", "얼음", "♨️"], ["얼음을 빨리 녹이려면 어디에 둘까요?", "햇볕이 드는 곳", "냉동실", "얼음 상자", "🌞"], ["물에 넣으면 둥둥 뜨는 것은?", "나뭇잎", "돌멩이", "쇠못", "🍃"], ["물에 넣으면 가라앉는 것은?", "돌멩이", "종이배", "고무 오리", "💧"]
];
const SHADOW_B: BankRow[] = [
  ["그림자는 언제 생길까요?", "빛을 가릴 때", "비가 올 때", "바람이 불 때", "🔦"], 
  ["작은 것을 크게 보고 싶을 때 쓰는 도구는?", "돋보기", "자석", "온도계", "🔍"],
  ["쇠로 된 클립을 모을 때 쓰면 좋은 것은?", "자석", "거울", "돋보기", "📎"],
  ["깜깜한 방에서 무엇을 켜면 잘 보일까요?", "전등", "자석", "선풍기", "💡"], ["내 모습을 비춰 볼 수 있는 것은?", "거울", "돌멩이", "종이", "✨"], ["자석에 붙는 것은?", "쇠못", "나무젓가락", "종이컵", "🧲"], ["스스로 빛을 내는 것은?", "해", "거울", "돌멩이", "☀️"], 
];
const PLANT_NEED_B: BankRow[] = [
  ["식물이 자라려면 꼭 필요한 것은?", "물과 햇빛", "사탕과 과자", "장난감", "🌱"], ["씨앗에서 가장 먼저 나오는 것은?", "싹", "열매", "꽃", "🌰"],
  ["꽃이 진 뒤에 생기는 것은?", "열매와 씨앗", "알", "얼음", "🌸"], ["알을 낳는 동물은?", "닭", "강아지", "고양이", "🥚"],
  ["화분의 식물이 시들었어요. 무엇을 해 줄까요?", "물을 줘요", "깜깜한 곳에 숨겨요", "흔들어요", "🍂"], ["나비가 되기 전 모습은?", "애벌레", "올챙이", "병아리", "🦋"], ["개구리가 되기 전 모습은?", "올챙이", "애벌레", "송아지", "🐸"], ["엄마 배 속에서 태어나는 동물은?", "강아지", "닭", "거북이", "🐶"], ["해바라기 씨앗을 심으면 무엇이 자랄까요?", "해바라기", "사과나무", "장미", "🌻"]
];
/** 계절 장면: 그림 속 물건으로 계절 맞히기 */
const SEASON_SC: Record<string, [string, number][]> = {
  봄: [["🌷", 3], ["🦋", 2], ["🐣", 1]], 여름: [["🍉", 2], ["🌻", 2], ["🍦", 1]], 가을: [["🍁", 3], ["🍂", 2], ["🌰", 1]], 겨울: [["⛄", 1], ["❄️", 4], ["🧤", 1]]
};
/** 물통 장면: 뜨는 것은 물 위, 가라앉는 것은 바닥 */
/** 56단계: 그린 물통 그림 — 가라앉은 것마다 뜬 것 두 개가 정해져 있어요 */
const TANK: Record<string, [string, string, string]> = { "⚓": ["anchor", "🍃", "⛵"], "🔑": ["key", "🦆", "🏐"], "🔩": ["nail", "🎈", "🍃"], "💍": ["ring", "⛵", "🦆"], "🔨": ["hammer", "🏐", "🎈"] };
/** 56단계: 그린 '하늘을 나는 동물' 그림 — 나는 동물 하나 + 땅 동물 셋 */
const FLY_PIC: [string, string, string[]][] = [["bird", "🐦", ["🦁", "🐘", "🐰"]], ["butterfly", "🦋", ["🦒", "🐷", "🐿️"]], ["bee", "🐝", ["🐮", "🦓", "🐯"]], ["eagle", "🦅", ["🐴", "🐰", "🐘"]]];
const SEASON_PIC: Record<string, string> = { 봄: "spring", 여름: "summer", 가을: "autumn", 겨울: "winter" };
function tank(fl: [string, string][], sk: [string, string]) {
  const water = `<path d="M26 70q24-8 48 0t48 0t48 0t48 0t48 0t30 0v116h-270z" fill="#a8dcf5" stroke="${INK}" stroke-width="3"/>`;
  const all = sh([...fl.map((x) => ({ x, sink: false })), { x: sk, sink: true }]);
  const items: Item[] = all.map((o, i) => ({ e: o.x[0], x: 60 + i * (200 / Math.max(1, all.length - 1)), y: o.sink ? 162 : 62, s: 44 }));
  return scene("plain", items, "물통 속 물건", water);
}
const FLOATS = FLOAT[0].items as [string, string][], SINKS = FLOAT[1].items as [string, string][];
/** 동물 소리(흉내 말을 들려줘요) */
const SOUND = ANIM.filter((x) => ["🐶", "🐱", "🐷", "🐮", "🐔", "🐸", "🦆", "🐑", "🐴", "🐭", "🦁", "🐦"].includes(x[0]));

export const S_LV: LRow[][] = [
  [
    { g: () => { const s = rp(SENSE_Q); return { t: "lv:ssense", big: s[1], sub: `${s[0]}. 몸의 어디를 쓸까요?`, opts: opt(lab(s[1], s[2]), SENSE_Q.map((x) => lab(x[1], x[2]))), ans: lab(s[1], s[2]) }; } },
    { g: () => match("lv:ssensem", "몸과 하는 일을 이어요", pick(SENSE_Q, 3).map((x) => [lab(x[1], x[2]), x[0]] as [string, string])) },
    { g: () => { const a = rp(SOUND); return { t: "lv:ssound", f: "listen", x: { say: `${a[2]}! ${a[2]}!`, lang: "ko-KR" }, big: "🎧", sub: "어떤 동물의 소리일까요? 🔊를 눌러 다시 들어요", voice: `${a[2]}! ${a[2]}! 어떤 동물의 소리일까요?`, opts: opt(lab(a[0], a[1]), SOUND.map((x) => lab(x[0], x[1]))), ans: lab(a[0], a[1]) }; } },
    { g: OXB("lv:sox1", S1_OX) },
    { g: () => sortCats("lv:ssort1", HABIT.slice(0, 2), 6) },
    {
      g: () => {
        const fp = rp(FLY_PIC), fly = HABIT[1].items.find((x) => x[0] === fp[1])!, rest = fp[2].map((e) => HABIT[2].items.find((x) => x[0] === e)!), all = sh([fly, ...rest]);
        const big = qpic(`fly-${fp[0]}`, "동물 장면");
        return { t: "lv:sscene1", big, bk: "svg", sub: "그림에서 <b>하늘을 날 수 있는</b> 동물을 골라요", voice: "그림에서 하늘을 날 수 있는 동물을 골라요", opts: all.map(L), ans: L(fly) };
      }
    }
  ],
  [
    { g: () => { const s = rp(Object.keys(SEASON_SC)); return { t: "lv:sseason", big: qpic(`season-${SEASON_PIC[s]}`, `${s} 장면`), bk: "svg", sub: "그림은 어느 계절일까요?", opts: ["봄", "여름", "가을", "겨울"], ans: s }; } },
    { g: () => { const st = R(0, 3), SS = ["🌸 봄", "☀️ 여름", "🍁 가을", "❄️ 겨울"], s = [...SS.slice(st), ...SS.slice(0, st)].map(growLab); return slots("lv:sseasono", "order", `${SS[st].split(" ")[1]}부터 계절 순서대로 놓아요`, [s[0], null, null, null], s.slice(1), []); } },
    { g: () => sortCats("lv:stemp", TEMPDAY, 6) },
    { g: () => match("lv:swxm", "날씨와 필요한 물건을 이어요", pick([["🌧️ 비", "☂️ 우산"], ["❄️ 눈", "🧤 장갑"], ["☀️ 쨍쨍", "🕶️ 선글라스"], ["🌬️ 바람", "🪁 연날리기"], ["🥶 추워요", "🧣 목도리"], ["🥵 더워요", "🍦 아이스크림"]] as [string, string][], 3)) },
    { g: OXB("lv:sox2", S2_OX) },
    { g: () => ({ ...classify(rp([SEASON, WEATHER])), t: "lv:sseasonc", long: true }) }
  ],
  [
    { g: () => sort("lv:slive", "살아 있는 것과 살아 있지 않은 것을 나누어 담아요", "🌱 살아 있어요", "📦 살아 있지 않아요", (LIVE[0].items as [string, string][]).map(L), (LIVE[1].items as [string, string][]).map(L), 6) },
    { g: () => { const g = rp(GROW); return slots("lv:sgrow", "order", `${josa(g[0], "이/가")} 자라는 순서대로 놓아요`, g[1].map(() => null), g[1].map(growLab), []); } },
    { g: () => sortCats("lv:sbirth", BIRTH, 6) },
    { g: OXB("lv:sox3", S3_OX) },
    { g: () => match("lv:sbaby", "아기와 다 자란 모습을 이어요", pick([["🐣 병아리", "🐔 닭"], ["올챙이", "🐸 개구리"], ["🐛 애벌레", "🦋 나비"], ["🌱 새싹", "🌻 해바라기"], ["송아지", "🐮 소"]] as [string, string][], 3)) },
    { g: () => { const c = BIRTH[0]; return findall("lv:segg", "알을 낳는 동물을 모두 찾아요", c.items.map(L), BIRTH[1].items.map(L), 6, 3); } },
    { g: bk("lv:splant", PLANT_NEED_B) }
  ],
  [
    { g: bk("lv:swater", WATER_B) },
    { g: () => sortCats("lv:sfloat", FLOAT, 6) },
    { g: () => { const sk = rp(SINKS), tp = TANK[sk[0]], fl = tp ? tp.slice(1).map((e) => FLOATS.find((x) => x[0] === e)!).filter(Boolean) : pick(FLOATS, 2), big = tp && fl.length === 2 ? qpic(`tank-${tp[0]}`, "물통 속 물건") : tank(fl, sk); return { t: "lv:stank", big, bk: "svg", sub: "물통 바닥에 <b>가라앉은</b> 것은 무엇일까요?", voice: "물통 바닥에 가라앉은 것은 무엇일까요?", opts: sh([...fl, sk].map(L)), ans: L(sk) }; } },
    { g: () => R(0, 1) ? slots("lv:sstate", "order", "얼음을 계속 따뜻하게 하면? 차례대로 놓아요", [null, null, null], [lab("🧊", "얼음"), lab("💧", "물"), lab("♨️", "김")], [], { voice: "얼음을 계속 따뜻하게 하면 어떻게 될까요? 차례대로 놓아요" }) : slots("lv:sstate", "order", "따뜻한 물을 냉동실에 넣으면? 차례대로 놓아요", [null, null, null], [lab("♨️", "따뜻한 물"), lab("💧", "차가운 물"), lab("🧊", "얼음")], [], { voice: "따뜻한 물을 냉동실에 넣으면 어떻게 될까요? 차례대로 놓아요" }) },
    { g: OXB("lv:sox4", S4_OX) },
    { g: () => findall("lv:sfloatf", "물에 둥둥 뜨는 것을 모두 찾아요", FLOATS.map(L), SINKS.map(L), 6, 3) }
  ],
  [
    { g: () => sortCats("lv:smag", MAG, 6) },
    { g: () => findall("lv:smagf", "자석에 붙는 것을 모두 찾아요", (MAG[0].items as [string, string][]).map(L), (MAG[1].items as [string, string][]).map(L), 6, 3) },
    { g: OXB("lv:sox5", S5_OX) },
    { g: bk("lv:sshadow", SHADOW_B) },
    { g: () => match("lv:stool", "도구와 쓰임을 이어요", pick([["🔍 돋보기", "작은 것을 크게 봐요"], ["🧲 자석", "쇠붙이를 끌어당겨요"], ["🌡️ 온도계", "얼마나 따뜻한지 재요"], ["🔦 손전등", "어두운 곳을 밝혀요"], ["⚖️ 저울", "무게를 재요"], ["🔭 망원경", "멀리 있는 것을 봐요"], ["⏰ 시계", "시간을 알려 줘요"], ["🧭 나침반", "방향을 알려 줘요"]] as [string, string][], 3)) },
    { g: () => ({ ...classify(LIGHT), t: "lv:slightc", long: true }) },
    { g: () => slots("lv:sday", "order", "해가 뜨고 지는 하루의 순서대로 놓아요", [null, null, null, null], [lab("🌅", "아침"), lab("☀️", "낮"), lab("🌇", "저녁"), lab("🌙", "밤")], []) }
  ]
];

// ═════════════ 예체능 ═════════════
const INST_SND: Record<string, [string, string]> = { piano: ["🎹", "피아노"], drum: ["🥁", "북"], xylo: [INSTR.xylo, "실로폰"], triangle: [INSTR.triangle, "트라이앵글"], tambourine: [INSTR.tambourine, "탬버린"], trumpet: ["🎺", "트럼펫"] };
const instLab = (k: string) => `<span class="lab"><span class="le">${INST_SND[k][0].replace(/width="130" height="130"/, 'width="56" height="56"')}</span><span class="lw">${INST_SND[k][1]}</span></span>`;
const MIXC: [string, string, string, string, string][] = [["#ff4d5e", "#ffd23f", "주황", "빨강", "노랑"], ["#ffd23f", "#4a8cff", "초록", "노랑", "파랑"], ["#ff4d5e", "#4a8cff", "보라", "빨강", "파랑"], ["#ff4d5e", "#ffffff", "분홍", "빨강", "하양"], ["#4a8cff", "#ffffff", "하늘색", "파랑", "하양"], ["#3a3a3a", "#ffffff", "회색", "검정", "하양"]];
const MIX_HEX: Record<string, string> = { 주황: "#ff9f1c", 초록: "#52b788", 보라: "#9b6bff", 분홍: "#ff8fb8", 하늘색: "#8fd3ff", 회색: "#adb5bd" };
const A_OX1: [string, boolean, string][] = [["북은 두드려서 소리를 내요.", true, "🥁"], ["피아노는 건반을 눌러서 소리를 내요.", true, "🎹"], ["트럼펫은 입으로 불어요.", true, "🎺"], ["기타는 줄을 튕겨요.", true, "🎸"], ["북은 입으로 불어서 소리를 내요.", false, "🥁"], ["피아노는 흔들어서 소리를 내요.", false, "🎹"], ["탬버린은 흔들거나 두드려서 소리를 내요.", true, "🎵"], ["리코더는 입으로 불어요.", true, "🎵"], ["실로폰은 채로 두드려요.", true, "🎶"], ["바이올린은 활로 줄을 문질러요.", true, "🎻"], ["트럼펫은 줄을 튕겨서 소리를 내요.", false, "🎺"], ["기타는 입으로 불어요.", false, "🎸"], ["트라이앵글은 물에 넣어서 소리를 내요.", false, "🔺"], ["노래할 때는 목소리로 소리를 내요.", true, "🎤"]];
const A_OX2: [string, boolean, string][] = [["빨강과 노랑을 섞으면 주황이 돼요.", true, "🎨"], ["노랑과 파랑을 섞으면 초록이 돼요.", true, "🎨"], ["빨강과 파랑을 섞으면 보라가 돼요.", true, "🎨"], ["빨강과 노랑을 섞으면 파랑이 돼요.", false, "🎨"], ["노랑과 파랑을 섞으면 분홍이 돼요.", false, "🎨"], ["빨강에 하양을 섞으면 검정이 돼요.", false, "🎨"], ["파랑에 하양을 섞으면 하늘색이 돼요.", true, "🎨"], ["검정에 하양을 섞으면 회색이 돼요.", true, "🎨"], ["빨강에 하양을 섞으면 분홍이 돼요.", true, "🎨"], ["빨강과 파랑을 섞으면 노랑이 돼요.", false, "🎨"], ["파랑에 하양을 섞으면 빨강이 돼요.", false, "🎨"]];
const A_OX4: [string, boolean, string][] = [["가위는 종이를 자를 때 써요.", true, "✂️"], ["붓으로 물감을 칠해요.", true, "🖌️"], ["자를 대고 곧은 선을 그어요.", true, "📏"], ["가위를 들고 뛰어다녀도 괜찮아요.", false, "✂️"], ["크레파스로 종이를 잘라요.", false, "🖍️"], ["팔레트는 물감을 섞을 때 써요.", true, "🎨"], ["풀로 종이를 붙여요.", true, "🧴"], ["크레파스로 그림을 그려요.", true, "🖍️"], ["다 쓴 붓은 물로 깨끗이 씻어요.", true, "🖌️"], ["찰흙으로 동물 모양을 만들 수 있어요.", true, "🎨"], ["물감은 먹어도 괜찮아요.", false, "🎨"], ["자로 종이를 붙여요.", false, "📏"], ["붓으로 종이를 잘라요.", false, "🖌️"]];
const A_OX5: [string, boolean, string][] = [["운동하기 전에 준비 운동을 해요.", true, "🤸"], ["수영장에서는 뛰지 않아요.", true, "🏊"], ["축구는 손으로 공을 던지는 운동이에요.", false, "⚽"], ["달리기를 할 때는 앞을 잘 보고 달려요.", true, "🏃"], ["운동한 뒤에는 물을 마셔요.", true, "🥤"], ["자전거를 탈 때 헬멧은 쓰지 않아도 돼요.", false, "🚴"], ["줄넘기는 줄을 넘으며 뛰는 운동이에요.", true, "🏃"], ["농구는 공을 골대에 넣는 운동이에요.", true, "🏀"], ["줄을 서서 차례를 기다려요.", true, "🙋"], ["수영은 땅 위에서 하는 운동이에요.", false, "🏊"], ["운동할 때는 슬리퍼가 제일 좋아요.", false, "👟"], ["배드민턴은 발로 공을 차요.", false, "🏸"]];
const MOVE: [string, string, string][] = [["🐰", "토끼", "깡충깡충 뛰어요"], ["🐍", "뱀", "구불구불 기어요"], ["🐧", "펭귄", "뒤뚱뒤뚱 걸어요"], ["🦋", "나비", "팔랑팔랑 날아요"], ["🐘", "코끼리", "쿵쿵 걸어요"], ["🐢", "거북이", "엉금엉금 기어요"], ["🦀", "게", "옆으로 옆으로 걸어요"], ["🐟", "물고기", "살랑살랑 헤엄쳐요"], ["🐒", "원숭이", "나무에 매달려요"], ["🦩", "홍학", "한 발로 서 있어요"]];
const ATOOLS: [string, string, string][] = [["✂️", "가위", "종이를 잘라요"], ["🖌️", "붓", "물감을 칠해요"], ["📏", "자", "곧은 선을 그어요"], ["🎨", "팔레트", "물감을 섞어요"], ["🧽", "스펀지", "물감을 닦아요"], ["🧴", "풀", "종이를 붙여요"], ["🖍️", "크레파스", "그림을 그려요"], ["📎", "클립", "종이를 끼워 모아요"]];
/** 4단계: 만드는 순서 · 그리는 도구 · 물건 모양 */
const ART_STEP: [string, string][][] = [[["✏️", "종이에 하트를 그려요"], ["✂️", "하트를 오려요"], ["🧴", "카드에 붙여요"]], [["✏️", "연필로 밑그림을 그려요"], ["🖍️", "크레파스로 색칠해요"], ["🖼️", "벽에 걸어요"]], [["🎨", "물감을 짜요"], ["🖌️", "붓으로 칠해요"], ["💧", "붓을 물에 씻어요"]]];
const DRAW: [string, string][] = [["✏️", "연필"], ["🖍️", "크레파스"], ["🖌️", "붓"], ["🎨", "물감"]];
const NODRAW: [string, string][] = [["✂️", "가위"], ["🧴", "풀"], ["📎", "클립"], ["🥄", "숟가락"], ["🔑", "열쇠"]];
const THING: [string, [string, string][]][] = [["⚪ 동그란 물건", [["⚽", "공"], ["🍊", "귤"], ["🍩", "도넛"], ["🍪", "쿠키"]]], ["🟦 네모난 물건", [["📖", "책"], ["🎁", "선물 상자"], ["🚪", "문"], ["✉️", "편지"]]]];
/** 5단계: 공으로 하는 운동 · 운동하는 순서 */
const BALLS: [string, string][] = [["⚽", "축구"], ["🏀", "농구"], ["🏐", "배구"], ["⚾", "야구"], ["🎾", "테니스"]];
const NOBALLS: [string, string][] = [["🏊", "수영"], ["⛸️", "스케이트"], ["🥋", "태권도"], ["🚴", "자전거 타기"], ["🏃", "달리기"]];
const SPORT_STEP: [string, string][][] = [[["🤸", "준비 운동을 해요"], ["🏊", "수영을 해요"], ["🛁", "몸을 씻어요"]], [["🧢", "헬멧을 써요"], ["🚲", "자전거를 타요"], ["🏠", "집에 와서 쉬어요"]], [["🤸", "준비 운동을 해요"], ["🏃", "힘껏 달려요"], ["🥤", "물을 마셔요"]]];
/** 리듬 문제: 같은 리듬(긴 L · 짧은 S) 고르기 */
function rhythm(t: string, len: number) {
  const mk = () => Array.from({ length: len }, () => (Math.random() < 0.5 ? "L" : "S")).join("");
  let a = mk(); while (/^(.)\1+$/.test(a)) a = mk();
  const set = new Set([a]); let k = 0;
  while (set.size < 3 && k++ < 50) { const b = mk(); set.add(b); }
  const opts = sh([...set]);
  return { t, f: "listen" as const, x: { inst: "rhy:" + a }, big: "🎧", sub: "리듬을 잘 듣고 같은 리듬 카드를 골라요 (분홍 막대는 길게, 파란 동그라미는 짧게)", voice: "리듬을 잘 듣고 같은 리듬 카드를 골라요", opts: opts.map(rhythmCard), ans: rhythmCard(a) };
}
/** 리듬 듣고 손뼉 수 세기(따라 치기) */
function clapCount(t: string, lo: number, hi: number) { const n = R(lo, hi), seq = "S".repeat(n); return { ...keypad(t, "소리를 잘 듣고 손뼉을 따라 쳐요. 모두 몇 번 쳤을까요?", n, "🎧", "소리를 잘 듣고 손뼉을 따라 쳐요. 모두 몇 번 쳤을까요?"), x: { n, inst: "rhy:" + seq } }; }

export const A_LV: LRow[][] = [
  [
    { g: () => sort("lv:aloud", "큰 소리와 작은 소리를 나누어 담아요", "📢 큰 소리", "🤫 작은 소리", [lab("⛈️", "천둥"), lab("🦁", "사자 울음"), lab("🚒", "소방차"), lab("🥁", "큰북")], [lab("🐭", "생쥐 찍찍"), lab("🍃", "나뭇잎 바스락"), lab("⏰", "시계 똑딱"), lab("🤫", "속삭임")], 6) },
    { g: () => { const c = rp(KCOL); return { t: "lv:acolor", big: swatch(c[1], 110), bk: "svg", sub: "이 색깔의 이름은?", opts: o4(c[0], KCOL.map((x) => x[0])), ans: c[0] }; } },
    { g: () => { const ks = Object.keys(INST_SND), k = rp(ks); return { t: "lv:ainst", f: "listen", x: { inst: k }, big: "🎧", sub: "어떤 악기 소리일까요? 🔊를 눌러 다시 들어요", voice: "어떤 악기 소리일까요?", opts: sh([k, ...pick(ks.filter((x) => x !== k), 2)]).map(instLab), ans: instLab(k) }; } },
    { g: () => match("lv:ainstm", "악기 그림과 이름을 이어요", pick(INSTRS.filter((x) => !x[0].startsWith("<svg")), 3).map((x) => [x[0], x[1]] as [string, string])) },
    { g: () => { const c = rp(COLCAT.filter((x) => x.items.length >= 3)); const miss = COLCAT.filter((x) => x !== c).flatMap((x) => x.items); return findall("lv:acolf", `${c.name}인 것을 모두 찾아요`, c.items.map(L), miss.map(L), 6, 3); } },
    { g: OXB("lv:aox1", A_OX1) },
    { g: () => sort("lv:asorti", "두드리는 악기와 부는 악기를 나누어 담아요", "🥁 두드려요", "🎺 불어요", [lab("🥁", "북"), lab(INSTR.xylo.replace(/width="130" height="130"/, 'width="56" height="56"'), "실로폰"), lab(INSTR.tambourine.replace(/width="130" height="130"/, 'width="56" height="56"'), "탬버린")], [lab("🎺", "트럼펫"), lab("🎷", "색소폰"), lab(INSTR.recorder.replace(/width="130" height="130"/, 'width="56" height="56"'), "리코더")], 6) },
    { g: () => { const c = rp(KCOL.slice(0, 8)), o = new Set([c[1]]); for (const x of sh(KCOL.slice(0, 8))) { if (o.size >= 4) break; o.add(x[1]); } return { t: "lv:acolr", big: "🎨", sub: `‘${c[0]}’ 색깔을 찾아요`, opts: sh([...o]).map((h) => swatch(h, 56)), ans: swatch(c[1], 56) }; } }
  ],
  [
    { g: () => { const m = rp(MIXC); return slots("lv:amixo", "order", `${josa(m[2], "을/를")} 만드는 순서대로 놓아요`, [null, null, null], [lab("🎨", `${josa(m[3], "을/를")} 짜요`), lab("🖌️", `${josa(m[4], "을/를")} 섞어요`), lab("✨", `${josa(m[2], "이/가")} 돼요`)], [], { voice: `${josa(m[3], "과/와")} ${josa(m[4], "을/를")} 섞어 ${josa(m[2], "을/를")} 만들어요. ${josa(m[3], "을/를")} 먼저 짜요. 순서대로 놓아요` }); } },
    { g: () => { const m = rp(MIXC); return { t: "lv:amix", big: mix(m[0], m[1]), bk: "svg", sub: `${josa(m[3], "과/와")} ${josa(m[4], "을/를")} 섞으면 어떤 색이 될까요?`, opts: o4(m[2], MIXC.map((x) => x[2]).concat(["빨강", "파랑", "노랑"]).filter((x) => x !== m[3] && x !== m[4] || x === m[2])), ans: m[2] }; } },
    { g: () => rhythm("lv:arhy3", 3), w: 2 },
    { g: () => clapCount("lv:aclap", 2, 6) },
    { g: () => { const m = rp(MIXC), ok = `${m[3]} + ${m[4]}`, bad = pick(MIXC.filter((x) => x[2] !== m[2]).map((x) => `${x[3]} + ${x[4]}`), 2); return { t: "lv:amix2", big: swatch(MIX_HEX[m[2]], 100), bk: "svg", sub: `‘${m[2]}’${jo(m[2], "을/를")} 만들려면 어떤 두 색을 섞을까요?`, opts: sh([ok, ...bad]), ans: ok, long: true }; } },
    { g: () => sortCats("lv:awarm", TEMPC, 6) },
    { g: OXB("lv:aox2", A_OX2) },
    { g: () => { const cs = pick(KCOL.slice(0, 8), 2), unit = R(0, 1) ? [cs[0], cs[1]] : [cs[0], cs[0], cs[1]], seq = Array.from({ length: unit.length * 2 + 1 }, (_, i) => unit[i % unit.length]), ans = seq.pop()!; const o = new Set([ans[1]]); for (const x of sh(KCOL.slice(0, 8))) { if (o.size >= 3) break; o.add(x[1]); } return { t: "lv:apat", big: `<div class="cpat">${seq.map((c) => swatch(c[1], 40)).join("")}<b>❓</b></div>`, bk: "html", sub: "색깔 규칙을 보고 ❓에 올 색을 골라요", opts: sh([...o]).map((h) => swatch(h, 56)), ans: swatch(ans[1], 56) }; } }
  ],
  [
    { g: () => { const ns = NOTES.slice(0, 7); return slots("lv:anotes7", "order", "‘도’부터 음 이름을 차례로 놓아요", ns.map(() => null), ns, []); } },
    { g: () => clapCount("lv:aclap9", 5, 9) },
    { g: () => rhythm("lv:arhy5", 5) },
    { g: () => { const ks = Object.keys(INST_SND), k = rp(ks); return { t: "lv:ainst3", f: "listen", x: { inst: k }, big: "🎧", sub: "어떤 악기 소리일까요? 🔊를 눌러 다시 들어요", voice: "어떤 악기 소리일까요?", opts: sh([k, ...pick(ks.filter((x) => x !== k), 3)]).map(instLab), ans: instLab(k) }; } },
    { g: () => match("lv:aplay", "악기와 소리 내는 방법을 이어요", pick(PLAY.filter((x) => !x[0].startsWith("<svg")), 3).map((x) => [lab(x[0], x[1]), x[2]] as [string, string])) },
    { g: () => { const i = R(0, 5); return { t: "lv:anote", big: "🎼 도 레 미 파 솔 라 시", bk: "word", sub: `‘${NOTES[i]}’ 바로 다음 음은?`, opts: o4(NOTES[i + 1], NOTES), ans: NOTES[i + 1] }; } },
    { g: () => rhythm("lv:arhy4", 4), w: 2 },
    { g: () => { const ns = NOTES.slice(0, 5); return slots("lv:anotes5", "order", "‘도’부터 음 이름을 차례로 놓아요", ns.map(() => null), ns, []); } },
    { g: () => { const p = rp(PLAY.filter((x) => !x[0].startsWith("<svg"))), yes = Math.random() < 0.5, how = yes ? p[2] : rp(PLAY.filter((x) => x[2] !== p[2]))[2]; return ox("lv:aox3", `${topic(p[1])} ${how} 소리를 내요.`, yes, p[0]); } }
  ],
  [
    { g: () => { const p = rp(SHAPE_PICS), ks = (Object.keys(p.parts) as (keyof typeof p.parts)[]).filter((k) => p.parts[k] > 0), k = rp(ks); return keypad("lv:ashapen", `${p.name} 그림에서 ${josa(k, "은/는")} 몇 개 썼을까요? 세어서 숫자를 눌러요`, p.parts[k], p.svg, undefined, "svg"); }, w: 2 },
    { g: () => { const g = rp(ART_STEP); return slots("lv:astep", "order", "작품을 만드는 순서대로 놓아요", [null, null, null], g.map(L), [], { voice: "작품을 만드는 순서대로 놓아요" }); } },
    { g: () => findall("lv:adraw", "그림을 그리거나 색칠할 때 쓰는 것을 모두 찾아요", DRAW.map(L), NODRAW.map(L), 6, 3) },
    { g: () => { const [a, b] = sh(THING); return sort("lv:athing", "모양이 비슷한 물건끼리 나누어 담아요", a[0], b[0], a[1].map(L), b[1].map(L), 6); } },
    {
      g: () => {
        const p = rp(SHAPE_PICS), ks = (["동그라미", "세모", "네모"] as const).filter((k) => p.parts[k] > 0);
        const ans = ks.length === 1 ? `${ks[0]}만` : ks.map((k, i) => (i === ks.length - 1 ? k : josa(k, "과/와"))).join(" ");
        const all = ["동그라미만", "세모만", "네모만", "세모와 네모", "동그라미와 세모", "동그라미와 네모", "동그라미와 세모와 네모"];
        return { t: "lv:ashapes", big: p.svg, bk: "svg", sub: `${p.name} 그림은 어떤 모양들로 만들었을까요?`, opts: opt(ans, all, 3), ans, long: true };
      }
    },
    { g: () => { const a = rp(ATOOLS); return { t: "lv:atool", big: a[0], sub: `${topic(a[1])} 무엇을 할 때 쓸까요?`, opts: o4(a[2], ATOOLS.map((x) => x[2])), ans: a[2], long: true }; } },
    { g: () => match("lv:atoolm", "도구와 쓰임을 이어요", pick(ATOOLS, 3).map((x) => [`${x[0]} ${x[1]}`, x[2]] as [string, string])) },
    { g: OXB("lv:aox4", A_OX4) }
  ],
  [
    { g: () => findall("lv:aball", "공으로 하는 운동을 모두 찾아요", BALLS.map(L), NOBALLS.map(L), 6, 3) },
    { g: () => { const g = rp(SPORT_STEP); return slots("lv:aspstep", "order", "운동하는 순서대로 놓아요", [null, null, null], g.map(L), [], { voice: "운동하는 순서대로 놓아요" }); } },
    { g: () => { const m = rp(MOVE); return { t: "lv:amovel", f: "listen", x: { say: `${m[2]}`, lang: "ko-KR" }, big: "🎧", sub: "움직이는 모습을 잘 듣고, 몸으로 따라 한 다음 알맞은 동물을 골라요", voice: `${m[2]}. 누구일까요?`, opts: opt(lab(m[0], m[1]), MOVE.map((x) => lab(x[0], x[1]))), ans: lab(m[0], m[1]) }; }, w: 2 },
    { g: () => sortCats("lv:asafe", SAFE, 6) },
    { g: () => { const a = rp(SPN); return { t: "lv:asport", big: a[0], sub: `‘${a[1]}’ 운동에 필요한 것은?`, opts: o4(a[2], SPN.map((x) => x[2]).filter((x) => !a[3].includes(x))), ans: a[2] }; } },
    { g: () => match("lv:asportm", "운동과 필요한 물건을 이어요", apartRows(SPN, 3).map((x) => [lab(x[0], x[1]), x[2]] as [string, string])) },
    { g: () => { const a = rp(MOVE); return { t: "lv:amove", big: a[0], sub: `${a[1]} 흉내를 내요. 어떻게 움직일까요?`, opts: o4(a[2], MOVE.map((x) => x[2]), 3), ans: a[2], long: true }; } },
    { g: OXB("lv:aox5", A_OX5) }
  ]
];

// ═════════════ 코딩 ═════════════
type V = [number, number];
const AR: Record<string, V> = { "➡️": [1, 0], "⬅️": [-1, 0], "⬆️": [0, -1], "⬇️": [0, 1] };
const AR_KO: Record<string, string> = { "➡️": "오른쪽으로", "⬅️": "왼쪽으로", "⬆️": "위로", "⬇️": "아래로" };
const ARROWS = Object.keys(AR);
/** 격자 그림: cells[y][x] */
function grid(n: number, at: (x: number, y: number) => [string, string]) {
  return `<div class="posg robo${n === 4 ? " g4" : ""}">${[...Array(n * n)].map((_, i) => { const [c, e] = at(i % n, Math.floor(i / n)); return `<i class="${c}">${e}</i>`; }).join("")}</div>`;
}
/** 로봇 → ⭕ 길 찾기(가로 먼저, 그다음 세로) */
function robot(t: string, n: number, lo: number, hi: number, loop = false): QOut {
  let sx = 0, sy = 0, tx = 0, ty = 0, d = 0;
  do { sx = R(0, n - 1); sy = R(0, n - 1); tx = R(0, n - 1); ty = R(0, n - 1); d = Math.abs(tx - sx) + Math.abs(ty - sy); } while (d < lo || d > hi);
  const hx = tx >= sx ? "➡️" : "⬅️", vy = ty >= sy ? "⬇️" : "⬆️", dx = Math.abs(tx - sx), dy = Math.abs(ty - sy);
  const fmt = (h: number, v: number, H = hx, Vv = vy) => loop ? [h ? `${H}×${h}` : "", v ? `${Vv}×${v}` : ""].filter(Boolean).join(" ") : H.repeat(h) + Vv.repeat(v);
  const ans = fmt(dx, dy);
  const alt = [fmt(dx + 1, dy), fmt(dx, dy + 1), fmt(Math.max(0, dx - 1), dy), fmt(dx, Math.max(0, dy - 1)), fmt(dx, dy, hx === "➡️" ? "⬅️" : "➡️"), fmt(dx, dy, hx, vy === "⬇️" ? "⬆️" : "⬇️")];
  const cand = new Set([ans]);
  for (const a of sh(alt)) { if (cand.size >= 4) break; if (a && a !== ans) cand.add(a); }
  const big = grid(n, (x, y) => (x === sx && y === sy ? ["me", "🤖"] : x === tx && y === ty ? ["goal", "⭐"] : ["", ""]));
  return { t, big, bk: "html", sub: loop ? "🤖가 ⭐까지 가는 명령을 골라요 (➡️×2 = ➡️ 두 번 반복)" : "🤖가 ⭐까지 가는 길을 골라요 (화살표 한 개 = 한 칸)", voice: loop ? "로봇이 별까지 가는 명령을 골라요. 곱하기 2는 두 번 반복한다는 뜻이에요." : "로봇이 별까지 가는 길을 골라요. 화살표 한 개는 한 칸이에요.", opts: sh([...cand]), ans };
}
/** 명령대로 가면 어디에 도착할까요?(과일 칸) */
const FRUIT = ["🍎", "🍌", "🍇", "🍓", "🍊", "🍉", "🍒", "🍑", "🍐", "🥝", "🍋", "🍍", "🥦", "🥕", "🌽", "🍄"];
function follow(t: string, n: number, steps: number) {
  for (;;) {
    const sx = R(0, n - 1), sy = R(0, n - 1);
    let x = sx, y = sy; const seq: string[] = [];
    for (let i = 0; i < steps; i++) {
      const ok = ARROWS.filter((a) => { const [vx, vy] = AR[a]; return x + vx >= 0 && x + vx < n && y + vy >= 0 && y + vy < n && !(seq.length && AR[seq[seq.length - 1]][0] === -vx && AR[seq[seq.length - 1]][1] === -vy); });
      const a = rp(ok); seq.push(a); x += AR[a][0]; y += AR[a][1];
    }
    if (x === sx && y === sy) continue;
    const fr = sh(FRUIT), at = (cx: number, cy: number) => fr[(cy * n + cx) % fr.length];
    const big = grid(n, (cx, cy) => (cx === sx && cy === sy ? ["me", "🤖"] : ["", at(cx, cy)]));
    const end = at(x, y);
    const near: string[] = [];
    for (let cy = 0; cy < n; cy++) for (let cx = 0; cx < n; cx++) if (!(cx === sx && cy === sy) && !(cx === x && cy === y)) near.push(at(cx, cy));
    return { t, big: `${big}<div class="cmdline">${seq.join(" ")}</div>`, bk: "html" as const, sub: `🤖가 명령대로 움직이면 어디에 도착할까요?`, voice: `로봇이 ${seq.map((a) => AR_KO[a]).join(", ")} 한 칸씩 움직여요. 어디에 도착할까요?`, opts: opt(end, near), ans: end };
  }
}
/** 같은 쪽으로 가는 명령 모두 찾기(칸 수가 달라 카드가 모두 달라요) */
function cfind(t: string) {
  const a = rp(ARROWS), card = (x: string, k: number) => `${x} ${k}칸`;
  return findall(t, `${AR_KO[a]} 가는 명령을 모두 찾아요`, [1, 2, 3].map((k) => card(a, k)), ARROWS.filter((x) => x !== a).flatMap((x) => [1, 2, 3].map((k) => card(x, k))), 8, 3);
}
const C1_OX: [string, boolean, string][] = [["⬅️ 화살표는 왼쪽으로 한 칸 가요.", true, "⬅️"], ["⬇️ 화살표는 아래로 한 칸 가요.", true, "⬇️"], ["➡️ 화살표는 왼쪽으로 한 칸 가요.", false, "➡️"], ["⬆️ 화살표는 아래로 한 칸 가요.", false, "⬆️"], ["⬆️ 화살표는 위로 한 칸 가요.", true, "⬆️"], ["➡️ 화살표는 오른쪽으로 한 칸 가요.", true, "➡️"], ["⬇️ 화살표는 위로 한 칸 가요.", false, "⬇️"], ["⬅️ 화살표는 오른쪽으로 한 칸 가요.", false, "⬅️"]];
const ROUTINE: string[][] = [
  ["🌱 씨앗을 심어요", "💧 물을 줘요", "🌷 꽃이 피어요"], ["🥚 달걀을 깨요", "🍳 프라이팬에 익혀요", "🍽️ 접시에 담아요"], ["🧦 양말을 신어요", "👟 신발을 신어요", "🚶 밖으로 나가요"],
  ["✉️ 편지를 써요", "📮 우체통에 넣어요", "😊 친구가 받아요"], ["💧 손에 물을 묻혀요", "🧼 비누로 씻어요", "🤗 수건으로 닦아요"]
];
const IF_B: BankRow[] = [
  ["만약 신호등이 🔴 빨간불이면 어떻게 할까요?", "멈춰요", "건너요", "뛰어가요", "🚦"], ["만약 신호등이 🟢 초록불이면 어떻게 할까요?", "좌우를 보고 건너요", "계속 멈춰 있어요", "찻길에서 놀아요", "🚦"],
  ["만약 비가 오면 우산을 써요. 지금 ☀️ 해가 쨍쨍해요. 우산을 쓸까요?", "아니요, 안 써요", "네, 써요", "비옷도 입어요", "☀️"], ["만약 손이 더러우면 손을 씻어요. 흙놀이를 해서 손이 더러워요. 어떻게 할까요?", "손을 씻어요", "그냥 밥을 먹어요", "옷에 닦아요", "🧼"],
  ["만약 🍎를 만나면 줍고, 🧱를 만나면 피해요. 로봇 앞에 🧱가 있어요. 로봇은?", "피해서 가요", "주워요", "부딪쳐요", "🤖"], ["만약 졸리면 잠을 자요. 지금 하나도 안 졸려요. 어떻게 할까요?", "더 놀아요", "바로 자요", "이불을 덮어요", "🧸"]
];
const C4_OX: [string, boolean, string][] = [["빨간불이면 멈추기로 했어요. 지금 빨간불이에요. 그러면 멈춰야 해요.", true, "🚦"], ["비가 오면 우산을 쓰기로 했어요. 지금은 해가 쨍쨍해요. 그러면 우산을 써야 해요.", false, "☀️"], ["배가 고프면 밥을 먹기로 했어요. 지금 배가 고파요. 그러면 밥을 먹어야 해요.", true, "🍚"], ["추우면 외투를 입기로 했어요. 지금은 아주 더워요. 그러면 외투를 입어야 해요.", false, "🥵"], ["손이 더러우면 손을 씻기로 했어요. 흙놀이를 해서 손이 더러워요. 그러면 손을 씻어야 해요.", true, "🧼"], ["목이 마르면 물을 마시기로 했어요. 지금 목이 말라요. 그러면 물을 마셔야 해요.", true, "🥤"], ["졸리면 침대에 눕기로 했어요. 지금은 하나도 안 졸려요. 그러면 침대에 누워야 해요.", false, "🛏️"], ["방이 어두우면 불을 켜기로 했어요. 지금은 방이 아주 밝아요. 그러면 불을 켜야 해요.", false, "💡"]];
const COND_ITEMS = { fruit: [["🍎", "사과"], ["🍌", "바나나"], ["🍇", "포도"], ["🍓", "딸기"], ["🍊", "귤"]] as [string, string][], toy: [["⚽", "공"], ["🧸", "곰 인형"], ["🪀", "요요"], ["🎈", "풍선"], ["🚗", "장난감 차"]] as [string, string][] };
/** 틀린 화살표 찾기(반대 방향으로 바꾼 한 개만 틀려요 → 고칠 곳이 하나뿐) */
function debug(t: string) {
  for (;;) {
    const r = robot(t, 3, 3, 4), seq = [...r.ans.matchAll(/➡️|⬅️|⬆️|⬇️/gu)].map((m) => m[0]);
    if (seq.length < 3) continue;
    const i = R(0, seq.length - 1), opp: Record<string, string> = { "➡️": "⬅️", "⬅️": "➡️", "⬆️": "⬇️", "⬇️": "⬆️" };
    const bad = seq.map((a, k) => (k === i ? opp[a] : a));
    const ORD = ["첫째", "둘째", "셋째", "넷째", "다섯째"];
    return { t, big: `${r.big}<div class="cmdline">${bad.map((a, k) => `<b>${k + 1}</b>${a}`).join(" ")}</div>`, bk: "html" as const, sub: "🤖가 ⭐에 가려고 했는데 화살표 하나가 틀렸어요. 몇째 화살표일까요?", voice: "로봇이 별에 가려고 했는데 화살표 하나가 틀렸어요. 몇째 화살표일까요?", opts: ORD.slice(0, bad.length), ans: ORD[i] };
  }
}

export const C_LV: LRow[][] = [
  // 1단계: 화살표와 방향 · 순서
  [
    { g: () => { const a = rp(ARROWS); return { t: "lv:cdir", big: a, sub: "이 화살표는 어느 쪽으로 가라는 뜻일까요?", opts: ARROWS.map((x) => AR_KO[x]), ans: AR_KO[a] }; } },
    { g: () => { const a = rp(ARROWS); return { t: "lv:cdirl", f: "listen", x: { say: `${AR_KO[a]} 한 칸 가요`, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 화살표를 골라요", voice: `${AR_KO[a]} 한 칸 가요. 알맞은 화살표를 골라요`, opts: [...ARROWS], ans: a }; } },
    { g: () => match("lv:cdirm", "화살표와 뜻을 이어요", pick(ARROWS, 3).map((a) => [a, AR_KO[a]] as [string, string])) },
    { g: () => robot("lv:crobot1", 3, 1, 1) },
    { g: () => { const r = rp(ROUTINE); return slots("lv:corder", "order", "순서대로 명령 카드를 놓아요", [null, null, null], r.map(growLab), []); } },
    { g: OXB("lv:cox1", C1_OX) },
    { g: () => { const k = R(2, 3); return keypad("lv:ctrack1", "🤖가 ⭐까지 가려면 ➡️로 몇 칸 가야 할까요? 숫자를 눌러요", k, `<div class="track">🤖${"<i></i>".repeat(k - 1)}⭐</div>`, undefined, "html"); } },
    { g: () => { const a = rp(ARROWS), opp: Record<string, string> = { "➡️": "⬅️", "⬅️": "➡️", "⬆️": "⬇️", "⬇️": "⬆️" }; return { t: "lv:copp", big: a, sub: "이 화살표와 반대쪽을 가리키는 화살표는?", opts: [...ARROWS], ans: opp[a] }; } },
    { g: () => { const u = pick(ARROWS, 2), seq = [u[0], u[1], u[0], u[1], u[0]]; return { t: "lv:cseq", big: `<div class="cpat">${seq.join(" ")} <b>❓</b></div>`, bk: "html", sub: "화살표 규칙을 보고 ❓에 올 화살표를 골라요", opts: [...ARROWS], ans: u[1] }; } }
  ],
  // 2단계: 명령대로 길 찾기
  [
    { g: () => robot("lv:crobot2", 3, 2, 3), w: 2 },
    { g: () => follow("lv:cfollow", 3, 2), w: 2 },
    { g: () => { const k = R(2, 5); return keypad("lv:ctrack", "🤖가 ⭐까지 가려면 ➡️로 몇 칸 가야 할까요? 숫자를 눌러요", k, `<div class="track">🤖${"<i></i>".repeat(k - 1)}⭐</div>`, undefined, "html"); } },
    { g: () => { const pool = ["➡️ 1칸", "➡️ 2칸", "⬅️ 1칸", "⬅️ 3칸", "⬆️ 1칸", "⬆️ 2칸", "⬇️ 1칸", "⬇️ 3칸"]; return sort("lv:csort", "가로로 움직이는 명령과 세로로 움직이는 명령을 나누어 담아요", "⬅️➡️ 가로", "⬆️⬇️ 세로", pool.filter((x) => /➡️|⬅️/.test(x)), pool.filter((x) => /⬆️|⬇️/.test(x)), 6); } },
    { g: () => cfind("lv:cfind") },
    { g: () => { const a = rp(ARROWS), n = R(2, 3), ans = a.repeat(n); const o = new Set([ans, a.repeat(n === 2 ? 3 : 2), rp(ARROWS.filter((x) => x !== a)).repeat(n), a]); return { t: "lv:cdirl2", f: "listen" as const, x: { say: `${AR_KO[a]} ${n === 2 ? "두" : "세"} 칸 가요`, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 명령을 골라요", voice: `${AR_KO[a]} ${n === 2 ? "두" : "세"} 칸 가요. 알맞은 명령을 골라요`, opts: sh([...o]), ans }; } },
    { g: () => { const q = follow("lv:cox2", 3, 2), yes = Math.random() < 0.5, said = yes ? q.ans : rp(q.opts.filter((x) => x !== q.ans)); return ox("lv:cox2", `🤖가 명령대로 가면 ${said}에 도착해요.`, yes, q.big); } }
  ],
  // 3단계: 반복 블록
  [
    { g: () => { const a = rp(ARROWS), n = R(3, 5), mk = (x: string, k: number) => `🔁 ${x} ${k}번`; const o = new Set([mk(a, n)]); for (const c of sh([mk(a, n - 1), mk(a, n + 1), mk(rp(ARROWS.filter((x) => x !== a)), n)])) o.add(c); return { t: "lv:cloop", big: `<div class="cmdline">${a.repeat(n)}</div>`, bk: "html", sub: "같은 명령을 반복 블록으로 바꾸면 어느 것일까요?", opts: sh([...o]), ans: mk(a, n) }; } },
    { g: () => { const k = R(2, 4), c = R(2, 3); return keypad("lv:cloopk", `손뼉 ${c}번 치기를 ${k}번 반복해요. 손뼉을 모두 몇 번 칠까요?`, k * c, `<div class="cmdline">🔁 ${k}번 { ${"👏".repeat(c)} }</div>`, `${k}번 반복해요. 한 번에 손뼉을 ${c}번 쳐요. 손뼉을 모두 몇 번 칠까요?`, "html"); } },
    { g: () => { const P = rp([["👏", "🦶"], ["👏", "👏", "🦶"], ["🙌", "👏"], ["🦶", "🦶", "👏"]]), seq = [...P, ...P, ...P].slice(0, P.length * 2 + 1), nx = [...P, ...P, ...P][seq.length]; return { t: "lv:cpat", big: `<div class="cmdline">${seq.join(" ")} ❓</div>`, bk: "html", sub: "규칙대로 반복해요. ❓에 올 동작은?", opts: ["👏", "🦶", "🙌"], ans: nx }; } },
    { g: () => robot("lv:crobotl", 4, 3, 5, true) },
    { g: () => { const a = rp(ARROWS), n = R(2, 4), yes = Math.random() < 0.5, m = yes ? n : n + 1; return ox("lv:cox3", `🔁 ${a} ${n}번 은 ${a.repeat(m)} 와 같아요.`, yes, "🔁"); } },
    { g: () => { const a = rp(ARROWS), n = R(3, 5), K = ["", "", "두", "세", "네", "다섯"]; const mk = (x: string, k: number) => `🔁 ${x} ${k}번`; const o = new Set([mk(a, n), mk(a, n - 1), mk(rp(ARROWS.filter((x) => x !== a)), n), mk(a, n + 1)]); return { t: "lv:cloopL", f: "listen" as const, x: { say: `${AR_KO[a]} 한 칸 가기를 ${K[n]} 번 반복해요`, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 반복 블록을 골라요", voice: `${AR_KO[a]} 한 칸 가기를 ${K[n]} 번 반복해요. 알맞은 반복 블록을 골라요`, opts: sh([...o]), ans: mk(a, n) }; } },
    { g: () => { const P = sh(["👏", "🦶", "🙌"]), seq = [...P, P[0]]; return slots("lv:cpato", "order", "규칙대로 반복되도록 카드를 놓아요", [...seq, null, null], [P[1], P[2]], [], { voice: "규칙대로 반복되도록 카드를 놓아요" }); } },
    { g: () => match("lv:cloopm", "반복 블록과 같은 명령을 이어요", pick(ARROWS, 3).map((a, i) => { const n = i + 2; return [`🔁 ${a} ${n}번`, a.repeat(n)] as [string, string]; })) }
  ],
  // 4단계: 만약 ~이면
  [
    { g: bk("lv:cif", IF_B) },
    { g: () => sort("lv:cifs", "만약 과일이면 🧺 바구니에, 아니면 📦 상자에 담아요", "🧺 과일", "📦 과일 아님", COND_ITEMS.fruit.map(L), COND_ITEMS.toy.map(L), 6) },
    { g: OXB("lv:cox4", C4_OX) },
    { g: () => { const s = R(1, 3), m = R(1, 3); return keypad("lv:cifk", "⭐은 1점, 🌙은 2점이에요. 모두 더하면 몇 점일까요?", s + m * 2, `<div class="cmdline">${sh([...Array(s).fill("⭐"), ...Array(m).fill("🌙")]).join(" ")}</div>`, "별은 1점, 달은 2점이에요. 모두 더하면 몇 점일까요?", "html"); } },
    { g: () => match("lv:cifm", "만약 ~이면? 알맞은 행동을 이어요", pick([["🔴 빨간불이면", "멈춰요"], ["🌧️ 비가 오면", "우산을 써요"], ["🌙 밤이 되면", "잠을 자요"], ["🥶 추우면", "외투를 입어요"]] as [string, string][], 3)) },
    { g: () => { const c = rp([["🔴", "빨간", "왼쪽 상자"], ["🔵", "파란", "오른쪽 상자"], ["🟡", "노란", "가운데 상자"]]); return { t: "lv:cifl", f: "listen" as const, x: { say: `${c[1]} 공이 나왔어요`, lang: "ko-KR" }, big: "🎧", sub: "빨간 공은 왼쪽, 노란 공은 가운데, 파란 공은 오른쪽 상자에 넣어요. 잘 듣고 어느 상자인지 골라요", voice: `${c[1]} 공이 나왔어요. 빨간 공은 왼쪽, 파란 공은 오른쪽, 노란 공은 가운데 상자에 넣어요. 어느 상자에 넣을까요?`, opts: ["왼쪽 상자", "가운데 상자", "오른쪽 상자"], ans: c[2] }; } }
  ],
  // 5단계: 디버깅 · 종합
  [
    { g: () => robot("lv:crobot5", 4, 4, 6), w: 2 },
    { g: () => debug("lv:cdebug"), w: 2 },
    { g: () => follow("lv:cfollow5", 4, 4) },
    { g: () => { const r = robot("lv:cox5", 3, 2, 4), yes = Math.random() < 0.5, said = yes ? r.ans : rp(r.opts.filter((x) => x !== r.ans)); return ox("lv:cox5", `이 명령대로 가면 🤖가 ⭐에 도착해요. <span class="cmdline">${said}</span>`, yes, r.big); } },
    { g: () => match("lv:cloopm5", "반복 블록과 같은 명령을 이어요", pick(ARROWS, 3).map((a, i) => { const n = i + 3; return [`🔁 ${a} ${n}번`, a.repeat(n)] as [string, string]; })) },
    { g: () => { const n = R(3, 6); return keypad("lv:ctrack5", "🤖가 🔁 반복 블록으로 ⭐까지 가요. ➡️를 몇 번 반복해야 할까요?", n, `<div class="track">🤖${"<i></i>".repeat(n - 1)}⭐</div>`, undefined, "html"); } },
    { g: () => { const r = rp(ROUTINE.slice(0, 4)); return slots("lv:corder5", "order", "로봇에게 순서대로 명령해요. 명령 카드를 놓아요", [null, null, null], r.map(growLab), [], { voice: "로봇에게 순서대로 명령해요" }); } },
    { g: () => { const a = rp(ARROWS), b = rp(ARROWS.filter((x) => (AR[x][0] === 0) !== (AR[a][0] === 0))), n = R(2, 3), m = R(2, 3); const s = `${AR_KO[a]} ${n}칸, ${AR_KO[b]} ${m}칸`; const ans = `${a}×${n} ${b}×${m}`; return { t: "lv:cloopl", f: "listen" as const, x: { say: s, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 들은 명령을 골라요", voice: `${s}. 들은 명령을 골라요`, opts: sh([ans, `${a}×${m} ${b}×${n}`, `${b}×${n} ${a}×${m}`, `${a}×${n + 1} ${b}×${m}`].filter((x, i, arr) => arr.indexOf(x) === i)), ans }; } }
  ]
];
export const _sac = { SOUND, SENSE, HOME, SFOOD, PLANT, countRows, nums, jo };
