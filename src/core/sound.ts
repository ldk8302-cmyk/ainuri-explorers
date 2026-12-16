/**
 * 배경음악·효과음 (WebAudio로 직접 합성 → 음원 파일·저작권 걱정 없음)
 * - 브라우저 자동재생 정책 때문에 아이가 화면을 처음 터치한 뒤부터 소리가 나요.
 * - 앱이 백그라운드로 가면 멈추고, 돌아오면 다시 나와요.
 * - 읽어 주는 목소리가 나올 때는 음악을 작게 줄여요(duck).
 * - AudioContext가 없는 브라우저에서는 조용히 넘어가요.
 */

type Note = number | null; // MIDI 번호, null = 쉼표
interface Track { bpm: number; mel: Note[]; bass: Note[]; wave: OscillatorType; vol: number; sparkle: number }

const C = (s: string): Note[] => s.trim().split(/\s+/).map((x) => (x === "-" ? null : Number(x)));

/** 직접 만든 곡들 (한 칸 = 8분음표, 베이스 한 칸 = 4분음표) */
export const TRACKS: Record<string, Track> = {
  // 놀이터: 밝고 통통 튀는 곡 (C – Am – F – G)
  home: {
    bpm: 118, wave: "triangle", vol: 1, sparkle: 0.25,
    mel: C(`76 79 84 79 81 79 76 -   72 76 81 76 79 76 72 -   77 81 84 81 86 84 81 79   79 83 86 83 84 - - -
            79 76 79 84 88 86 84 -   81 84 81 76 77 76 74 -   72 74 77 81 79 77 76 74   74 79 83 86 84 - - -`),
    bass: C(`48 55 48 55  45 52 45 52  41 48 41 48  43 50 43 47
             48 55 48 55  45 52 45 52  41 48 41 48  43 50 43 43`)
  },
  // 문제 풀 때: 잔잔하고 느린 곡 (F – Dm – B♭ – C)
  play: {
    bpm: 88, wave: "sine", vol: 0.7, sparkle: 0,
    mel: C(`81 - 84 - 81 - 79 -   77 - 81 - 74 - - -   74 - 77 - 79 - 81 -   79 - 76 - 72 - - -
            77 - 81 - 84 - 86 -   84 - 81 - 77 - - -   79 - 77 - 74 - 76 -   77 - - - - - - -`),
    bass: C(`41 - 48 -  38 - 45 -  46 - 41 -  48 - 43 -
             41 - 48 -  38 - 45 -  46 - 41 -  48 - 41 -`)
  },
  // 이벤트·미니게임: 신나는 곡 (G – Em – C – D)
  fun: {
    bpm: 132, wave: "square", vol: 0.45, sparkle: 0.15,
    mel: C(`79 83 86 83 79 83 86 91   88 86 83 79 76 79 83 -   84 83 81 79 76 79 84 88   86 - 81 - 78 - 74 -`),
    bass: C(`43 50 43 50  40 47 40 47  36 43 36 43  38 45 38 45`)
  }
};

let ctx: AudioContext | null = null;
let master: GainNode | null = null, bgmG: GainNode | null = null, sfxG: GainNode | null = null;
let want: string | null = null;   // 지금 틀고 싶은 곡
let playing: string | null = null;
let step = 0, nextT = 0, tick: ReturnType<typeof setInterval> | undefined;
let unlocked = false, talking = false;
const pref = { bgm: true, sfx: true };

const BGM_LEVEL = 0.5, DUCK_LEVEL = 0.12;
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

function schedule() {
  if (!ctx || !bgmG || !playing) return;
  const tr = TRACKS[playing];
  const e = 60 / tr.bpm / 2; // 8분음표 길이
  while (nextT < ctx.currentTime + 0.25) {
    const m = tr.mel[step % tr.mel.length];
    if (m != null) {
      tone(bgmG, hz(m), nextT, e * 2.2, 0.12 * tr.vol, tr.wave);
      tone(bgmG, hz(m), nextT, e * 2.6, 0.05 * tr.vol, "sine");
      if (tr.sparkle && Math.random() < tr.sparkle) tone(bgmG, hz(m + 12), nextT, e * 1.5, 0.025, "sine");
    }
    if (step % 2 === 0) {
      const b = tr.bass[(step / 2) % tr.bass.length];
      if (b != null) tone(bgmG, hz(b), nextT, e * 1.9, 0.13 * Math.max(0.7, tr.vol), "triangle");
    }
    nextT += e; step++;
  }
}

