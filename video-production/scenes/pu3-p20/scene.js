// 🎬 장면 · 카메라 · 몸짓(시각은 모두 영상의 초, 좌표는 책 그림 1280×960 의 픽셀)
const gl = new Puppet(document.getElementById("gl")), fx = document.getElementById("fx").getContext("2d");
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), rad = (d) => d * Math.PI / 180;
const lamp = (x, y, a = .12) => ({ x, y, r: 95, a: (t) => a + a * .5 * Math.sin(t * 2.1) + a * .2 * Math.sin(t * 5.3) });
const umb = (cx, cy, px, py, r = 210) => ({ a: [cx - 110, cy], b: [cx + 110, cy], r: [90, r], p: [px, py], rot: wob(rad(.55), 3.4) });  // 우산꽃 살랑

/* ① 0.0 망설임: 깊이 숨을 들이마셔요 */
const breath = kf([[0, 0], [.6, 0], [2.3, 1, "sine"], [2.75, .85], [3.05, .2, "in"]]);
const S1 = { from: 0, to: 3.05, cam: kf([[0, [700, 540, 1130]], [3.05, [505, 600, 640], "sine"]]), layers: [
  { tex: "s1", lid: "s1-lid", wind: 1, glow: lamp(1168, 272), blink: blinks([1.05, 2.5], .1), eyes: [[455,562,12,13],[488,554,9,13]], bones: [
    umb(995, 430, 1010, 480),
    { a: [420, 640], b: [430, 720], r: [34, 78], p: [425, 760], s: (t) => 1 + .022 * breath(t), y: (t) => -3 * breath(t) },          // 가슴이 부풀어요
    { a: [450, 520], b: [460, 560], r: [60, 105], p: [435, 610], rot: (t) => rad(-3.2) * breath(t), y: (t) => -5 * breath(t) },         // 고개를 들어요
  ] },
  { tex: "s1", lid: "s1-lid", a: 1, blink: blinks([.55, 1.9]), eyes: [[307,620,11,13],[337,607,9,12]], only: 1, bones: [] } ] };
S1.layers.pop(); S1.layers[0].eyes.push([307,620,11,13],[337,607,9,12]);

/* ② 3.05 달리기: 발이 닿을 때마다 첨벙 */
const STEP = .765, HIT0 = 3.78, HITS = [0,1,2,3,4,5].map((i) => HIT0 + STEP * i);
const ph = (t) => (t - HIT0) / STEP, air = (t) => Math.abs(Math.sin(Math.PI * ph(t)));                // 0 = 땅, 1 = 가장 높이
const runX = kf([[3.05, -150], [8.3, 165, "lin"]]), lag = (t, d) => air(t - d);
const splash = (tex, h, px, py, k, off = 0) => ({ tex, a: (t) => { const d = t - h - off; return d < 0 || d > .62 ? 0 : k * Math.min(1, d / .05) * (1 - E.sine(clamp((d - .18) / .44))); },
  move: (t) => { const d = clamp((t - h - off) / .5); return { px, py, x: runX(h), y: 6 - 10 * E.out(d) + 12 * d * d, s: .45 + .72 * E.out(d) }; } });
