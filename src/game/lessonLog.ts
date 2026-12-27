/** 📚 단계별 수업에서 배운 쪽 기록("h1:쪽", 다 배우면 "h1:all") — 이 기기에만 남아요 */
const KEY = (id: string) => "kk-lz-" + id;
export const learned = (id: string): string[] => { try { const a = JSON.parse(localStorage.getItem(KEY(id)) || "[]"); return Array.isArray(a) ? a.filter((x) => typeof x === "string") : []; } catch { return []; } };
export const markLearned = (id: string, k: string) => { try { localStorage.setItem(KEY(id), JSON.stringify([...new Set([...learned(id), k])])); } catch { /* */ } };
