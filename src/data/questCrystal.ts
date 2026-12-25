/**
 * 💎 86단계: 수정 섬 여섯 곳 이야기(별빛 하늘 · 지구 지킴이 · 퍼즐 동굴 · 이야기 도서관 · 세계 여행 · 지혜왕의 성)
 * 지혜왕의 수정 등불이 꺼졌어요 → 다섯 마을에서 색깔 수정을 하나씩 받아요 → 성에서 등불을 켜고 세 번째 별 조각을 찾아요
 * 나침반 섬보다 한 걸음 어려워요: 열이 넘는 셈 · 뛰어 세기 · 단서 두 개로 찾기 · 끝말잇기 · 말한 자리에 놓기
 */
import { R, rp, sh } from "../core/util";
import { ask, end, eng, GAE, I, line, num, rep, SET, T, tell, word, type Card, type Quest } from "./questKit";

const TEEN = ["열", "열한", "열두", "열세", "열네", "열다섯", "열여섯"];
/** 별자리 자리(가운데 x%, 바닥에서 y%) */

const BOAT: [number, number][] = [[14, 36], [30, 18], [70, 18], [86, 36], [50, 36], [50, 68], [20, 48]];

// ───────── 🌙 별빛 하늘 ─────────
const SKY: Quest = {
  intro: "꼬마 별이 빛을 잃고 하늘에서 떨어졌어요",
  ep: [
    { icon: "⭐", name: "빛을 잃은 꼬마 별", gift: "꼬마 별이 다시 반짝여요", make: () => {
      const k = R(3, 6), n = R(6, 8);
      return [
        tell("sk-hill", "톡! 하늘에서 꼬마 별이 떨어졌어요.", [["star-sad", 36, 6, 46, "sad"], ["nuri-look", 82, 4, 32]]),
        tell("sk-hill", "“빛을 잃어서 집에 돌아갈 수가 없어.”", [["star-sad", 40, 6, 52, "sad"]]),
        ask(1, "sk-hill", "s", "sky", "별은 언제 가장 잘 보일까요?", I("sky-night"), [I("sky-noon"), I("sky-morning")], "해가 지고 깜깜해지면 하늘을 올려다봐요."),
        ask(1, "sk-hill", "h", "mimic", "‘반짝반짝’은 어떤 모습을 흉내 낸 말일까요?", T("별이 빛나는 모습"), [T("비가 내리는 모습"), T("물이 끓는 모습")], "작은 빛이 켜졌다 꺼졌다 해요."),
        num(1, "sk-hill", "ten", `별 열 개 한 묶음과 ${GAE[k]} 개예요. 모두 몇 개일까요?`, 10 + k, `열 다음부터 ${GAE[k]} 번 더 세어 봐요.`, [{ n: 10 }, T("+"), ...rep("bigstar", k)]),
        { k: "rub", part: 2, bg: "sk-hill", say: "꼬마 별을 손가락으로 쓱쓱 문질러 빛나게 해요.", items: ["star-sad"], to: "star", hits: 20, done: "반짝! 꼬마 별에 빛이 돌아왔어요." },
        num(3, "sk-hill", "need", `빛 조각이 열 개 필요해요. ${GAE[n]} 개를 모았어요. 몇 개 더 필요할까요?`, 10 - n, "흐린 조각을 하나씩 세어 봐요.", Array.from({ length: 10 }, (_, i) => ({ pic: "bigstar", off: i >= n }))),
        ask(3, "sk-hill", "s", "why", "낮에는 왜 별이 보이지 않을까요?", T("해가 아주 밝아서"), [T("별이 집에 가서"), T("별이 잠을 자서")], "별은 낮에도 그 자리에 있어요. 하늘이 너무 환해요."),
        eng("sk-hill", "star", "star", ["sol-sun", "cloud"], "밤하늘에서 반짝여요. 다시 들어 봐요."),
        end("sk-hill", "“고마워! 이제 조금씩 빛이 나.”", [["star", 38, 6, 52, "joy"], ["nuri", 82, 4, 32, "hop2"]])
      ];
    } },
    { icon: "🌙", name: "모양이 바뀌는 달", gift: "달의 비밀을 알게 되었어요", make: () => {
      const a = R(5, 6), b = R(4, 5);
      return [
        tell("sk-hill", "“달님은 왜 자꾸 모양이 바뀔까?”", [["star-point", 34, 6, 46], ["moon-new", 74, 40, 30, "hop"]]),
        ask(1, "sk-hill", "s", "moon", "눈썹처럼 가느다란 이 달의 이름은 무엇일까요?", T("초승달"), [T("보름달"), T("반달")], "처음 떠오르는 가느다란 달이에요.", { show: [I("moon-new")] }),
        ask(1, "sk-hill", "s", "moon", "한가위 밤에 뜨는 둥근 달은 어느 것일까요?", I("moon-full"), [I("moon-half"), I("moon-new"), I("moon-gib")], "공처럼 동그란 달을 찾아봐요."),
        ask(1, "sk-hill", "s", "why", "달은 어떻게 밝게 보일까요?", T("햇빛을 받아서"), [T("전등을 켜서"), T("불이 나서")], "달은 스스로 빛을 내지 못해요. 해님이 비춰 줘요."),
        { k: "pairs", part: 2, bg: "sk-hill", say: "달 카드를 뒤집어 똑같은 모양끼리 짝지어요.", pics: ["moon-new", "moon-half", "moon-gib", "moon-full"], hint: "어디에 있었는지 잘 기억해 봐요.", done: "달의 짝을 모두 찾았어요!" },
        line(3, "sk-hill", "s", "moon", "달이 점점 커져요. 가느다란 달부터 차례대로 눌러요.", [I("moon-new"), I("moon-half"), I("moon-gib"), I("moon-full")], "초승달, 반달, 조금 덜 찬 달, 보름달이에요."),
        num(3, "sk-hill", "add", `어제는 별을 ${GAE[a]} 개, 오늘은 ${GAE[b]} 개 보았어요. 모두 몇 개일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("bigstar", a), T("+"), ...rep("bigstar", b)]),
        word(3, "sk-hill", "보름달", "글자를 차례로 눌러 ‘보름달’을 만들어요.", "천천히 말해 봐요. 보, 름, 달."),
        end("sk-hill", "“달님은 그대로인데 비치는 곳이 바뀐 거구나!”", [["star", 34, 6, 46, "joy"], ["moon-full", 76, 40, 32, "hop"]])
      ];
    } },
    { icon: "🌍", name: "해와 지구와 달", gift: "우주를 한 바퀴 돌았어요", make: () => {
      const l = sh(["sol-sun", "sol-earth", "sol-moon", "sol-saturn"]), at = l.indexOf("sol-saturn"), N = ["첫 번째", "두 번째", "세 번째", "네 번째"];
      return [
        tell("sk-space", "꼬마 별과 손을 잡고 우주로 날아올랐어요!", [["star-point", 32, 8, 42, "hop"], ["nuri", 74, 8, 36, "hop2"]]),
        ask(1, "sk-space", "s", "space", "우리가 살고 있는 별은 어느 것일까요?", I("sol-earth", "지구"), [I("sol-sun", "해"), I("sol-saturn", "토성"), I("sol-moon", "달")], "파란 바다와 초록 땅이 있어요."),
        ask(1, "sk-space", "s", "space", "셋 가운데 가장 큰 것은 무엇일까요?", I("sol-sun", "해"), [I("sol-earth", "지구"), I("sol-moon", "달")], "멀리 있어서 작아 보이지만 아주아주 커요."),
        ask(1, "sk-space", "s", "why", "지구가 빙글빙글 돌면 무엇이 생길까요?", T("낮과 밤"), [T("산과 바다"), T("과자와 빵")], "해를 보는 쪽은 환하고, 반대쪽은 깜깜해요."),
        { k: "maze", part: 2, bg: "sk-space", say: "별 조각을 주우며 지구까지 가요. 화살표를 눌러요.", who: "star", goal: "sol-earth", w: 5, h: 5, get: "bigstar", done: "슈웅! 지구에 도착했어요." },
        ask(3, "sk-space", "m", "order", "고리가 있는 토성은 왼쪽에서 몇 번째일까요?", T(N[at]), N.filter((_, i) => i !== at).map(T), "왼쪽부터 하나씩 짚으며 세어 봐요.", { show: l.map((x) => I(x)) }),
        ask(3, "sk-space", "s", "why", "해가 없으면 지구는 어떻게 될까요?", T("춥고 깜깜해져요"), [T("아주 더워져요"), T("꽃이 많이 펴요")], "해는 빛과 따뜻함을 줘요."),
        eng("sk-space", "earth", "sol-earth", ["sol-sun", "sol-saturn"], "우리가 사는 파란 별이에요. 다시 들어 봐요."),
        end("sk-space", "“우리는 모두 넓은 우주의 친구야!”", [["star", 30, 8, 42, "joy"], ["sol-earth", 76, 40, 30, "hop"], ["nuri", 74, 6, 32, "hop2"]])
      ];
    } },
    { icon: "✨", name: "별자리 잇기", gift: "분홍 수정을 받았어요", make: () => {
      const a = rp([2, 4, 6]);
      return [
        tell("sk-hill", "“별자리를 이으면 하늘로 돌아갈 수 있어!”", [["star-point", 36, 6, 48], ["nuri-look", 82, 4, 32]]),
        ask(1, "sk-hill", "h", "mean", "‘별자리’는 무엇일까요?", T("별을 이어 만든 그림"), [T("별이 앉는 의자"), T("별을 파는 가게")], "별과 별을 줄로 이으면 모양이 생겨요."),
        num(1, "sk-hill", "skip", "둘씩 뛰어 세어요. 빈 곳에 올 수는 무엇일까요?", a + 4, "수가 둘씩 커져요. 한 칸을 건너뛰어 봐요.", [{ n: a }, { n: a + 2 }, T("?"), { n: a + 6 }]),
        ask(1, "sk-hill", "s", "riddle", "밤에 뜨고 모양이 자꾸 바뀌는 것은 무엇일까요?", I("sol-moon", "달"), [I("sol-sun", "해"), I("cloud", "구름")], "둥글었다가 눈썹처럼 가늘어져요."),
        { k: "stars", part: 2, bg: "sk-hill", say: "둘씩 뛰어 세며 별을 이어 별자리를 만들어요!", pts: BOAT, by: 2, more: [[6, 4], [4, 0]], done: "우아! 하늘에 돛단배가 떴어요." },
        num(3, "sk-hill", "sub", "별 일곱 개 가운데 두 개가 구름에 숨었어요. 몇 개가 보일까요?", 5, "흐린 별을 빼고 세어 봐요.", Array.from({ length: 7 }, (_, i) => ({ pic: "bigstar", off: i > 4 }))),
        word(3, "sk-hill", "별자리", "글자를 차례로 눌러 ‘별자리’를 만들어요.", "천천히 말해 봐요. 별, 자, 리."),
        ask(3, "sk-hill", "h", "answer", "친구가 고맙다고 해요. 어떻게 대답할까요?", T("도와줄 수 있어서 기뻐"), [T("흥, 저리 가"), T("다시는 안 도와줘")], "듣는 친구의 마음이 따뜻해지는 말을 골라요."),
        end("sk-hill", "“이건 하늘에서 온 분홍 수정이야. 안녕!”", [["star", 38, 34, 42, "joy"], ["cry-pink", 74, 30, 22, "hop"], ["nuri", 52, 3, 34, "hop2"]])
      ];
    } }
  ]
};

// ───────── ♻️ 지구 지킴이 ─────────
const ECO: Quest = {
  intro: "쓰레기가 많아져서 지구가 아파요",
  ep: [
    { icon: "🗑️", name: "쓰레기로 덮인 공원", gift: "공원이 깨끗해졌어요", make: () => {
      const a = R(4, 6), b = R(4, 5), k = R(3, 5);
      return [
        tell("ec-dirty", "공원이 쓰레기로 뒤덮였어요. 아기 곰이 울상이에요.", [["polar-worry", 36, 5, 50, "sad"], ["nuri-look", 82, 4, 32]]),
        ask(1, "ec-dirty", "s", "recycle", "다 마신 물병은 어느 통에 넣을까요?", I("bin-plastic", "플라스틱"), [I("bin-paper", "종이"), I("bin-can", "캔")], "투명하고 가벼운 병은 플라스틱이에요.", { show: [I("bottle")] }),
        ask(1, "ec-dirty", "h", "mean", "‘분리수거’는 무슨 뜻일까요?", T("쓰레기를 나누어 모아요"), [T("쓰레기를 땅에 묻어요"), T("쓰레기를 강에 던져요")], "종이는 종이끼리, 캔은 캔끼리!"),
        num(1, "ec-dirty", "add", `캔 ${GAE[a]} 개와 병 ${GAE[b]} 개를 주웠어요. 모두 몇 개일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("can", a), T("+"), ...rep("bottle", b)]),
        { k: "sort", part: 2, bg: "ec-dirty", bg2: ["ec-clean", 1], say: "쓰레기를 나누어 알맞은 통에 넣어요.", items: sh([{ pic: "paper", b: 0 }, { pic: "letter", b: 0 }, { pic: "bottle", b: 1 }, { pic: "bottle", b: 1 }, { pic: "can", b: 2 }, { pic: "can", b: 2 }]), bins: [{ txt: "종이", pic: "bin-paper", col: "#a9cdf5" }, { txt: "플라스틱", pic: "bin-plastic", col: "#ffe08a" }, { txt: "캔", pic: "bin-can", col: "#d5d9e2" }], hint: "무엇으로 만들었는지 생각해 봐요.", done: "와! 공원이 몰라보게 깨끗해졌어요." },
        num(3, "ec-clean", "sub", `쓰레기 열두 개 가운데 ${GAE[k]} 개를 치웠어요. 몇 개가 남았을까요?`, 12 - k, "흐린 것을 빼고 남은 것을 세어 봐요.", Array.from({ length: 12 }, (_, i) => ({ pic: "can", off: i >= 12 - k }))),
        ask(3, "ec-clean", "s", "recycle", "음식이 묻은 통은 어떻게 버릴까요?", T("깨끗이 씻어서 버려요"), [T("그냥 던져요"), T("길에 놓아둬요")], "깨끗해야 새 물건으로 다시 태어나요."),
        eng("ec-clean", "tree", "tree", ["flower-joy", "house"], "잎이 있고 키가 크게 자라요. 다시 들어 봐요."),
        end("ec-clean", "“숨쉬기가 편해졌어요. 고마워요!”", [["polar", 38, 5, 50, "joy"], ["nuri", 82, 4, 32, "hop2"]])
      ];
    } },
    { icon: "💧", name: "똑똑 새는 물", gift: "소중한 물을 지켰어요", make: () => {
      const a = R(3, 4), b = R(2, 3), c = R(2, 3);
      return [
        tell("ec-clean", "똑, 똑, 똑! 어디선가 물이 새고 있어요.", [["polar-worry", 34, 5, 46, "sad"], ["tap-on", 78, 14, 32]]),
        ask(1, "ec-clean", "s", "save", "이를 닦을 때 물은 어떻게 쓸까요?", T("컵에 받아서 써요"), [T("계속 틀어 놓아요"), T("바닥에 뿌려요")], "쓸 만큼만 담아 두면 아낄 수 있어요."),
        ask(1, "ec-clean", "s", "water", "우리가 마시는 물은 어디에서 올까요?", T("비가 모인 강에서"), [T("달나라에서"), T("텔레비전에서")], "하늘에서 내린 물이 흘러 모여요."),
        ask(1, "ec-clean", "h", "mimic", "물방울이 떨어지는 소리는 무엇일까요?", T("똑똑"), [T("쿨쿨"), T("부릉부릉")], "작은 물방울이 하나씩 떨어져요.", { show: [I("drop")] }),
        { k: "off", part: 2, bg: "ec-clean", say: "물이 나오는 수도꼭지를 얼른 눌러 잠가요!", on: "tap-on", off: "tap-off", n: 8, hint: "물이 콸콸 나오는 것을 눌러요.", done: "모두 잠갔어요! 물을 아꼈어요." },
        num(3, "ec-clean", "three", `물을 ${GAE[a]} 컵, ${GAE[b]} 컵, ${GAE[c]} 컵 아꼈어요. 모두 몇 컵일까요?`, a + b + c, `${SET[a]} 다음부터 차례로 더 세어 봐요.`, [...rep("drop", a), T("+"), ...rep("drop", b), T("+"), ...rep("drop", c)]),
        ask(3, "ec-clean", "s", "save", "아무도 없는 방의 불은 어떻게 할까요?", T("딱! 하고 꺼요"), [T("더 많이 켜요"), T("그대로 둬요")], "쓰지 않는 불은 전기를 먹어요.", { show: [I("lamp-on")] }),
        word(3, "ec-clean", "물방울", "글자를 차례로 눌러 ‘물방울’을 만들어요.", "천천히 말해 봐요. 물, 방, 울."),
        end("ec-clean", "“물 한 방울도 소중해요!”", [["polar", 34, 5, 48, "joy"], ["tap-off", 78, 14, 30, "hop"]])
      ];
    } },
    { icon: "🌱", name: "다시 쓰는 장난감", gift: "빈 병이 화분이 되었어요", make: () => {
      const c = sh(["#e5483f", "#ffd23f", "#3f8ee8"]), k = R(4, 7);
      return [
        tell("ec-clean", "“빈 병을 버리지 말고 새로 만들어 볼까요?”", [["polar-bottle", 38, 5, 50], ["nuri", 82, 4, 32]]),
        ask(1, "ec-clean", "a", "make", "빈 병에 콩을 넣고 흔들면 무엇이 될까요?", T("찰찰 소리 나는 악기"), [T("따뜻한 이불"), T("맛있는 과자")], "콩이 병 속에서 부딪혀요."),
        ask(1, "ec-clean", "s", "recycle", "다시 쓸 수 있는 것은 무엇일까요?", T("깨끗한 빈 상자"), [T("코 푼 휴지"), T("썩은 사과")], "깨끗하고 튼튼한 것을 골라요."),
        ask(1, "ec-clean", "m", "pattern", "병뚜껑을 차례대로 놓아요. 빈 곳에 올 색을 골라요.", { col: c[1] }, [{ col: c[0] }, { col: c[2] }], "처음부터 색 이름을 소리 내어 말해 봐요.", { show: [{ col: c[0] }, { col: c[1] }, { col: c[1] }, { col: c[0] }, { col: c[1] }, T("?")] }),
        { k: "maze", part: 2, bg: "ec-clean", say: "빈 병 세 개를 주워 통까지 가요. 화살표를 눌러요.", who: "polar", goal: "bin-plastic", w: 5, h: 5, get: "bottle", done: "빈 병을 모두 모았어요!" },
        line(3, "ec-clean", "s", "make", "병 화분을 만드는 차례대로 눌러요.", [T("병을 깨끗이 씻어요"), T("흙을 담아요"), T("씨앗을 심어요")], "더러운 병은 먼저 닦아야 해요."),
        num(3, "ec-clean", "sub", `빈 병 열 개 가운데 ${GAE[k]} 개로 화분을 만들었어요. 몇 개 남았을까요?`, 10 - k, "흐린 병을 빼고 세어 봐요.", Array.from({ length: 10 }, (_, i) => ({ pic: "bottle", off: i >= 10 - k }))),
        eng("ec-clean", "bear", "polar", ["rabbit", "cat"], "추운 북극에 사는 하얀 동물이에요. 다시 들어 봐요."),
        end("ec-clean", "“버리는 병에서 새싹이 자라요!”", [["polar-sprout", 38, 5, 52, "joy"], ["nuri", 82, 4, 32, "hop2"]])
      ];
    } },
    { icon: "🧊", name: "아기 북극곰의 집", gift: "초록 수정을 받았어요", make: () => [
      tell("ec-ice", "“날이 더워서 우리 집 얼음이 자꾸 녹아요.”", [["polar-worry", 38, 5, 50, "sad"], ["nuri-look", 82, 4, 32]]),
      ask(1, "ec-ice", "s", "ice", "지구가 더워지면 북극 얼음은 어떻게 될까요?", T("녹아서 작아져요"), [T("점점 커져요"), T("초록색이 돼요")], "따뜻한 손에 얼음을 올려놓은 것과 같아요."),
      ask(1, "ec-ice", "s", "save", "가까운 곳에 갈 때 지구가 좋아하는 것은 무엇일까요?", I("bike", "자전거"), [I("car", "자동차"), I("plane", "비행기")], "나쁜 연기가 나오지 않아요."),
      ask(1, "ec-ice", "h", "opposite", "‘아껴 써요’와 반대인 말은 무엇일까요?", T("마구 써요"), [T("조금 써요"), T("나눠 써요")], "아무렇게나 많이 쓰는 모습이에요."),
      { k: "find", part: 2, bg: "ec-ice", say: "지구를 아끼는 그림만 모두 찾아 눌러요.", yes: ["tap-off", "lamp-off", "bike", "polar-sprout"], no: ["tap-on", "lamp-on", "car", "plane"], hint: "잠근 물, 꺼진 불, 새싹을 찾아봐요.", done: "지구가 시원해지고 있어요!" },
      num(3, "ec-ice", "group", "나무를 다섯 그루씩 두 줄 심었어요. 모두 몇 그루일까요?", 10, "다섯 다음부터 다섯 번 더 세어 봐요.", [...rep("tree", 5), T("+"), ...rep("tree", 5)]),
      ask(3, "ec-ice", "s", "promise", "지구를 지키는 약속은 무엇일까요?", T("안 쓰는 불은 꺼요"), [T("물을 틀어 놓아요"), T("휴지를 많이 써요")], "오늘부터 바로 할 수 있는 일이에요."),
      word(3, "ec-ice", "지킴이", "글자를 차례로 눌러 ‘지킴이’를 만들어요.", "지키는 사람이에요. 지, 킴, 이."),
      end("ec-ice", "“집이 단단해졌어요! 초록 수정을 줄게요.”", [["polar", 34, 5, 48, "joy"], ["cry-green", 68, 28, 22, "hop"], ["nuri", 84, 4, 30, "hop2"]])
    ] }
  ]
};

