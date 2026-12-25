/**
 * 📖 76단계: 이야기 모험 — 지역마다 짧은 이야기 네 편(한 편이 지도 한 단계)
 *   만나기 → 단서 찾기(문제) → 놀이 → 해결하기(조금 더 어려운 문제) → 선물
 * 여기에는 이야기 · 문제 자료만 있어요. 화면과 움직임은 ui/quest.ts
 */
import { R, rp, sh } from "../core/util";
import { mix, nums, rep, listen, GAE, SET, type Card, type Quest } from "./questKit";
import { SPROUT } from "./questSprout";
import { COMPASS, COMPASS_DIR } from "./questCompass";
import { CRYSTAL, CRYSTAL_DIR } from "./questCrystal";
import { PACK, PACK_DIR } from "./questPack";
import { LAVA, LAVA_DIR } from "./questLava";
import { STARLIGHT, STAR_DIR } from "./questStar";
import { QUEST_ART } from "./questArt";
export * from "./questKit";

const FARM: Quest = {
  intro: "큰바람이 불어 아기 동물들이 흩어졌어요",
  ep: [
    {
      icon: "🐥", name: "사라진 병아리", gift: "엄마 닭이 활짝 웃어요",
      make: () => {
        const a = R(2, 3), b = 5 - a;
        return [
          { k: "tell", part: 0, bg: "yard", say: "간밤에 큰바람이 불었어요. 휘이잉!", cast: [["hen", 32, 6, 44, "sad"], ["nuri", 78, 5, 32]] },
          { k: "tell", part: 0, bg: "yard", say: "“우리 병아리들이 없어졌어요. 꼬꼬댁!”", snd: "hen", cast: [["hen", 38, 6, 56, "sad"], ["nuri", 82, 5, 30]] },
          listen("hen", "병아리는 엄마 소리를 듣고 와요. 엄마 닭 소리는 어느 상자일까요?", 1, "yard"),
          { k: "pick", part: 1, s: "s", t: "q:print", bg: "path", say: "땅에 발자국이 있어요. 병아리 발자국은 어느 것일까요?", ...mix<Card>({ pic: "print-hen" }, [{ pic: "print-cow" }, { pic: "print-dog" }]), hint: "병아리는 발가락이 가늘고 길어요." },
          { k: "pick", part: 1, s: "h", t: "q:name", bg: "path", say: "집 앞에 이름표가 있어요. ‘병아리’ 이름표를 찾아요.", ...mix<Card>({ txt: "병아리" }, sh([{ txt: "항아리" }, { txt: "강아지" }, { txt: "개구리" }]).slice(0, 2)), hint: "‘병’으로 시작하는 이름표를 찾아봐요." },
          { k: "hide", part: 2, bg: "yard", say: "어디선가 삐악삐악! 병아리 다섯 마리를 찾아요.", baby: "chick", snd: "pop", n: 5, done: "우아! 다섯 마리를 모두 찾았어요." },
          { k: "give", part: 3, s: "m", t: "q:give", bg: "yard", say: "배고픈 병아리 다섯 마리에게 옥수수 알을 하나씩 줘요.", food: "corn", n: 5, pool: 8, show: rep("chick", 5), hint: "병아리와 옥수수 알의 수가 똑같아야 해요." },
          { k: "pick", part: 3, s: "m", t: "q:add", bg: "yard", say: `둥지 안에 ${GAE[a]} 마리, 둥지 밖에 ${GAE[b]} 마리. 모두 몇 마리일까요?`, show: [...rep("chick", a), { txt: "+" }, ...rep("chick", b)], ...nums(5), hint: "병아리를 하나씩 손가락으로 짚으며 세어 봐요." },
          { k: "pick", part: 3, s: "e", t: "q:en", bg: "yard", say: "영어로 엄마를 불러요. 잘 듣고 골라요.", en: "hen", ...mix<Card>({ pic: "hen" }, [{ pic: "pig" }, { pic: "sheep" }]), hint: "헨! 꼬꼬댁 우는 동물이에요." },
          { k: "tell", part: 4, bg: "yard", end: true, say: "“찾아 줘서 고마워요!” 엄마 닭이 병아리들을 꼭 안았어요.", snd: "hen", cast: [["hen", 48, 8, 50, "joy"], ["chick", 14, 5, 18, "hop"], ["chick", 30, 2, 16, "hop2"], ["chick", 68, 2, 17, "hop"], ["chick", 84, 6, 18, "hop2"], ["chick", 90, 24, 15, "hop"]] }
        ];
      }
    },
    {
      icon: "🐮", name: "송아지 발자국", gift: "엄마 소가 송아지를 만났어요",
      make: () => {
        const n = R(6, 8);
        return [
          { k: "tell", part: 0, bg: "path", say: "“음매, 우리 송아지 못 봤나요?” 엄마 소가 울먹여요.", snd: "cow", cast: [["cow", 34, 6, 54, "sad"], ["nuri", 82, 5, 30]] },
          listen("cow", "송아지가 엄마 소리를 기다려요. 엄마 소 소리는 어느 상자일까요?", 1, "path"),
          { k: "pick", part: 1, s: "s", t: "q:print", bg: "path", say: "길이 세 갈래예요. 송아지가 지나간 길은 어디일까요?", ...mix<Card>({ pic: "print-cow" }, [{ pic: "print-duck" }, { pic: "print-dog" }]), hint: "송아지 발굽은 둘로 갈라져 있어요." },
          { k: "pick", part: 1, s: "h", t: "q:baby", bg: "path", say: "소의 아기는 뭐라고 부를까요?", show: [{ pic: "cow" }], ...mix<Card>({ txt: "송아지" }, sh([{ txt: "망아지" }, { txt: "강아지" }, { txt: "병아리" }]).slice(0, 2)), hint: "망아지는 말의 아기, 강아지는 개의 아기예요." },
          { k: "trail", part: 2, bg: "path", say: "하나부터 차례대로 발자국을 눌러 따라가요!", who: "calf", n: 9, done: "저기 있다! 송아지를 찾았어요." },
          { k: "give", part: 3, s: "m", t: "q:give", bg: "path", say: `송아지가 배고프대요. 풀을 ${GAE[n]} 묶음 줘요.`, food: "grass", n, pool: 10, show: [{ pic: "calf" }], hint: "하나씩 옮기며 소리 내어 세어 봐요." },
          { k: "pick", part: 3, s: "s", t: "q:milk", bg: "path", say: "엄마 소가 우리에게 주는 것은 무엇일까요?", show: [{ pic: "cow" }], ...mix<Card>({ pic: "milk", txt: "우유" }, [{ pic: "egg", txt: "달걀" }, { pic: "honey", txt: "꿀" }]), hint: "하얗고 고소한 마실 것이에요." },
          { k: "order", part: 3, s: "m", t: "q:size", bg: "path", say: "키가 작은 친구부터 차례로 눌러 줄을 세워요.", opts: sh([{ pic: "chick", n: 1 }, { pic: "lamb", n: 2 }, { pic: "cow", n: 3 }]), seq: [1, 2, 3], hint: "가장 작은 친구가 맨 앞이에요." },
          { k: "tell", part: 4, bg: "path", end: true, say: "“음매!” 송아지가 엄마 품으로 달려갔어요.", snd: "cow", cast: [["cow", 36, 7, 56, "joy"], ["calf", 74, 4, 32, "hop"], ["nuri", 88, 30, 22, "hop2"]] }
        ];
      }
    },
    {
      icon: "🐑", name: "울타리를 넘은 아기 양", gift: "울타리가 튼튼해졌어요",
      make: () => {
        const s = R(3, 6), c = sh(["#ff8fb3", "#7cc4ff", "#ffd45e"]);
        return [
          { k: "tell", part: 0, bg: "hill", say: "울타리가 와르르! 아기 양들이 언덕으로 나갔어요.", cast: [["sheep", 36, 6, 50, "sad"], ["nuri", 82, 5, 30]] },
          listen("sheep", "아기 양이 엄마를 찾아요. 엄마 양 소리는 어느 상자일까요?", 1, "hill"),
          { k: "pick", part: 1, s: "s", t: "q:wool", bg: "hill", say: "포근한 털장갑은 누구의 털로 만들까요?", show: [{ pic: "gloves" }], ...mix<Card>({ pic: "sheep" }, [{ pic: "pig" }, { pic: "hen" }]), hint: "털이 몽실몽실 많은 친구예요." },
          { k: "pick", part: 1, s: "h", t: "q:first", bg: "hill", say: "‘양’과 같은 소리로 시작하는 것은 무엇일까요?", show: [{ pic: "sheep", txt: "양" }], ...mix<Card>({ pic: "socks", txt: "양말" }, [{ pic: "cap", txt: "모자" }, { pic: "gloves", txt: "장갑" }]), hint: "입을 크게 벌려 ‘양—’ 하고 말해 봐요." },
          { k: "jump", part: 2, bg: "hill", say: "아기 양이 울타리 앞에 오면 ‘폴짝!’을 눌러요.", who: "lamb", n: 5, done: "폴짝! 다섯 마리가 모두 돌아왔어요." },
          { k: "pick", part: 3, s: "m", t: "q:seq", bg: "hill", say: "울타리를 고쳐요. 빈 곳에 들어갈 숫자는 무엇일까요?", show: [{ n: s }, { n: s + 1 }, { txt: "?" }, { n: s + 3 }], ...nums(s + 2), hint: `${SET[s]}부터 하나씩 커져요. 차례로 세어 봐요.` },
          { k: "pick", part: 3, s: "m", t: "q:pattern", bg: "hill", say: "색깔이 차례로 되풀이돼요. 다음 색은 무엇일까요?", show: [c[0], c[1], c[2], c[0], c[1]].map((col) => ({ col })), ...mix<Card>({ col: c[2] }, [{ col: c[0] }, { col: c[1] }]), hint: "처음부터 색 이름을 소리 내어 읽어 봐요." },
          { k: "pick", part: 3, s: "e", t: "q:en", bg: "hill", say: "영어로 불러요. 잘 듣고 골라요.", en: "sheep", ...mix<Card>({ pic: "sheep" }, [{ pic: "cow" }, { pic: "hen" }]), hint: "매애 하고 우는 동물이에요. 다시 들어 봐요." },
          { k: "tell", part: 4, bg: "hill", end: true, say: "“매애, 고마워요!” 이제 울타리가 튼튼해요.", snd: "sheep", cast: [["sheep", 36, 8, 50, "joy"], ["lamb", 72, 4, 26, "hop"], ["lamb", 90, 9, 22, "hop2"], ["nuri", 80, 32, 24]] }
        ];
      }
    },
    {
      icon: "🎉", name: "불 꺼진 농장 잔치", gift: "농장에 불빛이 돌아왔어요",
      make: () => {
        const a = R(3, 5), b = R(2, 4), k = a + b, inv = rp(["함께 놀자", "잔치에 와"]);
        return [
          { k: "tell", part: 0, bg: "dusk", say: "저녁이 되었어요. 그런데 잔치 불이 모두 꺼졌어요!", cast: [["pig", 34, 6, 46, "sad"], ["nuri", 80, 5, 32]] },
          listen("pig", "깜깜해서 아무도 안 보여요. 돼지 소리는 어느 상자일까요?", 1, "dusk"),
          { k: "pick", part: 1, s: "h", t: "q:card", bg: "dusk", say: `초대장을 읽어요. ‘${inv}’라고 쓴 초대장은 어느 것일까요?`, ...mix<Card>({ txt: inv }, inv === "함께 놀자" ? [{ txt: "함께 먹자" }, { txt: "혼자 놀자" }] : [{ txt: "잔치에 가" }, { txt: "학교에 와" }]), hint: "첫 글자부터 끝 글자까지 천천히 읽어 봐요." },
          { k: "pick", part: 1, s: "m", t: "q:pattern", bg: "dusk", say: "전구가 차례로 켜져요. 다음 전구는 무슨 색일까요?", show: ["#ffd45e", "#ff8fb3", "#ff8fb3", "#ffd45e", "#ff8fb3"].map((col) => ({ col })), ...mix<Card>({ col: "#ff8fb3" }, [{ col: "#ffd45e" }, { col: "#7cc4ff" }]), hint: "노랑, 분홍, 분홍이 되풀이돼요." },
          { k: "band", part: 2, bg: "dusk", say: "동물 합창단이에요. 소리를 잘 듣고 똑같이 눌러요.", who: ["hen", "cow", "sheep", "pig"], done: "멋진 합창이에요. 전구가 깜빡깜빡!" },
          { k: "pick", part: 3, s: "m", t: "q:add", bg: "dusk", say: `사과 ${GAE[a]} 개에 ${GAE[b]} 개를 더 가져왔어요. 모두 몇 개일까요?`, show: [...rep("apple", a), { txt: "+" }, ...rep("apple", b)], ...nums(k), hint: `${SET[a]} 다음부터 이어서 세어 봐요.` },
          { k: "order", part: 3, s: "h", t: "q:word", bg: "dusk", say: "글자를 차례로 눌러 ‘송아지’를 만들어요.", opts: sh([{ txt: "송", n: 1 }, { txt: "아", n: 2 }, { txt: "지", n: 3 }]), seq: [1, 2, 3], hint: "천천히 말해 봐요. 송, 아, 지." },
          { k: "pick", part: 3, s: "e", t: "q:en", bg: "dusk", say: "마지막 손님을 영어로 불러요. 잘 듣고 골라요.", en: "pig", ...mix<Card>({ pic: "pig" }, [{ pic: "sheep" }, { pic: "cow" }]), hint: "피그! 꿀꿀 우는 동물이에요." },
          { k: "tell", part: 4, bg: "party", end: true, say: "반짝! 불이 켜졌어요. 농장 친구들이 다 함께 춤을 춰요.", snd: "cow", cast: [["cow", 24, 24, 38, "joy"], ["sheep", 74, 24, 36, "hop"], ["hen", 16, 3, 28, "hop2"], ["nuri", 48, 4, 32, "joy"], ["pig", 82, 3, 32, "hop"], ["chick", 34, 1, 14, "hop"], ["chick", 64, 1, 14, "hop2"]] }
        ];
      }
    }
  ]
};

