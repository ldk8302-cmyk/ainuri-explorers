/**
 * 영어 단계 문제의 지시문을 영어로(영어유치원처럼): 영어로 읽어 주고, 원래 한국어 질문은 🇰🇷 도움 버튼으로 들어요.
 * - 뜻을 한국어로 묻는 문제(낱말 뜻 고르기 등)는 한국어 그대로 둬요.
 */
import type { QOut } from "./types";

const strip = (s: string) => s.replace(/<[^>]*>/g, "").trim();
const word = (q: QOut) => String(q.voice || "").split(".")[0].trim();
/** t → [영어 지시문, 지시문 뒤에 읽어 줄 말] */
const MAP: Record<string, (q: QOut) => [string, string?]> = {
  trace: (q) => /^[A-Z]$/.test(q.x?.g) ? [`Trace the letter ${q.x.g}.`] : ["", ""],
  "trace:pair": (q) => [`Write the big letter and the small letter.`, String(q.x?.g || "")],
  "lv:ecase": () => ["Match the big and small letters."],
  "lv:elisten": (q) => ["Listen and choose the letter.", q.x?.say],
  "lv:eul": (q) => [`Find the small letter for ${strip(q.sub).match(/[A-Z]/)?.[0] ?? ""}.`],
  "lv:elu": (q) => [`Find the big letter for ${strip(q.sub).match(/소문자 ([a-z])/)?.[1] ?? ""}.`],
  "lv:esay": (q) => ["Listen and say.", q.x?.say],
  "trace:efirst": (q) => [`Write the first letter of “${word(q)}”.`, word(q)],
  "lv:efirst": (q) => [`What is the first letter of “${word(q)}”?`, word(q)],
  "lv:ehear": (q) => ["Listen and choose the picture.", q.x?.say],
  "lv:epw": () => ["Choose the word for the picture."],
  "lv:eabc": () => ["Match the letter and the picture."],
  "lv:erhyme": (q) => [`Which word rhymes with “${q.voice}”?`, String(q.voice || "")],
  "lv:esayp": () => ["Say the word in English."],
  "trace:cvc": (q) => [`Write the word. · ${q.voice}`, `Write the word ${q.voice}.`],
  "lv:espell": (q) => ["Put the letters in order.", `Spell ${q.voice}.`],
  "lv:ecol": () => ["What color is it?"],
  "lv:eani": () => ["What animal is it?"],
  "lv:enum": () => ["How many? Choose the number."],
  "lv:ecolm": () => ["Match the colors and the words."],
  "lv:esayph": (q) => ["Listen and say.", q.x?.say],
  "trace:ehear": (q) => ["Listen and write the word.", q.voice],
  "lv:elw": (q) => ["Listen and choose the picture.", q.x?.say],
  "lv:ephr": (q) => ["Choose the picture.", q.voice],
  "lv:ecph": (q) => ["Choose the picture.", q.voice],
  "lv:esw": (q) => ["Listen and choose the word.", q.x?.say],
  "lv:esays": () => ["Read the sentence out loud."],
  "lv:esp": () => ["Choose the right sentence."],
  "lv:esent": (q) => ["Put the words in order.", q.voice],
  "lv:els": (q) => ["Listen and choose the picture.", q.x?.say]
};

/** 영어 단계 문제에 영어 지시문 입히기(이미 영어 지시문이면 그대로) */
export function enInst(q: QOut): QOut {
  if (q.ko) return q;
  const f = MAP[q.t];
  const ko = strip(q.sub);
  if (!f) {
    // 이미 영어로 묻는 문제(What color is it? 등): 한국어 풀이만 도움말로
    const m = q.sub.match(/^([^<]*?)\s*<small>\(([^)]*)\)<\/small>/);
    return m ? { ...q, sub: m[1], ko: `${m[2]} 알맞은 것을 골라요` } : q;
  }
  const [en, tail] = f(q);
  if (!en) return q;
  const say = (tail ?? "").trim();
  return { ...q, sub: en, voice: say && !en.includes(say) ? `${en} ${say}` : en, vlang: "en-US", ko };
}