const S2 = { from: 3.05, to: 8.15, cam: kf([[3.05, [610, 590, 1160]], [8.15, [695, 586, 1168], "sine"]]), rest: [640, 590], layers: [
  { tex: "s2-bg", wind: 1, glow: lamp(1168, 272), bones: [umb(995, 430, 1010, 480), { a: [1010, 600], r: [50, 90], p: [1008, 655], rot: wob(rad(2), 2.4) }] },
  ...HITS.slice(0, 6).flatMap((h) => [splash("s2-splash-a", h, 295, 850, .75, -.02), splash("s2-splash-b", h, 600, 885, 1)]),
  { tex: "s2-girl", lid: "s2-girl-lid", blink: blinks([4.3, 6.6]), eyes: [[595,436,21,20],[635,434,11,19]],
    move: (t) => ({ px: 520, py: 880, x: runX(t), y: -30 * air(t) + 2, rot: rad(-1.5 + 3 * Math.sin(2 * Math.PI * ph(t) * .5 + .6) * .5), s: kf([[3.05, .94], [8.15, 1.0, "lin"]])(t) }), bones: [
    { a: [560, 400], b: [570, 460], r: [85, 125], p: [545, 515], rot: (t) => rad(-2.5 + 4.5 * lag(t, .07)) },                                   // 머리
    { a: [440, 462], b: [375, 458], r: [22, 62], p: [475, 455], rot: (t) => rad(-10 + 24 * lag(t, .17)) },                                       // 뒤로 날리는 머리 묶음
    { a: [628, 505], b: [634, 535], r: [12, 34], p: [625, 490], rot: (t) => rad(8 - 16 * lag(t, .15)) },
    { a: [600, 590], b: [655, 625], r: [34, 60], p: [575, 560], rot: (t) => rad(7 - 15 * air(t)) },                                            // 앞 팔
    { a: [400, 555], b: [345, 608], r: [34, 54], p: [450, 530], rot: (t) => rad(-5 + 10 * air(t)) },                                            // 뒤 팔
    { a: [545, 760], b: [595, 860], r: [56, 92], p: [480, 690], rot: (t) => rad(11 * (1 - air(t))) },                                            // 앞다리
    { a: [400, 730], b: [315, 765], r: [44, 78], p: [450, 700], rot: (t) => rad(-9 * (1 - air(t))) },                                            // 뒷다리
  ] } ] };

/* ③ 8.15 온 힘을 다해 외치기 → 14.5 벤치의 푸언니(같은 그림, 카메라만 휙) */
const shout = kf([[8.15, 0], [9.7, 0], [10.45, -1, "sine"], [10.72, 1, "out"], [11.5, .72], [11.95, .1], [12.2, -.35, "sine"], [12.42, 1.1, "out"], [13.9, .8], [14.5, .3]]);
const bearUp = kf([[14.5, 0], [15.45, 0], [16.15, 1.18, "out"], [16.6, 1, "sine"]]);
const wide = kf([[17.2, 0], [17.75, 0], [17.95, 1, "out"], [19.6, .8]]);
const shiver = (t) => (shout(t) > .6 ? Math.sin(t * 47) * .8 : 0);
const S3 = { from: 8.15, to: 19.6, rest: [640, 430], cam: (t) => { const c = kf([[8.15, [640, 470, 1160]], [10.45, [595, 428, 1030], "sine"], [10.75, [580, 414, 960], "out"], [14.45, [588, 416, 985]], [15.05, [1000, 655, 540], "io"], [17.5, [1010, 660, 510]], [19.6, [1020, 663, 430], "sine"]])(t); return [c[0], c[1] + shiver(t) * .7, c[2]]; }, layers: [
  { tex: "s3-bg", wind: 1, glow: lamp(1181, 310), bones: [umb(1030, 460, 1040, 520, 170)] },
  { tex: "s3-bear", lid: "s3-bear-lid", bead: 1, lash: [.3, .17, .05], blink: blinks([15.15, 17.5, 17.85], .05), eyes: [[1009,636,6,8],[1039,642,6,8]], bones: [
    { a: [1035, 720], r: [40, 75], p: [1035, 765], s: (t) => 1 + .012 * Math.sin(t * 2.6) },
    { a: [1038, 625], b: [1044, 645], r: [56, 84], p: [1034, 684], rot: (t) => rad(-11 * (1 - bearUp(t)) + 2.5 * wide(t)), y: (t) => 6 * (1 - bearUp(t)) - 3 * wide(t) },   // 숙였던 고개를 들어요
  ] },
  { tex: "s3-girl", lid: "s3-girl-lid", depth: .16, blink: blinks([9.15, 10.3], .04), eyes: [[531,380,35,28],[620,371,18,27]],
    move: (t) => ({ px: 480, py: 960, rot: rad(1.3 * shout(t)), x: 7 * shout(t), y: 3 - 5 * shout(t) + shiver(t), s: 1.012 + .02 * shout(t) + .004 * Math.sin(t * 2.4) }), bones: [
    { a: [470, 330], b: [560, 430], r: [165, 250], p: [470, 560], rot: (t) => rad(1.9 * shout(t)), y: (t) => -3 * shout(t) },
    { a: [288, 510], b: [245, 595], r: [46, 66], p: [325, 465], rot: (t) => rad(6 * shout(t - .12) + 1.5 * Math.sin(t * 2)) },
    { a: [700, 560], b: [710, 590], r: [14, 44], p: [680, 500], rot: (t) => rad(-7 * shout(t - .12)) },
  ] } ] };

