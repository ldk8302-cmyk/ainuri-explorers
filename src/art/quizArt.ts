/** 문제 그림(SVG). 그림과 문제 내용이 정확히 일치하도록 숫자·각도를 계산해서 그려요. */
export const COL = ["#ff5c8a", "#4cc9f0", "#ffd23f", "#52b788", "#9b6bff"];
const FONT = 'font-family="Jua,sans-serif"';

export const svg = (vb: string, w: number, h: number, inner: string, label = "") =>
  `<svg viewBox="${vb}" width="${w}" height="${h}" role="img"${label ? ` aria-label="${label}"` : ""}>${inner}</svg>`;

/** 바늘 시계: size 크기, 보기로 쓸 때는 정답이 새지 않게 이름표를 빼요(bare) */
export function clock(h: number, m: number, size = 170, bare = false, noMin = false) {
  let t = "";
  for (let i = 1; i <= 12; i++) {
    const a = (i * Math.PI) / 6;
    t += `<text x="${(50 + 35 * Math.sin(a)).toFixed(1)}" y="${(54 - 35 * Math.cos(a)).toFixed(1)}" font-size="11" text-anchor="middle" fill="#2b2d42" ${FONT}>${i}</text>`;
  }
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30, r1 = i % 5 ? 42 : 40;
    t += `<line x1="${(50 + r1 * Math.sin(a)).toFixed(1)}" y1="${(50 - r1 * Math.cos(a)).toFixed(1)}" x2="${(50 + 43.5 * Math.sin(a)).toFixed(1)}" y2="${(50 - 43.5 * Math.cos(a)).toFixed(1)}" stroke="#c9cbd8" stroke-width="${i % 5 ? 0.6 : 1.4}"/>`;
  }
  const a = ((h % 12) + m / 60) * (Math.PI / 6), b = m * (Math.PI / 30);
  return svg("0 0 100 100", size, size,
    `<circle cx="50" cy="50" r="47" fill="#fff" stroke="#ff7b54" stroke-width="5"/>${t}` +
    (noMin ? `<circle cx="50" cy="50" r="30" fill="none" stroke="#9aa0b5" stroke-width="1.2" stroke-dasharray="3 3"/><text x="50" y="80" font-size="9" text-anchor="middle" fill="#9aa0b5" ${FONT}>긴 바늘?</text>` : `<line x1="50" y1="50" x2="${(50 + 34 * Math.sin(b)).toFixed(1)}" y2="${(50 - 34 * Math.cos(b)).toFixed(1)}" stroke="#2b2d42" stroke-width="3" stroke-linecap="round"/>`) +
    `<line x1="50" y1="50" x2="${(50 + 21 * Math.sin(a)).toFixed(1)}" y2="${(50 - 21 * Math.cos(a)).toFixed(1)}" stroke="#e63946" stroke-width="5.5" stroke-linecap="round"/>` +
    `<circle cx="50" cy="50" r="3.5" fill="#2b2d42"/>`, bare ? "" : "시계").replace("<svg ", '<svg class="clk" ');
}

/** 디지털 시계 글자판 */
export const digital = (h: number, m: number) =>
  `<span class="dclock">${h}<i>:</i>${String(m).padStart(2, "0")}</span>`;

/**
 * 한 달 달력(일요일부터): mon 월, start 1일의 요일(0=일), days 날 수, mark 동그라미 칠 날
 */
export function monthCal(mon: number, start: number, days: number, mark = 0) {
  const W = 30, top = 44, rows = Math.ceil((start + days) / 7);
  const DN = ["일", "월", "화", "수", "목", "금", "토"], col = (i: number) => (i === 0 ? "#e63946" : i === 6 ? "#3a6ff7" : "#2b2d42");
  let t = `<rect x="1" y="1" width="${W * 7 + 8}" height="${top + rows * 26 + 8}" rx="10" fill="#fff" stroke="#ff7b54" stroke-width="2"/>`;
  t += `<text x="${(W * 7 + 10) / 2}" y="20" font-size="15" text-anchor="middle" fill="#2b2d42" ${FONT}>${mon}월</text>`;
  DN.forEach((d, i) => { t += `<text x="${5 + W * i + W / 2}" y="38" font-size="11" text-anchor="middle" fill="${col(i)}" ${FONT}>${d}</text>`; });
  for (let n = 1; n <= days; n++) {
    const c = (start + n - 1) % 7, r = Math.floor((start + n - 1) / 7), x = 5 + W * c + W / 2, y = top + r * 26 + 17;
    if (n === mark) t += `<circle cx="${x}" cy="${y - 4}" r="11" fill="#ffe08a" stroke="#ff7b54" stroke-width="2"/>`;
    t += `<text x="${x}" y="${y}" font-size="12" text-anchor="middle" fill="${col(c)}" ${FONT}>${n}</text>`;
  }
  return svg(`0 0 ${W * 7 + 10} ${top + rows * 26 + 10}`, 260, Math.round((260 * (top + rows * 26 + 10)) / (W * 7 + 10)), t, `${mon}월 달력`);
}

