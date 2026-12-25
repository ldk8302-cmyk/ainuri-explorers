/**
 * 🎨 새로 그린 그림책 그림(과슈+색연필, docs/STYLE.md)
 * - 파일은 public/art/ 에 있고, 있는 파일 목록은 painted-list.ts(scripts/art/process.py 가 만들어요)
 * - 그림이 없는 장면·친구는 예전 SVG 그림이 그대로 나와요
 */
import { PAINTED_SCENES, PAINTED_CUTS, PAINTED_CHARS, PAINTED_ITEMS } from "./painted-list";

const BASE = `${import.meta.env.BASE_URL}art/`;
/** 그림책 키 → 그림 파일 이름이 다른 것(아기 돼지는 첫째, 난쟁이는 한 장) */
const ALIAS: Record<string, string> = { pig: "pig1", dwarf2: "dwarf" };

/** 장면 그림 주소(i는 0부터, cut은 중간 그림 글자) · 중간 그림이 아직 없으면 그 쪽 원래 그림 · 없으면 "" */
export function paintedScene(k: string, i: number, cut = ""): string {
  const p = i + 1, c = String(p).padStart(2, "0") + cut;
  if (cut && PAINTED_CUTS[k]?.includes(c)) return `${BASE}tales/${k}/${k}-p${c}.webp`;
  return PAINTED_SCENES[k]?.includes(p) ? `${BASE}tales/${k}/${k}-p${String(p).padStart(2, "0")}.webp` : "";
}

/** 표지 그림(<책>-p00 · 바다 이야기) · 없으면 "" */
export function paintedCover(k: string): string {
  return PAINTED_SCENES[k]?.includes(0) ? `${BASE}tales/${k}/${k}-p00.webp` : "";
}

/** 동그라미·퀴즈 그림 주소(캐릭터 → 물건 순) · 없으면 "" */
export function paintedPic(k: string): string {
  const c = ALIAS[k] || k;
  if (PAINTED_CHARS.includes(c)) return `${BASE}chars/ch-${c}.webp`;
  if (PAINTED_ITEMS.includes(c)) return `${BASE}items/it-${c}.webp`;
  return "";
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&${{ "&": "amp", "<": "lt", ">": "gt", '"': "quot" }[c]};`);

/** 그림 파일을 SVG로 감싸요: 예전 SVG 그림과 크기·CSS가 같게(둥근 모서리 rx는 viewBox 100 기준) */
export function imgSvg(url: string, size: number, cls: string, label: string, rx = 0, id = "", h = 100): string {
  const clip = rx ? `<clipPath id="${id}"><rect width="100" height="${h}" rx="${rx}"/></clipPath>` : "";
  return `<svg class="${cls}" viewBox="0 0 100 ${h}" width="${size}" height="${(size * h) / 100}" role="img" aria-label="${esc(label)}">${clip}<image href="${url}" x="0" y="0" width="100" height="${h}" preserveAspectRatio="xMidYMid slice"${rx ? ` clip-path="url(#${id})"` : ""}/></svg>`;
}
