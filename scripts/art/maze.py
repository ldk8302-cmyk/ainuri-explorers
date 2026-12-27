#!/usr/bin/env python3
"""🌀 놀이방 미로 그림 만들기 — 앱에 이미 있는 그림(수풀 · 산호 · 달 …)을 벽 자리에 하나씩 심어요.
쓰는 법: python3 -I scripts/art/maze.py  (저장소 맨 위에서)
만드는 것: public/art/maze/mz-<키>.webp(1200×1800) · mz-<키>-s.webp(고르기 화면용) · src/data/mazes.ts(벽 · 길)
미로를 더하려면 맨 아래 MAZES 에 한 줄 더해요. 길은 늘 하나로 이어지고(막힌 미로 없음) 씨앗 숫자가 같으면 똑같이 나와요.
"""
import json, math, os, random
from collections import deque
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageChops

Q = "public/art/quest/"
OUT = "public/art/maze/"
W, H = 1200, 1800


# ───────── 미로 짜기: 칸(중심) · 이웃 사이 벽(점들) · 바깥 벽 ─────────
def grid(cols, rows, c, x0, y0):
    """네모 미로. start 는 아래 왼쪽, goal 은 위 오른쪽"""
    id_ = lambda i, j: j * cols + i
    P = lambda i, j: (x0 + i * c, y0 + j * c)
    cen = [(x0 + (i + .5) * c, y0 + (j + .5) * c) for j in range(rows) for i in range(cols)]
    inner, outer = [], []
    for j in range(rows):
        for i in range(cols):
            if i + 1 < cols: inner.append((id_(i, j), id_(i + 1, j), [P(i + 1, j), P(i + 1, j + 1)], None))
            if j + 1 < rows: inner.append((id_(i, j), id_(i, j + 1), [P(i, j + 1), P(i + 1, j + 1)], None))
    s, g = id_(1, rows - 1), id_(cols - 2, 0)
    for i in range(cols):
        outer.append((id_(i, 0), [P(i, 0), P(i + 1, 0)])); outer.append((id_(i, rows - 1), [P(i, rows), P(i + 1, rows)]))
    for j in range(rows):
        outer.append((id_(0, j), [P(0, j), P(0, j + 1)])); outer.append((id_(cols - 1, j), [P(cols, j), P(cols, j + 1)]))
    poly = [P(0, 0), P(cols, 0), P(cols, rows), P(0, rows)]
    return dict(cen=cen, inner=inner, outer=outer, s=s, g=g, poly=poly, sdir=(0, 1), gdir=(0, -1), c=c)