/**
 * 지역 번호 → 이야기(없는 지역은 예전처럼 10문제 퀴즈)
 * 새 섬은 그림이 들어온 곳부터 열려요. 섬의 마지막 성은 앞 마을 친구들이 모두 나와서 여섯 곳 그림이 다 있어야 열려요
 */
const ISLES: { q: Record<number, Quest>; dir: Record<number, string>; /** 다른 곳 그림도 쓰는 곳 */ also?: Record<number, string[]>; /** 아직 녹음하는 중이라 닫아 둔 섬 */ wait?: boolean }[] = [
  { q: COMPASS, dir: COMPASS_DIR, also: { 10: ["clock"] } },
  { q: CRYSTAL, dir: CRYSTAL_DIR },
  { q: PACK, dir: PACK_DIR, wait: true },
  { q: LAVA, dir: LAVA_DIR, wait: true },
  { q: STARLIGHT, dir: STAR_DIR, wait: true }
];
const ART = new Set(Object.values(QUEST_ART));
/** VITE_QUEST=1 로 빌드하면 그림이 없어도 미리 볼 수 있어요(확인용) */
/** 시험용: 수정 섬부터를 예전 10문제 퀴즈로(그림을 못 받은 곳과 같은 길). 퀴즈 틀을 지도에서도 계속 시험해요 */
const oldQuiz = (i: number) => { try { return i >= 12 && localStorage.getItem("kk-oldquiz") === "1"; } catch { return false; } };
export const questReady = (i: number) => { const L = ISLES.find((x) => x.dir[i]); return import.meta.env?.VITE_QUEST === "1" || !!L && !L.wait && (i % 6 === 5 ? Object.values(L.dir).every((d) => ART.has(d)) : [L.dir[i], ...(L.also?.[i] || [])].every((d) => ART.has(d))); };
/** 그림을 기다리는 곳까지 모두(시험 · 녹음 모으기) */
export const ALL_QUESTS: Record<number, Quest> = { 2: FARM, ...SPROUT, ...Object.assign({}, ...ISLES.map((x) => x.q)) };
export const QUESTS: Record<number, Quest> = Object.fromEntries(Object.entries(ALL_QUESTS).filter(([i]) => Number(i) < 6 || questReady(Number(i))));
export const questOf = (i: number): Quest | undefined => oldQuiz(i) ? undefined : QUESTS[i];