// ───────── 💎 퍼즐 동굴 ─────────
const CRY = ["cry-pink", "cry-yellow", "cry-blue", "cry-purple"], CRYN: Record<string, string> = { "cry-pink": "분홍", "cry-yellow": "노란", "cry-blue": "파란", "cry-purple": "보라" };
const CAVE: Quest = {
  intro: "수정 동굴의 문이 꼭 닫혀 버렸어요",
  ep: [
    { icon: "🚪", name: "규칙을 찾는 문", gift: "첫 번째 문이 열렸어요", make: () => {
      const p = sh(CRY), a = rp([1, 2, 3]), z = sh([{ shape: "tri", col: "#ff8f7a" }, { shape: "cir", col: "#ffd45e" }, { shape: "sq", col: "#7cc4ff" }] as Card[]);
      return [
        tell("pz-cave", "동굴 문에 그림이 반짝여요. 꼼짝도 하지 않아요!", [["bat-think", 38, 8, 46], ["nuri-look", 82, 4, 32]]),
        ask(1, "pz-cave", "m", "pattern", "수정이 차례대로 있어요. 빈 곳에 올 것을 골라요.", I(p[1]), [I(p[0]), I(p[2])], "같은 것 두 개 다음에 무엇이 왔나요?", { show: [I(p[0]), I(p[0]), I(p[1]), I(p[0]), I(p[0]), T("?")] }),
        ask(1, "pz-cave", "m", "pattern", "모양에도 차례가 있어요. 빈 곳에 올 것을 골라요.", z[2], [z[0], z[1]], "세 모양이 차례로 되풀이돼요.", { show: [z[0], z[1], z[2], z[0], z[1], T("?")] }),
        num(1, "pz-cave", "skip", "수가 둘씩 커져요. 다음에 올 수는 무엇일까요?", a + 6, "앞의 수에서 둘을 더 세어 봐요.", [{ n: a }, { n: a + 2 }, { n: a + 4 }, T("?")]),
        { k: "band", part: 2, bg: "pz-cave", say: "수정이 노래해요. 잘 듣고 똑같이 눌러요.", who: CRY, snds: ["note:piano:60", "note:piano:64", "note:piano:67", "note:piano:72"], names: ["도", "미", "솔", "높은 도"], done: "딩동댕! 문이 조금 열렸어요." },
        num(3, "pz-cave", "stair", "두 개, 네 개, 여섯 개로 쌓았어요. 다음은 몇 개일까요?", 8, "둘씩 늘어나요. 여섯 다음부터 두 번 더 세어요.", [{ n: 2 }, { n: 4 }, { n: 6 }, T("?")]),
        ask(3, "pz-cave", "h", "next", "‘아침, 점심’ 다음에 올 말은 무엇일까요?", T("저녁"), [T("가방"), T("운동장")], "하루에 세 번 밥을 먹어요."),
        eng("pz-cave", "door", "door", ["tree", "house"], "열고 닫는 물건이에요. 다시 들어 봐요."),
        end("pz-cave", "“규칙을 찾으니까 문이 열렸어!”", [["bat", 38, 12, 48, "joy"], ["nuri", 82, 4, 32, "hop2"]])
      ];
    } },
    { icon: "🗄️", name: "위아래 보물 선반", gift: "보물 선반을 정리했어요", make: () => {
      const l = sh(CRY), j = R(1, 3), k = R(3, 4), t = sh(CRY).slice(0, 3), P: [string, number][] = sh([["맨 위 왼쪽", 0], ["맨 위 오른쪽", 2], ["맨 아래 한가운데", 7], ["맨 아래 왼쪽", 6], ["한가운데", 4]] as [string, number][]).slice(0, 3);
      return [
        tell("pz-cave", "와르르! 보물 선반이 뒤죽박죽되었어요.", [["bat-lamp", 36, 8, 48], ["nuri-look", 82, 4, 32]]),
        ask(1, "pz-cave", "h", "opposite", "‘맨 위’와 반대인 말은 무엇일까요?", T("맨 아래"), [T("맨 앞"), T("한가운데")], "가장 낮은 곳이에요."),
        ask(1, "pz-cave", "m", "left", `${CRYN[l[j]]} 수정의 바로 왼쪽 수정을 골라요.`, I(l[j - 1]), l.filter((x) => x !== l[j] && x !== l[j - 1]).map((x) => I(x)), "왼손이 있는 쪽으로 한 칸 가요.", { show: l.map((x) => I(x)) }),
        ask(1, "pz-cave", "m", "order", "오른쪽에서 두 번째 수정을 골라요.", I(l[2]), [I(l[1]), I(l[3])], "오른손이 있는 쪽부터 하나, 둘 세어 봐요.", { show: l.map((x) => I(x)) }),
        { k: "place", part: 2, bg: "pz-cave", w: 3, h: 3, say: "말하는 자리에 수정을 놓아 선반을 정리해요.", todo: P.map(([n, at], i) => ({ pic: t[i], at, say: `${CRYN[t[i]]} 수정은 ${n}에 놓아요.` })), hint: "위와 아래, 왼쪽과 오른쪽을 다시 살펴봐요.", done: "보물 선반이 반듯해졌어요!" },
        ask(3, "pz-cave", "c", "path", "오른쪽으로 두 칸, 위로 한 칸 가는 화살표를 골라요.", T("➡️➡️⬆️"), [T("⬅️⬅️⬆️"), T("➡️⬆️⬆️")], "오른쪽 화살표가 몇 개인지 세어 봐요."),
        num(3, "pz-cave", "group", `선반 세 칸에 수정이 ${GAE[k]} 개씩 있어요. 모두 몇 개일까요?`, 3 * k, "한 칸씩 이어서 모두 세어 봐요.", [...rep("cry-blue", k), T("+"), ...rep("cry-pink", k), T("+"), ...rep("cry-yellow", k)]),
        word(3, "pz-cave", "오른쪽", "글자를 차례로 눌러 ‘오른쪽’을 만들어요.", "천천히 말해 봐요. 오, 른, 쪽."),
        end("pz-cave", "“이제 어디에 있는지 한눈에 보여!”", [["bat-hang", 36, 34, 42, "joy"], ["nuri", 76, 4, 34, "hop2"]])
      ];
    } },
    { icon: "🪞", name: "거울 속 그림자", gift: "그림자의 주인을 모두 찾았어요", make: () => {
      const k = R(4, 6), w = rp(["rabbit", "deer", "turtle"]), o = ["fox", "owl", "hedge", "cat"];
      return [
        tell("pz-cave", "벽에 까만 그림자가 나타났어요. 누구일까요?", [["bat-lamp", 34, 8, 46], ["nuri-look", 80, 4, 32]]),
        ask(1, "pz-cave", "m", "shadow", "이 그림자의 주인은 누구일까요?", I(w), o.map((x) => I(x)), "귀와 꼬리, 등 모양을 잘 살펴봐요.", { show: [{ pic: w, sil: true }] }),
        ask(1, "pz-cave", "s", "shadow", "그림자는 언제 생길까요?", T("무언가 빛을 가릴 때"), [T("물을 마실 때"), T("노래를 부를 때")], "손으로 불빛 앞을 막아 봐요."),
        ask(1, "pz-cave", "m", "mirror", "나비를 반으로 접으면 양쪽이 어떻게 될까요?", T("똑같이 겹쳐져요"), [T("한쪽이 사라져요"), T("두 배로 커져요")], "왼쪽 날개와 오른쪽 날개는 모양이 같아요.", { show: [I("butterfly")] }),
        { k: "match", part: 2, bg: "pz-cave", say: "친구와 그림자를 알맞게 이어 줘요.", top: sh(["fox", "turtle", "owl", "deer"].map((x) => ({ pic: x, key: "s-" + x }))), bot: sh(["fox", "turtle", "owl", "deer"].map((x) => ({ pic: x, sil: true, key: "s-" + x }))), hint: "귀와 꼬리의 모양을 견주어 봐요.", done: "그림자가 모두 제 주인을 찾았어요!" },
        ask(3, "pz-cave", "s", "riddle", "귀가 길고 깡충깡충 뛰는 친구는 누구일까요?", I("rabbit"), [I("cat"), I("bear"), I("owl")], "당근을 아주 좋아해요."),
        num(3, "pz-cave", "double", `거울 앞에 수정 ${GAE[k]} 개가 있어요. 거울 속까지 모두 몇 개로 보일까요?`, 2 * k, "거울 속에도 똑같은 수가 보여요.", [...rep("cry-purple", k), T("|"), ...Array.from({ length: k }, () => ({ pic: "cry-purple", off: true }))]),
        eng("pz-cave", "bat", "bat", ["owl", "cat"], "거꾸로 매달려 자는 동물이에요. 다시 들어 봐요."),
        end("pz-cave", "“그림자는 무섭지 않아. 빛의 친구야!”", [["bat-hang", 34, 34, 42, "joy"], ["rabbit", 76, 5, 38, "hop"]])
      ];
    } },
    { icon: "💎", name: "다섯 빛깔 수정 문", gift: "보라 수정을 받았어요", make: () => {
      const k = R(5, 8), a = R(9, 12), B = "#4a98ee", C = "#e5483f";
      return [
        tell("pz-door", "마지막 문이에요. 단서를 모두 풀어야 열려요!", [["bat-think", 34, 8, 44], ["nuri-look", 80, 4, 32]]),
        ask(1, "pz-door", "m", "clue2", "빨간색이 아니에요. 동그라미도 아니에요. 골라 봐요.", { shape: "tri", col: B }, [{ shape: "tri", col: C }, { shape: "cir", col: B }], "단서 두 개에 모두 맞는 것을 찾아요."),
        ask(1, "pz-door", "m", "compare", "토끼는 박쥐보다, 곰은 토끼보다 커요. 누가 가장 클까요?", I("bear"), [I("rabbit"), I("bat")], "작은 친구부터 차례로 세워 봐요."),
        num(1, "pz-door", "ten", `${SET[k]}에 얼마를 더하면 열이 될까요?`, 10 - k, "손가락 열 개로 해 봐요. 몇 개를 더 펴야 할까요?", [{ n: k }, T("+"), T("?"), T("="), { n: 10 }]),
        { k: "pairs", part: 2, bg: "pz-door", say: "카드를 뒤집어 수정의 짝을 모두 찾아요.", pics: [...CRY, "cry-green", "bat"], hint: "어디에 있었는지 잘 기억해 봐요.", done: "수정이 문에 쏙쏙 들어갔어요!" },
        line(3, "pz-door", "m", "big", "작은 수부터 차례대로 눌러 문을 열어요.", [T(String(a)), T(String(a + 3)), T(String(a + 7))], "열보다 얼마나 큰지 견주어 봐요."),
        num(3, "pz-door", "corner", "세모와 네모의 뾰족한 곳은 모두 몇 개일까요?", 7, "세모는 셋, 네모는 넷이에요.", [{ shape: "tri", col: "#ff8f7a" }, T("+"), { shape: "sq", col: "#7cc4ff" }]),
        word(3, "pz-door", "열려라", "글자를 차례로 눌러 ‘열려라’를 만들어요.", "큰 소리로 말해 봐요. 열, 려, 라!"),
        end("pz-door", "“문이 활짝! 보라 수정은 너의 것이야.”", [["bat", 34, 14, 44, "joy"], ["cry-purple", 66, 28, 24, "hop"], ["nuri", 84, 4, 30, "hop2"]])
      ];
    } }
  ]
};