def polar(ns, r0, dr, cx, cy):
    """동그란 미로. 아래에서 들어와 가운데 방(goal)으로"""
    pt = lambda r, a: (cx + r * math.sin(a), cy - r * math.cos(a))
    arc = lambda r, a, b: [pt(r, a + (b - a) * k / max(1, round(abs(b - a) * r / 18))) for k in range(max(1, round(abs(b - a) * r / 18)) + 1)]
    cen, base, inner, outer = [(cx, cy)], [], [], []
    T = 2 * math.pi
    for k, n in enumerate(ns):
        base.append(len(cen))
        for i in range(n): cen.append(pt(r0 + (k + .5) * dr, (i + .5) * T / n))
    for k, n in enumerate(ns):
        rm = r0 + (k + .5) * dr
        for i in range(n):
            a, b = i * T / n, (i + 1) * T / n
            j = (i + 1) % n
            inner.append((base[k] + i, base[k] + j, [pt(r0 + k * dr, b), pt(r0 + (k + 1) * dr, b)], arc(rm, a + T / n / 2, b + T / n / 2)))
            if k == 0: inner.append((base[0] + i, 0, arc(r0, a, b), None))
            else:
                m = n // ns[k - 1]; pi = i // m; am = (a + b) / 2
                # 넓은 안쪽 칸과 이어질 때는 둥근 길을 따라 돌아 나가요
                inner.append((base[k] + i, base[k - 1] + pi, arc(r0 + k * dr, a, b), [pt(rm, am)] + arc(rm - dr, am, (pi + .5) * T / ns[k - 1])))
            if k == len(ns) - 1: outer.append((base[k] + i, arc(r0 + (k + 1) * dr, a, b)))
    n = ns[-1]
    s = base[-1] + n // 2
    a = (n // 2 + .5) * T / n
    return dict(cen=cen, inner=inner, outer=outer, s=s, g=0, poly=arc(r0 + len(ns) * dr, 0, T), sdir=(math.sin(a), -math.cos(a)), gdir=None, c=dr)


def hexa(cols, rows, w, x0, y0):
    """벌집 미로. start 는 아래 오른쪽, goal 은 위 왼쪽"""
    s_ = w / math.sqrt(3); id_ = lambda i, j: j * cols + i
    cen = [(x0 + (i + .5 + (j % 2) * .5) * w, y0 + s_ + j * 1.5 * s_) for j in range(rows) for i in range(cols)]
    key = lambda p: (round(p[0]), round(p[1]))
    side = {}
    for n, (x, y) in enumerate(cen):
        v = [(x + s_ * math.sin(k * math.pi / 3), y - s_ * math.cos(k * math.pi / 3)) for k in range(6)]
        for k in range(6):
            e = [v[k], v[(k + 1) % 6]]
            mid = ((e[0][0] + e[1][0]) / 2, (e[0][1] + e[1][1]) / 2)
            hit = next((q for q in side if abs(q[0] - mid[0]) < 3 and abs(q[1] - mid[1]) < 3), None)
            if hit: side[hit][0].append(n)
            else: side[mid] = [[n], e]
    inner = [(o[0], o[1], e, None) for o, e in side.values() if len(o) == 2]
    outer = [(o[0], e) for o, e in side.values() if len(o) == 1]
    # 바깥 둘레를 이어 다각형으로
    segs = [e for _, e in outer]; poly = [segs[0][0], segs[0][1]]; left = segs[1:]
    near = lambda p, q: abs(p[0] - q[0]) < 3 and abs(p[1] - q[1]) < 3
    while left:
        i = next(i for i, e in enumerate(left) if near(e[0], poly[-1]) or near(e[1], poly[-1]))
        e = left.pop(i); poly.append(e[1] if near(e[0], poly[-1]) else e[0])
    a = math.pi / 6
    return dict(cen=cen, inner=inner, outer=outer, s=id_(cols - 2, rows - 1), g=id_(1, 0), poly=poly[:-1], sdir=(math.sin(a), math.cos(a)), gdir=(math.sin(-a), -math.cos(a)), c=w)


def cut(m, keep, s, g, gdir=(0, -1), sdir=(0, 1)):
    """모양 미로: keep(번호) 인 칸만 남겨요(하트 · 화산 · 성 …). 잘린 자리는 바깥 벽이 돼요. 구멍 없는 한 덩어리여야 해요"""
    ids = [n for n in range(len(m["cen"])) if keep(n)]; new = {n: i for i, n in enumerate(ids)}
    inner, outer = [], [(new[n], e) for n, e in m["outer"] if n in new]
    for a, b, e, way in m["inner"]:
        if a in new and b in new: inner.append((new[a], new[b], e, way))
        elif a in new or b in new: outer.append((new[a if a in new else b], e))
    near = lambda p, q: abs(p[0] - q[0]) < 3 and abs(p[1] - q[1]) < 3
    left = [e for _, e in outer]; poly = list(left.pop(0))
    while left:
        i = next(i for i, e in enumerate(left) if near(e[0], poly[-1]) or near(e[1], poly[-1]))
        e = left.pop(i); poly.append(e[1] if near(e[0], poly[-1]) else e[0])
    assert near(poly[0], poly[-1]), "둘레가 이어지지 않아요"
    return dict(m, cen=[m["cen"][n] for n in ids], inner=inner, outer=outer, s=new[s], g=new[g], poly=poly[:-1], sdir=sdir, gdir=gdir)


def carve(m, seed, wind):
    """길 뚫기: wind 가 클수록 구불구불 길고, 작을수록 갈림길이 많아요"""
    R = random.Random(seed); nb = {}
    for k, (a, b, *_ ) in enumerate(m["inner"]):
        nb.setdefault(a, []).append((b, k)); nb.setdefault(b, []).append((a, k))
    dead0 = m["gdir"] is None  # 도착이 가운데 방이면 그 방의 문은 하나
    start = m["s"]; seen = {start}; live = [start]; open_ = set()
    while live:
        i = len(live) - 1 if R.random() < wind else R.randrange(len(live))
        c = live[i]
        o = [(b, k) for b, k in nb[c] if b not in seen]
        if not o or (dead0 and c == 0): live.pop(i); continue
        b, k = R.choice(o); seen.add(b); open_.add(k); live.append(b)
    adj = {}
    for k in open_:
        a, b = m["inner"][k][:2]; adj.setdefault(a, []).append((b, k)); adj.setdefault(b, []).append((a, k))
    prev = {start: None}; dq = deque([start])
    while dq:
        c = dq.popleft()
        for b, k in adj[c]:
            if b not in prev: prev[b] = (c, k); dq.append(b)
    way = [m["g"]]; ks = []
    while prev[way[-1]]: c, k = prev[way[-1]]; way.append(c); ks.append(k)
    way.reverse(); ks.reverse()
    fork = sum(len(adj[c]) > 2 for c in way)
    ends = [c for c in adj if len(adj[c]) == 1 and c not in (m["s"], m["g"])]
    return open_, way, ks, fork, ends, len(seen) == len(m["cen"])


def best(m, want, wind, tries=1500):
    """want: 정답 길이(칸). 그 길이에 가깝고 갈림길이 많은 것을 골라요"""
    r = None
    for sd in range(tries):
        c = carve(m, sd, wind)
        score = -abs(len(c[1]) - want) * 1.2 + c[3] * 1.6
        if c[5] and (r is None or score > r[0]): r = (score, sd, c)
    print("  씨앗", r[1], "정답", len(r[2][1]), "칸 / 모두", len(m["cen"]), "· 갈림길", r[2][3], "· 막다른 길", len(r[2][4]))
    return r[2]


# ───────── 그리기 ─────────
def art(f):
    if f.startswith("items/it-dino-"): return Image.open("scripts/art/maze-src/" + f[6:] + ".webp").convert("RGBA")  # 앱에서는 안 쓰고 미로 그림에만 써요
    return Image.open(("public/art/" if f.startswith("items/") else Q) + f + ".webp").convert("RGBA")
def fit(im, w): return im.resize((round(w), round(im.height * w / im.width)), Image.LANCZOS)
def hue(im, deg, sat=1.0, br=1.0):
    a = im.getchannel("A"); h, s, v = im.convert("RGB").convert("HSV").split()
    h = h.point(lambda x: int(x + deg * 255 / 360) % 256)
    o = Image.merge("HSV", (h, s.point(lambda x: min(255, int(x * sat))), v.point(lambda x: min(255, int(x * br))))).convert("RGBA"); o.putalpha(a); return o
def tint(im, col, k):
    o = Image.blend(im.convert("RGB"), Image.new("RGB", im.size, col), k).convert("RGBA"); o.putalpha(im.getchannel("A")); return o
def tile(im, w, h):
    """이음매가 안 보이게 뒤집어 가며 깔기"""
    o = Image.new("RGB", (w, h)); f = im.convert("RGB")
    for j, y in enumerate(range(0, h, f.height)):
        for i, x in enumerate(range(0, w, f.width)):
            t = f.transpose(Image.FLIP_LEFT_RIGHT) if i % 2 else f
            o.paste(t.transpose(Image.FLIP_TOP_BOTTOM) if j % 2 else t, (x, y))
    return o
def along(pts, step):
    """꺾은선을 따라 step 마다 점(양 끝 포함)"""
    L = [math.dist(a, b) for a, b in zip(pts, pts[1:])]; T = sum(L); n = max(1, round(T / step)); o = []
    for k in range(n + 1):
        d = T * k / n
        for (a, b), l in zip(zip(pts, pts[1:]), L):
            if d <= l + 1e-6: o.append((a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l)); break
            d -= l
    return o
def put(im, a, x, y): im.alpha_composite(a, (max(0, round(x - a.width / 2)), max(0, round(y - a.height / 2))))
def shadow(im, a, x, y, dy, blur, k):
    s = Image.new("L", im.size, 0); s.paste(a.getchannel("A"), (round(x - a.width / 2), round(y - a.height / 2 + dy)))
    im.paste(Image.new("RGB", im.size, (30, 25, 40)), (0, 0), s.filter(ImageFilter.GaussianBlur(blur)).point(lambda v: int(v * k)))


def build(key, m, want, wind, stamp, step, wall, ground, treats, stub=95):
    print(key)
    open_, way, ks, fork, ends, _ = best(m, want, wind)
    walls = [e[2] for k, e in enumerate(m["inner"]) if k not in open_]
    mid = lambda p: (sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p))
    # 문: 바깥 벽 가운데 들어가는 곳 · 나오는 곳은 비워요
    gates = {}
    for cell, d, nm in ((m["s"], m["sdir"], "s"), (m["g"], m["gdir"], "g")):
        if not d: continue
        c = m["cen"][cell]
        cand = [e for e in m["outer"] if e[0] == cell]
        e = max(cand, key=lambda e: (mid(e[1])[0] - c[0]) * d[0] + (mid(e[1])[1] - c[1]) * d[1])
        gates[nm] = (e, mid(e[1]), d)
    draw_walls = walls + [e[1] for e in m["outer"] if all(e is not g[0] for g in gates.values())]
    # 놀 때 벽: 문밖 작은 마당까지(미로 밖으로 돌아가지 못하게)
    hit = list(draw_walls); start = None; goal = m["cen"][m["g"]]
    for nm, (e, g, d) in gates.items():
        a, b = e[1][0], e[1][-1]; q = lambda p: (p[0] + d[0] * stub, p[1] + d[1] * stub)
        hit += [[a, q(a)], [b, q(b)], [q(a), q(b)]]
        end = (g[0] + d[0] * stub * .45, g[1] + d[1] * stub * .45)
        if nm == "s": start = end
        else: goal = end
    path = [start]
    for a, k in zip(way, ks):
        e = m["inner"][k]; p = [m["cen"][e[0]]] + (e[3] or []) + [m["cen"][e[1]]] if e[3] else [m["cen"][e[0]], m["cen"][e[1]]]
        path += p if e[0] == a else p[::-1]
    path.append(goal)
    path = [p for i, p in enumerate(path) if i == 0 or math.dist(p, path[i - 1]) > 1]

    im = ground(m).convert("RGBA")
    R = random.Random(7)
    # 막다른 길마다 작은 선물 · 친구
    R.shuffle(ends)
    for i, c in enumerate(ends[:len(treats)]):
        a = treats[i]; x, y = m["cen"][c]; shadow(im, a, x, y, 4, 4, .35); put(im, a, x, y)
    # 벽: 같은 자리에 겹쳐 심지 않고, 위에서 아래 차례로(앞의 것이 뒤를 가려요)
    P = []
    for w in draw_walls:
        for p in along(w, step):
            if all(math.dist(p, q) > step * .55 for q in P): P.append(p)
    P.sort(key=lambda p: (p[1], p[0]))
    sh = Image.new("L", im.size, 0); layer = Image.new("RGBA", im.size)
    for i, (x, y) in enumerate(P):
        a = stamp(R, i); x += R.uniform(-1.5, 1.5); y += R.uniform(-1.5, 1.5)
        put(layer, a, x, y)
    sh.paste(layer.getchannel("A"), (3, 9)); sh = sh.filter(ImageFilter.GaussianBlur(6)).point(lambda v: int(v * .5))
    im.paste(Image.new("RGB", im.size, (35, 30, 50)), (0, 0), sh)
    im.alpha_composite(layer)
    os.makedirs(OUT, exist_ok=True)
    o = im.convert("RGB"); o.save(f"{OUT}mz-{key}.webp", quality=84, method=6)
    o.resize((400, 600), Image.LANCZOS).save(f"{OUT}mz-{key}-s.webp", quality=82, method=6)
    I = lambda pts: [round(v) for p in pts for v in p]
    poly = m["poly"]
    return dict(wall=wall, cell=round(m["c"]), s=I([start]), g=I([goal]), walls=[I(w) for w in hit], path=I(path), poly=I(poly))


