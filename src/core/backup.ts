/**
 * 💾 기록 백업 · 이어하기 코드
 * - 이 기기의 내 캐릭터 기록과 설정을 한 덩어리로 묶어요(다른 친구 기록은 넣지 않아요)
 * - 파일로 저장하거나, 짧게 줄인 "이어하기 코드"(글자)로 옮겨요
 * - 서버에는 아무것도 보내지 않아요
 * - 관리자 · 선생님 정보와 다른 친구의 기록 · 비밀번호는 넣지도, 불러오지도 않아요
 */
import { LS, st } from "../store";

export interface Backup { app: "ainuri"; v: 1; at: number; me: string; n: string; p: unknown; kv: Record<string, string> }

/** 다른 기기로 옮기면 안 되는 값(반 기록 보관함 · 선생님 화면) */
const SKIP = /^kk-(p|p@.*|me@.*|tch|tpw|tpin|code|pc|cls|tea|adm|admoff|orph)$/;
/** 친구마다 따로 있는 값: kk-이름-친구id(-…) */
const OWNER = /^kk-[a-z]+-(p[0-9a-z]+|__[a-z]+)(?:-|$)/;
/** 친구 모두의 것이 한 칸에 들어 있는 값(그림 비밀번호 · 이 기기에서 맞힌 친구) → 내 것만 골라 옮겨요 */
const PW = "kk-pw", OK = "kk-pwok";
const read = (v: string | null | undefined): unknown => { try { return JSON.parse(v || "null"); } catch { return null; } };
const pwMap = (v: string | null | undefined) => { const m = read(v); return m && typeof m === "object" && !Array.isArray(m) ? (m as Record<string, string>) : {}; };
const okList = (v: string | null | undefined) => { const a = read(v); return Array.isArray(a) ? a.filter((x): x is string => typeof x === "string") : []; };
/** 이 값을 me 의 기록으로 옮겨도 되나요? */
const mine = (k: string, me: string) => /^kk[-_]/.test(k) && !SKIP.test(k) && k !== PW && k !== OK && (OWNER.exec(k)?.[1] ?? me) === me;

function keys(me: string): string[] {
  const out: string[] = [];
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && mine(k, me)) out.push(k); } } catch { /* */ }
  return out;
}

export function makeBackup(): Backup | null {
  if (!st.me || !st.P[st.me]) return null;
  const kv: Record<string, string> = {};
  for (const k of keys(st.me)) { const v = LS.get(k); if (v !== null) kv[k] = v; }
  const pw = pwMap(LS.get(PW))[st.me];
  if (pw) kv[PW] = JSON.stringify({ [st.me]: pw });
  if (okList(LS.get(OK)).includes(st.me)) kv[OK] = JSON.stringify([st.me]);
  return { app: "ainuri", v: 1, at: Date.now(), me: st.me, n: st.P[st.me].n, p: st.P[st.me], kv };
}

const b64u = (b: Uint8Array) => { let s = ""; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64u = (s: string) => { const t = atob(s.replace(/-/g, "+").replace(/_/g, "/")); const b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return b; };

async function pipe(b: Uint8Array, s: CompressionStream | DecompressionStream) {
  const r = new Blob([b as BlobPart]).stream().pipeThrough(s as unknown as TransformStream<Uint8Array, Uint8Array>);
  return new Uint8Array(await new Response(r).arrayBuffer());
}

/** 이어하기 코드: "AN1." + 줄인 글자(줄이기를 못 하는 기기는 "AN0.") */
export async function toCode(b: Backup): Promise<string> {
  const raw = new TextEncoder().encode(JSON.stringify(b));
  if (typeof CompressionStream !== "undefined") {
    try { return "AN1." + b64u(await pipe(raw, new CompressionStream("deflate-raw"))); } catch { /* 아래로 */ }
  }
  return "AN0." + b64u(raw);
}

export async function fromText(text: string): Promise<Backup> {
  const s = text.trim().replace(/^.*[#&?]r=/, "").replace(/\s+/g, "");
  let json: string;
  if (s.startsWith("{")) json = s.replace(/[\r\n]/g, "");
  else if (/^AN1\./.test(s)) {
    if (typeof DecompressionStream === "undefined") throw new Error("old");
    json = new TextDecoder().decode(await pipe(unb64u(s.slice(4)), new DecompressionStream("deflate-raw")));
  } else if (/^AN0\./.test(s)) json = new TextDecoder().decode(unb64u(s.slice(4)));
  else throw new Error("bad");
  return check(JSON.parse(json));
}
export async function fromFileText(text: string) { const t = text.trim(); return t.startsWith("{") ? check(JSON.parse(t)) : fromText(t); }

function check(o: unknown): Backup {
  const b = o as Backup;
  if (!b || b.app !== "ainuri" || b.v !== 1 || typeof b.me !== "string" || !b.me || !b.p || typeof b.kv !== "object") throw new Error("bad");
  return b;
}

/** 불러오기: 내 캐릭터를 이 기기 기록에 넣고 설정을 덮어써요(다른 친구 기록은 그대로) */
export function applyBackup(b: Backup) {
  for (const [k, v] of Object.entries(b.kv)) if (mine(k, b.me) && typeof v === "string") LS.set(k, v);
  const pw = pwMap(b.kv[PW])[b.me];
  if (typeof pw === "string") LS.set(PW, JSON.stringify({ ...pwMap(LS.get(PW)), [b.me]: pw }));
  if (okList(b.kv[OK]).includes(b.me)) LS.set(OK, JSON.stringify([...new Set([...okList(LS.get(OK)), b.me])]));
  let all: Record<string, unknown> = {};
  try { all = JSON.parse(LS.get("kk-p") || "{}") || {}; } catch { all = {}; }
  all[b.me] = b.p;
  LS.set("kk-p", JSON.stringify(all));
  LS.set("kk-me", b.me); LS.set("kk-nm", b.n);
  LS.set("kk-ok", "1"); // 백업을 만든 기기에서 부모님 확인을 이미 했어요
}

export const backupName = (b: Backup) => {
  const d = new Date(b.at), p = (x: number) => String(x).padStart(2, "0");
  return `아이누리-기록-${b.n.replace(/[\\/:*?"<>|\s]/g, "")}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}.json`;
};

export function downloadBackup(b: Backup) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(b)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url; a.download = backupName(b); document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** QR 그림(코드가 너무 길면 null) — QR 만드는 부분은 필요할 때만 불러와요 */
export async function qrSvg(text: string): Promise<string | null> {
  if (text.length > 2300) return null;
  const { default: qrcode } = await import("qrcode-generator");
  const q = qrcode(0, "L"); q.addData(text, "Byte"); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
}