// ───────── 📚 이야기 도서관 ─────────
const CHAINS: { first: string; todo: { ans: string; no: string[] }[] }[] = [
  { first: "사과", todo: [{ ans: "과자", no: ["포도", "나비"] }, { ans: "자전거", no: ["버스", "모자"] }, { ans: "거북이", no: ["토끼", "사자"] }, { ans: "이불", no: ["베개", "그림"] }] },
  { first: "나무", todo: [{ ans: "무지개", no: ["구름", "하늘"] }, { ans: "개나리", no: ["장미", "나비"] }, { ans: "리본", no: ["모자", "치마"] }] }
];
const KEYS = [["높다", "낮다"], ["빠르다", "느리다"], ["많다", "적다"], ["밝다", "어둡다"]];
const LIB: Quest = {
  intro: "바람에 책 속 낱말이 모두 날아갔어요",
  ep: [
    { icon: "🌬️", name: "날아간 낱말", gift: "낱말이 책으로 돌아왔어요", make: () => [
      tell("lb-hall", "휘이잉! 바람에 책 속 낱말이 모두 날아갔어요.", [["mouse-worry", 36, 5, 46, "sad"], ["book-blank", 78, 14, 34, "hop2"]]),
      tell("lb-hall", "“낱말을 찾아 주세요. 이야기가 사라져요!”", [["mouse-worry", 38, 5, 52, "sad"], ["nuri-look", 82, 4, 32]]),
      ask(1, "lb-hall", "h", "read", "그림에 맞는 이름표를 찾아요.", T("나비"), [T("나무"), T("너비"), T("나리")], "날개로 팔랑팔랑 날아요. 나, 비.", { show: [I("butterfly")] }),
      ask(1, "lb-hall", "h", "sentence", "‘토끼가 깡충깡충’ 다음에 올 말은 무엇일까요?", T("뛰어요"), [T("헤엄쳐요"), T("날아가요")], "토끼가 어떻게 움직이는지 떠올려 봐요."),
      ask(1, "lb-hall", "h", "mimic", "‘살금살금’은 어떤 모습일까요?", T("소리 없이 걷는 모습"), [T("쿵쿵 뛰는 모습"), T("빙글빙글 도는 모습")], "자는 동생 옆을 지나갈 때를 생각해 봐요."),
      { k: "sort", part: 2, bg: "lb-hall", say: "낱말을 듣고 동물 책과 음식 책에 꽂아요.", items: sh([{ txt: "호랑이", b: 0 }, { txt: "거북이", b: 0 }, { txt: "고양이", b: 0 }, { txt: "김밥", b: 1 }, { txt: "수박", b: 1 }, { txt: "떡볶이", b: 1 }]), bins: [{ txt: "동물", pic: "owl", col: "#c5e8b0" }, { txt: "음식", pic: "bibim", col: "#ffd9a8" }], hint: "먹는 것인지 살아 움직이는지 생각해 봐요.", done: "낱말이 모두 제자리에 꽂혔어요!" },
      ask(3, "lb-hall", "h", "unit", "책을 셀 때 쓰는 말은 무엇일까요?", T("한 권, 두 권"), [T("한 마리, 두 마리"), T("한 송이, 두 송이")], "동물은 마리, 꽃은 송이로 세어요."),
      word(3, "lb-hall", "도서관", "글자를 차례로 눌러 ‘도서관’을 만들어요.", "천천히 말해 봐요. 도, 서, 관."),
      eng("lb-hall", "book", "book-red", ["door", "ball"], "이야기가 가득 들어 있어요. 다시 들어 봐요."),
      end("lb-hall", "“이야기가 다시 살아났어요!”", [["mouse", 34, 5, 46, "joy"], ["book-pop", 78, 14, 36, "hop"]])
    ] },
    { icon: "🪜", name: "반대말 사다리", gift: "사다리 꼭대기에 올랐어요", make: () => {
      const n = R(4, 7);
      return [
        tell("lb-hall", "“반대말을 찾으면 사다리를 한 칸씩 올라가요!”", [["mouse-books", 38, 5, 48], ["nuri", 82, 4, 32]]),
        ask(1, "lb-hall", "h", "opposite", "‘무겁다’와 반대인 말은 무엇일까요?", T("가볍다"), [T("크다"), T("길다")], "깃털을 들어 올리는 느낌이에요."),
        ask(1, "lb-hall", "h", "opposite", "‘열다’와 반대인 말은 무엇일까요?", T("닫다"), [T("앉다"), T("밀다")], "문을 꼭! 하는 모습이에요.", { show: [I("door")] }),
        ask(1, "lb-hall", "h", "opposite", "‘깨끗하다’와 반대인 말은 무엇일까요?", T("더럽다"), [T("예쁘다"), T("시원하다")], "진흙이 잔뜩 묻은 모습이에요."),
        { k: "match", part: 2, bg: "lb-hall", say: "반대말끼리 알맞게 이어 줘요.", top: sh(KEYS.map(([a]) => ({ txt: a, key: a }))), bot: sh(KEYS.map(([a, b]) => ({ txt: b, key: a }))), hint: "거꾸로 된 모습을 떠올려 봐요.", done: "반대말을 모두 찾았어요!" },
        num(3, "lb-hall", "left", `사다리 열 칸 가운데 ${GAE[n]} 칸 올라갔어요. 몇 칸 남았을까요?`, 10 - n, "열에서 올라간 칸을 빼 봐요."),
        ask(3, "lb-hall", "h", "opposite", "‘차가운 것’과 반대인 그림을 골라요.", I("soup"), [I("icecream"), I("snowman")], "김이 모락모락 나는 것을 찾아요."),
        ask(3, "lb-hall", "h", "sentence", "‘동생이 울어요’와 반대인 말은 무엇일까요?", T("동생이 웃어요"), [T("동생이 자요"), T("동생이 먹어요")], "하하 호호 즐거운 모습이에요."),
        end("lb-hall", "“꼭대기까지 올라왔어요! 높은 책도 꺼낼래요.”", [["mouse", 36, 5, 48, "joy"], ["nuri", 82, 4, 32, "hop2"]])
      ];
    } },
    { icon: "🚂", name: "끝말잇기 기차", gift: "낱말 기차가 달려요", make: () => {
      const c = rp(CHAINS);
      return [
        tell("lb-hall", "“낱말 기차는 끝 글자를 이어야 달린대요!”", [["mouse-listen", 38, 5, 48], ["nuri", 82, 4, 32]]),
        ask(1, "lb-hall", "h", "chain", "‘나비’의 끝 글자로 시작하는 말은 무엇일까요?", T("비누"), [T("누나"), T("나팔")], "끝 글자는 ‘비’예요."),
        ask(1, "lb-hall", "h", "same", "‘기차’와 끝소리가 같은 말은 무엇일까요?", T("자동차"), [T("기린"), T("비행기")], "두 낱말을 소리 내어 천천히 말해 봐요."),
        num(1, "lb-hall", "letters", "‘해바라기’는 몇 글자일까요?", 4, "글자마다 손뼉을 치며 말해 봐요."),
        { k: "chain", part: 2, bg: "lb-hall", say: "끝 글자로 시작하는 낱말을 골라 기차를 이어요.", ...c, hint: "앞 낱말의 마지막 글자를 봐요.", done: "칙칙폭폭! 낱말 기차가 달려요." },
        ask(3, "lb-hall", "h", "palin", "거꾸로 읽어도 똑같은 말은 무엇일까요?", T("토마토"), [T("바나나"), T("고구마")], "뒤에서부터 한 글자씩 읽어 봐요."),
        ask(3, "lb-hall", "h", "mean", "‘개나리’는 무엇일까요?", T("봄에 피는 노란 꽃"), [T("강아지의 다리"), T("여름에 먹는 과일")], "봄이 오면 길가에 노랗게 피어요."),
        word(3, "lb-hall", "이야기", "글자를 차례로 눌러 ‘이야기’를 만들어요.", "천천히 말해 봐요. 이, 야, 기."),
        end("lb-hall", "“칙칙폭폭! 낱말이 끝없이 이어져요.”", [["mouse", 34, 5, 46, "joy"], ["book-pop", 76, 14, 34, "hop"]])
      ];
    } },
    { icon: "📖", name: "사라진 마지막 쪽", gift: "파란 수정을 받았어요", make: () => [
      tell("lb-attic", "이야기책의 마지막 쪽이 사라졌어요!", [["mouse-worry", 34, 5, 46, "sad"], ["book-blank", 76, 14, 34]]),
      tell("lb-attic", "“아기 곰이 길에서 예쁜 우산을 주웠대요.”", [["bear", 34, 5, 46], ["umbrella", 74, 14, 30, "hop"]]),
      tell("lb-attic", "“토끼가 비를 맞으며 우산을 찾고 있었대요.”", [["rabbit-sad", 36, 5, 46, "sad"], ["drop", 70, 44, 12, "hop"], ["drop", 84, 34, 12, "hop2"]]),
      ask(1, "lb-attic", "h", "what", "아기 곰이 길에서 주운 것은 무엇일까요?", I("umbrella", "우산"), [I("ball", "공"), I("letter", "편지")], "비가 올 때 쓰는 물건이었어요."),
      ask(1, "lb-attic", "h", "who", "비를 맞고 있던 친구는 누구였나요?", I("rabbit"), [I("cat"), I("fox"), I("owl")], "귀가 긴 친구였어요."),
      ask(1, "lb-attic", "h", "then", "아기 곰은 우산을 어떻게 하면 좋을까요?", T("토끼에게 돌려줘요"), [T("몰래 숨겨요"), T("물에 던져요")], "잃어버린 친구의 마음을 생각해 봐요."),
      { k: "hide", part: 2, bg: "lb-attic", say: "책 사이에 숨은 마지막 쪽 세 장을 찾아요!", baby: "book-page", props: ["book-red", "crate", "book-red", "basket", "book-red", "crate"], snd: "pop", n: 3, done: "찾았다! 마지막 쪽을 모두 모았어요." },
      line(3, "lb-attic", "h", "story", "이야기가 일어난 차례대로 눌러요.", [T("곰이 우산을 주웠어요"), T("비 맞는 토끼를 만났어요"), T("우산을 돌려줬어요")], "우산을 줍는 일이 가장 먼저예요."),
      ask(3, "lb-attic", "h", "say", "우산을 받은 토끼는 뭐라고 말했을까요?", T("고마워, 곰아!"), [T("미워, 저리 가!"), T("잘 먹겠습니다")], "소중한 것을 다시 찾은 마음을 떠올려요."),
      eng("lb-attic", "mouse", "mouse", ["bear", "cat"], "찍찍 우는 작은 동물이에요. 다시 들어 봐요."),
      end("lb-attic", "“이야기가 완성됐어요! 파란 수정을 드려요.”", [["mouse", 32, 5, 44, "joy"], ["cry-blue", 62, 28, 22, "hop"], ["nuri", 84, 4, 30, "hop2"]])
    ] }
  ]
};

