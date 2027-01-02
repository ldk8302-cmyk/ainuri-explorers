"""숨은 그림 찾기: 장면 그림의 색 · 밝기 · 붓 자국에 맞춰 물건을 '그려 넣어' 정말로 숨겨요(그냥 얹은 스티커가 아니에요).
  python3 scripts/art/hide_make.py [장면 …] [--sheet 폴더]   # 필요: pip install opencv-python-headless numpy pillow
→ public/art/hide/hd-<장면>.webp (숨긴 물건만 있는 투명 그림) + src/data/hideaway.ts (자리)
앱은 장면 위에 그때그때 고른 물건만 겹쳐 보여 줘요 → 같은 장면도 할 때마다 달라요.
두드러짐(물건과 둘레의 색 차이)을 재서 늘 LO~HI 안에 둬요: 너무 튀지도, 안 보이지도 않게.
장면을 더할 때: hide_scenes.py 에 한 줄 → --sheet 로 번호 그림을 보고 어색한 자리(얼굴 위 등)를 drop 에 적어요.
"""
import json, os, random, sys, zlib
import cv2, numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hide_scenes import OBJ, SCENES
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
ART, OUT, N = ROOT + "/public/art/", ROOT + "/public/art/hide/", 768
LO, HI, GAP = 9.0, 19.0, 104

def sprite(c):
    o = np.array(Image.open(f"{ART}emoji/{c}.webp").convert("RGBA")); ys, xs = np.where(o[..., 3] > 40)
    return cv2.cvtColor(o[ys.min():ys.max()+1, xs.min():xs.max()+1], cv2.COLOR_RGBA2BGRA)
lab = lambda a: cv2.cvtColor(np.clip(a/255, 0, 1).astype(np.float32), cv2.COLOR_BGR2Lab)
def pieces(c, d, rot):
    o = sprite(c); h, w = o.shape[:2]; s = d/max(h, w); s *= min(1.25, max(1, (max(h, w)/min(h, w))**.35))   # 길쭉한 물건은 조금 길게
    o = cv2.resize(o, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); q = int(d*.35); o = cv2.copyMakeBorder(o, q, q, q, q, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0)).astype(np.float32)
    h, w = o.shape[:2]; o[..., :3] *= o[..., 3:]/255; o = cv2.warpAffine(o, cv2.getRotationMatrix2D((w/2, h/2), rot, 1), (w, h)); a = o[..., 3:]/255
    return lab(o[..., :3]/np.maximum(a, .02)), a[..., 0]
def blend(B, lo, a, d, own):
    """own: 물건이 제 빛깔을 얼마나 지니는지(0~1)"""
    lb = lab(B); m = a > .5; mo = lo[m].mean(0); mb = (lb*cv2.GaussianBlur(a, (0, 0), d*.16)[..., None]).sum((0, 1))/cv2.GaussianBlur(a, (0, 0), d*.16).sum(); sb = lb[..., 0].std()
    L = np.clip((lo[..., 0]-mo[0])*min(.72, .36+sb/45), -24, 15)+mb[0]+(mo[0]-mb[0])*own*.6; ab = (lo[..., 1:]-mo[1:])*(.16+own*.3)+mb[1:]*1.06+(mo[1:]-mb[1:])*own*.45
    r = np.dstack([L, ab]); r[..., 0] += (lb[..., 0]-cv2.GaussianBlur(lb[..., 0], (0, 0), 1.6))*.5   # 종이 · 색연필 결
    dif = float(np.linalg.norm(r[m].mean(0)-mb)+r[..., 0][m].std()*.35)
    sh = np.roll(cv2.GaussianBlur(a, (0, 0), d*.045), int(d*.05), 0); base = lb.copy(); base[..., 0] *= 1-.26*sh*(1-a)
    k = cv2.GaussianBlur(a, (0, 0), .6)[..., None]; out = cv2.cvtColor((base*(1-k)+r*k).astype(np.float32), cv2.COLOR_Lab2BGR)*255
    return np.clip(out, 0, 255), np.clip(np.maximum(a, sh*1.5), 0, 1), dif
