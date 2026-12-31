import type { Story } from "../data/stories";

/** 🏮 푸언니 이야기(1편 pu · 2편 pu2 · 3편 pu3) · 🩰 손잡고, 하나 둘 셋!(ballet)의 책 뒤 · 장 제목 */
interface PuBook {
  en: string;
  /** 단어 [영어, 뜻, 나온 쪽] */
  words: [string, string, number][];
  /** 따라 말해요 */
  say: [string, string][];
  /** 읽어 주는 어른께(책 마지막에 작은 글씨로) */
  adult: string;
  /** 끝 · The End */
  end: [string, string];
  /** 장 제목: {쪽: [장, 제목]} — 그 쪽 첫 화면에 작게 보여요(읽지 않아요) */
  chap: Record<number, [number, string]>;
}
const PU: Record<string, PuBook> = {
  // 「푸언니 마을의 노란 등불」 — scripts/story/pu.py
  pu: {
    en: "The Yellow Lantern of Pu Unni’s Village",
    words: [["hug", "안다", 1], ["window", "창문", 2], ["home", "집", 3], ["blanket", "이불", 4], ["cloud", "구름", 5], ["button", "단추", 8], ["chair", "의자", 9], ["lantern", "등불", 10], ["wind", "바람", 12], ["hill", "언덕", 13], ["tear", "눈물", 18], ["star", "별", 20]],
    say: [["I’m scared.", "나 무서워."], ["See you soon!", "또 만나자!"], ["I’ll go, too!", "나도 갈래!"], ["She is ours now.", "이제 우리 푸언니야."]],
    adult: "다 읽고 나서 \"너는 언제 가장 행복했어?\" 하고 물어보면 좋아요.<br>책 속 단추는 쿠키만큼 커요. 진짜 작은 단추는 어린 동생이 삼킬 수 있으니 손이 닿지 않는 곳에 두세요.",
    end: ["끝 · The End", "……아니, 어쩌면 시작 · Or maybe, the beginning..."],
    chap: {"1": [1, "창문에 온 노란 불빛"], "6": [2, "모두 푸언니를 닮은 마을"], "11": [3, "깜깜바람이 부는 밤"], "17": [4, "집이 두 개라서 좋아"]}
  },
  // 「파란 단추의 비밀」 — scripts/story/pu2.py
  pu2: {
    en: "The Secret of the Blue Button",
    words: [["dream", "꿈", 1], ["remember", "기억하다", 2], ["cape", "망토", 4], ["map", "지도", 5], ["whale", "고래", 6], ["forest", "숲", 8], ["follow", "따라가다", 9], ["mitten", "벙어리장갑", 10], ["forget", "잊다", 11], ["ghost", "유령", 12], ["shadow", "그림자", 14], ["hero", "영웅", 23]],
    say: [["Don’t worry. I’ll keep you safe!", "걱정 마. 내가 지켜 줄게!"], ["I remember!", "나 기억나!"], ["Let’s push them together.", "둘을 같이 눌러 보자."], ["Let’s go home together.", "같이 집에 가자."]],
    adult: "다 읽고 나서 “잊어버린 것들의 섬에는 너의 무엇이 있을까?” 하고 물어보면 좋아요.<br>푸언니처럼 날거나 높은 곳에서 뛰는 놀이는 이야기 속에서만 할 수 있다고 이야기해 주세요. 진짜 단추와 방울은 어린 동생이 삼킬 수 있으니 손이 닿지 않는 곳에 두세요.",
    end: ["끝 · The End", "……아니, 어쩌면 또 시작 · Or maybe, a new beginning..."],
    chap: { 1: [1, "잊고 있던 파란 단추"], 6: [2, "파란 실을 따라서"], 14: [3, "이번에는 내가 지켜 줄게"], 21: [4, "파란 등불이 켜진 밤"] }
  },
  // 「푸동이와 초록 단추」 — scripts/story/pu3.py
  pu3: {
    en: "Pu-dong and the Green Button",
    words: [["ride", "타다", 1], ["later", "이따가", 2], ["playground", "놀이터", 3], ["wait", "기다리다", 4], ["footprint", "발자국", 5], ["miss", "보고 싶어 하다", 7], ["airplane", "비행기", 10], ["sea", "바다", 11], ["tower", "탑", 12], ["belly", "배", 16], ["baby", "아기", 17], ["promise", "약속하다", 22]],
    say: [["Just one more time!", "딱 한 번만 더!"], ["Let’s follow her footprints.", "발자국을 따라가 보자."], ["I knew you would come.", "네가 올 줄 알았어."], ["It’s OK to grow up.", "많이 커도 괜찮아."]],
    adult: "다 읽고 나서 “네가 태어나기 전에 엄마 아빠는 너를 뭐라고 불렀을까?” 하고 태명과 사진첩 이야기를 들려주면 좋아요.<br>책 속 단추는 쿠키만큼 커요. 진짜 작은 단추는 어린 동생이 삼킬 수 있으니 손이 닿지 않는 곳에 두세요. 인형을 끈으로 묶어 업은 채 미끄럼틀을 타지 않게 해 주세요.",
    end: ["끝 · The End", "……아니, 어쩌면 또 다른 시작 · Or maybe, another beginning..."],
    chap: { 1: [1, "이따가, 푸언니"], 7: [2, "추억의 길"], 14: [3, "푸동아, 나는 푸언니야"], 19: [4, "언니, 푸동이가 왔어"] }
  },
  // 「손잡고, 하나 둘 셋!」 — scripts/story/ballet.py
  ballet: {
    en: "Hold Hands! One, Two, Three!",
    words: [["butterfly", "나비", 1], ["book", "책", 2], ["promise", "약속", 3], ["knees", "무릎", 4], ["hungry", "배고픈", 5], ["flower", "꽃", 7], ["wind", "바람", 7], ["bread", "빵", 9], ["scared", "무서운", 15], ["medal", "메달", 18], ["together", "함께", 20], ["sing", "노래하다", 22]],
    say: [["Hold hands! One, two, three!", "손잡고, 하나, 둘, 셋!"], ["It’s okay! I’ll try again!", "괜찮아! 한 번 더 할래!"], ["Let’s all dance together!", "우리 다섯이 함께 추자!"]],
    adult: "다 읽고 나서 “떨릴 때 누구의 손을 잡고 싶어?” 하고 물어보면 좋아요.<br>발레 동작은 넓고 미끄럽지 않은 곳에서 천천히 따라 해요.",
    end: ["끝 · The End", "모두 짝짝짝! · Clap, clap, clap!"],
    chap: { 1: [1, "나도 할래!"], 6: [2, "빵 발레"], 12: [3, "반짝반짝 대회 날"], 20: [4, "다섯이 함께"] }
  }
};
/** 푸언니 이야기 책인가요?(그림이 4:3) */
/** 푸언니 이야기 1 · 2 · 3권(표지의 번호) */
export const PU_NO: Record<string, number> = { pu: 1, pu2: 2, pu3: 3 };
export const isPu = (k = ""): boolean => k === "pu" || k === "pu2" || k === "pu3";
/** 책 뒤에 "오늘의 영어"가 이 파일에 있는 책인가요? */
export const hasEng = (k = ""): boolean => k in PU;
/** 자동 재생에서 줄 사이를 더 쉬는 쪽(아련한 장면 · 1편) */
export const PU_SLOW = new Set<number>([]);

