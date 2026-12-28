import { fault } from "./util";
import { voiceOut } from "./sound";
import { vlog } from "./vlog";
export { vlog, voiceLog } from "./vlog";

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
  { name: "자연스럽게", ko: { rate: 1.0, pitch: 1.05 }, en: { rate: 0.8, pitch: 1.0 } }, // 53단계: 영어 천천히(녹음도 0.85배로 늘렸어요)
  { name: "밝게", ko: { rate: 1.05, pitch: 1.3 }, en: { rate: 0.82, pitch: 1.2 } }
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

/* ── 미리 만든 영어 목소리(public/voice/<해시>.mp3) ──
 * 기기 영어 목소리가 없거나 로봇 같아도 똑같이 또렷한 소리를 들려주려고,
 * 문제에 나오는 영어 문장을 미리 녹음 파일로 만들어 두었어요. 없으면 기기 목소리로 읽어요. */
export function voiceKey(t: string): string {
  return String(t || "").replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "")
    .replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
}
export function voiceHash(t: string): string {
  const k = voiceKey(t);
  let h = 0x811c9dc5;
  for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(16).padStart(8, "0");
}
/* 녹음 묶음: 영어(voice/…) · 한국어 그림책 낭독(voice/ko/…) · 누리의 아기 목소리(voice/nuri/…) · 구글 목소리(voice/st/…) */
type VL = "en" | "ko" | "nu" | "st";
/** say(글, NURI): 누리가 하는 말. 녹음이 없으면 기기 한국어 목소리를 높여서 읽어요 */
export const NURI = "nuri";
const vDir = (l: VL) => (l === "ko" ? "voice/ko/" : l === "nu" ? "voice/nuri/" : l === "st" ? "voice/st/" : "voice/");
const vSet: Record<VL, Set<string> | null> = { en: null, ko: null, nu: null, st: null };
const vLoading: Record<VL, boolean> = { en: false, ko: false, nu: false, st: false };
function voicePack(l: VL = "en"): Set<string> | null {
  if (vSet[l] || vLoading[l] || typeof fetch === "undefined") return vSet[l];
  vLoading[l] = true;
  fetch(vDir(l) + "index.json").then((r) => (r.ok ? r.json() : [])).then((a: string[]) => { vSet[l] = new Set(Array.isArray(a) ? a : []); })
    .catch(() => { vSet[l] = new Set(); }).finally(() => { vLoading[l] = false; });
  return null;
}
const vlOf = (lang: string): VL => (lang === NURI ? "nu" : lang.toLowerCase().startsWith("en") ? "en" : "ko");
/* 🎙️ 한국어는 앱 어디서나 구글 목소리(voice/st/) 하나로 읽어요(학습방 · 탐험지도 · 놀이방 · 홈 · 상점 …).
 * 그림책 · 소리 내어 읽기를 여는 동안만 책 목소리(voice/ko/: 설명 · 질문 · 보기 · 칭찬은 Leda, 대사는 인물 목소리)가 먼저예요.
 * 같은 낱말을 함께 써도 서로 목소리가 섞이지 않게 묶음을 따로 뒀어요. 한쪽에 없는 글은 다른 쪽 녹음 → 기기 목소리 차례예요. */