/* ④ 19.6 벤치에서 폴짝폴짝 → 점프! */
const hop = (t) => { for (const [s, d, h] of [[19.75, .5, 22], [20.3, .52, 30]]) if (t > s && t < s + d) return h * Math.sin(Math.PI * (t - s) / d); return 0; };
const squash = kf([[20.82, 0], [21.1, 1, "sine"], [21.28, -.6, "out"], [22.2, 0]]);
const jx = kf([[19.6, 192], [21.12, 192], [22.5, 38, "out"], [24.3, -52, "sine"]]), jy = kf([[19.6, -2], [21.12, -2], [22.15, -96, "out"], [23.2, -58, "sine"], [24.3, 26, "in"]]), js = kf([[19.6, .74], [21.12, .74], [24.3, 1.24, "sine"]]);
const flap = (t) => t < 21.12 ? Math.sin((t - 19.7) * 11) : Math.sin((t - 21.12) * 8.2) * .8;
const S4 = { from: 19.6, to: 24.3, rest: [840, 600], cam: kf([[19.6, [965, 600, 620]], [21.1, [960, 595, 640]], [22.3, [850, 570, 820], "out"], [24.3, [790, 585, 640], "sine"]]), layers: [
  { tex: "s4-bg", wind: 1, glow: lamp(1168, 262), bones: [umb(1000, 430, 1010, 480)] },
  { tex: "s4-bear", lid: "s4-bear-lid", bead: 1, lash: [.3, .17, .05], depth: .05, blink: blinks([20.1, 21.05, 22.6]), eyes: [[776,559,7,10],[816,564,7,10]],
    move: (t) => ({ px: 820, py: 770, x: jx(t), y: jy(t) - hop(t) - 20 * (t < 21.12 ? 1 : 0) * 0, s: js(t) * (1 - .05 * squash(t)), rot: rad(t < 21.12 ? 2 * Math.sin(t * 11) : kf([[21.12, 2], [22.2, -7, "out"], [24.3, 3, "sine"]])(t)) }), bones: [
    { a: [815, 560], b: [825, 580], r: [66, 100], p: [820, 625], rot: (t) => rad(3.2 * Math.sin((t - .1) * 6)) },
    { a: [745, 600], b: [710, 580], r: [26, 52], p: [768, 622], rot: (t) => rad(13 * flap(t)) },
    { a: [890, 610], b: [935, 590], r: [30, 56], p: [856, 632], rot: (t) => rad(-13 * flap(t)) },
    { a: [745, 715], b: [725, 712], r: [34, 58], p: [790, 700], rot: (t) => rad(9 * Math.sin((t - 19.7) * 8.2)) },
    { a: [855, 745], b: [860, 765], r: [26, 48], p: [845, 715], rot: (t) => rad(-9 * Math.sin((t - 19.7) * 8.2)) },
  ] } ] };

