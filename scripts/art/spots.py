"""다른 그림 찾기: 놀이방 장면(sc-pz-*)을 직접 고쳐 '다른 곳'을 만들어요(스티커를 얹지 않아요).
  python3 scripts/art/spots.py [장면 …]      # 필요: pip install opencv-python-headless numpy pillow
→ public/art/spot/sp-<장면>.webp (다른 곳을 모두 고친 그림) + src/data/spots.ts (자리)
앱은 원래 그림 위에 다른 곳을 5~6군데만 골라 동그랗게 겹쳐 보여 줘요 → 할 때마다 달라요.
자리는 모두 % (0~100). hue: 물건 색 바꾸기(각도, 채도) · gone: 옆 배경(sx,sy)을 덮어 지우기.
"""
import os, sys
import cv2, numpy as np
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
SRC = ROOT + "/public/art/scenes/sc-pz-%s.webp"
OUT = ROOT + "/public/art/spot"
H, X = "hue", "gone"
# (무엇, 하는 일, x, y, 반지름x, 반지름y, 값…)
S = {
 "bakery": [("오븐 장갑", H, 47.5, 83, 5.5, 7.5, 200), ("실뭉치", H, 47.5, 95.2, 3.6, 3.4, 170, 1, 120), ("우유병", H, 21.2, 14, 2.4, 4.6, 200, 2.5), ("리본", H, 41.2, 36, 4, 2.6, 210),
            ("파란 통", H, 53.6, 9, 3, 3.6, 150, 1.6), ("앞치마", H, 15.8, 80, 2.6, 3, 280), ("고양이", H, 31.3, 88, 8.4, 6.4, 180, .55)],
 "balloon": [("빨간 풍선", H, 90.2, 19.2, 6.4, 6.6, 210), ("갈매기", X, 49.4, 21.6, 6.4, 4.2, 48.6, 14.6), ("작은 새", X, 64.1, 42, 4.4, 3, 63.5, 48), ("돛단배", X, 63.8, 73.4, 3.4, 4.6, 58.6, 75.6),
             ("초록 풍선", H, 13.5, 49, 5, 5.6, 190), ("노란 풍선", H, 51.2, 35.5, 9, 9.5, 280)],
 "bee": [("나비", X, 17.8, 4.5, 3.4, 3.4, 10.5, 4.6), ("분홍 꽃", H, 15.4, 28, 5.4, 5.6, 250), ("작은 꽃", H, 33.6, 49, 4, 3.8, 280),
         ("산딸기", H, 18.2, 94, 4.2, 4.4, 250), ("보라 꽃", H, 87.5, 71.5, 8, 7.4, 130), ("꿀벌 깃발", H, 65, 16.4, 4, 3.4, 200), ("흰나비", H, 80.5, 65.4, 4.4, 4, 210, 1.5)],
 "concert": [("음표 하나", X, 45.7, 12, 2.4, 2.8, 41.5, 12.8), ("음표 둘", X, 53.7, 31.6, 2.2, 2.6, 50.4, 28.8), ("북", H, 78.6, 75.4, 5.8, 5.4, 110), ("빨간 버섯", H, 67.6, 89.5, 3.4, 2.8, 220), ("화분", H, 4.6, 82.6, 3.8, 3.6, 190), ("열매", H, 96, 15, 3.4, 3.4, 240)],
 "dino": [("갈매기", X, 56.2, 12, 3.4, 2, 50.5, 12), ("작은 갈매기", X, 41.8, 25.6, 3.8, 2.4, 41.5, 20), ("나비", X, 29.7, 22.8, 1.9, 1.9, 38.7, 14), ("게", H, 6.6, 76, 5.4, 4, 220, 1, 120),
          ("보라 공룡", H, 54, 47, 6, 8.5, 250), ("큰 꽃", H, 4.2, 53.8, 5, 5, 50), ("노란 공룡", H, 36.5, 67, 9, 9, 290, 1, 80), ("꽃잎", X, 49, 95.8, 4.4, 2.8, 40.5, 95.8)],
 "frog": [("잠자리", X, 74.4, 27, 4.4, 3.4, 65.6, 25.4), ("달팽이 집", H, 90.3, 35.2, 7, 6.4, 230), ("아기 오리", H, 84, 63, 5.6, 5, 290), ("오른쪽 연꽃", H, 87.5, 75, 10, 7.6, 50),
          ("붓꽃", H, 96, 53, 4, 4.4, 60, 1.5), ("꽃봉오리", H, 28.7, 85, 3, 4, 260), ("왼쪽 연꽃", H, 13, 70, 11, 8, 280), ("큰 오리", H, 67.4, 57.2, 9, 8, 320, 1.1)],
 "penguin": [("빨간 모자", H, 37.6, 47.6, 6.4, 5, 150), ("파란 새", X, 80.8, 21.6, 4.6, 4.4, 73, 23.4), ("위쪽 새", X, 89.8, 17, 4.6, 4, 81, 13.6), ("물범", X, 80, 83, 6.4, 4.2, 70.5, 88),
             ("눈사람 목도리", H, 88.4, 46, 5.2, 5, 220), ("달", X, 72.6, 8.6, 6, 6.4, 85.6, 9.6)],
 "picnic": [("주황 나비", X, 30.6, 19.3, 3.6, 3.4, 39, 24), ("보라 나비", X, 74.7, 16.7, 4.6, 4.4, 84.5, 14.5), ("포도", H, 28.6, 76.4, 4.6, 3, 190), ("분홍 꽃", H, 5, 92, 5.4, 5, 230), ("주스", H, 60.7, 76, 2, 3.2, 60), ("노란 접시", H, 46.6, 81.4, 6, 3.6, 270), ("노란 꽃", H, 95.8, 78.4, 3, 2.8, 270)],
 "pirate": [("깃발", H, 38.5, 6.4, 8, 5.4, 210), ("갈매기", X, 55.9, 17, 9, 5, 54, 10), ("물고기", X, 24.4, 85, 3.6, 4.4, 33, 83.5),
            ("불가사리", H, 70.6, 94, 4.4, 4, 240), ("공", H, 16.4, 94, 4, 3.6, 130), ("보라 스카프", H, 80.5, 73, 7.4, 3.4, 150)],
 "starcamp": [("큰 별", X, 49.7, 8, 2.6, 2.6, 53.6, 12.4), ("침낭", H, 8, 55.8, 6.6, 3.2, 220), ("보라 옷", H, 68.5, 73.5, 10, 7.6, 140), ("배낭", H, 9.6, 64, 7.4, 7.4, 290, 1.5),
              ("큰 돌", H, 71.5, 96, 5, 3.2, 200, 1.4), ("컵 하트", H, 25.6, 82.8, 2, 2, 210), ("보름달", H, 71.3, 11.2, 5.6, 5.6, 170)],
 "train": [("갈매기", X, 59, 4.6, 3.8, 3, 45, 5), ("파란 나비", X, 97, 65.4, 3, 3, 89.5, 66.6), ("리본", H, 49, 47.6, 3.2, 2, 100), ("노란 목도리", H, 40, 57.6, 5.6, 3.2, 170), ("기차 앞", H, 27, 65, 7, 5, 210), ("주황 나비", H, 17.6, 84.8, 3.2, 3, 200, 1.4)],
 "whale": [("큰 물고기", H, 35.2, 16.6, 7, 5.2, 110), ("보라 물고기", X, 57.2, 15.6, 4, 3, 64.5, 16.4), ("노란 물고기", H, 79.4, 18.4, 4.8, 4, 160), ("분홍 물고기", H, 77, 34.6, 6.4, 5, 60), ("하트 산호", H, 8.6, 59, 4.8, 4.2, 230),
           ("파란 물고기", H, 42.8, 57.6, 5, 3.6, 130, 1.5), ("불가사리", H, 66.6, 93, 6.6, 5, 250), ("아래 물고기", H, 59.4, 77.4, 5.2, 3.4, 110)],
}
def ell(n, x, y, rx, ry, soft):
    m = np.zeros((n, n), np.uint8); cv2.ellipse(m, (int(x*n/100), int(y*n/100)), (int(rx*n/100), int(ry*n/100)), 0, 0, 360, 255, -1)
    return cv2.GaussianBlur(m, (0, 0), soft).astype(np.float32)/255 if soft else m