let inBook = false;
/** 책을 펴면 true, 덮으면 false */
export function bookVoice(on: boolean) { inBook = on; preloadVoice(on ? "ko" : "st"); }
/** 이 글을 읽을 한국어 묶음(목록을 받는 중이면 먼저 찾을 묶음으로 기다려요) */
function roomOf(l: VL, t: string, waited = false): VL {
  if (l !== "ko" || !recOn("ko")) return l;
  const h = voiceHash(t), one: VL = inBook ? "ko" : "st", two: VL = inBook ? "st" : "ko";
  const a = voicePack(one);
  if (a ? a.has(h) : vLoading[one] && !waited) return one;
  const b = voicePack(two);
  return b ? (b.has(h) ? two : one) : vLoading[two] && !waited ? two : one;
}
/** 이 글이 구글 목소리로 나오나요? 책을 읽는 중이거나 목록을 아직 모르면 true(문제를 고를 때 막지 않아요) */
export const roomHas = (t: string) => inBook || !vSet.st?.size || vSet.st.has(voiceHash(t));
/** 녹음 목소리를 쓸까? 선생님이 기기 목소리를 골랐으면 그걸 따라요. 자동 시험에서는 kk-vo가 있을 때만. */
function recOn(l: VL = "en"): boolean {
  try {
    if (chosen[l === "st" ? "ko" : l]) return false;
    if ((navigator as any).webdriver && !localStorage.getItem("kk-vo")) return false;
    return typeof Audio !== "undefined";
  } catch { return false; }
}
/** 글을 문장으로 나눠요("Cat. Dog. Pig." → 셋). 통째 녹음이 없을 때 문장 녹음을 이어서 틀어요 */
export const voiceParts = (t: string): string[] => String(t || "").replace(/<[^>]*>/g, " ").split(/(?<=[.!?:]["”]?)\s+/).map((x) => x.trim().replace(/^(\S+)\.$/, "$1")).filter(Boolean); // 한 낱말은 마침표 없이(낱말 녹음을 함께 써요)
const whole = (t: string, l: VL) => !!vSet[l]?.has(voiceHash(t));
/** 이 문장의 녹음이 있나요?(기기 목소리가 없어도 영어 듣기 문제를 낼 수 있어요) */
export const hasVoice = (t: string, l: VL = "en") => { try { return recOn(l) && (whole(t, l) || (l === "en" && voiceParts(t).length > 1 && voiceParts(t).every((x) => whole(x, l)))); } catch { return false; } };
export function preloadVoice(l: VL = "en") { if (recOn(l)) voicePack(l); }
/** 다음 쪽 녹음을 미리 받아 두기(넘기자마자 끊김 없이 시작해요) */
const warmed = new Set<string>();
export function warmVoice(t: string, l: VL) {
  try {
    l = roomOf(l, t, true);
    if (!recOn(l) || !whole(t, l)) return;
    const u = vDir(l) + voiceHash(t) + ".mp3";
    if (warmed.has(u) || warmed.size > 60) return;
    warmed.add(u);
    const vo = useWA() ? voiceOut() : null;
    if (vo) loadBuf(vo.ctx, u).catch(() => warmed.delete(u));
    else fetch(u).catch(() => warmed.delete(u));
  } catch { /* */ }
}
/* 녹음은 오디오 하나를 계속 다시 써요.
 * 아이폰·아이패드(사파리)는 손가락으로 누른 순간에 만든 오디오만 소리를 내게 해서,
 * 쪽마다 새 오디오를 만들면 이어 읽기(한국어 → 영어, 다음 문장)가 막혀 “한 문장 읽고 멈춤”이 생겼어요.
 * 처음 누를 때 이 오디오를 한 번 열어 두면(unlockVoice) 그 뒤로는 언제든 이어서 소리를 낼 수 있어요. */
let VA: HTMLAudioElement | null = null, vaOpen = false, playTok = 0;
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
function va(): HTMLAudioElement | null {
  try { if (!VA && typeof Audio !== "undefined") { VA = new Audio(); VA.preload = "auto"; } } catch { /* */ }
  return VA;
}
/** 손가락으로 처음 누를 때 녹음 오디오를 열어 둬요(소리는 안 나요) */
export function unlockVoice() {
  const a = va(); if (!a || vaOpen) return;
  vaOpen = true;
  try {
    if (!a.src || a.paused) { a.src = SILENT; const r = a.play(); if (r && r.catch) r.catch(() => { vaOpen = false; }); }
  } catch { vaOpen = false; }
}
let curAudio: HTMLAudioElement | null = null;
let wdT: ReturnType<typeof setInterval> | undefined, ttsTok = 0;
function stopAudio() {
  playTok++; clearInterval(wdT);
  try { const a = curAudio || VA; if (a) { a.onended = a.onerror = a.onplaying = a.onpause = null; a.pause(); } } catch { /* */ }
  curAudio = null;
}

type TalkFn = (talking: boolean) => void;
let onTalk: TalkFn = () => {};
export const setOnTalk = (f: TalkFn) => { onTalk = f; };
let talkTimer: ReturnType<typeof setTimeout> | undefined;

/** 읽는 동안 알려 주기(그림책 낱말 맞추기): start — 소리가 실제로 나기 시작(녹음이면 audio), word — 기기 목소리가 낱말을 읽기 시작(글자 위치) */
export interface SayHooks { /** 이번 한 번만 천천히(1보다 작으면 느리게) */ slow?: number; start?: (audio: HTMLAudioElement | null) => void; word?: (charIndex: number) => void; /** 녹음을 몇 초부터(멈춘 자리부터 이어 읽기) */ from?: number; /** 다 읽고 then까지 쉬는 ms(기본 250) */ gap?: number }


/** 읽어 주기. then: 다 읽은 뒤에 할 일(보기 읽어 주기 등) */
export function say(text: string, lang = "ko-KR", then?: () => void, hooks?: SayHooks) {
  try {
    fault("say");
    const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
    const l = roomOf(vlOf(lang), text, !!(hooks as { _w?: number } | undefined)?._w);
    stopAudio(); ttsTok++; // 앞에 읽던 기기 목소리의 "다음"이 뒤늦게 불리지 않게
    if (text && recOn(l)) {
      const set = voicePack(l), h = voiceHash(text);
      // 녹음 목록을 아직 받는 중이면 잠깐 기다려요(바로 기기 목소리로 가면 안드로이드에서 멈출 수 있어요)
      if (!set && vLoading[l] && !(hooks as { _w?: number } | undefined)?._w) {
        const tok = playTok, t0 = Date.now();
        const wait = () => {
          if (tok !== playTok) return;
          if (vSet[l] || !vLoading[l] || Date.now() - t0 > 3000) return say(text, lang, then, { ...hooks, _w: 1 } as SayHooks);
          setTimeout(wait, 120);
        };
        setTimeout(wait, 120);
        return;
      }
      if (set && set.has(h)) {
        try { ss?.cancel(); } catch { /* */ }
        if (useWA() && !hooks?.slow && playWA(text, lang, l, h, then, hooks)) return;
        playEl(text, lang, l, h, then, hooks);
        return;
      }
      // 통째 녹음은 없지만 문장마다 녹음이 있으면 차례로 이어서 들려줘요
      const ps = l === "en" && set ? voiceParts(text) : [];
      if (ps.length > 1 && ps.every((x) => whole(x, l))) {
        const go = (i: number) => {
          const last = i === ps.length - 1;
          say(ps[i], lang, last ? then : () => { if (tok === playTok) go(i + 1); }, { slow: hooks?.slow, gap: last ? hooks?.gap : 180, start: i ? undefined : hooks?.start });
          const tok = playTok;
        };
        go(0);
        return;
      }
    }
    sayTts(text, lang, then, hooks);
  } catch { /* 음성은 없어도 게임은 계속돼요 */ }
}
/* 안드로이드: 녹음을 웹 오디오로 틀어요(배경음악과 같은 길).
 * 안드로이드의 오디오 요소는 끝 알림이 안 오거나, 중간에 멈추거나, 시스템(오디오 포커스)이 멈춰 세우는 일이 있어서
 * 쪽마다 “읽다가 멈춤”이 생겼어요. 웹 오디오는 소리 시계로 직접 틀고 끝을 알아내요.
 * 안 되면(받기 실패·소리 시계가 멈춤) 오디오 요소(playEl)로 이어 읽어요. 시험용: localStorage kk-wa = 1(켜기)·0(끄기) */
const isAndroid = () => { try { return /Android/i.test(navigator.userAgent); } catch { return false; } };
function useWA(): boolean {
  try { const o = localStorage.getItem("kk-wa"); if (o === "0") return false; if (o === "1") return true; } catch { /* */ }
  return isAndroid();
}
const bufs = new Map<string, Promise<AudioBuffer>>();
function loadBuf(c: AudioContext, url: string): Promise<AudioBuffer> {
  let p = bufs.get(url);
  if (!p) {
    p = fetch(url).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); })
      .then((b) => new Promise<AudioBuffer>((ok, no) => { const r = c.decodeAudioData(b, ok, no) as unknown; if (r && typeof (r as Promise<AudioBuffer>).then === "function") (r as Promise<AudioBuffer>).then(ok, no); }));
    bufs.set(url, p);
    p.catch(() => { if (bufs.get(url) === p) bufs.delete(url); });
    if (bufs.size > 24) { const k = bufs.keys().next().value; if (k !== undefined) bufs.delete(k); }
  }
  return p;
}
function playWA(text: string, lang: string, l: VL, h: string, then?: () => void, hooks?: SayHooks): boolean {
  const vo = voiceOut(); if (!vo) return false;
  const c = vo.ctx, out = vo.out, url = vDir(l) + h + ".mp3";
  const tok = ++playTok, mine = () => tok === playTok;
  const f = SPEEDS[speed].f;
  let src: AudioBufferSourceNode | null = null, t0 = 0, du = 0, done = false, started = false, lastCt = -1, still = 0, pausedAt = 0;
  const tStart = Date.now();
  const stopSrc = () => { try { if (src) { src.onended = null; src.stop(); src.disconnect(); } } catch { /* */ } src = null; };
  // 읽기 화면(낱말 반짝임)이 오디오 요소처럼 쓸 수 있게: currentTime · paused · ended
  const fa = {
    paused: false, ended: false, duration: NaN, onended: null, onerror: null, onplaying: null, onpause: null,
    get currentTime() { if (fa.paused) return pausedAt; return started ? Math.max(0, Math.min(du, (c.currentTime - t0) * f)) : 0; },
    pause() { pausedAt = fa.currentTime; stopSrc(); fa.paused = true; },
    play() { return Promise.resolve(); }
  };
  curAudio = fa as unknown as HTMLAudioElement;
  onTalk(true); clearTimeout(talkTimer);
  const close = () => { done = true; clearInterval(wdT); if (curAudio === (fa as unknown)) curAudio = null; clearTimeout(talkTimer); onTalk(false); };
  const finish = () => { if (done || !mine()) return; vlog(`웹오디오 끝 ${l}`); fa.ended = true; stopSrc(); close(); if (then) { const g = then; then = undefined; setTimeout(g, hooks?.gap ?? 250); } };
  const toEl = (why: string) => { if (done || !mine()) return; const at = fa.currentTime; vlog(`웹오디오→오디오요소 ${why} ${at.toFixed(1)}초 (${c.state})`); stopSrc(); fa.paused = fa.ended = true; close(); playEl(text, lang, l, h, then, { ...hooks, from: at > 0.5 ? at - 0.3 : hooks?.from }); };
  try { if (c.state !== "running") c.resume().catch(() => {}); } catch { /* */ }
  loadBuf(c, url).then((buf) => {
    if (done || !mine()) return;
    const s = c.createBufferSource(); s.buffer = buf;
    try { s.playbackRate.value = f; } catch { /* */ }
    s.connect(out);
    du = buf.duration; fa.duration = du;
    s.onended = () => { if (src === s) finish(); };
    const from = Math.max(0, Math.min(du - 0.3, hooks?.from || 0));
    t0 = c.currentTime - from / f; s.start(0, from); src = s;
    vlog(`웹오디오 시작 ${l} ${h} ${du.toFixed(1)}초${from ? " " + from.toFixed(1) + "초부터" : ""} (${c.state})`);
    started = true; hooks?.start?.(fa as unknown as HTMLAudioElement);
  }).catch((e) => toEl("받기실패 " + String(e).slice(0, 40)));
  clearInterval(wdT);
  wdT = setInterval(() => {
    if (!mine() || done) { clearInterval(wdT); return; }
    if (document.hidden) { still = 0; return; } // 앱을 내려 두면 소리 시계도 쉬어요 → 돌아오면 그 자리부터
    try { if (c.state !== "running") c.resume().catch(() => {}); } catch { /* */ }
    if (!started) { if (Date.now() - tStart > 6000) toEl("시작안됨"); return; }
    const ct = c.currentTime;
    if ((ct - t0) * f >= du + 0.5) { vlog("웹오디오 끝(알림없음)"); return finish(); } // 끝 알림이 안 와도 다음으로
    if (ct > lastCt + 0.001) { lastCt = ct; still = 0; return; }
    if (++still >= 5) toEl("시계멈춤"); // 소리 시계가 2.5초째 멈췄어요 → 오디오 요소로 그 자리부터 다시 읽어요
  }, 500);
  return true;
}
/** 녹음 틀기(오디오 요소) — 아이폰·컴퓨터. 안드로이드는 playWA가 먼저예요 */
function playEl(text: string, lang: string, l: VL, h: string, then?: () => void, hooks?: SayHooks) {
    const a = va()!;
    const tok = ++playTok, mine = () => tok === playTok;
    a.onended = a.onerror = a.onplaying = null;
    a.src = vDir(l) + h + ".mp3";
    const from0 = hooks?.from || 0;
    if (from0 > 0) a.addEventListener("loadedmetadata", () => { try { a.currentTime = from0; } catch { /* */ } }, { once: true });
    vlog(`오디오요소 시작 ${l} ${h}${from0 ? " " + from0.toFixed(1) + "초부터" : ""}`);
    try { (a as any).preservesPitch = true; } catch { /* */ }
    a.playbackRate = SPEEDS[speed].f * (hooks?.slow || 1);
    curAudio = a;
    onTalk(true);
    clearTimeout(talkTimer);
    const end = () => { clearTimeout(talkTimer); onTalk(false); };
    let played = false, done = false, tries = 0, lastT = -1, still = 0, t0 = Date.now();
    const src = a.src;
    const finish = () => { if (done || !mine()) return; vlog(`오디오요소 끝 ${l} ${(a.currentTime || 0).toFixed(1)}/${(a.duration || 0).toFixed(1)}`); done = true; clearInterval(wdT); a.onpause = null; end(); curAudio = null; if (then) { const f = then; then = undefined; setTimeout(f, hooks?.gap ?? 250); } };
    const toTts = () => { if (done || !mine()) return; vlog(`오디오요소→기기목소리 ${l}`); done = true; clearInterval(wdT); a.onpause = null; end(); curAudio = null; sayTts(text, lang, then, hooks); };
    a.onended = finish;
    a.onerror = () => { if (!mine()) return; if (played) finish(); else toTts(); };
    a.onplaying = () => { if (!mine()) return; if (!played) { played = true; hooks?.start?.(a); } };
    // 기기가 저절로 멈춘 경우(안드로이드: 알림음·전화·화면 전환 등 오디오 포커스를 잠깐 뺏김) → 다시 이어서
    a.onpause = () => { if (!mine() || done || a.ended) return; vlog(`오디오요소 저절로 멈춤 ${(a.currentTime || 0).toFixed(1)}`); setTimeout(() => { if (mine() && !done && a.paused && !a.ended && !document.hidden) a.play().catch(() => {}); }, 400); };
    // 감시: 시작이 안 되거나(6초) 중간에 멈춰 있으면(2초) 다시 받아 그 자리부터 · 그래도 안 되면 다음으로 넘어가요(멈춰 서 있지 않게)
    clearInterval(wdT);
    wdT = setInterval(() => {
      if (!mine() || done) { clearInterval(wdT); return; }
      if (document.hidden) { still = 0; return; } // 앱을 잠깐 내려 두었을 때는 기다려요
      const ct = a.currentTime || 0, du = a.duration;
      if (!played) {
        if (Date.now() - t0 < 6000) return;
        if (tries++ < 1) { t0 = Date.now(); try { a.src = src; a.load(); a.play().catch(() => {}); } catch { /* */ } return; }
        return toTts();
      }
      if (a.ended) return finish();
      if (isFinite(du) && du > 0 && ct >= du - 0.2) { if (++still >= 2) finish(); return; } // 끝까지 왔는데 끝 알림이 없어요
      if (ct > lastT + 0.01) { lastT = ct; still = 0; return; }
      ++still;
      if (isFinite(du) && du > 0 && ct >= du - (l !== "en" ? 0.4 : 1.2) && still >= 2) return finish(); // 한국어 녹음은 끝의 빈 소리가 0.1초뿐이라 말소리를 건너뛰지 않게 짧게 · // 거의 끝에서 멈춰 섰어요(안드로이드: 속도를 바꾼 녹음)
      if (still < 4) { if (a.paused && still === 2) a.play().catch(() => {}); return; }
      still = 0;
      if (tries++ < 2) { const at = lastT; vlog(`오디오요소 멈춤→다시받기 ${at.toFixed(1)}`); try { a.src = src; a.addEventListener("loadedmetadata", () => { try { a.currentTime = Math.max(0, at); } catch { /* */ } }, { once: true }); a.load(); a.play().catch(() => {}); } catch { /* */ } return; }
      finish();
    }, 500);
    // 음악 줄이기만 되돌려요(재생은 건드리지 않아요)
    talkTimer = setTimeout(end, 1500 + text.length * 260);
    a.play().then(() => { vaOpen = true; }).catch(() => { if (mine() && !played) { if (tries++ < 1) { setTimeout(() => { if (mine() && !played && !done) a.play().catch(() => toTts()); }, 300); } else toTts(); } });
}
let liveU: SpeechSynthesisUtterance | null = null;
/** 기기 목소리가 아직 읽고 있나요?(끝 알림이 안 오는 기기에서 끝을 알아내요) */
/** 지금 무언가 읽고 있나요?(녹음 · 기기 목소리 모두) */
export function talking(): boolean { try { if (curAudio && !curAudio.paused && !curAudio.ended) return true; } catch { /* */ } return ttsBusy(); }
/** 말이 끝난 뒤에 하기: 적어도 ms 는 기다리고, 아직 말하는 중이면 끝날 때까지 더 기다려요(한 숨 쉬고 넘어가요).
 *  끝났다는 신호가 안 오는 기기에서도 멈춰 서지 않게 max 가 지나면 그냥 해요. 돌려주는 함수를 부르면 취소돼요 */
