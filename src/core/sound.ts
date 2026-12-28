import { TUNES } from "../data/tunes";
import { HIT_SAMPLES, INST_SAMPLES } from "../data/instSamples";
import { vlog } from "./vlog";
/**
 * 배경음악·효과음 — 41단계부터 편곡한 mp3(public/audio, docs/bgm.md)를 WebAudio로 틀고, 못 받으면 직접 합성한 곡으로
 * - 브라우저 자동재생 정책 때문에 아이가 화면을 처음 터치한 뒤부터 소리가 나요.
 * - 앱이 백그라운드로 가면 멈추고, 돌아오면 다시 나와요.
 * - 읽어 주는 목소리가 나올 때는 음악을 작게 줄여요(duck).
 * - AudioContext가 없는 브라우저에서는 조용히 넘어가요.
 */

type Note = number | null; // MIDI 번호, null = 쉼표
interface Track { bpm: number; mel: Note[]; bass: Note[]; wave: OscillatorType; vol: number; sparkle: number }

const C = (s: string): Note[] => s.trim().split(/\s+/).map((x) => (x === "-" ? null : Number(x)));

/** 직접 만든 곡들 (한 칸 = 8분음표, 베이스 한 칸 = 4분음표) */
// 41단계: 뮤즈가 새로 만든 9곡(docs/bgm.md) — 화면마다 한 곡
export const TRACKS: Record<string, Track> = {
  // 홈 1: 밝은 놀이터 (C – Am – F – G)
  home1: {
    bpm: 118, wave: "triangle", vol: 1.0, sparkle: 0.25,
    mel: C(`76 79 84 79 81 79 76 -  76 81 84 81 79 76 72 -  77 81 84 81 79 77 76 74  74 79 83 79 84 - - -  84 79 76 79 81 79 76 -  72 76 81 76 79 76 74 -  77 76 74 72 74 77 81 79  79 83 84 - - - - -`),
    bass: C(`48 55 48 55  45 52 45 52  41 48 41 48  43 50 43 47  48 55 48 55  45 52 45 52  41 48 41 48  43 50 43 43`)
  },
  // 홈 2: 소풍 가는 길 (D – G – A – D)
  home2: {
    bpm: 112, wave: "triangle", vol: 0.95, sparkle: 0.2,
    mel: C(`74 78 81 78 79 78 74 -  79 83 79 76 74 71 74 -  73 76 81 76 79 76 73 -  74 78 81 86 81 78 74 -  81 78 74 78 79 78 76 -  76 79 83 79 81 79 76 74  73 76 79 76 81 79 76 73  74 - 78 - 81 - - -`),
    bass: C(`38 45 38 45  43 50 43 50  45 52 45 49  38 45 38 45  38 45 38 45  43 50 43 50  45 52 45 49  38 45 38 38`)
  },
  // 홈 3: 회전목마 왈츠 (3박자, F – C – F – C – Bb – F – C – F)
  home3: {
    bpm: 150, wave: "sine", vol: 0.85, sparkle: 0.2,
    mel: C(`77 - 81 - 84 -  79 - 76 - 72 -  77 - 81 - 84 -  86 - 84 - 79 -  82 - 81 - 79 -  77 - 81 - 84 -  79 - 83 - 86 -  84 - - - - -`),
    bass: C(`41 48 48  36 48 48  41 48 48  36 48 48  46 53 53  41 48 48  36 48 48  41 48 41`)
  },
  // 탐험: 씩씩한 모험 출발 (G – C – G – D)
  adventure: {
    bpm: 120, wave: "square", vol: 0.42, sparkle: 0.1,
    mel: C(`79 - 79 83 86 - 83 -  84 - 81 79 76 - 79 -  79 - 83 86 91 - 86 83  86 - 83 81 79 - - -  79 - 79 83 86 - 88 86  84 - 88 86 84 81 79 -  81 - 78 81 86 - 83 81  79 - - - - - - -`),
    bass: C(`43 50 43 50  48 55 48 55  43 50 43 50  38 45 38 45  43 50 43 50  48 55 48 55  38 45 38 45  43 50 43 43`)
  },
  // 학습: 잔잔하고 집중되는 곡 (F – Dm – Bb – C)
  study: {
    bpm: 88, wave: "sine", vol: 0.65, sparkle: 0,
    mel: C(`77 - 81 - 79 - 77 -  74 - 77 - 81 - - -  82 - 79 - 77 - 74 -  76 - 79 - 72 - - -  77 - 81 - 84 - 81 -  81 - 79 - 77 - 74 -  74 - 77 - 79 - 77 -  72 - - - - - - -`),
    bass: C(`41 - 48 -  38 - 45 -  46 - 53 -  48 - 43 -  41 - 48 -  38 - 45 -  46 - 53 -  48 - 41 -`)
  },
  // 놀이: 신나는 미니게임 곡 (C – G – Am – F)
  playroom: {
    bpm: 136, wave: "square", vol: 0.4, sparkle: 0.15,
    mel: C(`72 76 79 84 79 76 72 76  74 79 83 86 83 79 74 79  76 81 84 88 84 81 76 81  77 81 84 89 84 81 77 81  84 79 76 79 84 88 84 79  83 79 74 79 83 86 83 79  81 76 72 76 81 84 81 76  77 81 79 83 84 - - -`),
    bass: C(`48 55 48 55  43 50 43 50  45 52 45 52  41 48 41 48  48 55 48 55  43 50 43 50  45 52 45 52  41 48 43 48`)
  },
  // 영어명작: 오르골 동화 왈츠 (3박자, C – G – Am – F)
  story: {
    bpm: 132, wave: "sine", vol: 0.8, sparkle: 0.4,
    mel: C(`84 - 79 - 76 -  79 - 74 - 71 -  76 - 81 - 84 -  81 - 77 - 74 -  76 - 79 - 84 -  83 - 79 - 74 -  77 - 81 - 84 -  84 - - - - -`),
    bass: C(`36 48 48  43 50 50  45 52 52  41 48 48  36 48 48  43 50 50  41 48 48  36 48 36`)
  },
  // 상점: 경쾌하고 가벼운 곡 (G – Em – C – D)
  shop: {
    bpm: 116, wave: "triangle", vol: 0.95, sparkle: 0.2,
    mel: C(`79 83 86 83 79 - 83 -  88 86 83 79 76 - 79 -  84 83 81 79 76 79 84 -  81 79 78 74 79 - - -  79 83 86 91 86 83 79 -  83 81 79 76 79 83 88 -  84 88 86 84 81 79 76 74  74 78 79 - - - - -`),
    bass: C(`43 50 47 50  40 47 43 47  36 43 40 43  38 45 42 45  43 50 47 50  40 47 43 47  36 43 40 43  38 45 43 43`)
  },
  // 스티커북: 반짝이고 귀여운 곡 (C – F – C – G)
  sticker: {
    bpm: 108, wave: "sine", vol: 0.85, sparkle: 0.45,
    mel: C(`84 - 88 - 84 - 79 -  81 - 84 - 89 - 84 -  88 - 84 - 79 - 76 -  79 - 83 - 86 - - -  84 - 88 - 91 - 88 -  89 - 84 - 81 - 77 -  76 79 84 88 84 79 76 -  79 83 84 - - - - -`),
    bass: C(`48 - 55 -  41 - 48 -  48 - 55 -  43 - 50 -  48 - 55 -  41 - 48 -  48 - 55 -  43 - 48 -`)
  }
};