# ───────── 🐰 토끼 정원 ─────────
def garden():
    leaf = [fit(art("farm/bush"), w) for w in (50, 54, 58)]
    alls = leaf + [l.transpose(Image.FLIP_LEFT_RIGHT) for l in leaf]
    alls += [ImageEnhance.Brightness(a).enhance(k) for a in leaf for k in (.92, 1.06)]
    def ground(m):
        bg = tile(art("compass/cp-maze").crop((230, 330, 670, 800)), W, H)
        dirt = tile(art("farm/yard").crop((250, 760, 650, 1000)), W, H); dirt = Image.blend(dirt, Image.new("RGB", dirt.size, (255, 240, 205)), .5)
        mk = Image.new("L", (W, H), 0); d = ImageDraw.Draw(mk); d.polygon([tuple(p) for p in m["poly"]], fill=255)
        for c, y in ((m["s"], 1), (m["g"], -1)):
            x, cy = m["cen"][c]; d.ellipse((x - 105, cy + y * 120 - 62, x + 105, cy + y * 120 + 62), fill=255); d.rectangle((x - 40, min(cy, cy + y * 120), x + 40, max(cy, cy + y * 120)), fill=255)
        bg.paste(dirt, (0, 0), mk.filter(ImageFilter.GaussianBlur(5)))
        bg = bg.convert("RGBA")
        for f, w, x, y in (("farm/bush", 210, 110, 95), ("farm/bush", 170, 270, 125), ("heart/flower-joy", 95, 420, 120), ("season/butterfly", 95, 585, 85), ("farm/bush", 200, 1085, 1715), ("farm/bush", 160, 930, 1735), ("heart/flower-joy", 95, 790, 1720), ("season/larva", 130, 610, 1720)):
            a = fit(art(f), w); shadow(bg, a, x, y, 8, 8, .35); put(bg, a, x, y)
        return bg
    tr = [fit(art(f), w) for f, w in (("season/acorn", 44), ("season/butterfly", 58), ("season/pinecone", 48), ("heart/flower-joy", 56), ("season/maple", 52), ("season/larva", 62), ("season/ginkgo", 54), ("season/acorn", 44), ("heart/flower-joy", 56), ("season/butterfly", 58))]
    return build("garden", grid(10, 13, 112, 40, 172), 44, .72, lambda R, i: R.choice(alls), 25, 46, ground, tr)