export function afterTalk(f: () => void, ms: number, max = 10000): () => void {
  const t0 = Date.now(); let quiet = 0, t: ReturnType<typeof setTimeout>;
  const look = () => {
    const now = Date.now();
    if (talking() && now - t0 < max) quiet = 0;
    else if (heard && !quiet) quiet = now;
    if (heard && now - t0 < max && (!quiet || now - quiet < 300)) { t = setTimeout(look, 100); return; }
    f();
  };
  let heard = false;
  t = setTimeout(() => { heard = talking(); look(); }, ms);
  return () => clearTimeout(t);
}
export function ttsBusy(): boolean { try { const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined; return !!ss && (ss.speaking || ss.pending); } catch { return false; } }
function sayTts(text: string, lang: string, then?: () => void, hooks?: SayHooks) {
  try {
    const baby = lang === NURI; if (baby) lang = "ko-KR";
    const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
    if (!ss || typeof SpeechSynthesisUtterance === "undefined" || !text) return;
    const busy = ss.speaking || ss.pending;
    ss.cancel();
    const tok = ++ttsTok;
    const u = new SpeechSynthesisUtterance(text);
    const en = lang.toLowerCase().startsWith("en");
    const t = en ? TONES[tone].en : TONES[tone].ko;
    u.lang = lang;
    u.rate = t.rate * SPEEDS[speed].f;
    u.pitch = baby ? 1.7 : t.pitch;
    u.volume = 1;
    const all = voices(), want = chosen[en ? "en" : "ko"];
    const v = (want && all.find((x) => x.name === want && x.lang.toLowerCase().startsWith(en ? "en" : "ko"))) || pickVoice(all, lang);
    if (v) u.voice = v;
    // 음악 줄이기: onend가 안 오는 기기도 있어서 예상 시간 뒤에 꼭 되돌려요
    onTalk(true);
    clearTimeout(talkTimer);
    const end = () => { clearTimeout(talkTimer); onTalk(false); };
    if (hooks?.start) { const h0 = hooks.start; u.onstart = () => h0(null); }
    if (hooks?.word) { const hw = hooks.word; u.onboundary = (e) => { if (!e.name || e.name === "word") hw(e.charIndex); }; }
    const next = () => { if (then && tok === ttsTok) { const f = then; then = undefined; setTimeout(f, hooks?.gap ?? 250); } };
    u.onend = () => { end(); next(); };
    // 끝 알림이 안 오는 기기(안드로이드 등): 말이 멈췄거나 충분히 지났으면 다음으로 이어 가요(질문만 읽고 보기를 안 읽던 원인)
    if (then) {
      const t1 = Date.now(), most = 3000 + text.length * 260; let was = false, off = 0;
      const guard = setInterval(() => {
        if (tok !== ttsTok || !then) return clearInterval(guard);
        if (ttsBusy()) { was = true; off = 0; } else off++;
        if ((was && off >= 3) || Date.now() - t1 > most) { clearInterval(guard); end(); next(); }
      }, 300);
    }
    // 우리가 끊은 것(interrupted · canceled)이 아니면 다음으로 이어 가요(안드로이드 기기 목소리 오류로 멈춰 서지 않게)
    u.onerror = (e) => { end(); if (e && (e.error === "interrupted" || e.error === "canceled")) return; next(); };
    talkTimer = setTimeout(end, 1200 + text.length * (en ? 90 : 160));
    liveU = u; // 붙잡아 두지 않으면 일부 브라우저가 읽는 중에 지워 버려 끝 알림이 안 와요
    // 안드로이드 크롬: 읽는 중에 cancel 하고 바로 speak 하면 새 문장까지 지워지는 일이 있어 조금 쉬었다가 읽어요
    if (busy) setTimeout(() => { if (tok === ttsTok) ss.speak(u); }, 120); else ss.speak(u);
  } catch { /* 음성은 없어도 게임은 계속돼요 */ }
}
export function hush() {
  if (curAudio && !curAudio.paused && !curAudio.ended) vlog("읽기 멈춤(hush)");
  stopAudio(); ttsTok++;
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

// ── 🔇 읽어 주기를 못 하는 기기 알아내기 ──
/** 카카오톡·네이버·인스타그램 같은 앱 안 브라우저 */
export function inAppBrowser(ua = navigator.userAgent): "kakao" | "other" | "" {
  if (/KAKAOTALK/i.test(ua)) return "kakao";
  return /NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp|BAND\//i.test(ua) ? "other" : "";
}
const t0 = Date.now();
/** ok: 읽어 줄 수 있어요 · none: 읽어 주기 기능이 없어요 · novoice: 목소리가 없어요(나올 수도, 안 나올 수도) · wait: 아직 몰라요 */
export function ttsState(): "ok" | "none" | "novoice" | "wait" {
  if (typeof window === "undefined") return "ok"; // 브라우저 밖(문제 점검 도구)
  try {
    const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
    if (!ss || typeof SpeechSynthesisUtterance === "undefined") return "none";
    if (voices().length) return "ok";
    return Date.now() - t0 < 3000 ? "wait" : "novoice";
  } catch { return "none"; }
}
/** 안내를 보여 줄 상태(자동 테스트 브라우저는 목소리가 없어서, kk-cf 가 있을 때만 안내해요) */
export function ttsNotice(): "ok" | "none" | "novoice" | "wait" {
  try { if (navigator.webdriver && !localStorage.getItem("kk-cf")) return "ok"; } catch { /* */ }
  return ttsState();
}
/** 듣기 문제를 낼 수 있어요?(기능이 아예 없을 때만 빼요) */
export const ttsOk = () => ttsState() !== "none";

// ── 🔤 파닉스: 알파벳 한 글자는 "B is for ball"처럼 낱말과 함께 읽어요 ──
export const PHONICS: Record<string, string> = {
  a: "apple", b: "ball", c: "cat", d: "dog", e: "egg", f: "fish", g: "grapes", h: "hat", i: "ice cream", j: "jacket", k: "kite", l: "lion", m: "moon",
  n: "nose", o: "octopus", p: "pig", q: "queen", r: "rabbit", s: "sun", t: "tiger", u: "umbrella", v: "violin", w: "water", x: "fox", y: "yo-yo", z: "zebra"
};
/** 낱자 이름(한국어 목소리가 낱자를 그대로는 잘 못 읽어요) */
const JAMO: Record<string, string> = { ㄱ: "기역", ㄴ: "니은", ㄷ: "디귿", ㄹ: "리을", ㅁ: "미음", ㅂ: "비읍", ㅅ: "시옷", ㅇ: "이응", ㅈ: "지읒", ㅊ: "치읓", ㅋ: "키읔", ㅌ: "티읕", ㅍ: "피읖", ㅎ: "히읗", ㄲ: "쌍기역", ㄸ: "쌍디귿", ㅃ: "쌍비읍", ㅆ: "쌍시옷", ㅉ: "쌍지읒", ㅏ: "아", ㅑ: "야", ㅓ: "어", ㅕ: "여", ㅗ: "오", ㅛ: "요", ㅜ: "우", ㅠ: "유", ㅡ: "으", ㅣ: "이", ㅐ: "애", ㅔ: "에" };
const TIMES = ["영", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
/** 한국어로 읽을 글: 식의 기호(+ − = → ×)와 낱자를 우리말로 바꿔요 */
export function koRead(t: string): string {
  t = t.replace(/\s*×\s*(\d+)/g, (_, n) => ` ${TIMES[+n] || n} 번,`).replace(/,\s*$/, "").trim();
  if (/[가-힣]/.test(t)) return t;
  return t.replace(/[ㄱ-ㅣ]/g, (c) => JAMO[c] || c)
    .replace(/\+/g, " 더하기 ").replace(/[−–-]/g, " 빼기 ").replace(/([2459])\s*=/g, "$1는 ").replace(/(\d)\s*=/g, "$1은 ").replace(/=/g, " 은 ").replace(/→/g, ", ").replace(/>/g, " 크다 ").replace(/</g, " 작다 ")
    .replace(/(\d),(?=\d{3})/g, "$1").replace(/\s+/g, " ").replace(/ ,/g, ",").replace(/,\s*$/, "").trim();
}
/** 보기를 어느 나라 말로 읽을까요? 영어 과목에서 한글 없이 알파벳이 있을 때만 영어, 나머지는 언제나 한국어 */
export const optLang = (t: string, subj: string): "ko-KR" | "en-US" => (subj === "e" && /[a-z]/i.test(t) && !/[가-힣]/.test(t) ? "en-US" : "ko-KR");

/** 한 글자 알파벳이면 낱말을 붙여 읽을 글로 바꿔요 */
export function letterSay(t: string): string {
  const s = t.trim();
  if (!/^[A-Za-z]$/.test(s)) return s;
  const w = PHONICS[s.toLowerCase()];
  return s.toLowerCase() === "x" ? `${s.toUpperCase()}. ${s.toUpperCase()}, as in fox.` : `${s.toUpperCase()}. ${s.toUpperCase()} is for ${w}.`;
}

/** 소리로 읽을 글(그림 글자·태그 빼기) */
export const plain = (t: string) => t.replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim();
const ARROW_KO: [RegExp, string][] = [[/➡️?/gu, "오른쪽"], [/⬅️?/gu, "왼쪽"], [/⬆️?/gu, "위로"], [/⬇️?/gu, "아래로"]];
/** 소리로 읽을 보기 글: 반복 명령(➡️×2)은 화살표도 말로 읽어요 */
export const optText = (o: string) => plain(o.includes("×") ? ARROW_KO.reduce((t, [r, w]) => t.replace(r, ` ${w} `), o) : o);