function startLoop() {
  if (!ctx || !want || !pref.bgm || !unlocked) return;
  if (playing === want && tick) return;
  playing = want; step = 0; nextT = ctx.currentTime + 0.08;
  clearInterval(tick);
  tick = setInterval(schedule, 60);
  schedule();
}
function stopLoop() { clearInterval(tick); tick = undefined; playing = null; }

function applyLevel() {
  if (!ctx || !bgmG) return;
  const v = talking ? DUCK_LEVEL : BGM_LEVEL;
  try { bgmG.gain.cancelScheduledValues(ctx.currentTime); bgmG.gain.setTargetAtTime(v, ctx.currentTime, 0.12); } catch { bgmG.gain.value = v; }
}

/** 처음 터치할 때 소리를 깨워요 */
function unlock() {
  if (unlocked) return;
  const c = ensure();
  if (!c) return;
  unlocked = true;
  try { c.resume?.(); } catch { /* */ }
  startLoop();
}

export function initSound() {
  pref.bgm = LS.get("kk-bgm") !== "0";
  pref.sfx = LS.get("kk-sfx") !== "0";
  const opt = { capture: true, passive: true } as AddEventListenerOptions;
  try {
    window.addEventListener("pointerdown", unlock, opt);
    window.addEventListener("touchstart", unlock, opt);
    window.addEventListener("keydown", unlock, opt);
    document.addEventListener("visibilitychange", () => {
      if (!ctx) return;
      try { if (document.hidden) ctx.suspend(); else ctx.resume(); } catch { /* */ }
    });
  } catch { /* */ }
}

/** 곡 바꾸기 (같은 곡이면 그대로 이어서) */
export function music(name: string | null) {
  want = name && TRACKS[name] ? name : null;
  if (!want) return stopLoop();
  if (playing && playing !== want) stopLoop();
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
export type Sfx = "tap" | "ok" | "no" | "coin" | "fanfare" | "pop" | "sparkle";
export function sfx(name: Sfx) {
  if (!pref.sfx) return;
  try {
    if (!unlocked) unlock();
    if (!ctx || !sfxG) return;
    const t = ctx.currentTime + 0.01, o = sfxG;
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
export const soundState = () => ({ unlocked, want, playing, talking, bgm: pref.bgm, sfx: pref.sfx, ctx: ctx?.state || "none", level: bgmG?.gain.value ?? -1 });

/** 악기 소리 흉내(듣고 고르기 문제용) */
export type Inst = "piano" | "drum" | "xylo" | "triangle" | "tambourine" | "trumpet";
export const INSTS: Inst[] = ["piano", "drum", "xylo", "triangle", "tambourine", "trumpet"];
let lastInst = "";
function noise(out: AudioNode, t: number, dur: number, vol: number, hp: number) {
  if (!ctx) return;
  const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = b; f.type = "highpass"; f.frequency.value = hp; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(out); s.start(t);
}
export function instrument(k: string) {
  lastInst = k;
  try {
    if (!unlocked) unlock();
    if (!ctx || !sfxG) return;
    const t = ctx.currentTime + 0.02, o = sfxG;
    switch (k) {
      case "piano": [60, 64, 67, 72].forEach((m, i) => { tone(o, hz(m), t + i * 0.28, 0.9, 0.22, "triangle"); tone(o, hz(m + 12), t + i * 0.28, 0.5, 0.05, "sine"); }); break;
      case "drum": [0, 0.3, 0.6, 0.75, 0.9].forEach((d) => { tone(o, 150, t + d, 0.28, 0.5, "sine", 50); noise(o, t + d, 0.06, 0.12, 800); }); break;
      case "xylo": [72, 76, 79, 84, 79].forEach((m, i) => { tone(o, hz(m), t + i * 0.2, 0.3, 0.28, "sine"); tone(o, hz(m) * 4, t + i * 0.2, 0.08, 0.05, "sine"); }); break;
      case "triangle": [0, 0.5, 1].forEach((d) => { tone(o, 2637, t + d, 1.1, 0.08, "sine"); tone(o, 3951, t + d, 0.9, 0.04, "sine"); }); break;
      case "tambourine": [0, 0.22, 0.44, 0.55, 0.66].forEach((d) => noise(o, t + d, 0.16, 0.35, 5000)); break;
      case "trumpet": [67, 67, 72].forEach((m, i) => tone(o, hz(m), t + i * 0.32, i === 2 ? 0.8 : 0.26, 0.14, "sawtooth")); break;
    }
  } catch { /* */ }
}
export const lastInstrument = () => lastInst;