/** i번째 화면이 장의 첫 화면이면 장 제목 표 */
export function puChap(s: Story, i: number): string {
  const b = PU[s.k]; if (!b) return "";
  const sc = s.pages[i]?.[3]; if (sc === undefined || (i && s.pages[i - 1][3] === sc)) return "";
  const c = b.chap[sc + 1]; return c ? `<p class="pchap">${c[0]}장 · ${c[1]}</p>` : "";
}

/** 영어 낱말 · 문장을 누르면 소리로 들려줘요(data-s="den:<영어>") */
const hear = (en: string, inner: string) => `<button class="den" data-s="den:${en}" aria-label="${en} 듣기">${inner}</button>`;

/** 다 읽은 화면: 끝 글 · 오늘의 영어 단추 · 어른 안내 */
export function puDone(k: string): string {
  const b = PU[k]; if (!b) return "";
  return `<p class="pend"><b>${b.end[0]}</b><small>${b.end[1]}</small></p><p><button class="pri dEngB" data-s="deng">📘 오늘의 영어</button></p><p class="tiny dadultS"><b>읽어 주는 어른께</b> · ${b.adult}</p>`;
}

export function puEnglish(k = "pu"): string {
  const b = PU[k];
  return `<div class="sbox dEng pEng">
    <div class="shead"><h2>📘 오늘의 영어<small class="sen">${b.en}</small></h2><button class="sx" data-s="dback" aria-label="닫기">✕</button></div>
    <div class="dEngIn">
      <h3>🔤 단어 12개</h3>
      <div class="dwords">${b.words.map(([en, ko, p]) => hear(en, `<b lang="en">${en}</b><small>${ko} · ${p}쪽</small>`)).join("")}</div>
      <h3>🗣️ 따라 말해요</h3>
      <ol class="dsay">${b.say.map(([en, ko]) => `<li>${hear(en, `<b lang="en">${en}</b><small>${ko}</small>`)}</li>`).join("")}</ol>
      <p class="tiny">👆 누르면 영어로 들려줘요</p>
      <div class="dadult"><b>읽어 주는 어른께</b><p>${b.adult}</p></div>
    </div>
    <div class="snav"><button class="pri" data-s="dback">◀ 돌아가기</button></div>
  </div>`;
}
