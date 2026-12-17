import { fault } from "./util";

/**
 * 읽어 주는 목소리
 * - 기기에 있는 음성 중 사람 목소리에 가까운 고품질 여성 음성(Natural·Premium·Neural·온라인)을 먼저 골라요.
 * - 기본은 자연스러운 톤(목소리를 억지로 높이면 기계음처럼 들려요). 선생님 화면에서 "밝게"로 바꿀 수 있어요.
 * - 선생님 화면에서 이 기기의 목소리를 직접 골라 저장할 수 있어요.
 * - 말하는 동안에는 배경음악 볼륨을 줄여요(onTalk 콜백).
 * - 음성을 지원하지 않는 브라우저(일부 인앱 브라우저)에서는 조용히 넘어가요.
 */

/** 목소리 빠르기: 0 느리게 · 1 보통 · 2 빠르게 */
export const SPEEDS = [
  { name: "느리게", f: 0.85 },
  { name: "보통", f: 1 },
  { name: "빠르게", f: 1.15 }
];
let speed = 1;
export const getSpeed = () => speed;
export function setSpeed(v: number) { speed = Math.max(0, Math.min(2, Math.round(v) || 0)); }

/** 목소리 톤: 0 자연스럽게(기본) · 1 밝게(예전 톤) */
export const TONES = [
  { name: "자연스럽게", ko: { rate: 1.0, pitch: 1.05 }, en: { rate: 0.92, pitch: 1.0 } },
  { name: "밝게", ko: { rate: 1.05, pitch: 1.3 }, en: { rate: 0.95, pitch: 1.2 } }
];
let tone = 0;
export const getTone = () => tone;
export function setTone(v: number) { tone = Math.max(0, Math.min(TONES.length - 1, Math.round(v) || 0)); }
/** 예전 이름(테스트·다른 코드 호환) */
export const TONE = TONES[0];

/** 선생님이 고른 목소리 이름(언어별) */
const chosen: Record<string, string> = {};
export function setVoiceName(lang: "ko" | "en", name: string) { if (name) chosen[lang] = name; else delete chosen[lang]; }
export const getVoiceName = (lang: "ko" | "en") => chosen[lang] || "";

/** 이름에 이런 글자가 들어간 음성을 먼저 골라요(앞쪽일수록 우선) */
const PREFER: Record<string, string[]> = {
  // SunHi(마이크로소프트 Natural)·Yuna(애플)·Google 한국의·안드로이드 구글 여성(ism, kob)·삼성 여성(SMTf)
  ko: ["sunhi", "선희", "yuna", "유나", "google 한국", "x-ism", "x-kob", "smtf", "heami", "해미", "sora", "jimin", "지민", "seoyeon", "서연", "female", "여성"],
  en: ["aria", "jenny", "ava", "samantha", "google us english", "allison", "zira", "karen", "x-tpf", "x-sfg", "female"]
};
const AVOID = ["male", "남성", "injoon", "인준", "minsu", "민수", "hyunsu", "현수", "x-jun", "x-kod", "smtm", "fred", "daniel", "alex", "david", "guy", "eddy", "grandpa", "rocko", "reed", "novelty", "whisper", "bad news", "bells", "boing", "bubbles", "cellos", "zarvox", "trinoids", "albert", "jester", "organ", "superstar", "wobble"];
/** 사람 목소리에 가까운 고품질 음성 표시 */
const NATURAL = ["natural", "neural", "premium", "enhanced", "향상", "고품질", "online", "network", "wavenet"];

let cache: SpeechSynthesisVoice[] = [];
function voices(): SpeechSynthesisVoice[] {
  try {
    const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
    const v = ss?.getVoices?.() || [];
    if (v.length) cache = v;
  } catch { /* */ }
  return cache;
}
try {
  const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
  ss?.addEventListener?.("voiceschanged", () => { voices(); });
  voices();
} catch { /* */ }

/** 언어에 맞는 가장 좋은 음성 고르기(테스트용으로 export) */
export function pickVoice<T extends { lang?: string; name?: string; localService?: boolean }>(list: T[], lang: string): T | undefined {
  const base = lang.toLowerCase().slice(0, 2);
  const cand = list.filter((x) => (x.lang || "").replace("_", "-").toLowerCase().startsWith(base));
  if (!cand.length) return undefined;
  const pref = PREFER[base] || [];
  const score = (v: T) => {
    const n = (v.name || "").toLowerCase();
    let s = 0;
    const i = pref.findIndex((p) => n.includes(p));
    if (i >= 0) s += 100 - i;
    if (AVOID.some((a) => n.includes(a))) s -= 200;
    if ((v.lang || "").replace("_", "-").toLowerCase() === lang.toLowerCase()) s += 5;
    if (NATURAL.some((k) => n.includes(k))) s += 30;
    if (n.includes("compact") || n.includes("local") && n.includes("x-")) s -= 5;
    return s;
  };
  return [...cand].sort((a, b) => score(b) - score(a))[0];
}

type TalkFn = (talking: boolean) => void;
let onTalk: TalkFn = () => {};
export const setOnTalk = (f: TalkFn) => { onTalk = f; };
let talkTimer: ReturnType<typeof setTimeout> | undefined;

/** 읽어 주기. then: 다 읽은 뒤에 할 일(보기 읽어 주기 등) */
export function say(text: string, lang = "ko-KR", then?: () => void) {
  try {
    fault("say");
    const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
    if (!ss || typeof SpeechSynthesisUtterance === "undefined" || !text) return;
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const en = lang.toLowerCase().startsWith("en");
    const t = en ? TONES[tone].en : TONES[tone].ko;
    u.lang = lang;
    u.rate = t.rate * SPEEDS[speed].f;
    u.pitch = t.pitch;
    u.volume = 1;
    const all = voices(), want = chosen[en ? "en" : "ko"];
    const v = (want && all.find((x) => x.name === want && x.lang.toLowerCase().startsWith(en ? "en" : "ko"))) || pickVoice(all, lang);
    if (v) u.voice = v;
    // 음악 줄이기: onend가 안 오는 기기도 있어서 예상 시간 뒤에 꼭 되돌려요
    onTalk(true);
    clearTimeout(talkTimer);
    const end = () => { clearTimeout(talkTimer); onTalk(false); };
    u.onend = () => { end(); if (then) { const f = then; then = undefined; setTimeout(f, 250); } }; u.onerror = end;
    talkTimer = setTimeout(end, 1200 + text.length * (en ? 90 : 160));
    ss.speak(u);
  } catch { /* 음성은 없어도 게임은 계속돼요 */ }
}
export function hush() {
  try { (window as any).speechSynthesis?.cancel(); } catch { /* */ }
  clearTimeout(talkTimer);
  try { onTalk(false); } catch { /* */ }
}

/** 이 기기의 목소리 목록(좋은 순서) — 선생님 화면에서 고르기 */
export function voiceList(lang: "ko" | "en") {
  const all = voices();
  const base = lang === "ko" ? "ko-KR" : "en-US";
  const cand = all.filter((x) => (x.lang || "").replace("_", "-").toLowerCase().startsWith(lang));
  const best = pickVoice(cand, base);
  const rest = cand.filter((x) => x !== best);
  const ranked = best ? [best, ...rest.sort((a, b) => (pickVoice([a, b], base) === a ? -1 : 1))] : rest;
  return ranked.map((x) => ({ name: x.name, natural: NATURAL.some((k) => x.name.toLowerCase().includes(k)) }));
}