/** 놀이터 음악 고르기(설정): auto 면 놀이터로 돌아올 때마다 다른 곡 */
export const HOME_SONGS = ["home1", "home2", "home3"];
export const SONG_NAME: Record<string, string> = { auto: "🔀 바꿔 가며", home1: "🌞 밝은 놀이터", home2: "🧺 소풍 가는 길", home3: "🎠 회전목마 왈츠", adventure: "🚀 모험 출발", study: "📚 조용한 공부방", playroom: "🎮 신나는 놀이방", story: "📖 오르골 동화", shop: "🛍️ 경쾌한 상점", sticker: "✨ 반짝 스티커북" };
/** 예전 이름도 받아요: 문제 풀기(play) → 공부방, 놀이(fun) → 놀이방 */
const ALIAS: Record<string, string> = { play: "study", fun: "playroom", learn: "study", map: "adventure", book: "sticker", games: "playroom" };
let kindNow: string | null = null, homeIdx = -1;
const pick: Record<string, string> = {};
export const songPref = () => { const v = LS.get("kk-song") || "auto"; return v === "auto" || HOME_SONGS.includes(v) ? v : "auto"; };
export function setSong(k: string) {
  if (k !== "auto" && !HOME_SONGS.includes(k)) return;
  LS.set("kk-song", k);
  if (kindNow === "home") { kindNow = null; music("home"); }
}
function resolve(name: string): string | null {
  const fresh = kindNow !== name || !pick[name];
  if (name === "home") {
    const p = songPref();
    if (p !== "auto") return (pick.home = p);
    if (fresh) { homeIdx = homeIdx < 0 ? Math.floor(Math.random() * HOME_SONGS.length) : (homeIdx + 1) % HOME_SONGS.length; pick.home = HOME_SONGS[homeIdx]; }
    return pick.home;
  }
  const k = ALIAS[name] || name;
  return TRACKS[k] ? k : null;
}

let ctx: AudioContext | null = null;
let master: GainNode | null = null, bgmG: GainNode | null = null, sfxG: GainNode | null = null;
let want: string | null = null;   // 지금 틀고 싶은 곡
let playing: string | null = null;
let step = 0, nextT = 0, tick: ReturnType<typeof setInterval> | undefined;
let unlocked = false, talking = false;
const pref = { bgm: true, sfx: true };

// mp3 곡은 -14 LUFS로 만들어져 꽤 커요 → 배경에 깔리게 작게(목소리가 나오면 더 작게)
// 곡마다 크기는 LEVEL로, 여기는 목소리가 나올 때 줄이는 비율이에요
const BGM_LEVEL = 1, DUCK_LEVEL = 0.3;
const LS = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* */ } }
};

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

function ensure(): AudioContext | null {
  if (ctx) return ctx;
  try {
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC() as AudioContext;
    try { const c0 = ctx; c0.addEventListener("statechange", () => vlog("소리 상태 " + c0.state)); } catch { /* */ }
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    bgmG = ctx.createGain(); bgmG.gain.value = BGM_LEVEL; bgmG.connect(master);
    sfxG = ctx.createGain(); sfxG.gain.value = 0.8; sfxG.connect(master);
  } catch { ctx = null; }
  return ctx;
}

/** 한 음 (종소리처럼 톡 하고 사라지는 소리) */
function tone(out: AudioNode, f: number, t: number, dur: number, vol: number, wave: OscillatorType = "sine", f2?: number) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = wave;
  o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(out);
  o.start(t); o.stop(t + dur + 0.05);
}

/** 파일을 못 받을 때 트는 합성 곡 — 53단계: 파일 곡 크기(-24 LUFS)에 맞춰 0.3배로 */
let synthG: GainNode | null = null;
function synthOut(): GainNode { if (!synthG && ctx && bgmG) { synthG = ctx.createGain(); synthG.gain.value = 0.3; synthG.connect(bgmG); } return synthG || bgmG!; }
function schedule() {
  if (!ctx || !bgmG || !playing) return;
  const tr = TRACKS[playing];
  const e = 60 / tr.bpm / 2; // 8분음표 길이
  while (nextT < ctx.currentTime + 0.25) {
    const m = tr.mel[step % tr.mel.length];
    if (m != null) {
      tone(synthOut(), hz(m), nextT, e * 2.2, 0.12 * tr.vol, tr.wave);
      tone(synthOut(), hz(m), nextT, e * 2.6, 0.05 * tr.vol, "sine");
      if (tr.sparkle && Math.random() < tr.sparkle) tone(synthOut(), hz(m + 12), nextT, e * 1.5, 0.025, "sine");
    }
    if (step % 2 === 0) {
      const b = tr.bass[(step / 2) % tr.bass.length];
      if (b != null) tone(synthOut(), hz(b), nextT, e * 1.9, 0.13 * Math.max(0.7, tr.vol), "triangle");
    }
    nextT += e; step++;
  }
}

function synthStart() {
  if (!ctx || !want || !pref.bgm || !unlocked) return;
  if (playing === want && tick) return;
  playing = want; step = 0; nextT = ctx.currentTime + 0.08;
  clearInterval(tick);
  tick = setInterval(schedule, 60);
  schedule();
}
function synthStop() { clearInterval(tick); tick = undefined; }