/* ⑤ 24.2 와락! */
const land = kf([[24.1, 1], [24.55, -.35, "out"], [25.1, 0, "sine"]]), rock = (t) => Math.sin((t - 24.6) * 1.75) * clamp((t - 24.6) / 1.2);
const S5 = { from: 24.2, to: 30, rest: [680, 560], cam: kf([[24.1, [690, 480, 760]], [24.5, [690, 480, 810], "out"], [30, [700, 535, 1180], "sine"]]), layers: [
  { tex: "s5-bg", wind: 1, glow: lamp(1168, 270, .14), bones: [umb(860, 250, 870, 420, 330)] },
  { tex: "s5-pair", depth: .03, move: (t) => ({ px: 620, py: 900, rot: rad(-3 * land(t) + 1.15 * rock(t)), s: 1.008 + .03 * Math.max(0, -land(t)) + .005 * Math.sin(t * 2.3) }), bones: [
    { a: [680, 360], b: [690, 440], r: [110, 175], p: [625, 530], rot: (t) => rad(1.5 * Math.sin((t - 24.9) * 1.75) * clamp((t - 24.6) / 1.2)) },   // 볼을 비벼요
    { a: [500, 450], b: [490, 500], r: [40, 75], p: [548, 415], rot: (t) => rad(7 * land(t - .1) - 3 * rock(t - .25)) },
  ] } ] };
const SC = [S1, S2, S3, S4, S5];

/* 비 · 물방울 · 꽃잎 · 반짝임(색연필 느낌의 짧은 선) */
function rain(t, k) {
  fx.lineCap = "round";
  for (let i = 0; i < 120; i++) { const z = .45 + hash(i) * .9, sp = 900 + 700 * z, L = 26 + 34 * z, y = ((hash(i + 300) * 1400 + t * sp) % 1400) - 160, n = Math.floor((hash(i + 300) * 1400 + t * sp) / 1400), x = hash(i * 3.1 + n * 7.7) * 2060 - 40 - y * .07;
    fx.strokeStyle = `rgba(222,240,255,${(.16 + .3 * hash(i + 90)) * k})`; fx.lineWidth = 1.4 + 1.9 * z; fx.beginPath(); fx.moveTo(x, y); fx.lineTo(x - L * .07, y + L); fx.stroke(); } }
function drops(t) {
  for (const h of HITS) { const d = t - h; if (d < 0 || d > .75) continue;
    for (let i = 0; i < 22; i++) { const s = h * 10 + i, side = i % 2 ? 1 : -1, vx = side * (40 + 190 * hash(s)), vy = -(120 + 300 * hash(s + 50)), X = 600 + runX(h) + side * 14 + vx * d, Y = 888 + vy * d + 760 * d * d; if (Y > 905) continue;
      const [x, y, k] = gl.at(X, Y), r = (1.3 + 2.6 * hash(s + 9)) * k, a = Math.atan2(vy + 1520 * d, vx); fx.save(); fx.translate(x, y); fx.rotate(a); fx.globalAlpha = .9 * (1 - d / .75);
      fx.fillStyle = "#dcefff"; fx.beginPath(); fx.ellipse(0, 0, r * 1.5, r, 0, 0, 7); fx.fill(); fx.strokeStyle = "rgba(96,128,160,.75)"; fx.lineWidth = .7 * k; fx.stroke(); fx.fillStyle = "#fff"; fx.beginPath(); fx.arc(r * .4, -r * .25, r * .32, 0, 7); fx.fill(); fx.restore(); } } }