// ───────── ✈️ 세계 여행 ─────────
const WORLD: Quest = {
  intro: "기러기 조종사가 세계 친구들에게 초대장을 전해요",
  ep: [
    { icon: "👋", name: "안녕? 헬로! 인사 여행", gift: "세계 인사말을 배웠어요", make: () => {
      const k = R(3, 5);
      return [
        tell("wd-field", "“세계 친구들에게 초대장을 전하러 가자!”", [["goose-mail", 38, 5, 50], ["nuri", 82, 4, 32, "hop2"]]),
        tell("wd-field", "“미국은 헬로, 중국은 니하오, 프랑스는 봉주르!”", [["goose-wave", 40, 5, 52, "joy"]]),
        ask(1, "wd-field", "e", "hello", "영어로 인사하는 말은 무엇일까요?", T("헬로"), [T("니하오"), T("봉주르")], "미국 친구에게 하는 인사예요."),
        ask(1, "wd-field", "a", "hello", "중국에 사는 판다에게 어떻게 인사할까요?", T("니하오"), [T("헬로"), T("봉주르")], "기러기가 들려준 말을 떠올려 봐요.", { show: [I("pal-panda")] }),
        ask(1, "wd-field", "h", "manner", "처음 만난 외국 친구에게 어떻게 할까요?", T("웃으며 손을 흔들어요"), [T("못 본 척해요"), T("혀를 쏙 내밀어요")], "말이 달라도 웃는 얼굴은 통해요."),
        { k: "pairs", part: 2, bg: "wd-field", say: "카드를 뒤집어 세계 친구들의 짝을 찾아요.", pics: ["pal-panda", "pal-roo", "pal-lion", "pal-moose"], hint: "어디에 있었는지 잘 기억해 봐요.", done: "세계 친구들을 모두 만났어요!" },
        num(3, "wd-field", "sub", `초대장 열두 장 가운데 ${GAE[k]} 장을 전했어요. 몇 장 남았을까요?`, 12 - k, "흐린 편지를 빼고 세어 봐요.", Array.from({ length: 12 }, (_, i) => ({ pic: "letter", off: i >= 12 - k }))),
        ask(3, "wd-field", "h", "polite", "‘안녕하세요?’는 언제 하는 말일까요?", T("어른을 만났을 때"), [T("잠을 자고 있을 때"), T("물건을 살 때만")], "아침에 어른을 뵈면 하는 말이에요."),
        eng("wd-field", "airplane", "plane", ["car", "bus"], "하늘을 날아가요. 다시 들어 봐요."),
        end("wd-field", "“인사만 해도 벌써 친구가 됐네!”", [["goose", 36, 5, 48, "joy"], ["pal-panda", 80, 4, 36, "hop"]])
      ];
    } },
    { icon: "🍕", name: "맛있는 세계 음식", gift: "세계 음식을 맛보았어요", make: () => [
      tell("wd-plaza", "“킁킁, 맛있는 냄새! 세계 음식 잔치야.”", [["goose", 36, 5, 48], ["fd-taco", 80, 14, 30, "hop"]]),
      tell("wd-plaza", "“초밥은 일본, 스파게티는 이탈리아 음식이야.”", [["fd-sushi", 28, 16, 38, "hop"], ["fd-pasta", 72, 16, 38, "hop2"]]),
      tell("wd-plaza", "“타코는 멕시코, 바게트는 프랑스 음식이란다.”", [["fd-taco", 28, 16, 38, "hop"], ["fd-baguette", 72, 16, 38, "hop2"]]),
      ask(1, "wd-plaza", "a", "food", "밥 위에 생선을 올린 일본 음식은 무엇일까요?", I("fd-sushi", "초밥"), [I("fd-pasta", "스파게티"), I("fd-baguette", "바게트")], "한입에 쏙 들어가요."),
      ask(1, "wd-plaza", "a", "food", "우리나라 음식은 무엇일까요?", I("bibim", "비빔밥"), [I("fd-taco", "타코"), I("pizza", "피자")], "밥에 나물을 넣고 쓱쓱 비벼요."),
      ask(1, "wd-plaza", "h", "manner", "처음 보는 음식을 먹을 때 알맞은 말은 무엇일까요?", T("어떤 맛일지 궁금해요"), [T("에이, 이상해"), T("냄새나, 싫어")], "음식을 만든 친구의 마음도 생각해요."),
      { k: "match", part: 2, bg: "wd-plaza", say: "음식과 나라를 알맞게 이어 줘요.", top: sh([["fd-sushi", "일본"], ["fd-pasta", "이탈리아"], ["fd-taco", "멕시코"], ["fd-baguette", "프랑스"]].map(([pic, key]) => ({ pic, key }))), bot: sh(["일본", "이탈리아", "멕시코", "프랑스"].map((x) => ({ txt: x, key: x }))), hint: "초밥은 일본, 타코는 멕시코예요.", done: "맛있는 세계 여행이었어요!" },
      num(3, "wd-plaza", "share", "타코 여덟 개를 네 친구가 똑같이 나눠요. 몇 개씩 먹을까요?", 2, "친구마다 하나씩 돌아가며 나눠 줘 봐요.", rep("fd-taco", 8)),
      ask(3, "wd-plaza", "h", "polite", "음식을 다 먹고 하는 인사는 무엇일까요?", T("잘 먹었습니다"), [T("잘 먹겠습니다"), T("다녀오겠습니다")], "이미 다 먹은 뒤에 하는 말이에요."),
      eng("wd-plaza", "pizza", "pizza", ["fd-sushi", "bread"], "둥글고 치즈가 쭉 늘어나요. 다시 들어 봐요."),
      end("wd-plaza", "“냠냠! 나라마다 맛이 다 달라서 재미있어.”", [["goose", 34, 5, 46, "joy"], ["nuri", 78, 4, 34, "hop2"]])
    ] },
    { icon: "🗼", name: "유명한 곳 찾기", gift: "세계 사진첩을 채웠어요", make: () => {
      const a = R(6, 8), b = R(5, 6);
      return [
        tell("wd-field", "“하늘에서 보면 유명한 곳이 다 보인단다!”", [["goose", 32, 5, 44, "hop"], ["plane", 74, 34, 36, "hop2"]]),
        tell("wd-field", "“에펠탑은 프랑스, 피라미드는 이집트에 있지.”", [["lm-eiffel", 28, 10, 42], ["lm-pyramid", 72, 10, 44]]),
        ask(1, "wd-field", "a", "place", "이집트에 있는 세모난 돌 건물은 어느 것일까요?", I("lm-pyramid"), [I("lm-opera"), I("lm-bigben"), I("lm-liberty")], "모래 위에 우뚝 서 있어요."),
        ask(1, "wd-field", "a", "place", "산을 따라 길게 이어진 성벽은 어느 것일까요?", I("lm-wall"), [I("lm-fuji"), I("lm-eiffel"), I("lm-opera")], "중국에 있는 아주 긴 성이에요."),
        ask(1, "wd-field", "a", "place", "서울 남산에 있는 높은 탑은 어느 것일까요?", I("lm-namsan"), [I("lm-eiffel"), I("lm-bigben"), I("lm-fuji")], "우리나라 서울에서 볼 수 있어요."),
        { k: "maze", part: 2, bg: "wd-field", say: "편지를 챙겨 에펠탑까지 날아가요. 화살표를 눌러요.", who: "goose", goal: "lm-eiffel", w: 5, h: 5, get: "letter", done: "초대장을 모두 전했어요!" },
        ask(3, "wd-field", "a", "place", "자유의 여신상이 높이 든 것은 무엇일까요?", T("횃불"), [T("우산"), T("꽃다발")], "어두운 곳을 환하게 밝혀 줘요.", { show: [I("lm-liberty")] }),
        num(3, "wd-field", "plus", `사진을 어제 ${GAE[a]} 장, 오늘 ${GAE[b]} 장 찍었어요. 모두 몇 장일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`),
        word(3, "wd-field", "비행기", "글자를 차례로 눌러 ‘비행기’를 만들어요.", "천천히 말해 봐요. 비, 행, 기."),
        end("wd-field", "“찰칵! 세계 사진첩이 가득 찼어.”", [["goose", 32, 5, 44, "joy"], ["lm-namsan", 76, 8, 40, "hop"]])
      ];
    } },
    { icon: "🎊", name: "세계 친구 잔치", gift: "노란 수정을 받았어요", make: () => [
      tell("wd-plaza", "세계 친구들이 모두 광장에 모였어요!", [["pal-panda", 18, 5, 34, "hop"], ["pal-lion", 48, 5, 34, "hop2"], ["pal-roo", 80, 5, 36, "hop"]]),
      ask(1, "wd-plaza", "s", "animal", "배주머니에 아기를 넣고 뛰는 친구는 누구일까요?", I("pal-roo"), [I("pal-panda"), I("pal-lion"), I("pal-moose")], "호주에 사는 친구예요. 껑충껑충!"),
      ask(1, "wd-plaza", "s", "animal", "대나무를 가장 좋아하는 친구는 누구일까요?", I("pal-panda"), [I("pal-lion"), I("pal-moose"), I("pal-roo")], "눈 둘레가 까만 친구예요."),
      ask(1, "wd-plaza", "h", "manner", "말이 통하지 않는 친구와 어떻게 놀까요?", T("몸짓으로 말해요"), [T("큰소리로 화내요"), T("혼자만 놀아요")], "손짓과 표정으로도 마음을 전할 수 있어요."),
      { k: "band", part: 2, bg: "wd-plaza", say: "세계 친구들의 북소리예요. 똑같이 눌러요.", who: ["pal-panda", "pal-roo", "pal-lion", "pal-moose"], snds: ["hit:kung", "hit:ttak", "hit:jjak", "hit:ching"], names: ["쿵", "딱", "짝", "칭"], done: "쿵딱쿵딱! 모두 함께 춤을 춰요." },
      num(3, "wd-plaza", "more", "친구는 여덟 명, 의자는 다섯 개예요. 의자가 몇 개 더 필요할까요?", 3, "다섯부터 여덟까지 이어서 세어 봐요."),
      ask(3, "wd-plaza", "h", "respect", "나와 다른 친구와 잘 지내는 방법은 무엇일까요?", T("다른 점도 좋아해 줘요"), [T("나를 따라 하라고 해요"), T("다르다고 놀려요")], "저마다 달라서 더 재미있어요."),
      eng("wd-plaza", "lion", "pal-lion", ["pal-panda", "pal-roo"], "갈기가 멋진 동물의 왕이에요. 다시 들어 봐요."),
      end("wd-plaza", "“친구들이 모아 준 노란 수정이야!”", [["goose", 28, 5, 42, "joy"], ["cry-yellow", 56, 30, 22, "hop"], ["pal-roo", 82, 4, 34, "hop2"]])
    ] }
  ]
};