// ───────── 🎵 41단계: 편곡한 mp3 파일(public/audio)로 틀어요 — 못 받으면 위의 합성 곡으로 ─────────
// 곡 길이는 박자에 딱 맞게 만들어져 이음매 없이 돌아요. mp3 앞뒤에 붙는 빈 소리(디코더 여백)는 잘라서 반복해요.
const buf: Record<string, AudioBuffer | "fail" | Promise<AudioBuffer | "fail">> = {};
/** ⚡ 43단계: 첫 터치 전에 미리 받아 둬요(받기만, 소리를 푸는 건 터치 뒤) */
const raw: Record<string, Promise<ArrayBuffer>> = {};
function fetchRaw(path: string) {
  return (raw[path] ||= fetch(path).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); }));
}
function loadBuf(path: string): Promise<AudioBuffer | "fail"> {
  const hit = buf[path];
  if (hit) return Promise.resolve(hit);
  const p = (raw[path] || fetchRaw(path))
    .then((ab) => new Promise<AudioBuffer>((ok, no) => { const r = ctx!.decodeAudioData(ab, ok, no); if (r && (r as any).then) (r as Promise<AudioBuffer>).then(ok, no); }))
    .then((b) => (buf[path] = b))
    .catch(() => { vlog("소리 파일 못 받음 " + path); return (buf[path] = "fail" as const); });
  buf[path] = p;
  return p;
}
/** 소리가 시작·끝나는 곳(앞뒤 디코더 여백 건너뛰기) */
function edges(b: AudioBuffer): [number, number] {
  const d = b.getChannelData(0), n = d.length, lim = Math.min(6000, n >> 2);
  let s = 0, e = n;
  while (s < lim && Math.abs(d[s]) < 1e-3) s++;
  while (n - e < lim && Math.abs(d[e - 1]) < 1e-3) e--;
  return [s / b.sampleRate, e / b.sampleRate];
}
// 🎵 53단계: 곡 다섯 개 — 크기는 파일마다 잰 소리 크기(LUFS)로 계산해 모두 같은 크기(-24 LUFS)로 들리게 맞췄어요
//  · main(55단계: Pastel Lullaby): 앱을 켜면 바로 — 4개 방을 뺀 모든 곳. 한 번 시작하면 멈추지 않고, 방에 있는 동안은 소리만 0
//  · 방 곡: 오늘의 모험(55단계: Princess's Little Dream) · 학습방(Learning Together) · 놀이방(Spot The Difference) · 영어 명작방(Storybook Reading)
//    방에 들어갈 때마다 처음부터, 방을 나가면 멈춰요. 한 번에 한 방이라 오디오 요소 하나로 흘려 받으며 틀어요(메모리 절약 · 빨리 시작)
//  · 퀴즈·책 읽기 중에는 그 방 곡을 작게 한 크기로 쭉(목소리 때 줄였다 키우지 않아요), 놀이방은 게임 중에도 그대로
type Ch = "main";
type Room = "adv" | "learn" | "play" | "story";
const SONG: Record<Ch | Room, string> = { main: "audio/bgm-main.mp3", adv: "audio/bgm-adventure.mp3", learn: "audio/bgm-learn.mp3", play: "audio/bgm-play.mp3", story: "audio/bgm-story.mp3" };
/** 🔀 홈 곡 세 가지: 앱을 켜면 아무 곡이나, 한 곡이 끝나면 방금 곡이 아닌 다른 곡으로(크기는 HOME_TUNE이 맞춰요) */
export const MAIN_SONGS = [SONG.main, "audio/bgm-cloud.mp3", "audio/bgm-sky.mp3"];
/** 🔊 홈 곡 크기 맞추기: [몇 초, 몇 dB] — 두 스피커로 나오는 크기를 재서(모노 파일은 +3dB) 셋 다 -17 LUFS쯤으로, 조용한 시작은 올리고 큰 뒷부분은 내려요. 파일은 그대로예요(재는 법: scripts/audio/home_level.py) */
export const HOME_TUNE: Record<string, [number, number][]> = {
  "audio/bgm-main.mp3": [[0, 8], [6, 7], [12, 3], [33, 3.5], [38, -1], [94, -1], [99, 2.5], [129, 2.5], [135, -0.5], [180, -2], [190, -2], [194, 4], [208, 4]],
  "audio/bgm-cloud.mp3": [[0, 4], [6, 1.5], [12, -0.5], [22, -2.5], [36, -4], [57, -4], [61, -1], [75, -1.5], [80, -3.5], [105, -3], [109, -5.5], [139, -4.5], [144, 1], [150, -3], [156, 0], [162, 0]],
  "audio/bgm-sky.mp3": [[0, 4], [8, 4], [13, 0], [38, 1], [50, 0], [61, -2], [75, -2.5], [79, 1.5], [90, 1.5]]
};
/** 곡의 s초부터 e초까지, 지금(at)부터 크기 곡선을 걸어요 */
function tune(g: GainNode, f: string, at: number, s: number, e: number) {
  const L = HOME_TUNE[f]; if (!L) return;
  const db = (t: number) => { const i = L.findIndex((x) => x[0] > t); if (i < 0) return L[L.length - 1][1]; if (!i) return L[0][1]; const [a, x] = L[i - 1], [b, y] = L[i]; return x + ((y - x) * (t - a)) / (b - a); };
  const amp = (d: number) => Math.pow(10, d / 20);
  g.gain.setValueAtTime(amp(db(s)), at);
  for (const [t, d] of L) if (t > s && t < e) g.gain.linearRampToValueAtTime(amp(d), at + t - s);
}
export const nextMain = (now: string | null) => { const L = MAIN_SONGS.filter((x) => x !== now); return L[Math.floor(Math.random() * L.length)]; };
let mainNow = nextMain(null);
/** 다음 곡을 못 받으면 원래 곡으로 */
const songOf = (c: Ch) => { if (buf[mainNow] === "fail" && mainNow !== SONG[c]) mainNow = SONG[c]; return mainNow; };
/** 파일마다 실제로 트는 부분의 크기(LUFS) */
const LUFS: Record<Ch | Room, number> = { main: -17.1, adv: -14.3, learn: -16.1, play: -16.4, story: -14.8 }; // 55단계: 홈 Pastel Lullaby(모노라 두 스피커로 나와 +3dB로 계산) · 모험 Princess's Little Dream
const TARGET = -24;
const base = (k: Ch | Room) => Math.round(Math.pow(10, (TARGET - LUFS[k]) / 20) * 1000) / 1000;
/** 퀴즈·책 읽기 중 크기(그 방 기본 크기에 곱해요) */
const QUIET: Record<string, [Room, number]> = { advq: ["adv", 0.16], studyq: ["learn", 0.4], storyread: ["story", 0.16] };
const ROOM_OF: Record<string, Room> = { adventure: "adv", study: "learn", playroom: "play", story: "story" };
const SKIP: Record<Room, number> = { adv: 0, learn: 0, play: 0, story: 0 }; // 55단계: 모험 곡이 바뀌어 처음부터
export const LEVELS = () => ({ main: base("main"), adv: base("adv"), learn: base("learn"), play: base("play"), story: base("story") });