# ───────── 🐢 산호 바다 ─────────
def coral():
    c = art("sea/coral"); base = [fit(c, 50), fit(hue(c, 22, 1.05, 1.04), 50), fit(hue(c, -48, .85), 50), fit(hue(c, -92, .75), 48)]
    alls = base + [b.transpose(Image.FLIP_LEFT_RIGHT) for b in base]
    def ground(m):
        bg = art("sea/under").convert("RGB").resize((1350, 1800), Image.LANCZOS).crop((75, 0, 1275, 1800))
        sand = tile(art("sea/under").crop((330, 1000, 640, 1190)), W, H); sand = Image.blend(sand, Image.new("RGB", sand.size, (255, 244, 214)), .55)
        mk = Image.new("L", (W, H), 0); d = ImageDraw.Draw(mk); d.polygon([tuple(p) for p in m["poly"]], fill=255)
        x, y = m["cen"][m["s"]]; dx, dy = m["sdir"]; d.ellipse((x + dx * 125 - 100, y + dy * 125 - 58, x + dx * 125 + 100, y + dy * 125 + 62), fill=255)
        bg.paste(sand, (0, 0), mk.filter(ImageFilter.GaussianBlur(5)))
        bg = bg.convert("RGBA")
        for f, w, x, y in (("sea/whale", 270, 240, 180), ("sea/octopus", 170, 985, 1590), ("sea/weed", 210, 120, 1665), ("sea/weed", 170, 1120, 1700), ("sea/crab", 150, 330, 1700), ("sea/starfish", 110, 800, 1715)):
            a = fit(art(f), w); shadow(bg, a, x, y, 8, 8, .3); put(bg, a, x, y)
        return bg
    tr = [fit(art(f), w) for f, w in (("sea/shell", 40), ("sea/starfish", 42), ("sea/crab", 44), ("sea/shell", 40), ("sea/starfish", 42), ("sea/octopus", 42), ("sea/shell", 40))]
    return build("coral", polar([12, 12, 24, 24, 24], 128, 88, 600, 880), 36, .7, lambda R, i: alls[(i * 5 + R.randrange(3)) % len(alls)], 25, 40, ground, tr)


