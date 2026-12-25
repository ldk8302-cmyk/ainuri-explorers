/** 🦖 「공룡 박사 주환이」만 쓰는 작은 장치: 별 일곱 개 · 오늘의 영어 · 읽어 주는 어른께
 *  (다른 책은 아무것도 바뀌지 않아요 — B.k === "dino"일 때만 그려요) */
import type { Story } from "../data/stories";

/** 이름을 맞혀 별이 켜지는 줄: {쪽: 그 쪽의 몇 번째 줄(0부터)} — 그 줄부터 켜져요 */
const STAR_AT: Record<number, number> = { 5: 5, 6: 3, 7: 3, 8: 4, 9: 5, 10: 3, 16: 5 };

/** i번째 화면에 켜진 별 수(별이 보이지 않는 쪽이면 -1) · 별은 4쪽부터 18쪽까지만 */
export function dinoStarN(s: Story, i: number): number {
  const sc = s.pages[i]?.[3]; if (sc === undefined) return -1;
  const pg = sc + 1; if (pg < 4 || pg > 18) return -1;
  const line = i - s.pages.findIndex((p) => p[3] === sc);
  return Object.entries(STAR_AT).filter(([p, l]) => +p < pg || (+p === pg && line >= l)).length;
}

/** 그림 위 왼쪽 구석의 별 일곱 칸 */
export function dinoStars(s: Story, i: number): string {
  if (s.k !== "dino") return "";
  const n = dinoStarN(s, i); if (n < 0) return "";
  return `<div class="dstars" role="img" aria-label="별 일곱 개 중 ${n}개가 켜졌어요">${Array.from({ length: 7 }, (_, j) => `<i class="${j < n ? "on" : ""}">★</i>`).join("")}</div>`;
}

/** 오늘의 영어(책 뒤에 붙은 내용 그대로) */
const NAMES: [string, string, string][] = [
  ["콤프소그나투스", "Compsognathus", "닭만큼 작아요 (small)"],
  ["트리케라톱스", "Triceratops", "뿔이 세 개예요 (three horns)"],
  ["브라키오사우루스", "Brachiosaurus", "목이 아주 길어요 (long neck)"],
  ["파키케팔로사우루스", "Pachycephalosaurus", "머리가 단단해요 (hard head)"],
  ["프테라노돈", "Pteranodon", "하늘을 날아요. 공룡이 아니에요! (wings)"],
  ["벨로키랍토르", "Velociraptor", "발톱이 날카로워요 (sharp claws)"],
  ["티라노사우루스", "Tyrannosaurus rex", "이빨은 크고 앞발은 짧아요 (big teeth, short arms)"],
];
const PAGES = [5, 6, 7, 8, 9, 10, 11];
const WORDS: [string, string, number][] = [
  ["dinosaur", "공룡", 1], ["handkerchief", "손수건", 2], ["star", "별", 3], ["horn", "뿔", 6], ["neck", "목", 7], ["shadow", "그림자", 9],
  ["claw", "발톱", 10], ["teeth", "이빨", 11], ["rock", "바위", 12], ["heart", "마음", 13], ["thorn", "가시", 15], ["dream", "꿈", 19],
];
const SAY: [string, string][] = [
  ["What is this dinosaur?", "이 공룡은 뭐야?"], ["Does it hurt a lot?", "많이 아프지?"], ["We will help you!", "우리가 도와줄게!"], ["You're OK now.", "이제 괜찮아."],
];
/** 읽어 주는 어른께(책 마지막에 작은 글씨로) */
export const DINO_ADULT = "책 속 공룡들이 실제로 모두 같은 때에 살지는 않았어요. 브라키오사우루스와 콤프소그나투스는 티라노사우루스보다 훨씬 먼저 살았답니다. 주환이의 꿈이라서 모두 만날 수 있었어요.<br>다친 동물을 만나면 직접 만지지 말고 어른에게 먼저 알려야 한다고 함께 이야기해 주세요.";

/** 영어 낱말 · 문장을 누르면 소리로 들려줘요(data-s="den:<영어>") */
const hear = (en: string, inner: string, cls = "") => `<button class="den ${cls}" data-s="den:${en}" aria-label="${en} 듣기">${inner}</button>`;

export function dinoEnglish(): string {
  return `<div class="sbox dEng">
    <div class="shead"><h2>📘 오늘의 영어<small class="sen">Juhwan, the Dinosaur Doctor</small></h2><button class="sx" data-s="dback" aria-label="닫기">✕</button></div>
    <div class="dEngIn">
      <h3>⭐ 별 일곱 개, 이름 일곱 개</h3>
      <p class="tiny">쪽을 넘기기 전에 힌트를 읽어 주고, 먼저 이름을 맞혀 보세요.</p>
      <ol class="dnames">${NAMES.map(([ko, en, hint], i) => `<li>${hear(en, `<b class="dsn">★${i + 1}</b><span><b>${ko}</b><i lang="en">${en}</i><small>${hint} · ${PAGES[i]}쪽</small></span>`)}</li>`).join("")}</ol>
      <h3>🔤 단어 12개</h3>
      <div class="dwords">${WORDS.map(([en, ko, p]) => hear(en, `<b lang="en">${en}</b><small>${ko} · ${p}쪽</small>`)).join("")}</div>
      <h3>🗣️ 따라 말해요</h3>
      <ol class="dsay">${SAY.map(([en, ko]) => `<li>${hear(en, `<b lang="en">${en}</b><small>${ko}</small>`)}</li>`).join("")}</ol>
      <p class="tiny">👆 누르면 영어로 들려줘요</p>
      <div class="dadult"><b>읽어 주는 어른께</b><p>${DINO_ADULT}</p></div>
    </div>
    <div class="snav"><button class="pri" data-s="dback">◀ 돌아가기</button></div>
  </div>`;
}