const chan: Record<Ch, { n: AudioBufferSourceNode; g: GainNode } | null> = { main: null };
const lvNow: Record<Ch | Room, number> = { main: 0, adv: 0, learn: 0, play: 0, story: 0 };
let fileFail = false;
/** 이 화면에서 어떤 곡을 얼마나 크게 */
/** 🎻 72단계: 소리를 듣거나 연주하는 문제에서는 배경음악이 완전히 쉬어요(곡은 이어지고 소리만 0) */
let quietOn = false;
export function quietBgm(on: boolean) { if (quietOn === on) return; quietOn = on; startLoop(); }
function target(kind: string | null): [Ch | Room | null, number] { const [c, v] = target0(kind); return [c, quietOn ? 0 : v]; }
function target0(kind: string | null): [Ch | Room | null, number] {
  if (!kind) return [null, 0];
  const q = QUIET[kind];
  if (q) return [q[0], base(q[0]) * q[1]];
  const r = ROOM_OF[kind];
  if (r) return [r, base(r)];
  return ["main", base("main")];
}
function setLv(c: Ch, v: number, tau = 0.25) {
  lvNow[c] = v;
  const x = chan[c];
  if (!x || !ctx) return;
  try { x.g.gain.cancelScheduledValues(ctx.currentTime); x.g.gain.setTargetAtTime(v, ctx.currentTime, tau); } catch { x.g.gain.value = v; }
}
function chStop(c: Ch) {
  const x = chan[c]; chan[c] = null; lvNow[c] = 0;
  if (!x || !ctx) return;
  const t = ctx.currentTime;
  try { x.g.gain.cancelScheduledValues(t); x.g.gain.setValueAtTime(x.g.gain.value, t); x.g.gain.linearRampToValueAtTime(0, t + 0.3); x.n.stop(t + 0.35); } catch { /* */ }
}
/** 홈 곡을 처음부터 틀어요(받는 중이면 받은 뒤에) */
function chStart(c: Ch, v: number) {
  if (!ctx || !bgmG) return;
  const f = songOf(c), hit = buf[f];
  if (hit === "fail") { fileFail = true; return startLoop(); }
  if (!hit || hit instanceof Promise) { loadBuf(f).then(() => startLoop()); return; }
  const b = hit as AudioBuffer, [s, e] = edges(b);
  const n = ctx.createBufferSource(), g = ctx.createGain();
  n.buffer = b;
  // 끝까지 나오면 다른 곡으로(다 쓴 곡은 메모리에서 비워요)
  n.onended = () => { if (chan[c]?.n !== n) return; chan[c] = null; lvNow[c] = 0; delete buf[f]; delete raw[f]; mainNow = nextMain(f); startLoop(); };
  const v2 = ctx.createGain(), at = ctx.currentTime + 0.02;
  tune(v2, f, at, s, e);
  g.gain.value = 0; n.connect(v2); v2.connect(g); g.connect(bgmG);
  n.start(at, s, e - s);
  chan[c] = { n, g };
  setLv(c, v, 0.15);
}

// ── 방 곡: 오디오 요소 하나(곡만 바꿔 끼워요) ──
let room: { a: HTMLAudioElement; g: GainNode; key: Room | null; on: boolean; tok: number } | null = null;
function roomMake() {
  if (room || !ctx) return;
  const a = new Audio(); a.preload = "auto";
  const g = ctx.createGain(); g.gain.value = 0;
  ctx.createMediaElementSource(a).connect(g); g.connect(master || ctx.destination); // 목소리 때 줄이기(duck)를 받지 않아요
  room = { a, g, key: null, on: false, tok: 0 };
  // 끝까지 가면 처음부터 다시
  a.addEventListener("ended", () => { const r = room; if (!r || !r.on || !r.key) return; try { r.a.currentTime = SKIP[r.key]; } catch { /* */ } r.a.play().catch(() => {}); });
  try { (window as any).__kkRoom = a; } catch { /* */ }
}
/** 아이폰은 터치한 순간에 한 번 틀어 둔 오디오 요소만 나중에 틀 수 있어요 → 첫 터치 때 짧은 소리로 소리 없이 한 번 틀어 둬요 */
function roomPrime() {
  try { roomMake(); const r = room; if (!r || r.on) return; r.a.src = "audio/sfx-tap.mp3"; r.a.play().then(() => { if (!r.on) r.a.pause(); }).catch(() => {}); } catch { /* */ }
}
function roomOn(k: Room, v: number) {
  if (!ctx) return;
  try {
    roomMake();
    const r = room; if (!r) return;
    const t = ctx.currentTime;
    if (!r.on || r.key !== k) {
      r.on = true; r.key = k; r.tok++;
      const want = new URL(SONG[k], location.href).href;
      const seek = () => { try { if (SKIP[k]) r.a.currentTime = SKIP[k]; } catch { /* */ } };
      if (r.a.src !== want) { r.a.src = want; if (SKIP[k]) r.a.addEventListener("loadedmetadata", seek, { once: true }); }
      else { try { r.a.currentTime = SKIP[k]; } catch { /* */ } }
      r.a.play().catch(() => vlog("방 음악 못 틂 " + k));
      r.g.gain.cancelScheduledValues(t); r.g.gain.setValueAtTime(0, t);
    }
    r.g.gain.cancelScheduledValues(t); r.g.gain.setTargetAtTime(v, t, 0.3);
    for (const x of ["adv", "learn", "play", "story"] as Room[]) lvNow[x] = x === k ? v : 0;
  } catch { /* */ }
}
function roomOff() {
  const r = room;
  if (!r || !r.on || !ctx) return;
  r.on = false; const tok = ++r.tok, t = ctx.currentTime;
  for (const x of ["adv", "learn", "play", "story"] as Room[]) lvNow[x] = 0;
  try { r.g.gain.cancelScheduledValues(t); r.g.gain.setTargetAtTime(0, t, 0.12); } catch { /* */ }
  setTimeout(() => { if (r.tok === tok && !r.on) r.a.pause(); }, 600);
}