# ───────── 🚀 별나라 ─────────
def space():
    mo = art("star/sol-moon")
    base = [fit(tint(mo, c, .34), w) for c, w in (((190, 160, 255), 32), ((150, 190, 255), 30), ((255, 180, 225), 32), ((200, 175, 255), 34))]
    st = fit(art("observ/onestar"), 40)
    def ground(m):
        bg = art("star/sk-space").convert("RGB").resize((1350, 1800), Image.LANCZOS).crop((75, 0, 1275, 1800))
        night = tile(art("space/sp-base").crop((250, 20, 620, 330)), W, H); night = Image.blend(night, Image.new("RGB", night.size, (38, 30, 92)), .72)
        mk = Image.new("L", (W, H), 0); d = ImageDraw.Draw(mk); d.polygon([tuple(p) for p in m["poly"]], fill=255)
        for c, v in ((m["s"], m["sdir"]), (m["g"], m["gdir"])):
            x, y = m["cen"][c]; x += v[0] * 125; y += v[1] * 125; d.ellipse((x - 88, y - 70, x + 88, y + 70), fill=255)
        bg.paste(night, (0, 0), mk.filter(ImageFilter.GaussianBlur(4)))
        R = random.Random(3); bg = bg.convert("RGBA"); d = ImageDraw.Draw(bg)
        in_ = mk.load()
        for _ in range(420):
            x, y, r = R.randrange(20, W - 20), R.randrange(20, H - 20), R.choice((1, 1, 1.6, 2.2))
            if in_[x, y] > 200: d.ellipse((x - r, y - r, x + r, y + r), fill=R.choice(("#fff", "#ffe9a8", "#cfd8ff")))
        for f, w, x, y in (("star/sol-saturn", 230, 1050, 100), ("space/comet", 170, 800, 95), ("star/star", 130, 560, 95), ("space/pn-jup", 170, 110, 1705), ("ship/ufo", 200, 340, 1715), ("star/star-sleepy", 105, 560, 1715)):
            a = fit(art(f), w); shadow(bg, a, x, y, 8, 10, .3); put(bg, a, x, y)
        return bg
    tr = [fit(art(f), w) for f, w in (("space/pn-mars", 56), ("space/pn-nep", 56), ("star/sol-saturn", 66), ("space/comet", 62), ("ship/ufo", 66), ("space/pn-jup", 50), ("star/moon-new", 42), ("star/sol-sun", 60), ("space/pn-nep", 56))]
    return build("space", hexa(10, 15, 106, 43, 195), 56, .74, lambda R, i: st if i % 23 == 9 else base[(i + R.randrange(2)) % 4], 20, 32, ground, tr)