// ───────── 👑 지혜왕의 성 ─────────
const WISE: Quest = {
  intro: "지혜왕의 수정 등불을 켜고 세 번째 별 조각을 찾아요",
  ep: [
    { icon: "🏮", name: "꺼진 등불", gift: "성문이 활짝 열렸어요", make: () => {
      const k = R(2, 3);
      return [
        tell("ws-gate", "수정 등불이 꺼져서 지혜왕의 성이 어두워졌어요.", [["wise-sad", 36, 5, 50, "sad"], ["nuri-look", 82, 4, 32]]),
        ask(1, "ws-gate", "h", "opposite", "‘밝다’와 반대인 말은 무엇일까요?", T("어둡다"), [T("가볍다"), T("넓다")], "불이 꺼진 방의 모습이에요.", { show: [I("wlamp-off")] }),
        ask(1, "ws-gate", "s", "recycle", "성 앞의 종이는 어느 통에 넣을까요?", I("bin-paper"), [I("bin-can"), I("bin-plastic"), I("bin-glass")], "종이 그림이 있는 통을 찾아요.", { show: [I("paper")] }),
        ask(1, "ws-gate", "s", "moon", "오늘은 둥근 보름달이 떠요. 어느 달일까요?", I("moon-full"), [I("moon-new"), I("moon-half"), I("moon-gib")], "공처럼 동그란 달이에요."),
        { k: "match", part: 2, bg: "ws-gate", say: "수정을 준 친구를 찾아 이어 줘요.", top: sh([["cry-pink", "별"], ["cry-green", "곰"], ["cry-purple", "박쥐"], ["cry-blue", "생쥐"]].map(([pic, key]) => ({ pic, key }))), bot: sh([["star", "별"], ["polar", "곰"], ["bat", "박쥐"], ["mouse", "생쥐"]].map(([pic, key]) => ({ pic, key }))), hint: "분홍은 꼬마 별, 초록은 아기 곰! 이야기를 떠올려요.", done: "딸깍! 수정이 모두 반짝여요." },
        num(3, "ws-gate", "need", `수정 다섯 개를 끼워야 해요. ${GAE[k]} 개를 끼웠다면 몇 개 남았을까요?`, 5 - k, "흐린 수정을 세어 봐요.", ["cry-pink", "cry-green", "cry-purple", "cry-blue", "cry-yellow"].map((pic, i) => ({ pic, off: i >= k }))),
        word(3, "ws-gate", "등불", "글자를 차례로 눌러 ‘등불’을 만들어요.", "어두운 곳을 밝혀요. 등, 불."),
        eng("ws-gate", "lamp", "wlamp-on", ["wkey", "book-red"], "어두운 방을 밝혀 줘요. 다시 들어 봐요."),
        end("ws-gate", "“수정을 다 모아 왔구나! 어서 들어오렴.”", [["wise-point", 38, 5, 52, "joy"], ["nuri", 82, 4, 32, "hop2"]])
      ];
    } },
    { icon: "❓", name: "지혜왕의 수수께끼", gift: "수수께끼 두루마리를 받았어요", make: () => [
      tell("ws-hall", "“내 수수께끼를 풀면 등불 켜는 법을 알려 주마.”", [["wise-think", 36, 5, 50], ["wscroll", 80, 14, 28, "hop2"]]),
      ask(1, "ws-hall", "h", "riddle", "아침에는 길고 낮에는 짧아지는 것은 무엇일까요?", T("그림자"), [T("머리카락"), T("기차")], "해가 비치면 발밑에 나를 따라다녀요."),
      ask(1, "ws-hall", "h", "riddle", "다리가 네 개인데 걷지 못하는 것은 무엇일까요?", T("책상"), [T("강아지"), T("거북이")], "그 위에서 그림을 그려요."),
      ask(1, "ws-hall", "h", "riddle", "모두 해마다 한 살씩 먹는 것은 무엇일까요?", T("나이"), [T("떡볶이"), T("물")], "생일이 지나면 하나 늘어나요."),
      { k: "chain", part: 2, bg: "ws-hall", say: "끝 글자로 시작하는 낱말을 골라 이어요.", first: "구두", todo: [{ ans: "두부", no: ["신발", "치즈"] }, { ans: "부채", no: ["선풍기", "바람"] }, { ans: "채소", no: ["과일", "나무"] }, { ans: "소나무", no: ["단풍", "꽃밭"] }], hint: "앞 낱말의 마지막 글자를 봐요.", done: "낱말이 끝까지 이어졌어요!" },
      num(3, "ws-hall", "share", "사탕 열 개를 다섯 친구가 똑같이 나눠요. 몇 개씩 먹을까요?", 2, "친구마다 하나씩 돌아가며 나눠 줘 봐요.", rep("candy", 10)),
      ask(3, "ws-hall", "m", "clue2", "수정이에요. 노란색이 아니고 파란색도 아니에요. 골라요.", I("cry-pink"), [I("cry-yellow"), I("cry-blue")], "아닌 것을 하나씩 지워 봐요."),
      word(3, "ws-hall", "지혜왕", "글자를 차례로 눌러 ‘지혜왕’을 만들어요.", "천천히 말해 봐요. 지, 혜, 왕."),
      end("ws-hall", "“허허, 참 지혜로운 탐험대로구나!”", [["wise", 36, 5, 52, "joy"], ["nuri", 82, 4, 32, "hop2"]])
    ] },
    { icon: "🗝️", name: "하늘 정원 길", gift: "은빛 열쇠를 찾았어요", make: () => {
      const a = R(9, 11), k = R(3, 5);
      return [
        tell("ws-gate", "“등불 방의 열쇠가 하늘 정원에 있단다.”", [["wise-point", 36, 5, 50], ["wkey", 78, 24, 24, "hop"]]),
        num(1, "ws-gate", "skip5", "다섯씩 뛰어 세어요. 빈 곳에 올 수는 무엇일까요?", 15, "열 다음부터 다섯 번 더 세어 봐요.", [{ n: 5 }, { n: 10 }, T("?"), { n: 20 }]),
        ask(1, "ws-gate", "s", "sky", "아침에 해는 어느 쪽에서 떠오를까요?", T("동쪽"), [T("서쪽"), T("북쪽")], "저녁에 해가 지는 곳은 서쪽이에요.", { show: [I("sky-morning")] }),
        ask(1, "ws-gate", "c", "path", "왼쪽으로 한 칸, 아래로 두 칸 가는 화살표를 골라요.", T("⬅️⬇️⬇️"), [T("➡️⬇️⬇️"), T("⬅️⬅️⬇️")], "첫 화살표가 왼쪽을 보는지 살펴봐요."),
        { k: "maze", part: 2, bg: "ws-gate", say: "노란 수정을 주우며 열쇠까지 가요. 화살표를 눌러요.", who: "nuri", goal: "wkey", w: 5, h: 5, get: "cry-yellow", done: "은빛 열쇠를 찾았어요!" },
        line(3, "ws-gate", "m", "big", "큰 수부터 차례대로 눌러 계단을 내려가요.", [T(String(a + 8)), T(String(a + 4)), T(String(a))], "가장 큰 수를 먼저 찾아요."),
        num(3, "ws-gate", "minus", `계단이 ${TEEN[k]} 칸이에요. ${GAE[k]} 칸 내려가면 몇 칸 남을까요?`, 10, "열하고 얼마가 더 있는지 생각해 봐요."),
        eng("ws-gate", "king", "wise", ["mouse", "bat"], "왕관을 쓰고 있어요. 다시 들어 봐요."),
        end("ws-gate", "“열쇠를 찾았구나! 등불 방으로 가자.”", [["wise", 34, 5, 48, "joy"], ["wkey", 64, 30, 22, "hop"], ["nuri", 84, 4, 30, "hop2"]])
      ];
    } },
    { icon: "🌟", name: "세 번째 별 조각", gift: "세 번째 별 조각을 찾았어요", make: () => [
      tell("ws-hall", "드디어 수정 등불 앞이에요. 다섯 수정을 끼워요!", [["wise-think", 26, 5, 42], ["wlamp-off", 68, 18, 42, "hop"]]),
      ask(1, "ws-hall", "m", "position", "가운데에 있는 수정을 골라요.", I("cry-purple"), [I("cry-pink"), I("cry-blue")], "양쪽에 똑같이 두 개씩 있는 수정이에요.", { show: ["cry-pink", "cry-green", "cry-purple", "cry-yellow", "cry-blue"].map((x) => I(x)) }),
      ask(1, "ws-hall", "s", "why", "등불을 켜면 그림자는 어디에 생길까요?", T("빛의 반대쪽"), [T("빛이 나는 쪽"), T("하늘 위")], "빛을 등지고 서면 앞에 생겨요."),
      ask(1, "ws-hall", "h", "mean", "‘지혜롭다’는 어떤 뜻일까요?", T("깊이 생각할 줄 알아요"), [T("밥을 많이 먹어요"), T("키가 아주 커요")], "어려운 일도 곰곰이 생각해서 풀어요."),
      { k: "rub", part: 2, bg: "ws-hall", say: "등불을 손가락으로 쓱쓱 문질러 환하게 켜요.", items: ["wlamp-off"], to: "wlamp-on", hits: 20, done: "번쩍! 섬 전체가 환해졌어요." },
      num(3, "ws-hall", "shard", "별 조각은 모두 여섯 개예요. 세 개를 찾으면 몇 개 남을까요?", 3, "여섯에서 셋을 빼 봐요.", Array.from({ length: 6 }, (_, i) => ({ pic: i < 3 ? "shard" : "shard-off" }))),
      ask(3, "ws-hall", "h", "thanks", "도와준 지혜왕께 뭐라고 말씀드릴까요?", T("정말 고맙습니다"), [T("고마워, 안녕"), T("이제 됐어")], "어른께는 ‘-습니다’로 말해요."),
      eng("ws-hall", "star", "bigstar", ["wlamp-on", "ball"], "밤하늘에서 반짝여요. 다시 들어 봐요."),
      end("ws-hall", "“훌륭하구나, 탐험대!” 다음은 배낭 섬이에요.", [["wise", 80, 6, 38, "joy"], ["shard", 50, 40, 26, "joy"], ["nuri", 48, 2, 34, "joy"], ["star", 14, 4, 26, "hop"], ["polar", 24, 26, 24, "hop2"]])
    ] }
  ]
};
export const CRYSTAL_DIR: Record<number, string> = { 12: "star", 13: "eco", 14: "cave", 15: "library", 16: "world", 17: "wise" };
export const CRYSTAL: Record<number, Quest> = { 12: SKY, 13: ECO, 14: CAVE, 15: LIB, 16: WORLD, 17: WISE };