function startLoop() {
  if (!ctx || !pref.bgm || !unlocked) return;
  const [c, v] = target(kindNow);
  if (fileFail) { // 홈 곡 파일을 못 받으면 예전 합성 곡으로
    if (quietOn) return synthStop();
    want = c ? (c === "adv" ? "adventure" : c === "learn" ? "study" : c === "play" ? "playroom" : c === "story" ? "story" : "home1") : null;
    if (!want) return synthStop();
    if (playing !== want) synthStop();
    return synthStart();
  }
  if (c && c !== "main") roomOn(c, v); else roomOff();
  // 홈 곡: 한 번 시작하면 멈추지 않고, 방에 있는 동안은 소리만 0
  if (chan.main) setLv("main", c === "main" ? v : 0);
  else if (c === "main") chStart("main", v);
  playing = c;
}
function stopLoop() { chStop("main"); roomOff(); synthStop(); playing = null; }

const NO_DUCK = new Set(["advq", "studyq", "storyread"]);
function applyLevel() {
  if (!ctx || !bgmG) return;
  // 51단계: 퀴즈·책 읽기 중에는 목소리 때 줄였다 키우지 않아요(이미 작게 깔려 있어서 한 크기로 쭉)
  const v = talking && !NO_DUCK.has(kindNow || "") ? DUCK_LEVEL : BGM_LEVEL;
  try { bgmG.gain.cancelScheduledValues(ctx.currentTime); bgmG.gain.setTargetAtTime(v, ctx.currentTime, 0.12); } catch { bgmG.gain.value = v; }
}

/** 처음 터치할 때 소리를 깨워요 */
function unlock() {
  if (unlocked) return;
  const c = ensure();
  if (!c) return;
  unlocked = true;
  try { c.resume?.(); } catch { /* */ }
  preloadSfx();
  if (pref.bgm) roomPrime();
  startLoop();
}

/** ⚡ 45단계: 터치 없이 바로 틀어 보기
 * 브라우저는 사람이 직접 누르기 전에는 소리를 막아요(스크립트로 누른 척은 인정 안 해요).
 * 다만 안드로이드 크롬에서 '홈 화면에 추가(앱 설치)'한 경우, 자주 소리를 들은 사이트 등은 바로 허락해 줘요 → 그럴 땐 터치 없이 시작.
 * 결과: true 면 이미 소리가 나요, false 면 첫 터치를 기다려요 */
export async function tryAutoStart(): Promise<boolean> {
  if (unlocked) return true;
  const c = ensure();
  if (!c) return false;
  try { await Promise.race([c.resume(), new Promise((r) => setTimeout(r, 400))]); } catch { /* */ }
  if (c.state !== "running") return false;
  vlog("터치 없이 소리 허락됨");
  unlock();
  return true;
}
export const soundReady = () => unlocked && !!ctx && ctx.state === "running";

/** 녹음 읽기용 소리 길(안드로이드는 녹음을 웹 오디오로 틀어요 — speech.ts playWA) */
export function voiceOut(): { ctx: AudioContext; out: AudioNode } | null {
  const c = ensure();
  return c ? { ctx: c, out: c.destination } : null;
}

export function initSound() {
  pref.bgm = LS.get("kk-bgm") !== "0";
  pref.sfx = LS.get("kk-sfx") !== "0";
  // 배경음악·효과음 파일을 화면이 뜬 뒤 바로 받아 두기 시작해요(터치하면 곧바로 나오게)
  try {
    const pre = () => { if (pref.bgm) fetchRaw(mainNow).catch(() => {}); if (pref.sfx) for (const f of SFX_FILES) fetchRaw(`audio/sfx-${f}.mp3`).catch(() => {}); };
    if (document.readyState === "complete") setTimeout(pre, 300); else window.addEventListener("load", () => setTimeout(pre, 300), { once: true });
  } catch { /* */ }
  const opt = { capture: true, passive: true } as AddEventListenerOptions;
  try {
    window.addEventListener("pointerdown", unlock, opt);
    window.addEventListener("touchstart", unlock, opt);
    window.addEventListener("keydown", unlock, opt);
    document.addEventListener("visibilitychange", () => {
      if (!ctx) return;
      vlog(document.hidden ? "앱 내려감(소리 쉼)" : "앱 돌아옴(소리 다시)");
      try { if (document.hidden) ctx.suspend(); else ctx.resume(); } catch { /* */ }
    });
  } catch { /* */ }
}

/** 곡 바꾸기 (같은 곡이면 그대로 이어서) */
/** 📖 49단계: 영어 명작방이 열려 있는 동안은 명작방 곡만 — 뒤에서 홈 화면을 다시 그려도(기록 맞추기 등) 홈 곡으로 바뀌지 않게 */
let storyHold = false;
export function holdStory(on: boolean) { storyHold = on; }
export function music(name: string | null) {
  name = name && ALIAS[name] ? ALIAS[name] : name;
  if (storyHold && name !== "story" && name !== "storyread") {
    if (document.getElementById("storym") || document.getElementById("readm")) return; // 명작방이 열려 있으면 다른 곡은 무시
    storyHold = false; // 명작방 창이 없어졌으면 풀어요
  }
  if (name !== kindNow) quietOn = false; // 다른 곳으로 가면 음악이 다시 나와요
  kindNow = name; want = name;
  applyLevel();
  if (!name) return stopLoop();
  // 모험에 들어오면 다음 곡(모험 곡)을 미리 받아 둬요
  startLoop();
}

export function duck(on: boolean) { talking = on; applyLevel(); }

export const soundPref = () => ({ ...pref });
export function toggleBgm() {
  pref.bgm = !pref.bgm; LS.set("kk-bgm", pref.bgm ? "1" : "0");
  if (pref.bgm) { unlock(); startLoop(); } else stopLoop();
  return pref.bgm;
}
export function toggleSfx() { pref.sfx = !pref.sfx; LS.set("kk-sfx", pref.sfx ? "1" : "0"); return pref.sfx; }