# ───────── 함께 쓰는 바탕: 뒤 그림 + 길바닥 + 둘레 친구들 ─────────
def scene(back, floor, box, col, k, deco, wash=None):
    """back 뒤 그림 · floor 의 box 를 길바닥 무늬로(col 색을 k 만큼 섞어요) · deco (그림, 폭, x, y)"""
    def ground(m):
        bg = art(back).convert("RGB").resize((1350, 1800), Image.LANCZOS).crop((75, 0, 1275, 1800))
        if wash: bg = Image.blend(bg, Image.new("RGB", bg.size, wash[0]), wash[1])
        fl = tile(art(floor).crop(box).filter(ImageFilter.GaussianBlur(14)), W, H).filter(ImageFilter.GaussianBlur(10))  # 되풀이되는 무늬가 안 보이게
        fl = Image.blend(fl, Image.new("RGB", fl.size, col), k)
        fl = ImageChops.overlay(fl, Image.merge("RGB", [Image.frombytes("L", (W // 2, H // 2), random.Random(5).randbytes(W * H // 4)).point(lambda v: 116 + v * 24 // 255).resize((W, H), Image.BICUBIC)] * 3))
        mk = Image.new("L", (W, H), 0); d = ImageDraw.Draw(mk); d.polygon([tuple(p) for p in m["poly"]], fill=255)
        for c, v in ((m["s"], m["sdir"]), (m["g"], m["gdir"])):
            if v: x, y = m["cen"][c]; x += v[0] * 125; y += v[1] * 125; d.ellipse((x - 92, y - 66, x + 92, y + 66), fill=255)
        bg.paste(fl, (0, 0), mk.filter(ImageFilter.GaussianBlur(5))); bg = bg.convert("RGBA")
        for f, w, x, y in deco: a = fit(art(f), w); shadow(bg, a, x, y, 8, 8, .3); put(bg, a, x, y)
        return bg
    return ground
def small(*fs): return [fit(art(f), w) for f, w in fs]
def flip(L): return L + [a.transpose(Image.FLIP_LEFT_RIGHT) for a in L]


# ───────── 📮 나무 마을(네모 · 가장 쉬워요) ─────────
def town():
    t = art("items/it-tree"); al = flip([fit(t, 46), fit(t, 50), fit(hue(t, -14, 1, 1.12), 48), fit(hue(t, 10, .95, 1.05), 46)])
    g = scene("town/tw-street", "town/tw-street", (250, 960, 650, 1180), (246, 236, 216), .6, (("town/pl-bread", 185, 130, 100), ("town/pl-school", 185, 345, 100), ("town/pl-lib", 175, 560, 105), ("town/pl-hosp", 170, 830, 1705), ("town/pl-fire", 180, 1050, 1705), ("town/job-police", 105, 640, 1700)))
    tr = small(("honor/ho-letter", 58), ("heart/flower-joy", 58), ("season/butterfly", 60), ("harbor/ticket", 58), ("heart/flower-joy", 58), ("honor/ho-letter", 58), ("season/acorn", 46), ("season/butterfly", 60))
    return build("town", grid(9, 12, 122, 51, 178), 36, .72, lambda R, i: R.choice(al), 27, 44, g, tr)


# ───────── 🐻‍❄️ 얼음 나라(동그라미, 가운데 물고기) ─────────
def ice():
    c = art("lab/ice-1"); al = flip([fit(c, 38), fit(tint(c, (190, 225, 255), .25), 38), fit(tint(c, (215, 210, 255), .25), 36)])
    g = scene("eco/ec-ice", "sea/under", (330, 330, 560, 560), (74, 150, 205), .72, (("harbor/seal", 190, 180, 150), ("lab/ice-2", 150, 1050, 180), ("lab/ice-1", 130, 130, 1690), ("lab/ice-2", 160, 320, 1720), ("lab/ice-1", 110, 960, 1700), ("lab/ice-1", 140, 1090, 1680)))
    tr = small(("sea/starfish", 44), ("sea/shell", 42), ("sea/crab", 44), ("sea/starfish", 44), ("sea/shell", 42), ("sea/crab", 44))
    return build("ice", polar([12, 12, 24, 24, 24], 128, 88, 600, 880), 38, .7, lambda R, i: al[(i + R.randrange(2)) % len(al)], 25, 38, g, tr)


# ───────── 🍪 과자 하트 ─────────
def candy():
    c = art("items/it-cookie"); st = [fit(art("items/it-candy").crop((95, 10, 290, 205)), 42)]
    al = [fit(c.rotate(a, Image.BICUBIC), 37) for a in (0, 70, 150, 230)]
    rows = [(1, 4), (0, 5)] + [(0, 11)] * 5 + [(1, 10), (1, 10), (2, 9), (3, 8), (4, 7), (4, 7)]
    def keep(n):
        j, i = divmod(n, 11)
        if j < 2: return rows[j][0] <= min(i, 10 - i) < rows[j][1]
        return rows[j][0] <= i < rows[j][1]
    m = cut(grid(11, 13, 104, 28, 190), keep, 12 * 11 + 5, 2 * 11 + 5)
    g = scene("star/sk-space", "town/tw-bakery", (250, 950, 650, 1180), (255, 236, 222), .74, (("items/it-candy", 170, 120, 1500), ("detect/jar-full", 210, 170, 1690), ("items/it-bread", 170, 370, 1725), ("town/job-baker", 190, 1040, 1660), ("items/it-candy", 150, 860, 1590)), ((255, 186, 208), .5))
    tr = small(("items/it-apple", 52), ("items/it-bread", 60), ("items/it-banana", 58), ("yum/fruit", 60), ("items/it-apple", 52), ("items/it-pizza", 56), ("items/it-bread", 60))
    return build("candy", m, 34, .7, lambda R, i: st[0] if i % 17 == 8 else R.choice(al), 26, 36, g, tr)


# ───────── 🌋 화산 ─────────
def lava():
    rk = art("sea/rock").crop((0, 90, 420, 360)); al = flip([fit(tint(rk, (92, 50, 48), .55), 44), fit(tint(rk, (120, 66, 56), .5), 42), fit(tint(rk, (78, 48, 62), .55), 44)])
    fl = [fit(art("lava/em-red"), 38), fit(art("lava/em-yellow"), 38)]
    L = [4, 4, 3, 3, 3, 2, 2, 2, 1, 1, 0, 0, 0]
    m = cut(grid(11, 13, 104, 28, 220), lambda n: L[n // 11] <= n % 11 <= 10 - L[n // 11], 12 * 11 + 2, 5)
    g = scene("lava/lv-gate", "lava/lv-gate", (250, 960, 650, 1180), (255, 222, 166), .68, (("lava/em-pink", 110, 130, 330), ("lava/em-blue", 105, 235, 590), ("lava/em-white", 120, 1070, 330), ("lava/em-red", 105, 965, 590), ("items/it-dino-tri", 190, 600, 1705), ("items/it-dino-steg", 190, 850, 1705), ("items/it-dino-brachio", 180, 1080, 1690)), ((255, 170, 110), .25))
    tr = small(("lava/em-blue", 46), ("lava/em-pink", 46), ("items/it-goldegg", 42), ("lava/em-white", 46), ("items/it-goldegg", 42), ("lava/em-blue", 46), ("lava/em-pink", 46))
    return build("lava", m, 40, .72, lambda R, i: fl[i // 19 % 2] if i % 19 == 9 else R.choice(al), 24, 38, g, tr)


# ───────── 💎 보석 동굴(보석 모양 벌집) ─────────
def cave():
    al = [fit(art("cave/cry-" + c), 28) for c in ("purple", "blue", "pink", "purple", "green", "blue", "yellow")]
    n_, w = 11, 104
    def keep(n):
        j, i = divmod(n, n_); x = i + (j % 2) * .5 - 5
        half = min(5.05, 3.05 + j * .5, 1.55 + (14 - j) * .5)
        return abs(x) <= half
    m = hexa(n_, 15, w, 28, 210)
    g = scene("cave/pz-cave", "cave/pz-cave", (300, 1000, 600, 1190), (240, 232, 255), .66, (("mine/lantern", 120, 110, 180), ("mine/lantern", 120, 330, 120), ("cave/cry-purple", 105, 90, 1630), ("cave/cry-blue", 125, 190, 1690), ("cave/cry-pink", 95, 295, 1730), ("cave/cry-yellow", 95, 905, 1730), ("cave/cry-green", 125, 1010, 1690), ("cave/cry-purple", 110, 1115, 1620)))
    a = math.pi / 6
    cells = [n for n in range(n_ * 15) if keep(n)]; last = [n for n in cells if n // n_ == 14]; first = [n for n in cells if n // n_ == 0]
    m = cut(m, keep, last[1], first[-2], (math.sin(a), -math.cos(a)), (math.sin(-a), math.cos(a)))
    tr = small(("compass/gem-red", 46), ("compass/gem-green", 46), ("compass/gem-yellow", 46), ("compass/gem-blue", 46), ("compass/gem-purple", 46), ("compass/gem-red", 46), ("compass/gem-green", 46), ("compass/gem-yellow", 46))
    return build("cave", m, 46, .74, lambda R, i: al[(i * 3 + R.randrange(2)) % len(al)], 19, 30, g, tr)


# ───────── ⛏️ 황금 굴(네모 · 칸이 많아요) ─────────
def mine():
    rk = art("ship/srock"); al = [fit(tint(rk.rotate(a, Image.BICUBIC), c, .5), w) for a, c, w in ((0, (134, 88, 52), 36), (80, (112, 74, 48), 38), (170, (150, 102, 62), 36), (260, (124, 80, 56), 38))]
    go = fit(art("mine/gold"), 34)
    g = scene("mine/mn-cave", "mine/mn-gate", (250, 1000, 650, 1190), (252, 228, 182), .62, (("mine/lantern", 110, 330, 95), ("mine/cart", 190, 540, 110), ("mine/gold", 95, 720, 125), ("mine/lantern", 110, 880, 95), ("mine/cart", 200, 420, 1705), ("mine/gold", 105, 610, 1725), ("mine/lantern", 115, 760, 1700), ("mine/cart", 200, 980, 1705)))
    m = grid(11, 14, 104, 28, 172); m["g"] = 1; m["s"] = 13 * 11 + 1
    tr = small(("mine/gold", 48), ("mine/lantern", 40), ("items/it-coins", 54), ("season/larva", 58), ("mine/gold", 48), ("items/it-coins", 54), ("mine/lantern", 40), ("mine/gold", 48), ("items/it-coins", 54), ("season/larva", 58))
    return build("mine", m, 58, .74, lambda R, i: go if i % 29 == 13 else R.choice(al), 24, 36, g, tr)


# ───────── 🏰 구름 성 ─────────
def castle():
    p = art("lab/ice-4"); p = p.crop(p.getchannel("A").getbbox()); p = p.crop((0, p.height - p.width, p.width, p.height))  # 뭉게뭉게한 아래쪽만
    o = Image.new("L", (p.width * 2, p.height * 2), 0); ImageDraw.Draw(o).ellipse((4, 4, o.width - 4, o.height - 4), fill=255); p.putalpha(ImageChops.multiply(p.getchannel("A"), o.resize(p.size, Image.LANCZOS)))
    al = flip([fit(p, 40), fit(tint(p, (255, 206, 232), .35), 40), fit(p, 42), fit(tint(p, (205, 216, 255), .4), 40)])
    # 양쪽 탑 · 가운데 높은 탑
    top = [2, 2, 2, 4, 3, 0, 3, 4, 2, 2, 2]; top[4] = top[6] = 0
    m = cut(grid(11, 14, 104, 28, 186), lambda n: n // 11 >= top[n % 11], 13 * 11 + 5, 5)
    g = scene("final/fi-gate", "star/sk-space", (200, 60, 700, 420), (92, 96, 184), .7, (("final/firework", 210, 160, 190), ("final/firework", 210, 1040, 190), ("rainbow/cloud", 200, 130, 1720), ("star/star", 125, 350, 1715), ("star/star-sleepy", 105, 850, 1715), ("rainbow/cloud", 200, 1070, 1720)))
    tr = small(("observ/onestar", 50), ("items/it-crown", 54), ("castle/key-star", 50), ("star/moon-new", 42), ("observ/onestar", 50), ("items/it-pl-heart", 50), ("items/it-crown", 54), ("castle/key-star", 50), ("star/moon-new", 42), ("observ/onestar", 50))
    return build("castle", m, 54, .74, lambda R, i: R.choice(al), 21, 38, g, tr)


# 고르는 화면에 나오는 차례와 같아요
MAZES = dict(garden=garden, town=town, coral=coral, ice=ice, candy=candy, lava=lava, space=space, cave=cave, mine=mine, castle=castle)
def run(k): return k, MAZES[k]()


if __name__ == "__main__":
    from multiprocessing import Pool
    with Pool(4) as pool: d = dict(pool.map(run, MAZES, 1))
    with open("src/data/mazes.ts", "w") as f:
        f.write("/** 미로 벽 · 길(1200×1800 좌표) — scripts/art/maze.py 가 만들어요. 손으로 고치지 않아요\n * wall 벽 굵기 · cell 칸 크기 · s 출발 · g 도착 · walls 꺾은선 벽들 · path 정답 길 · poly 미로 둘레 */\n")
        f.write("export interface MazeGeo { wall: number; cell: number; s: number[]; g: number[]; walls: number[][]; path: number[]; poly: number[] }\n")
        f.write("export const MAZE_GEO: Record<string, MazeGeo> = {\n" + ",\n".join(f'  {k}: {json.dumps(v, separators=(",", ":"))}' for k, v in d.items()) + "\n};\n")
