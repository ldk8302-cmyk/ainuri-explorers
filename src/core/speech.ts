import { fault } from "./util";

/**
 * 읽어 주는 목소리 (아이용 밝은 톤)
 * - 기기에 있는 음성 중 또렷한 여성/아이 친화 음성을 먼저 골라요.
 * - pitch를 높이고 속도를 조금 빠르게 해서 밝게 들리게 해요.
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

/** 한국어·영어 기본 톤 */
export const TONE = {
  ko: { rate: 1.05, pitch: 1.4 },
  en: { rate: 0.95, pitch: 1.3 }
};

/** 이름에 이런 글자가 들어간 음성을 먼저 골라요(앞쪽일수록 우선) */
const PREFER: Record<string, string[]> = {
  ko: ["yuna", "유나", "google 한국", "sunhi", "선희", "heami", "해미", "sora", "jimin", "지민", "seoyeon", "서연", "female", "여성"],
  en: ["samantha", "google us english", "jenny", "aria", "ava", "allison", "zira", "karen", "female"]
};
const AVOID = ["male", "남성", "injoon", "인준", "minsu", "민수", "hyunsu", "현수", "fred", "daniel", "alex", "david", "guy", "eddy", "grandpa", "rocko", "reed"];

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
    if (n.includes("premium") || n.includes("enhanced") || n.includes("natural") || n.includes("online")) s += 8;
    return s;
  };
  return [...cand].sort((a, b) => score(b) - score(a))[0];
}

type TalkFn = (talking: boolean) => void;
let onTalk: TalkFn = () => {};
export const setOnTalk = (f: TalkFn) => { onTalk = f; };
let talkTimer: ReturnType<typeof setTimeout> | undefined;

export function say(text: string, lang = "ko-KR") {
  try {
    fault("say");
    const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
    if (!ss || typeof SpeechSynthesisUtterance === "undefined" || !text) return;
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const en = lang.toLowerCase().startsWith("en");
    const t = en ? TONE.en : TONE.ko;
    u.lang = lang;
    u.rate = t.rate * SPEEDS[speed].f;
    u.pitch = t.pitch;
    u.volume = 1;
    const v = pickVoice(voices(), lang);
    if (v) u.voice = v;
    // 음악 줄이기: onend가 안 오는 기기도 있어서 예상 시간 뒤에 꼭 되돌려요
    onTalk(true);
    clearTimeout(talkTimer);
    const end = () => { clearTimeout(talkTimer); onTalk(false); };
    u.onend = end; u.onerror = end;
    talkTimer = setTimeout(end, 1200 + text.length * (en ? 90 : 160));
    ss.speak(u);
  } catch { /* 음성은 없어도 게임은 계속돼요 */ }
}
export function hush() {
  try { (window as any).speechSynthesis?.cancel(); } catch { /* */ }
  clearTimeout(talkTimer);
  try { onTalk(false); } catch { /* */ }
}