/** 효과음 */
export type Sfx = "tap" | "ok" | "no" | "coin" | "fanfare" | "pop" | "sparkle" | "select" | "back" | "page";
/** 🔔 41단계: 효과음 파일과 크기 — 파일마다 음량(LUFS)을 재서, 배경음악보다 조금 크게 · 자주 나는 소리(톡)는 작게 맞췄어요 */
const SFX_FILE: Record<Sfx, [string, number]> = {
  // 53단계: 효과음마다 가장 큰 0.4초 크기를 재서 맞췄어요 — 배경음악(-24)과 같거나 조금 크게: 톡 -24 · 선택·뒤로·오답 -22 · 정답 -19 · 보상 -18
  tap: ["tap", 0.33], pop: ["tap", 0.42], select: ["select", 0.3], sparkle: ["select", 0.3], back: ["back", 0.33],
  page: ["page", 0.4], // 📖 책장 넘기는 소리(진짜 녹음 · Kenney RPG Audio, CC0)
  ok: ["success", 0.5], no: ["wrong", 0.33], coin: ["reward", 0.42], fanfare: ["reward", 0.5]
};
const SFX_FILES = [...new Set(Object.values(SFX_FILE).map((v) => v[0]))];
function preloadSfx() { for (const f of SFX_FILES) loadBuf(`audio/sfx-${f}.mp3`); }
export function sfx(name: Sfx) {
  if (!pref.sfx) return;
  try {
    if (!unlocked) unlock();
    if (!ctx || !sfxG) return;
    const [file, vol] = SFX_FILE[name], b = buf[`audio/sfx-${file}.mp3`];
    if (b && !(b instanceof Promise) && b !== "fail") {
      const n = ctx.createBufferSource(), g = ctx.createGain();
      n.buffer = b; g.gain.value = vol; n.connect(g); g.connect(sfxG); n.start(ctx.currentTime + 0.005);
      return;
    }
    const t = ctx.currentTime + 0.01, o = sfxG;
    if (name === "select") name = "sparkle";
    if (name === "back") name = "tap";
    if (name === "page") return;
    switch (name) {
      case "tap": tone(o, 880, t, 0.07, 0.12, "sine", 1250); break;
      case "pop": tone(o, 320, t, 0.14, 0.3, "sine", 760); break;
      case "ok": // 띵동
        tone(o, hz(88), t, 0.35, 0.28, "triangle"); tone(o, hz(100), t, 0.25, 0.06, "sine");
        tone(o, hz(84), t + 0.16, 0.6, 0.28, "triangle"); tone(o, hz(96), t + 0.16, 0.4, 0.06, "sine");
        break;
      case "no": // 뿅
        tone(o, 520, t, 0.28, 0.22, "sine", 230); tone(o, 260, t + 0.02, 0.26, 0.08, "triangle", 120);
        break;
      case "coin":
        tone(o, hz(83), t, 0.08, 0.12, "square"); tone(o, hz(88), t + 0.08, 0.32, 0.12, "square");
        break;
      case "sparkle":
        [96, 100, 103, 108].forEach((m, i) => tone(o, hz(m), t + i * 0.06, 0.25, 0.07, "sine"));
        break;
      case "fanfare":
        [72, 76, 79].forEach((m, i) => tone(o, hz(m), t + i * 0.13, 0.22, 0.2, "triangle"));
        [72, 76, 79, 84].forEach((m) => tone(o, hz(m), t + 0.42, 1.1, 0.13, "triangle"));
        tone(o, hz(96), t + 0.42, 0.9, 0.05, "sine");
        break;
    }
  } catch { /* 소리는 없어도 괜찮아요 */ }
}

/** 테스트·디버그용 상태 */
export const soundState = () => ({ storyHold, song: mainNow, unlocked, want, playing, file: playing, lv: { ...lvNow }, main: !!chan.main, room: room && room.on ? room.key : null, adv: !!room?.on && room.key === "adv", learn: !!room?.on && room.key === "learn", levels: LEVELS(), loaded: Object.keys(buf).filter((k) => buf[k] instanceof AudioBuffer).length, kind: kindNow, talking, bgm: pref.bgm, sfx: pref.sfx, quiet: quietOn, inst: Object.keys(buf).filter((k) => k.includes("/inst/") && buf[k] instanceof AudioBuffer).length, ctx: ctx?.state || "none", level: bgmG?.gain.value ?? -1 });

// ── 🎻 72단계: 실제 악기 녹음(public/audio/inst, docs/inst.md). 아직 못 받았거나 받기 실패하면 아래의 만든 소리로 대신해요 ──
const instPath = (f: string) => `audio/inst/${f}.mp3`;
const ready = (f: string): AudioBuffer | null => { const b = buf[instPath(f)]; return b && b !== "fail" && !(b instanceof Promise) ? b : null; };
/** 실제로 나는 높이: 실로폰 · 리코더는 악보보다 한 옥타브 높고, 기타는 한 옥타브 낮아요 */
const OCT: Record<string, number> = { xylo: 12, recorder: 12, guitar: -12 };
const HIT_OF: Record<string, string> = { drum: "kung", castanets: "ttak", triangle: "ching", tambourine: "chal", maraca: "chik" };
/** 소리 말에 필요한 녹음 파일들 */
export function instFiles(k: string): string[] {
  const out = new Set<string>();
  for (const w of (k.startsWith("then:") ? k.slice(5) : k).split(";")) {
    const p = w.split(":"), names = p[0] === "multi" ? p[1].split(",") : p[0] === "hit" ? [p[1]] : p[0] === "hits" ? p[2].split(",") : p[0] === "mel" ? [p[2] || "piano"] : p[0] === "rhy" ? ["recorder"] : p.length > 1 ? [p[1]] : [p[0]];
    for (const n of names) { const h = HIT_OF[n] || n; if (HIT_SAMPLES.includes(h)) out.add("hit-" + h); for (const [f] of INST_SAMPLES[n] || []) out.add(f); }
  }
  return [...out];
}
/** 문제가 나올 때 미리 받아 둬요(소리를 푸는 건 첫 터치 뒤) */
export function prepInst(words: string[]) { try { for (const w of words) for (const f of instFiles(w)) if (ctx) loadBuf(instPath(f)); else fetchRaw(instPath(f)).catch(() => {}); } catch { /* */ } }
let instBus: AudioNode | null = null;
/** 악기 소리는 효과음 길을 거치지 않고 크고 또렷하게(여러 음이 겹쳐도 찌그러지지 않게 살짝 눌러요) */
export function instOut(): AudioNode {
  if (instBus || !ctx) return instBus!;
  const c = ctx.createDynamicsCompressor(); c.threshold.value = -8; c.ratio.value = 5; c.attack.value = 0.003; c.release.value = 0.15;
  c.connect(ctx.destination);
  // 작은 연주실의 울림을 살짝(0.9초) 더해요
  const n = Math.floor(ctx.sampleRate * 0.9), ir = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let h = 0; h < 2; h++) { const d = ir.getChannelData(h); let y = 0; for (let i = 0; i < n; i++) { y += ((Math.random() * 2 - 1) - y) * 0.35; d[i] = y * Math.pow(1 - i / n, 3); } }
  const rv = ctx.createConvolver(), wet = ctx.createGain(), inn = ctx.createGain(); rv.buffer = ir; wet.gain.value = 0.16;
  inn.connect(c); inn.connect(rv); rv.connect(wet); wet.connect(c); return (instBus = inn);
}
function playBuf(o: AudioNode, b: AudioBuffer, t: number, rate: number, v: number, dur = 0, rel = 0.1) {
  const s = ctx!.createBufferSource(), g = ctx!.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.setValueAtTime(v, t); s.connect(g); g.connect(o); s.start(t);
  if (dur) { g.gain.setValueAtTime(v, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + rel); s.stop(t + dur + rel + 0.02); }
}
/** 가장 가까운 음의 녹음을 살짝 빠르게 · 느리게 틀어 음을 맞춰요. 녹음이 없으면 false */
function real1(o: AudioNode, i: string, m: number, t: number, dur: number, v: number): boolean {
  const set = INST_SAMPLES[i], want = m + (OCT[i] || 0); if (!set || !ctx) return false;
  let best: [AudioBuffer, number] | null = null;
  for (const [f, n] of set) { const b = ready(f); if (b && (!best || Math.abs(n - want) < Math.abs(best[1] - want))) best = [b, n]; }
  if (!best || Math.abs(best[1] - want) > 4) return false;
  const blown = i === "violin" || i === "recorder" || i === "trumpet";
  playBuf(o, best[0], t, Math.pow(2, (want - best[1]) / 12), v * 0.8, i === "xylo" ? 0 : blown ? dur : dur + 0.15, blown ? 0.07 : 0.3);
  return true;
}

