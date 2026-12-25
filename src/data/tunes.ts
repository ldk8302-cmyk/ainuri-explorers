/**
 * 70단계: 예체능에서 듣고 연주하는 노래 — 모두 누구나 쓸 수 있는 오래된 민요 · 동요 · 고전 음악의 가락만 써요(노랫말은 없어요)
 * [음(미디 번호), 박] · beat: 한 박의 길이(초)
 */
export interface Tune { name: string; e: string; beat: number; n: [number, number][] }
const T = (name: string, e: string, beat: number, s: string): Tune => ({ name, e, beat, n: s.trim().split(/\s+/).map((x) => { const [m, b] = x.split(":"); return [+m, b ? +b : 1] as [number, number]; }) });
export const TUNES: Record<string, Tune> = {
  star: T("작은 별", "⭐", 0.42, "60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2"),
  birth: T("생일 축하 노래", "🎂", 0.42, "67:.75 67:.25 69 67 72 71:2 67:.75 67:.25 69 67 74 72:2"),
  bell: T("징글벨", "🔔", 0.34, "64 64 64:2 64 64 64:2 64 67 60:1.5 62:.5 64:3"),
  fly: T("나비야", "🦋", 0.4, "67 64 64:2 65 62 62:2 60 62 64 65 67 67 67:2"),
  plane: T("비행기", "✈️", 0.4, "64:1.5 62:.5 60 62 64 64 64:2 62 62 62:2 64 67 67:2"),
  joy: T("기쁨의 노래", "😄", 0.4, "64 64 65 67 67 65 64 62 60 60 62 64 64:1.5 62:.5 62:2"),
  sleep: T("브람스 자장가", "🌙", 0.5, "64:.5 64:.5 67:2 64:.5 64:.5 67:2 64:.5 67:.5 72 71 69 69 67:2")
};
/** 계이름과 색(도~높은 도) */
export const NOTE_KO = ["도", "레", "미", "파", "솔", "라", "시", "도"];
export const NOTE_MIDI = [60, 62, 64, 65, 67, 69, 71, 72];
export const NOTE_COL = ["#ff6b6b", "#ff9f43", "#ffd43b", "#69c97b", "#4dabf7", "#5c7cfa", "#b27bf0", "#ff6b6b"];
