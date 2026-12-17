import { BREAK_MIN, STUDY_MAX_MIN, STUDY_WARN_MIN } from "../config";

/**
 * 공부 시간 한도(기기 전체에 하나): 누가 들어와도 같은 시계를 써요.
 * “내가 아니에요”로 바꿔도 쉬는 시간을 건너뛸 수 없어요.
 */
const KEY = "kk-study";
const MIN = 60_000;
export interface Study { ms: number; last: number; until: number; warned: boolean }

function load(): Study {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    if (v && typeof v === "object") return { ms: Number(v.ms) || 0, last: Number(v.last) || 0, until: Number(v.until) || 0, warned: !!v.warned };
  } catch { /* */ }
  return { ms: 0, last: 0, until: 0, warned: false };
}
function save(s: Study) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* */ } }

/** 오래(쉬는 시간 이상) 쉬다 왔으면 0분부터 다시 */
function fresh(s: Study, now: number) {
  if (s.last && now - s.last >= BREAK_MIN * MIN && s.until <= now) { s.ms = 0; s.warned = false; }
  return s;
}

export type StudyMode = "ok" | "warn" | "due" | "break";
export interface StudyState { mode: StudyMode; usedMin: number; leftMin: number; breakLeft: number }

export function studyState(now = Date.now()): StudyState {
  const s = fresh(load(), now);
  const usedMin = Math.floor(s.ms / MIN);
  if (s.until > now) return { mode: "break", usedMin, leftMin: 0, breakLeft: s.until - now };
  const mode: StudyMode = s.ms >= STUDY_MAX_MIN * MIN ? "due" : s.ms >= STUDY_WARN_MIN * MIN ? "warn" : "ok";
  return { mode, usedMin, leftMin: Math.max(0, STUDY_MAX_MIN - usedMin), breakLeft: 0 };
}

/** 화면을 보고 있는 시간 더하기. 처음 경고할 때만 "warn"을 돌려줘요 */
export function addStudy(dt: number, now = Date.now()): "warn" | "" {
  const s = fresh(load(), now);
  if (s.until > now) { s.last = now; save(s); return ""; }
  s.ms += Math.max(0, Math.min(dt, 10_000));
  s.last = now;
  let r: "warn" | "" = "";
  if (!s.warned && s.ms >= STUDY_WARN_MIN * MIN && s.ms < STUDY_MAX_MIN * MIN) { s.warned = true; r = "warn"; }
  save(s);
  return r;
}

/** 쉬는 시간 시작 */
export function startBreak(now = Date.now()) {
  const s = load();
  s.ms = 0; s.warned = false; s.until = now + BREAK_MIN * MIN; s.last = now;
  save(s);
}
/** 쉬는 중이면 남은 밀리초 */
export const breakLeft = (now = Date.now()) => Math.max(0, load().until - now);
/** 새 문제·놀이를 시작해도 되나요? (쉬는 중이거나 한도가 찼으면 안 돼요) */
export const canStudy = (now = Date.now()) => { const m = studyState(now).mode; return m === "ok" || m === "warn"; };
/** 테스트·부모님용: 시계 직접 설정 */
export function setStudy(min: number, now = Date.now()) { const s = load(); s.ms = min * MIN; s.last = now; s.until = 0; s.warned = min >= STUDY_WARN_MIN; save(s); }
export function clearStudy() { try { localStorage.removeItem(KEY); } catch { /* */ } }