/** 악기 소리(듣고 고르기 문제용) */
export type Inst = "piano" | "drum" | "xylo" | "triangle" | "tambourine" | "trumpet" | "guitar" | "violin" | "recorder" | "castanets" | "maraca";
export const INSTS: Inst[] = ["piano", "drum", "xylo", "triangle", "tambourine", "trumpet", "guitar", "violin", "recorder", "castanets", "maraca"];
let lastInst = "";
function noise(out: AudioNode, t: number, dur: number, vol: number, hp: number) {
  if (!ctx) return;
  const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = b; f.type = "highpass"; f.frequency.value = hp; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(out); s.start(t);
}
/** 이어지는 소리(바이올린 · 리코더 · 트럼펫): 부드럽게 커졌다가 이어지고, 살짝 떨려요 */
function held(out: AudioNode, f: number, t: number, dur: number, vol: number, wave: OscillatorType, cut: number, atk: number, vib: number) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
  o.type = wave; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = cut;
  if (vib) { const v = ctx.createOscillator(), vg = ctx.createGain(); v.frequency.value = 5.5; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * vib, t + Math.min(0.3, dur / 2)); v.connect(vg); vg.connect(o.frequency); v.start(t); v.stop(t + dur + 0.1); }
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + atk); g.gain.setValueAtTime(vol, t + Math.max(atk, dur - 0.08)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  o.connect(lp); lp.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
}
/** 튕기는 줄 소리(기타): 짧은 잡음을 줄 길이만큼 돌리며 조금씩 부드럽게 해요 */
function pluck(out: AudioNode, f: number, t: number, dur: number, vol: number) {
  if (!ctx) return;
  const sr = ctx.sampleRate, n = Math.floor(sr * dur), p = Math.max(2, Math.round(sr / f)), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = i < p ? Math.random() * 2 - 1 : (d[i - p] + d[i - p + (i > p ? -1 : 0)]) * 0.498;
  const s = ctx.createBufferSource(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
  s.buffer = b; lp.type = "lowpass"; lp.frequency.value = 3200; g.gain.setValueAtTime(vol, t); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  s.connect(lp); lp.connect(g); g.connect(out); s.start(t);
}
/** 악기 하나로 음 하나 */
function note1(o: AudioNode, i: string, m: number, t: number, dur: number, v = 1) {
  if (real1(o, i, m, t, dur, v)) return;
  const f = hz(m);
  switch (i) {
    case "xylo": tone(o, f * 2, t, 0.35, 0.28 * v, "sine"); tone(o, f * 8, t, 0.08, 0.05 * v, "sine"); break;
    case "guitar": pluck(o, f / 2, t, Math.max(0.7, dur + 0.3), 0.5 * v); break;
    case "violin": held(o, f, t, dur, 0.13 * v, "sawtooth", 2600, 0.09, 0.008); break;
    case "recorder": held(o, f * 2, t, dur, 0.16 * v, "sine", 6000, 0.04, 0.003); held(o, f * 4, t, dur, 0.018 * v, "sine", 8000, 0.04, 0); noise(o, t, 0.05, 0.05 * v, 3000); break;
    case "trumpet": held(o, f, t, dur, 0.14 * v, "sawtooth", 2000, 0.03, 0.004); held(o, f, t, dur, 0.05 * v, "square", 1200, 0.03, 0); break;
    default: tone(o, f, t, Math.max(0.5, dur + 0.2), 0.24 * v, "triangle"); tone(o, f * 2, t, 0.4, 0.05 * v, "sine");
  }
}
/** 두드리는 소리 하나: 쿵(북) · 짝(손뼉) · 딱(캐스터네츠) · 칭(트라이앵글) · 찰(탬버린) · 칙(마라카스) */
function hit1(o: AudioNode, k: string, t: number, v = 1) {
  const b = ready("hit-" + k); if (b) return playBuf(o, b, t, 1, v * 0.9);
  switch (k) {
    case "kung": tone(o, 150, t, 0.3, 0.55 * v, "sine", 50); noise(o, t, 0.05, 0.1 * v, 800); break;
    case "jjak": [0, 0.012, 0.026].forEach((d) => noise(o, t + d, 0.07, 0.3 * v, 1300)); break;
    case "ttak": noise(o, t, 0.025, 0.4 * v, 2200); tone(o, 1650, t, 0.045, 0.2 * v, "triangle", 1200); break;
    case "ching": tone(o, 2637, t, 1.1, 0.08 * v, "sine"); tone(o, 3951, t, 0.9, 0.04 * v, "sine"); break;
    case "chal": noise(o, t, 0.18, 0.35 * v, 5000); break;
    case "chik": noise(o, t, 0.09, 0.28 * v, 6500); break;
  }
}
/** 소리 말의 길이(초) */
export const seqLen = (k: string): number => { const p = k.split(":"); return p[0] === "seq" ? p[3].split(",").reduce((a, x) => a + (+x.split("/")[1] || 1), 0) * +p[2] : p[0] === "hits" ? p[2].split(",").length * +p[1] : p[0] === "mel" ? TUNES[p[1]].n.reduce((a, x) => a + x[1], 0) * TUNES[p[1]].beat * (+p[3] || 1) : p[0] === "multi" ? p[1].split(",").length * 1.9 : 1.6; };
/**
 * 소리 말(문제에 적어 두는 소리)
 *  hit:쿵 이름 · note:악기:음 · seq:악기:한 박(초):음/박,음/박… · hits:간격(초):이름,이름…(- 는 쉬기) · mel:노래:악기:빠르기:크기 · multi:악기,악기… · then:소리;소리(이어서)
 */
function playWord(k: string, t: number, o: AudioNode): boolean {
  if (k.startsWith("then:")) { let d = 0; for (const w of k.slice(5).split(";")) { if (!playWord(w, t + d, o)) solo(w, t + d, o, true); d += seqLen(w) + 0.9; } return true; }
  const p = k.split(":");
  switch (p[0]) {
    case "hit": hit1(o, p[1], t); return true;
    case "note": note1(o, p[1], +p[2], t, 0.45); return true;
    case "seq": { let d = 0; for (const x of p[3].split(",")) { const [m, b] = x.split("/"), L = (+b || 1) * +p[2]; if (m !== "-") note1(o, p[1], +m, t + d, L * 0.95); d += L; } return true; }
    case "hits": p[2].split(",").forEach((x, i) => { if (x !== "-") hit1(o, x, t + i * +p[1]); }); return true;
    case "mel": { const s = TUNES[p[1]], q = s.beat * (+p[3] || 1), v = +p[4] || 1; let d = 0; for (const [m, b] of s.n) { note1(o, p[2] || "piano", m, t + d, b * q * 0.95, v); d += b * q; } return true; }
    case "multi": p[1].split(",").forEach((x, i) => solo(x, t + i * 1.9, o, true)); return true;
  }
  return false;
}
/** 악기 하나를 들려줘요(short: 여러 악기를 이어 들을 때 짧게) */
function solo(k: string, t: number, o: AudioNode, short = false) {
  const n = (ms: number[], gap: number, dur = gap) => ms.slice(0, short ? 3 : 9).forEach((m, i) => note1(o, k, m, t + i * gap, dur));
  const h = (ds: number[], w: string) => ds.slice(0, short ? 4 : 9).forEach((d) => hit1(o, w, t + d));
  switch (k) {
    case "piano": n([60, 64, 67, 72], 0.28, 0.8); break;
    case "xylo": n([60, 64, 67, 72, 67], 0.2); break;
    case "guitar": n([64, 67, 71, 76, 71, 67], 0.26, 0.9); break;
    case "violin": n([69, 71, 73, 76], 0.45); break;
    case "recorder": n([67, 69, 71, 67], 0.36); break;
    case "trumpet": n([67, 67, 72, 76], 0.34); break;
    case "drum": h([0, 0.3, 0.6, 0.75, 0.9], "kung"); break;
    case "triangle": h([0, 0.5, 1], "ching"); break;
    case "tambourine": h([0, 0.22, 0.44, 0.55, 0.66], "chal"); break;
    case "castanets": h([0, 0.25, 0.5, 0.62, 0.74, 1], "ttak"); break;
    case "maraca": h([0, 0.16, 0.32, 0.48, 0.64, 0.8], "chik"); break;
  }
}
let instG: GainNode | null = null;
/** 들려주던 악기 소리를 멈춰요(다시 듣기 · 다음 문제) */
export function stopInstrument() { instTok++; try { if (instG && ctx) { const g = instG; g.gain.setTargetAtTime(0, ctx.currentTime, 0.03); setTimeout(() => { try { g.disconnect(); } catch { /* */ } }, 200); } } catch { /* */ } instG = null; }
let instTok = 0;
export function instrument(k: string) {
  lastInst = k;
  try {
    if (!unlocked) unlock();
    if (!ctx) return;
    const long = !/^(hit|note):/.test(k); // 톡톡 치는 소리는 겹쳐도 되고, 긴 가락은 앞의 것을 멈추고 새로 들려줘요
    if (long) stopInstrument();
    const tok = instTok, files = instFiles(k);
    if (files.every(ready)) return instPlay(k, long);
    // 녹음을 받는 중이면 조금 기다렸다가(긴 소리 3초 · 톡 치는 소리 0.6초까지) 들려줘요
    let went = false;
    const go = () => { if (went || (long && tok !== instTok)) return; went = true; try { instPlay(k, long); } catch { /* */ } };
    Promise.all(files.map((f) => loadBuf(instPath(f)))).then(go); setTimeout(go, long ? 3000 : 600);
  } catch { /* */ }
}
function instPlay(k: string, long: boolean) {
  if (!ctx) return;
  if (long) { instG = ctx.createGain(); instG.connect(instOut()); }
  const t = ctx.currentTime + 0.02, o: AudioNode = long ? instG! : instOut();
  // 리듬 문제: rhy:LSS → 리코더로 L 길게 · S 짧게
  if (k.startsWith("rhy:")) {
    let d = 0;
    for (const c of k.slice(4)) { note1(o, "recorder", 67, t + d, c === "L" ? 0.62 : 0.16); d += c === "L" ? 0.82 : 0.38; }
    return;
  }
  if (!playWord(k, t, o)) solo(k, t, o);
}
export const lastInstrument = () => lastInst;
/** 🐮 76단계: 진짜 동물 소리(실제 농장 녹음, docs/ani.md). 앞 소리는 멈추고 새로 들려줘요. max: 길어도 이만큼(초)만 */
const aniPath = (k: string) => `audio/ani/${k}.mp3`;
let lastAni = "";
export const lastAnimal = () => lastAni;
export function prepAnimals(l: string[]) { for (const k of l) try { if (ctx) loadBuf(aniPath(k)); else fetchRaw(aniPath(k)).catch(() => {}); } catch { /* */ } }
export function animal(k: string, max = 0) {
  lastAni = k;
  try {
    if (!unlocked) unlock();
    if (!ctx) return;
    stopInstrument(); const tok = instTok;
    loadBuf(aniPath(k)).then((b) => {
      if (b === "fail" || tok !== instTok || !ctx) return;
      instG = ctx.createGain(); instG.connect(instOut());
      playBuf(instG, b, ctx.currentTime + 0.02, 1, 0.9, max && b.duration > max ? max : 0, 0.15);
    }).catch(() => {});
  } catch { /* */ }
}