/** n=0 원, 3 삼각형, 4 사각형, 5 오각형, 6 육각형 */
export function shape(n: number, size = 140) {
  const c = ({ 0: "#90be6d", 3: "#ff8fab", 4: "#4cc9f0", 5: "#ffd23f", 6: "#c9a0ff" } as Record<number, string>)[n];
  let b: string;
  if (!n) b = `<circle cx="50" cy="50" r="40" fill="${c}" stroke="#fff" stroke-width="3"/>`;
  else {
    const o = n === 4 ? -Math.PI / 4 : -Math.PI / 2;
    const pts = [...Array(n)].map((_, i) => {
      const a = o + (i * 2 * Math.PI) / n;
      return (50 + 42 * Math.cos(a)).toFixed(1) + "," + (53 + 42 * Math.sin(a)).toFixed(1);
    }).join(" ");
    b = `<polygon points="${pts}" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
  }
  return svg("0 0 100 100", size, size, `<g filter="drop-shadow(0 3px 2px rgba(0,0,0,.18))">${b}</g>`);
}

export function mini(t: number, c: string, x: number) {
  if (t === 0) return `<circle cx="${x + 14}" cy="14" r="11" fill="${c}" stroke="#0002"/>`;
  if (t === 1) return `<polygon points="${x + 14},3 ${x + 26},25 ${x + 2},25" fill="${c}" stroke="#0002"/>`;
  return `<rect x="${x + 3}" y="3" width="22" height="22" rx="3" fill="${c}" stroke="#0002"/>`;
}

export const dot = (c: string, z = 46) =>
  svg("0 0 30 30", z, z, `<circle cx="15" cy="15" r="12" fill="${c}" stroke="#0002"/><circle cx="11" cy="11" r="3.5" fill="#fff" fill-opacity=".55"/>`);

export const swatch = (c: string, z = 46) =>
  svg("0 0 60 60", z, z, `<circle cx="30" cy="30" r="26" fill="${c}" stroke="#0003" stroke-width="2"/><ellipse cx="22" cy="20" rx="9" ry="6" fill="#fff" fill-opacity=".45" transform="rotate(-30 22 20)"/>`);

/** 우리나라 동전 모양 (10·50·100·500원) */
const COIN: Record<number, [number, string, string]> = {
  10: [15, "#e3a35b", "#b8732c"], 50: [16, "#e4e6ee", "#9aa0b4"], 100: [18, "#eef0f6", "#9aa0b4"], 500: [21, "#f4f5fa", "#8f96ad"]
};
export function coins(list: number[]) {
  let x = 4, out = "";
  const H = 50;
  for (const v of list) {
    const [r, f, s] = COIN[v];
    out += `<g><circle cx="${x + r}" cy="${H / 2}" r="${r}" fill="${f}" stroke="${s}" stroke-width="2"/><circle cx="${x + r}" cy="${H / 2}" r="${r - 4}" fill="none" stroke="${s}" stroke-opacity=".5"/><text x="${x + r}" y="${H / 2 + 5}" font-size="${v >= 100 ? 12 : 11}" text-anchor="middle" fill="#4a4e69" ${FONT}>${v}</text><ellipse cx="${x + r * 0.65}" cy="${H / 2 - r * 0.45}" rx="${r * 0.3}" ry="${r * 0.18}" fill="#fff" fill-opacity=".6"/></g>`;
    x += r * 2 + 6;
  }
  const w = x;
  const scale = Math.min(1.6, 320 / w);
  return svg(`0 0 ${w} ${H}`, Math.round(w * scale), Math.round(H * scale), out, list.join("원, ") + "원");
}

export function bars(lens: number[], labels: string[]) {
  return svg("0 0 230 110", 280, 134,
    lens.map((l, i) => `<text x="6" y="${26 + i * 36}" font-size="20" fill="#6b6f85" ${FONT}>${labels[i]}</text><rect x="36" y="${8 + i * 36}" width="${l * 18}" height="24" rx="12" fill="${COL[i]}" stroke="#0002"/><rect x="44" y="${12 + i * 36}" width="${l * 18 - 16}" height="6" rx="3" fill="#fff" fill-opacity=".4"/>`).join(""));
}

export function dotsPattern(seq: string[]) {
  const show = seq.map((c, i) => `<circle cx="${22 + i * 38}" cy="24" r="16" fill="${c}" stroke="#0002"/><circle cx="${16 + i * 38}" cy="18" r="4.5" fill="#fff" fill-opacity=".5"/>`).join("") +
    `<circle cx="212" cy="24" r="16" fill="none" stroke="#9aa" stroke-width="3" stroke-dasharray="5 4"/><text x="212" y="32" font-size="22" text-anchor="middle" fill="#9aa" ${FONT}>?</text>`;
  return svg("0 0 234 48", 300, 62, show);
}

export function mix(a: string, b: string) {
  const t = (x: number, c: string) => `<text x="${x}" y="40" font-size="30" text-anchor="middle" fill="#6b6f85" ${FONT}>${c}</text>`;
  return svg("0 0 230 60", 290, 76, `<circle cx="30" cy="30" r="24" fill="${a}" stroke="#0003" stroke-width="2"/>${t(75, "+")}<circle cx="120" cy="30" r="24" fill="${b}" stroke="#0003" stroke-width="2"/>${t(165, "=")}<circle cx="205" cy="30" r="24" fill="none" stroke="#9aa" stroke-width="3" stroke-dasharray="5 4"/><text x="205" y="40" font-size="26" text-anchor="middle" fill="#9aa" ${FONT}>?</text>`);
}

export function shapeRow(types: number[]) {
  const n = types.length;
  return svg(`0 0 ${n * 28} 28`, 320, Math.round(320 / n), types.map((t, i) => mini(t, COL[(i * 2 + t) % 5], i * 28)).join(""));
}

/** 이모지 없이 그린 악기(이모지가 없는 악기용) */
export const INSTR: Record<string, string> = {
  xylo: svg("0 0 100 100", 130, 130, `<g transform="rotate(-8 50 50)">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${12 + i * 13}" y="${22 + i * 4}" width="10" height="${56 - i * 8}" rx="3" fill="${["#ff5c5c", "#ff9f1c", "#ffd23f", "#52b788", "#4cc9f0", "#9b6bff"][i]}" stroke="#0002"/><circle cx="${17 + i * 13}" cy="${27 + i * 4}" r="1.3" fill="#fff"/>`).join("")}<rect x="8" y="30" width="84" height="4" rx="2" fill="#a0673c" transform="rotate(4 50 32)"/><rect x="8" y="64" width="80" height="4" rx="2" fill="#a0673c" transform="rotate(-6 50 66)"/></g><line x1="70" y1="88" x2="90" y2="60" stroke="#a0673c" stroke-width="3"/><circle cx="91" cy="58" r="5" fill="#ff5c9a"/>`),
  triangle: svg("0 0 100 100", 130, 130, `<path d="M50 14L84 78H22" fill="none" stroke="#aab4c8" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 14V4" stroke="#ff5c9a" stroke-width="2"/><line x1="66" y1="40" x2="92" y2="22" stroke="#6b6f85" stroke-width="3.5" stroke-linecap="round"/>`),
  castanet: svg("0 0 100 100", 130, 130, `<ellipse cx="50" cy="40" rx="32" ry="22" fill="#e63946" stroke="#0003"/><ellipse cx="50" cy="64" rx="32" ry="22" fill="#3a86ff" stroke="#0003"/><path d="M18 52Q50 56 82 52" stroke="#2b2d42" stroke-width="2" fill="none"/><ellipse cx="38" cy="32" rx="9" ry="4" fill="#fff" fill-opacity=".4"/><circle cx="50" cy="52" r="3" fill="#ffd23f"/>`),
  maraca: svg("0 0 100 100", 130, 130, `<g transform="rotate(-25 40 50)"><ellipse cx="40" cy="32" rx="18" ry="22" fill="#ff9f1c" stroke="#0003"/><rect x="36" y="52" width="8" height="38" rx="4" fill="#a0673c"/><path d="M26 26Q40 18 54 26M24 38Q40 46 56 38" stroke="#fff" stroke-width="3" fill="none"/></g><g transform="rotate(22 66 50)"><ellipse cx="66" cy="32" rx="18" ry="22" fill="#52b788" stroke="#0003"/><rect x="62" y="52" width="8" height="38" rx="4" fill="#a0673c"/><path d="M52 30Q66 22 80 30" stroke="#ffd23f" stroke-width="3" fill="none"/></g>`),
  recorder: svg("0 0 100 100", 130, 130, `<g transform="rotate(35 50 50)"><rect x="44" y="4" width="12" height="90" rx="5" fill="#f3e3c3" stroke="#0003"/><path d="M44 12H56" stroke="#a0673c" stroke-width="2"/><rect x="46" y="6" width="8" height="5" rx="1" fill="#2b2d42"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="50" cy="${30 + i * 9}" r="2.4" fill="#6b4226"/>`).join("")}<path d="M42 90H58L56 96H44Z" fill="#e2cfa6"/></g>`),
  tambourine: svg("0 0 100 100", 130, 130, `<circle cx="50" cy="50" r="38" fill="#fff4e0" stroke="#c98a3c" stroke-width="8"/>${[0, 1, 2, 3, 4, 5].map((i) => { const a = (i * Math.PI) / 3; return `<ellipse cx="${(50 + 38 * Math.cos(a)).toFixed(1)}" cy="${(50 + 38 * Math.sin(a)).toFixed(1)}" rx="6" ry="4" fill="#ffd23f" stroke="#c9a000"/>`; }).join("")}<path d="M30 40Q50 30 70 40" stroke="#ff5c9a" stroke-width="3" fill="none"/>`)
};

/** 개수 그림: 다섯 개씩 줄을 맞춰 세기 쉽게 */
export function countRows(e: string, n: number, per = 5) {
  let out = "";
  for (let i = 0; i < n; i += per) out += `<span class="crow">${[...Array(Math.min(per, n - i))].map(() => `<i>${e}</i>`).join("")}</span>`;
  return `<span class="cgrid">${out}</span>`;
}

/** 한글 글자 카드 (예: ‘ㄱ’ 소리 문제) */
export function letterCard(t: string, c = "#ff6fa5") {
  return svg("0 0 120 110", 132, 121,
    `<rect x="8" y="10" width="104" height="94" rx="20" fill="#000" fill-opacity=".08"/><rect x="6" y="4" width="104" height="94" rx="20" fill="#fff" stroke="${c}" stroke-width="5"/>` +
    `<path d="M18 16H98" stroke="${c}" stroke-opacity=".18" stroke-width="8" stroke-linecap="round"/>` +
    `<text x="58" y="76" font-size="62" text-anchor="middle" fill="${c}" ${FONT}>${t}</text>`, `${t} 글자 카드`);
}

/** 받침 자리 그림: 첫소리 + 가운데 소리 + 받침 */
export function jongCard(has: boolean) {
  const box = (x: number, y: number, w: number, h: number, t: string, f: string, dash = false) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${f}" stroke="${dash ? "#ff6fa5" : "#0002"}" stroke-width="${dash ? 3 : 2}" ${dash ? 'stroke-dasharray="6 5"' : ""}/>` +
    (t ? `<text x="${x + w / 2}" y="${y + h / 2 + 12}" font-size="34" text-anchor="middle" fill="#4a4e69" ${FONT}>${t}</text>` : "");
  const bottom = has ? box(16, 76, 124, 50, "ㅁ", "#ffd6e7") : box(16, 76, 124, 50, "", "#fff", true);
  return svg("0 0 240 136", 252, 143,
    box(16, 8, 60, 62, "ㄱ", "#d6f0ff") + box(80, 8, 60, 62, "ㅗ", "#fff3c4") + bottom +
    `<path d="M146 101H166" stroke="#ff6fa5" stroke-width="3" stroke-linecap="round"/><path d="M160 95L167 101L160 107" fill="none" stroke="#ff6fa5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<text x="204" y="${has ? 98 : 94}" font-size="22" text-anchor="middle" fill="#ff4f8b" ${FONT}>받침</text>` +
    `<text x="204" y="${has ? 122 : 118}" font-size="${has ? 20 : 18}" text-anchor="middle" fill="#6b6f85" ${FONT}>${has ? "있어요" : "없어요"}</text>`,
    has ? "받침이 있는 글자 그림" : "받침이 없는 글자 그림");
}

/** 한국어 달력(요일 문제용) */
export function calendar(day: string) {
  return svg("0 0 140 130", 140, 130,
    `<rect x="14" y="20" width="112" height="100" rx="16" fill="#000" fill-opacity=".08"/><rect x="12" y="16" width="112" height="100" rx="16" fill="#fff" stroke="#0002" stroke-width="2"/>` +
    `<path d="M12 32Q12 16 28 16H108Q124 16 124 32V44H12Z" fill="#ff6fa5"/>` +
    `<rect x="38" y="6" width="8" height="20" rx="4" fill="#4a4e69"/><rect x="90" y="6" width="8" height="20" rx="4" fill="#4a4e69"/>` +
    `<text x="68" y="40" font-size="16" text-anchor="middle" fill="#fff" ${FONT}>달력</text>` +
    `<text x="68" y="94" font-size="38" text-anchor="middle" fill="#ff4f8b" ${FONT}>${day}</text><text x="68" y="110" font-size="13" text-anchor="middle" fill="#9aa" ${FONT}>요일</text>`, `${day}요일 달력`);
}