def hue(im, x, y, rx, ry, deg, sat=1.0, wide=52):
    n = im.shape[0]; x0, y0 = max(0, int((x-rx*1.6)*n/100)), max(0, int((y-ry*1.6)*n/100)); x1, y1 = min(n, int((x+rx*1.6)*n/100)), min(n, int((y+ry*1.6)*n/100))
    out = im.copy(); cut = lambda m: m[y0:y1, x0:x1]; c = cut(im).copy(); gc = np.full(c.shape[:2], cv2.GC_BGD, np.uint8)
    gc[cut(ell(n, x, y, rx, ry, 0)) > 0] = cv2.GC_PR_FGD; gc[cut(ell(n, x, y, rx*.45, ry*.45, 0)) > 0] = cv2.GC_FGD
    cv2.setRNGSeed(7); cv2.grabCut(c, gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    m = np.isin(gc, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8)*255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    m = cv2.GaussianBlur(m, (0, 0), 1.3).astype(np.float32)/255
    # 밝기(L)는 그대로 두고 색(a·b)만 돌려요 → 붓 자국과 그늘이 그대로 남아요
    lab = cv2.cvtColor(c.astype(np.float32)/255, cv2.COLOR_BGR2Lab); a, b = lab[..., 1].copy(), lab[..., 2].copy(); t = np.deg2rad(deg)
    # 가운데와 비슷한 빛깔만(얼굴 · 벽 · 하얀 곳은 그대로)
    core = cut(ell(n, x, y, rx*.4, ry*.4, 0)) > 0; ca, cb = np.median(a[core]), np.median(b[core]); sm = lambda v: cv2.GaussianBlur(v, (0, 0), 1.5)
    dif = np.abs(np.angle(np.exp(1j*(np.arctan2(sm(b), sm(a))-np.arctan2(cb, ca)))))
    w = np.clip((np.hypot(a, b)-3)/7, 0, 1)*sm(np.clip((np.deg2rad(wide)-dif)/np.deg2rad(16), 0, 1).astype(np.float32))*m
    na, nb = (a*np.cos(t)-b*np.sin(t))*sat, (a*np.sin(t)+b*np.cos(t))*sat
    cool = np.where(nb < 0, .8, 1.); lab[..., 1] = a*(1-w)+na*cool*w; lab[..., 2] = b*(1-w)+nb*cool*w   # 파랑은 형광빛이 나지 않게 살짝 낮춰요
    out[y0:y1, x0:x1] = np.clip(cv2.cvtColor(lab, cv2.COLOR_Lab2BGR)*255, 0, 255).astype(np.uint8)
    return out
def gone(im, x, y, rx, ry, sx, sy):
    n = im.shape[0]; w, h = int(rx*n/100)+3, int(ry*n/100)+3; p = lambda v: int(round(v*n/100))
    pad = 60; big = cv2.copyMakeBorder(im, pad, pad, pad, pad, cv2.BORDER_REFLECT)
    cx, cy, qx, qy = p(x)+pad, p(y)+pad, p(sx)+pad, p(sy)+pad
    src = big[qy-h:qy+h+1, qx-w:qx+w+1]; m = np.zeros(src.shape[:2], np.uint8); cv2.ellipse(m, (w, h), (w-2, h-2), 0, 0, 360, 255, -1)
    return cv2.seamlessClone(src, big, m, (cx, cy), cv2.NORMAL_CLONE)[pad:-pad, pad:-pad]
if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True); want = sys.argv[1:] or list(S)
    for k in want:
        im = cv2.cvtColor(np.array(Image.open(SRC % k).convert("RGB")), cv2.COLOR_RGB2BGR); o = im.copy()
        for nm, op, x, y, rx, ry, *v in S[k]:
            o = (hue if op == H else gone)(o, x, y, rx, ry, *v)
        Image.fromarray(cv2.cvtColor(o, cv2.COLOR_BGR2RGB)).save(f"{OUT}/sp-{k}.webp", quality=86, method=6)
    with open(ROOT + "/src/data/spots.ts", "w") as f:
        f.write("/** 다른 그림 찾기 자리(scripts/art/spots.py가 만들어요 — 직접 고치지 마세요). [이름, x, y, 반지름x, 반지름y] 모두 % */\n")
        f.write("export type SpotPos = [string, number, number, number, number];\nexport const SPOTS: Record<string, SpotPos[]> = {\n")
        f.write(",\n".join(f'  {k}: [{", ".join(chr(91)+chr(34)+d[0]+chr(34)+", "+", ".join(f"{q:g}" for q in d[2:6])+chr(93) for d in v)}]' for k, v in S.items()) + "\n};\n")