def make(key, sheet=None):
    sc = SCENES[key]; R = random.Random(zlib.crc32(key.encode())+sc.get("seed", 0)); src = Image.open(ART+sc["src"]).convert("RGB")
    if src.size[0] != src.size[1]: raise SystemExit(key+": 정사각형 그림만")
    im = cv2.cvtColor(np.array(src.resize((N, N), Image.LANCZOS)), cv2.COLOR_RGB2BGR).astype(np.float32); lb = lab(im); L = lb[..., 0]
    g = cv2.GaussianBlur(np.abs(L-cv2.GaussianBlur(L, (0, 0), 4)), (0, 0), 20); mean = cv2.GaussianBlur(lb, (0, 0), 20)
    out = np.zeros((N, N, 4), np.float32); spots = []; pool = [k for k in OBJ if OBJ[k][0] not in sc.get("no", [])]; R.shuffle(pool); left = pool[:54]; cand = []
    for y in range(50, N-49, 12):
        for x in range(50, N-49, 12):
            if not any(x0 <= x*100/N <= x1 and y0 <= y*100/N <= y1 for x0, y0, x1, y1 in sc.get("skip", [])): cand.append((g[y, x]*(.7+R.random()*.6), x, y))
    for sco, x, y in sorted(cand, reverse=True):
        if len(spots) >= 24: break
        if g[y, x] < 2.4: continue   # 하늘 · 흰 벽처럼 매끈한 곳에는 숨길 수 없어요
        if any((x-p[1])**2+(y-p[2])**2 < GAP**2 for p in spots): continue
        if not left: break
        c = min(left, key=lambda k: np.linalg.norm((np.array(OBJ[k][1])-mean[y, x])*[.5, 1, 1])+R.random()*34); left.remove(c)
        d = R.uniform(56, 72); rot = R.uniform(-32, 32); lo, a = pieces(c, d, rot); h, w = a.shape; x0, y0 = x-w//2, y-h//2
        if x0 < 0 or y0 < 0 or x0+w > N or y0+h > N: continue
        B = im[y0:y0+h, x0:x0+w]; goal = R.uniform(12, 16); best = None
        for own in np.linspace(0, .9, 13):
            r = blend(B, lo, a, d, own)
            if best is None or abs(r[2]-goal) < abs(best[2]-goal): best = r
        px, al, dif = best
        if not LO <= dif <= HI: continue
        out[y0:y0+h, x0:x0+w, :3] = np.where(al[..., None] > out[y0:y0+h, x0:x0+w, 3:], px, out[y0:y0+h, x0:x0+w, :3]); out[y0:y0+h, x0:x0+w, 3] = np.maximum(out[y0:y0+h, x0:x0+w, 3], al)
        spots.append((c, x, y, round(d*.62), dif))
    full = out.copy(); keep = [(i, s) for i, s in enumerate(spots) if i not in sc.get("drop", [])]
    for i, (c, x, y, r, _) in enumerate(spots):
        if i in sc.get("drop", []): cv2.circle(out, (x, y), int(r*1.25), (0, 0, 0, 0), -1)
    os.makedirs(OUT, exist_ok=True); o = np.clip(out*[1, 1, 1, 255], 0, 255).astype(np.uint8)
    Image.fromarray(cv2.cvtColor(o, cv2.COLOR_BGRA2RGBA)).save(f"{OUT}hd-{key}.webp", quality=84, alpha_quality=90, method=6)
    if sheet:
        os.makedirs(sheet, exist_ok=True); v = (im*(1-out[..., 3:])+out[..., :3]*out[..., 3:]).astype(np.uint8)
        cv2.imwrite(f"{sheet}/{key}-plain.png", v)
        for i, (c, x, y, r, dif) in keep:
            cv2.circle(v, (x, y), r, (255, 255, 255), 1, cv2.LINE_AA)
            for col, t in ((0, 0, 0), 4), ((255, 255, 255), 1): cv2.putText(v, f"{i}", (x-r, y-r+8), 0, .55, col, t, cv2.LINE_AA)
        cv2.imwrite(f"{sheet}/{key}.png", v)
    return [[OBJ[c][0], c, round(x*100/N, 1), round(y*100/N, 1), round(r*100/N, 1)] for _, (c, x, y, r, _) in keep], [s[4] for _, s in keep]
if __name__ == "__main__":
    from multiprocessing import Pool
    av = sys.argv[1:]; sheet = av.pop(av.index("--sheet")+1) if "--sheet" in av else None; want = [a for a in av if a != "--sheet"] or list(SCENES)
    J = ROOT+"/scripts/art/hide_spots.json"; D = json.load(open(J)) if os.path.exists(J) else {}
    with Pool(3) as P: res = P.starmap(make, [(k, sheet) for k in want])
    for k, (l, dif) in zip(want, res): D[k] = l; print(f"{k}: {len(l)}개 · 두드러짐 {min(dif):.0f}~{max(dif):.0f}")
    D = {k: D[k] for k in SCENES if k in D}; json.dump(D, open(J, "w"), ensure_ascii=False, separators=(",", ":"))
    with open(ROOT+"/src/data/hideaway.ts", "w") as f:
        f.write("/** 숨은 그림 자리(scripts/art/hide_make.py가 만들어요 — 직접 고치지 마세요). [이름, 물건 그림, x, y, 반지름] 모두 % */\nexport type Hideaway = [string, string, number, number, number];\n")
        f.write("/** [장면 이름, 장면 그림, 반 전용 책이면 1, 자리들] */\nexport const HIDEAWAY: Record<string, [string, string, number, Hideaway[]]> = {\n")
        f.write(",\n".join(f'  {json.dumps(k)}: [{json.dumps(SCENES[k]["name"], ensure_ascii=False)}, {json.dumps("art/"+SCENES[k]["src"])}, {SCENES[k].get("cls", 0)}, {json.dumps(v, ensure_ascii=False)}]' for k, v in D.items())+"\n};\n")