function petals(t, k) {
  for (let i = 0; i < 26; i++) { const per = 6 + 4 * hash(i), u = ((t + hash(i + 7) * per) % per) / per, n = Math.floor((t + hash(i + 7) * per) / per), x = hash(i * 1.7 + n * 3) * 2100 - 60 - u * 260 + Math.sin(t * 1.6 + i) * 46, y = -50 + u * 1180, s = 13 + 15 * hash(i + 31);
    fx.save(); fx.translate(x, y); fx.rotate(t * (1 + hash(i)) + i); fx.scale(1, .45 + .5 * Math.abs(Math.sin(t * 1.9 + i * 2))); fx.globalAlpha = .88 * k * Math.min(1, u * 8);
    const g = fx.createLinearGradient(0, s, 0, -s); g.addColorStop(0, "#f59fb4"); g.addColorStop(.45, "#ffd0da"); g.addColorStop(1, "#fff0f0"); fx.fillStyle = g;   // 끝이 살짝 갈라진 벚꽃잎
    fx.beginPath(); fx.moveTo(0, s); fx.bezierCurveTo(-s * 1.05, s * .35, -s * .8, -s * .85, -s * .22, -s); fx.lineTo(0, -s * .68); fx.lineTo(s * .22, -s); fx.bezierCurveTo(s * .8, -s * .85, s * 1.05, s * .35, 0, s); fx.fill(); fx.strokeStyle = "rgba(196,104,128,.45)"; fx.lineWidth = 1.3; fx.stroke(); fx.restore(); } }
function sparks(t, k) {
  fx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 34; i++) { const per = 3.2 + 2 * hash(i), u = ((t + hash(i + 4) * per) % per) / per, a = hash(i + 70) * 6.28, R = 190 + 250 * hash(i + 21), [x, y, z] = gl.at(690 + Math.cos(a) * R * 1.15 + Math.sin(t + i) * 10, 600 + Math.sin(a) * R * .8 - 90 * u), r = (4 + 7 * hash(i + 40)) * z, al = k * Math.sin(Math.PI * u) * (.5 + .5 * Math.sin(t * 5 + i * 3)) * .8;
    const g = fx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,240,180,${al})`); g.addColorStop(.3, `rgba(255,208,110,${al * .5})`); g.addColorStop(1, "rgba(255,190,80,0)"); fx.fillStyle = g; fx.fillRect(x - r, y - r, r * 2, r * 2); }
  fx.globalCompositeOperation = "source-over"; }

const pair = new Image(); pair.src = "media/s5-pair.png"; gm.wait(pair.decode());
/** 꽃잎이 얼굴을 가리지 않게, 두 친구 자리에서는 지워요(뒤로 지나가요) */
function behindPair(t) { const m = S5.layers[1].move(t), [x, y, k] = gl.at(m.px, m.py); fx.save(); fx.globalCompositeOperation = "destination-out"; fx.translate(x, y); fx.rotate(m.rot); fx.scale(k * m.s, k * m.s); fx.drawImage(pair, -m.px, -m.py); fx.restore(); }
gm.wait(gl.load(["s1", "s1-lid", "s2-bg", "s2-girl", "s2-girl-lid", "s2-splash-a", "s2-splash-b", "s3-bg", "s3-bear", "s3-bear-lid", "s3-girl", "s3-girl-lid", "s4-bg", "s4-bear", "s4-bear-lid", "s5-bg", "s5-pair"]));
const veil = document.getElementById("veil"), XF = .22;
gm.onFrame((t) => {
  if (!gl.tx["s5-pair"]) return;
  const i = SC.findIndex((s, j) => t < (SC[j + 1]?.from ?? 99)), s = SC[i];
  const mix = i === 4 ? clamp((t - s.from) / XF) : 1;                       // ④→⑤ 는 살짝 겹쳐 넘겨요
  if (mix < 1) gl.draw(SC[i - 1], t);
  gl.draw(s, t, mix);
  fx.clearRect(0, 0, 1920, 1080);
  if (i === 1) drops(t);
  if (t > 24.3) { petals(t, clamp((t - 24.4) / 1)); behindPair(t); sparks(t, clamp((t - 24.5) / 1.2)); }
  rain(t, kf([[0, 1], [23.5, 1], [27.5, .15]])(t));
  veil.style.opacity = Math.max(1 - E.sine(clamp(t / .45)), (1 - clamp(Math.abs(t - 24.28) / .2)) * .38, E.sine(clamp((t - 29.2) / .8)));
});
