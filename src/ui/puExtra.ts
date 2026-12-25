import type { Story } from "../data/stories";

/** 🏮 「푸언니 마을의 노란 등불」 책 뒤 · 장 제목 — scripts/story/pu.py 에서 만들어요(손으로 고치지 않아요) */
const WORDS: [string, string, number][] = [["hug", "안다", 1], ["window", "창문", 2], ["home", "집", 3], ["blanket", "이불", 4], ["cloud", "구름", 5], ["button", "단추", 8], ["chair", "의자", 9], ["lantern", "등불", 10], ["wind", "바람", 12], ["hill", "언덕", 13], ["tear", "눈물", 18], ["star", "별", 20]];
const SAY: [string, string][] = [["I’m scared.", "나 무서워."], ["I miss you.", "보고 싶어."], ["I’ll go, too!", "나도 갈래!"], ["She is ours now.", "이제 우리 푸언니야."]];
/** 읽어 주는 어른께(책 마지막에 작은 글씨로) */
export const PU_ADULT = "54~56쪽(집으로 돌아가는 길)은 천천히 읽어 주세요. 다 읽고 나서 \"너는 누가 보고 싶어?\" 하고 물어보면 좋아요.<br>책 속 단추는 쿠키만큼 커요. 진짜 작은 단추는 어린 동생이 삼킬 수 있으니 손이 닿지 않는 곳에 두세요.";
/** 끝 · The End */
export const PU_END: [string, string] = ["끝 · The End", "……아니, 어쩌면 시작 · Or maybe, the beginning..."];
/** 장 제목: {쪽: [장, 제목]} — 그 쪽 첫 화면에 작게 보여요(읽지 않아요) */
const CHAP: Record<number, [number, string]> = {"1": [1, "창문에 온 노란 불빛"], "6": [2, "모두 푸언니를 닮은 마을"], "11": [3, "깜깜바람이 부는 밤"], "17": [4, "집이 두 개라서"]};
/** 자동 재생에서 줄 사이를 더 쉬는 쪽(아련한 장면) */
export const PU_SLOW = new Set<number>([20]);

/** i번째 화면이 장의 첫 화면이면 장 제목 표 */
export function puChap(s: Story, i: number): string {
  if (s.k !== "pu") return "";
  const sc = s.pages[i]?.[3]; if (sc === undefined || (i && s.pages[i - 1][3] === sc)) return "";
  const c = CHAP[sc + 1]; return c ? `<p class="pchap">${c[0]}장 · ${c[1]}</p>` : "";
}

/** 영어 낱말 · 문장을 누르면 소리로 들려줘요(data-s="den:<영어>") */
const hear = (en: string, inner: string) => `<button class="den" data-s="den:${en}" aria-label="${en} 듣기">${inner}</button>`;

export function puEnglish(): string {
  return `<div class="sbox dEng pEng">
    <div class="shead"><h2>📘 오늘의 영어<small class="sen">The Yellow Lantern of Pu Unni’s Village</small></h2><button class="sx" data-s="dback" aria-label="닫기">✕</button></div>
    <div class="dEngIn">
      <h3>🔤 단어 12개</h3>
      <div class="dwords">${WORDS.map(([en, ko, p]) => hear(en, `<b lang="en">${en}</b><small>${ko} · ${p}쪽</small>`)).join("")}</div>
      <h3>🗣️ 따라 말해요</h3>
      <ol class="dsay">${SAY.map(([en, ko]) => `<li>${hear(en, `<b lang="en">${en}</b><small>${ko}</small>`)}</li>`).join("")}</ol>
      <p class="tiny">👆 누르면 영어로 들려줘요</p>
      <div class="dadult"><b>읽어 주는 어른께</b><p>${PU_ADULT}</p></div>
    </div>
    <div class="snav"><button class="pri" data-s="dback">◀ 돌아가기</button></div>
  </div>`;
}
