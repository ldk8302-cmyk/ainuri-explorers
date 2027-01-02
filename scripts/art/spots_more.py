"""다른 그림 찾기 장면 더하기(그림책 장면 · 숨은그림 장면). spots.py 의 색 바꾸기를 그대로 쓰고, 어울리는 것을 그려 넣기(A)를 더해요.
  python3 scripts/art/spots_more.py [장면 …] [--sheet 폴더]    # 바꾼 곳만 담은 투명 그림 → public/art/spot/sp-<장면>.webp + src/data/spotsMore.ts
H: (이름, 'H', x, y, 반지름x, 반지름y, 색 돌리는 각도[, 채도, 빛깔 폭]) · A: (이름, 'A', 그림, x, y, 크기, 돌리기[, 뒤집기]) — 모두 %
바뀐 것이 눈에 보이는지(색 차이 MIN 넘게) 재서, 너무 약한 것은 빼요."""
import json, os, sys
import cv2, numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hide_make import ART, ROOT, lab, pieces
from hide_scenes import SCENES
from spots import hue
N, MIN = 768, 7.0
AN = {"나비": "1f98b", "꿀벌": "1f41d", "무당벌레": "1f41e", "달팽이": "1f40c", "버섯": "1f344", "개구리": "1f438", "병아리": "1f425", "다람쥐": "1f43f", "부엉이": "1f989", "오리": "1f986", "연": "1fa81", "시계": "23f0", "책": "1f4d6", "곰 인형": "1f9f8", "물고기": "1f420", "거북이": "1f422", "눈사람": "26c4", "바구니": "1f9fa", "달님": "1f319", "양초": "1f56f", "박쥐": "1f987", "사과": "1f34e", "공": "1f3d0", "문어": "1f419", "애벌레": "1f41b"}
def H(n, *v): return (n, "H", *v)
def C(n, *v): return (n, "C", *v)
def A(n, x, y, d=9, rot=0, flip=0): return (n, "A", AN[n], x, y, d, rot, flip)
S = {
 "gyeonu07": [H("왼쪽 꽃", 11.5, 71, 7, 5, 230), H("가운데 꽃", 35.4, 82.4, 6.5, 4.5, 200), H("벚꽃", 76, 8, 7, 6, 70), A("달팽이", 84, 46, 9), A("병아리", 78, 86, 9), A("나비", 46, 20, 8, 15), A("연", 30, 7, 9, 10), A("버섯", 7, 82, 8)],
 "magpie18": [A("병아리", 76, 84, 8), A("다람쥐", 12, 72, 11), A("나비", 58, 47, 8, -12), A("개구리", 58, 89, 9), A("버섯", 7, 87, 8), A("달팽이", 88, 88, 9), A("꿀벌", 43, 27, 8, 8), A("부엉이", 10, 30, 10)],
 "magpie03": [H("왼쪽 꽃", 11, 87, 9, 8, 240), H("오른쪽 꽃", 81, 91, 8, 5, 60), H("나비", 91, 83, 3, 2.6, 200), A("버섯", 55, 92, 8), A("무당벌레", 41, 14, 8, -20), A("연", 84, 27, 11, 12), A("달팽이", 69, 71, 9), A("다람쥐", 20, 76, 9)],
 "patjuk01": [C("파란 치마", 25.7, 68, 6, 9, 110), H("아래 꽃", 6, 56, 7, 8, 240), H("위 꽃", 11, 35, 6, 5, 60), A("병아리", 90, 91, 9), A("달팽이", 62, 94, 8), A("나비", 49, 17, 9, 10), A("개구리", 76, 92, 8), A("다람쥐", 8, 88, 9), A("부엉이", 6, 21, 8)],
 "patjuk04": [C("파란 치마", 30, 76, 9, 8, 120), C("노란 저고리", 38, 53, 7, 6, 200), H("고추 바구니", 6, 63.5, 5, 2.6, 110), H("빨간 단풍", 44.6, 5.6, 4, 4, 60), A("병아리", 82, 93, 9), A("다람쥐", 90, 62, 10), A("나비", 73, 30, 8, -10), A("달팽이", 14, 92, 8), A("바구니", 88, 81, 9)],
 "peterpan08": [C("빨간 모자", 21, 27.5, 9.5, 6.4, 130), C("파란 모자", 42.6, 28.4, 9, 6.4, 150), A("나비", 57, 20, 9, 12), A("달팽이", 55, 89, 9), A("버섯", 92, 92, 9), A("다람쥐", 4.8, 60, 9), A("무당벌레", 7, 13, 7, 30), A("개구리", 24, 92, 8), A("부엉이", 92, 20, 8)],
 "rapunzel01": [C("분홍 치마", 29, 70, 10, 12, 240), C("파란 수건", 54, 86.5, 4, 4, 130), A("나비", 70, 14, 8, 10), A("병아리", 88, 88, 9), A("개구리", 62, 57, 8), A("시계", 8.5, 40, 8), A("달팽이", 91, 56, 8), A("꿀벌", 84, 24, 7), A("다람쥐", 69, 76, 8)],
 "rapunzel04": [A("양초", 24, 21, 6), A("공", 92, 92, 9), A("부엉이", 91, 38, 8), C("분홍 치마", 35, 70, 9, 12, 240), C("아기 이불", 29.5, 51, 4, 6, 190, 1.4), A("시계", 33, 9, 10), A("나비", 92, 24, 9, -10), A("곰 인형", 61, 90, 9), A("책", 56, 70, 7)],
 "rapunzel08": [C("노란 옷", 50, 47, 6, 8, 200), A("다람쥐", 9, 51, 11), A("부엉이", 24, 9, 10), A("버섯", 79, 89, 9), A("나비", 74, 17, 8, 12), A("달팽이", 72, 46, 9), A("개구리", 92, 78, 9)],
 "rapunzel11": [A("달팽이", 24, 92, 8), C("노란 옷", 30, 62, 5, 6, 200), C("초록 치마", 71, 80, 7, 6, 190), C("빨간 천막", 75.7, 27.7, 6, 3, 200), A("시계", 8, 8, 9), A("책", 47, 91, 10, -8), A("공", 92, 92, 9), A("양초", 92, 42, 7)],
 "rapunzel16": [C("파란 망토", 63.5, 57, 6, 8, 130), C("노란 옷", 46, 43, 6, 7, 200), H("바위 단풍잎", 21, 85, 3.4, 2.8, 70), A("다람쥐", 84, 52, 11), A("개구리", 90, 78, 9), A("버섯", 8, 62, 9), A("달팽이", 68, 74, 8), A("부엉이", 88, 13, 10), A("오리", 62, 92, 9)],
 "rapunzel18": [C("분홍 치마", 30, 71, 6, 9, 240), C("초록 치마", 49, 75, 5, 6, 200), C("할머니 치마", 86.5, 67, 7, 10, 130), C("화분", 16, 65, 4, 3.6, 190), A("나비", 62, 33, 8, 12), A("병아리", 65, 84, 9), A("달팽이", 52, 93, 9), A("다람쥐", 62, 8, 9), A("개구리", 9, 91, 8), A("꿀벌", 90, 24, 7), A("버섯", 31, 92, 8)],
 "snowqueen01": [A("개구리", 62, 93, 8), C("주황 치마", 34, 68, 8, 9, 120), H("빨간 장미", 77, 65, 7, 6.4, 50), A("나비", 88, 37, 8, 10), A("달팽이", 40, 93, 8), A("병아리", 84, 91, 9), A("무당벌레", 14, 62, 7), A("꿀벌", 55, 20, 8)],
 "snowqueen02": [A("사과", 51, 94, 6), A("책", 87, 93, 9), C("초록 스웨터", 88, 70, 6, 6, 190), C("빨간 방석", 74, 47, 5, 4, 140), C("주황 옷", 60, 69, 6, 6, 110), A("곰 인형", 8, 91, 10), A("달님", 80, 10, 8), A("양초", 71, 32, 7), A("시계", 17, 10.5, 8)],
 "snowqueen07": [C("주황 치마", 67.6, 70, 6, 9, 120), C("파란 치마", 28, 67, 5, 10, 130), H("모자 장미", 29.7, 27, 3, 3, 210), C("파란 덧문", 6, 22, 4, 5, 140), H("분홍 꽃", 93.5, 64, 5, 6, 230), A("나비", 70, 19, 8, -12), A("오리", 77, 38, 8), A("달팽이", 46, 94, 8), A("병아리", 55, 85, 8)],
 "snowqueen09": [A("개구리", 30, 93, 8), A("꿀벌", 84, 26, 7), C("주황 치마", 44, 62, 9, 8, 120), A("다람쥐", 89, 46, 11), A("버섯", 84, 89, 9), A("부엉이", 9, 12, 10), A("나비", 68, 31, 8, 12), A("달팽이", 62, 92, 9), A("무당벌레", 13, 50, 7)],
 "snowqueen12": [A("책", 60, 94, 8), A("곰 인형", 12, 47, 8), A("양초", 45, 9, 7), C("초록 외투", 36.5, 73, 6.5, 10, 190), C("빨간 천", 11, 59, 7, 6, 140), A("부엉이", 88, 9, 10), A("양초", 87, 43, 8), A("사과", 16, 94, 7), A("바구니", 90, 90, 10)],
 "snowqueen18": [A("꿀벌", 42, 42, 7), C("보라 치마", 77, 70, 7, 8, 130), A("나비", 44, 20, 8, 12), A("병아리", 62, 93, 9), A("다람쥐", 5, 62, 9), A("버섯", 7, 92, 8), A("달팽이", 84, 92, 8)],
 "toots09": [A("부엉이", 9, 20, 8), A("개구리", 5, 90, 8), C("파란 저고리", 19, 30, 4.5, 5, 130), C("보라 저고리", 57.5, 61.5, 4, 5, 130), C("빨간 치마", 93, 81, 5, 5, 210), A("병아리", 38, 93, 9), A("나비", 74, 9, 8, 10), A("연", 89, 14, 11, 12), A("다람쥐", 71, 87, 8)],
 "toots14": [A("부엉이", 20, 25, 9), A("꿀벌", 70, 47, 6), C("파란 치마", 46.6, 62, 4, 6, 130), C("주황 옷", 53.4, 65, 3.6, 5, 120), H("배추", 76, 71, 6, 3, 200), A("오리", 84, 89, 10), A("물고기", 40, 91, 9), A("연", 88, 10, 11, 14), A("개구리", 8, 92, 8), A("나비", 88, 48, 7, 10)],
 "toots16": [A("바구니", 30, 94, 8), A("달팽이", 62, 95, 7), A("부엉이", 30, 16, 9), C("빨간 치마", 53.4, 76, 8, 11, 210), C("주황 옷", 76, 74, 4, 6, 120), A("병아리", 88, 94, 8), A("나비", 77, 13, 8, 12), A("연", 92, 7, 9, 10), A("다람쥐", 5, 95, 8)],
 "jungle02": [C("노란 옷", 7, 60, 4, 5, 130), C("파란 옷", 23, 60, 4, 5, 130), C("빨간 옷", 64, 58, 4, 5, 130), C("초록 가방", 97, 62, 3, 6, 180), A("나비", 44, 24, 8, 12), A("개구리", 70, 85, 9), A("달팽이", 22, 90, 9), A("부엉이", 84, 9, 9)],
 "jungle12": [A("개구리", 30, 93, 8), A("부엉이", 10, 28, 9), C("노란 옷", 7, 71, 4.5, 6, 130), C("빨간 옷", 69, 65, 4, 5, 130), A("나비", 88, 9, 8, 10), A("달팽이", 14, 93, 8), A("무당벌레", 30, 12, 7), A("버섯", 88, 93, 9)],
 "dino00": [C("빨간 옷", 79.7, 46.5, 4.4, 3.6, 130), C("초록 옷", 88, 73, 5, 4, 190), C("주황 옷", 15, 74, 4.6, 3.6, 130), C("반바지", 54, 78, 6, 4, 190, 2), A("나비", 34, 12, 8, 10), A("달팽이", 92, 92, 9), A("무당벌레", 92, 12, 7), A("개구리", 27, 93, 9), A("버섯", 72, 90, 8)],
 "ocean12": [H("부채 산호", 61.5, 73, 13, 11, 90), C("분홍 잠수복", 80, 53, 5, 6, 130), H("노란 호흡기", 28.6, 32, 2.6, 2.6, 200), H("주황 산호", 92, 92, 7, 6, 200), A("물고기", 60, 11, 10), A("거북이", 88, 12, 11), A("문어", 8, 88, 9), A("물고기", 44, 92, 7, 0, 1)],
 "santa02": [A("책", 26, 93, 9), A("공", 88, 93, 8), C("노란 옷", 9.5, 61.5, 5, 7, 130), C("파란 옷", 38.5, 56, 5.5, 5, 130), C("빨간 옷", 54, 38, 8, 6, 130), C("보라 옷", 92, 66, 5, 7, 130), H("빨간 방울", 18.6, 5.2, 2.2, 2.2, 200), A("시계", 53, 8, 9), A("곰 인형", 8, 91, 9)],
 "santa14": [C("노란 옷", 10.5, 69, 5, 5, 130), C("파란 옷", 32, 58, 4, 4, 130), C("빨간 썰매", 50, 43, 8, 6, 220), C("보라 옷", 93, 64, 4, 5, 130), H("큰 별", 32, 11, 2.8, 2.8, 210), H("화환 리본", 25, 15.5, 2, 2, 210), A("눈사람", 7, 92, 10), A("부엉이", 86, 11, 9), A("공", 62, 93, 8)],
}
# 숨은그림 장면: 그 그림에 원래 있는 것들(hides.json)의 색을 바꿔요
TURN = [130, 200, 240, 160, 110, 220]
for k, v in json.load(open(ROOT+"/scripts/art/hides.json")).items():
    S[k] = [H(d[0], d[1], d[2], round(d[3]*.82, 1), round(d[3]*.82, 1), TURN[i % 6]) for i, d in enumerate(v) if len(d) == 4]
# 크게 보니 반만 물들거나 얼룩진 것(옷 · 물건)은 이름으로 빼요
BAD = {"patjuk01": ["파란 치마", "위 꽃"], "patjuk04": ["파란 치마", "노란 저고리"], "rapunzel01": ["분홍 치마"], "peterpan08": ["빨간 모자", "파란 모자"], "jungle12": ["노란 옷"], "rapunzel11": ["노란 옷", "초록 치마"], "rapunzel18": ["분홍 치마", "할머니 치마", "초록 치마", "화분"], "snowqueen01": ["주황 치마", "빨간 장미"], "snowqueen02": ["초록 스웨터", "빨간 방석"], "snowqueen07": ["주황 치마", "파란 치마"], "snowqueen09": ["주황 치마"], "snowqueen12": ["초록 외투"], "toots09": ["파란 저고리", "보라 저고리"], "toots14": ["파란 치마", "주황 옷"], "toots16": ["주황 옷"], "ocean12": ["분홍 잠수복"], "santa02": ["노란 옷"], "camp": ["토끼", "지도", "기타"], "farmyard": ["빨간 장갑", "밀짚모자"], "garden": ["고슴도치"], "reef": ["문어"]}
DROP = {"fruit": [3, 7], "garden": [3, 6, 8, 9, 13], "kitchen": [4, 7, 8, 9], "library": [1, 3, 6, 9, 10], "market": [12], "mushroom": [5], "farmyard": [10, 14], "park": [11], "playground": [9, 10], "rainstreet": [4, 6, 13], "reef": [1, 11], "snowtown": [0, 7], "space": [5], "toyroom": [3], "zoo": [5, 10]}
def calm(lb, w):
    """형광빛이 나지 않게 파랑 · 청록 쪽 빛깔의 세기를 눌러요"""
    c = np.hypot(lb[..., 1], lb[..., 2])+1e-3; cap = np.where(lb[..., 2] < 0, 34., np.where(lb[..., 1] < 0, 36., 58.)); k = np.minimum(1, cap/c); k = np.where(k < 1, cap*(1+.18*np.tanh(c/cap-1))/c, 1); lb[..., 1:] *= (1-w*(1-k))[..., None]; return lb
def soft(im, x, y, rx, ry, deg, sat=1., *_):
    """작은 물건: spots.hue 로 바꾼 뒤 빛깔을 눌러요"""
    o = hue(im, x, y, rx, ry, deg, sat); w = np.clip(np.abs(o.astype(np.float32)-im).sum(2)/12, 0, 1); return np.clip(cv2.cvtColor(calm(lab(o.astype(np.float32)), w), cv2.COLOR_Lab2BGR)*255, 0, 255).astype(np.uint8)
def dye(im, x, y, rx, ry, deg, sat=1., tol=17):
    """옷: 가운데와 같은 빛깔이 이어진 곳을 끝까지 따라가 한 벌을 통째로 바꿔요"""
    lb = lab(cv2.bilateralFilter(im, 9, 30, 7).astype(np.float32)); a, b = lb[..., 1], lb[..., 2]; yy, xx = np.mgrid[0:N, 0:N]*100/N; px, py = int(x*N/100), int(y*N/100); q = 12
    ca, cb = np.median(a[py-q:py+q, px-q:px+q]), np.median(b[py-q:py+q, px-q:px+q]); c0 = np.hypot(ca, cb); c = np.hypot(a, b)+1e-3
    g = float(np.degrees(np.arctan2(cb, ca))); warm = 8 < g < 100; tol = 10.5 if warm else tol   # 살빛과 가까운 빛깔은 좁게
    d = np.hypot(np.degrees(np.abs(np.angle(np.exp(1j*(np.arctan2(b, a)-np.arctan2(cb, ca))))))/tol, np.where(c < c0, np.log(c0/c)/(.4 if warm else .62), np.log(c/c0)/.6)); box = (np.abs(xx-x) < rx*2.1) & (yy > y-ry*(1.3 if warm else 1.9)) & (yy < y+ry*1.9)
    m = ((d < 1) & box).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))); _, L, st, _ = cv2.connectedComponentsWithStats(m, connectivity=4)
    ids = [i for i in np.unique(L[max(0, py-q):py+q, max(0, px-q):px+q]) if i]; m = np.isin(L, ids); w = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2); o = lab(im.astype(np.float32)); t = np.deg2rad(deg); A, B = o[..., 1].copy(), o[..., 2].copy()
    o[..., 1] = A*(1-w)+(A*np.cos(t)-B*np.sin(t))*sat*w; o[..., 2] = B*(1-w)+(A*np.sin(t)+B*np.cos(t))*sat*w; o = np.clip(cv2.cvtColor(calm(o, w), cv2.COLOR_Lab2BGR)*255, 0, 255).astype(np.uint8)
    ys, xs = np.where(w > .3); 
    if not len(ys): return im.copy(), (x, y, rx, ry)
    x0, x1, y0, y1 = [v*100/N for v in (xs.min(), xs.max(), ys.min(), ys.max())]; cx, cy = (x0+x1)/2, (y0+y1)/2; rx, ry = max((x1-x0)/2, 2.2), max((y1-y0)/2, 2.2); k = float(np.sqrt((((xs*100/N-cx)/rx)**2+((ys*100/N-cy)/ry)**2)).max()); return o, (cx, cy, rx*k/1.06+.5, ry*k/1.06+.5)
def add(im, c, x, y, d, rot, flip=0):
    lo, a = pieces(c, d*N/100, rot); lo, a = (lo[:, ::-1], a[:, ::-1]) if flip else (lo, a); h, w = a.shape; px, py = int(x*N/100), int(y*N/100); x0, y0 = px-w//2, py-h//2
    u, l = max(0, -y0), max(0, -x0); b, r = min(h, N-y0), min(w, N-x0); lo, a = lo[u:b, l:r], a[u:b, l:r]; Y, X = slice(y0+u, y0+b), slice(x0+l, x0+r)
    lb = lab(im[Y, X].astype(np.float32)); mb = lb.reshape(-1, 3).mean(0); R = lo.copy(); R[..., 0] = (R[..., 0]-62)*.9+62*.72+mb[0]*.28-3; R[..., 1:] = R[..., 1:]*1.08+mb[1:]*.22
    R[..., 0] += (lb[..., 0]-cv2.GaussianBlur(lb[..., 0], (0, 0), 1.6))*.4; s = np.roll(cv2.GaussianBlur(a, (0, 0), 3.4), 4, 0); lb[..., 0] *= 1-.34*s*(1-a); kk = cv2.GaussianBlur(a, (0, 0), .6)[..., None]
    o = im.copy(); o[Y, X] = np.clip(cv2.cvtColor((lb*(1-kk)+R*kk).astype(np.float32), cv2.COLOR_Lab2BGR)*255, 0, 255).astype(np.uint8)
    ys, xs = np.where(a > .2); return o, ((x0+l+(xs.min()+xs.max())/2)*100/N, (y0+u+(ys.min()+ys.max())/2)*100/N, (xs.max()-xs.min())*50/N+.8, (ys.max()-ys.min())*50/N+.9)
def make(k, sheet):
    im = cv2.cvtColor(np.array(Image.open(ART+SCENES[k]["src"]).convert("RGB").resize((N, N), Image.LANCZOS)), cv2.COLOR_RGB2BGR); al = np.zeros((N, N), np.uint8); full = im.copy(); out = []; rows = []
    for i, d in sorted(enumerate(S[k]), key=lambda t: t[1][1] != "A"):
        if d[1] == "H": o = soft(im, *d[2:]); x, y, rx, ry = d[2:6]
        elif d[1] == "C": o, (x, y, rx, ry) = dye(im, *d[2:])
        else: o, (x, y, rx, ry) = add(im, *d[2:])
        m = np.zeros((N, N), np.uint8); cv2.ellipse(m, (int(x*N/100), int(y*N/100)), (int(rx*1.06*N/100), int(ry*1.06*N/100)), 0, 0, 360, 255, -1); M = m > 0
        dif = np.linalg.norm(lab(o.astype(np.float32))-lab(im.astype(np.float32)), axis=2); v = float(np.sort(dif[M])[-max(1, int(M.sum()*.4)):].mean()); bad = v < MIN or i in DROP.get(k, []) or d[0] in BAD.get(k, []) or max(rx, ry) > 26 or bool((al[M] > 0).any())
        if sheet:
            r = max(rx, ry)*1.5; b = [int(t*N/100) for t in (x-r, y-r, x+r, y+r)]; P = lambda q: cv2.resize(cv2.copyMakeBorder(q, 200, 200, 200, 200, cv2.BORDER_CONSTANT)[b[1]+200:b[3]+200, b[0]+200:b[2]+200], (96, 96)); pr = np.hstack([P(im), P(o), np.zeros((96, 6, 3), np.uint8)])
            if bad: pr[40:56] = 0
            cv2.putText(pr, str(i), (3, 14), 0, .5, (0, 0, 0), 3); cv2.putText(pr, str(i), (3, 14), 0, .5, (255, 255, 255), 1); rows.append(pr)
        if bad: continue
        full[M] = o[M]; al[cv2.dilate(m, np.ones((5, 5), np.uint8)) > 0] = 255; out.append([d[0], round(x, 1), round(y, 1), round(rx, 1), round(ry, 1)])
    Image.fromarray(np.dstack([cv2.cvtColor(full, cv2.COLOR_BGR2RGB), al])).save(f"{ROOT}/public/art/spot/sp-{k}.webp", quality=88, method=6)
    if sheet: rows = (rows+[np.zeros((96, 198, 3), np.uint8)]*16)[:16]; cv2.imwrite(f"{sheet}/s-{k}.png", np.vstack([np.hstack(rows[:8]), np.hstack(rows[8:])])); cv2.imwrite(f"{sheet}/f-{k}.png", full)
    return out
if __name__ == "__main__":
    from multiprocessing import Pool
    av = sys.argv[1:]; sheet = av.pop(av.index("--sheet")+1) if "--sheet" in av else None; want = [a for a in av if a != "--sheet"] or list(S)
    if sheet: os.makedirs(sheet, exist_ok=True)
    J = ROOT+"/scripts/art/spots_more.json"; D = json.load(open(J)) if os.path.exists(J) else {}
    with Pool(3) as P: D.update(zip(want, P.starmap(make, [(k, sheet) for k in want])))
    D = {k: D[k] for k in S if k in D}; json.dump(D, open(J, "w"), ensure_ascii=False, separators=(",", ":")); print({k: len(v) for k, v in D.items()})
    with open(ROOT+"/src/data/spotsMore.ts", "w") as f:
        f.write('/** 다른 그림 찾기 자리 더하기(scripts/art/spots_more.py가 만들어요 — 직접 고치지 마세요). 장면 이름 · 그림은 hideaway.ts 와 함께 써요 */\nimport type { SpotPos } from "./spots";\nexport const SPOTS_MORE: Record<string, SpotPos[]> = {\n')
        f.write(",\n".join(f"  {k}: {json.dumps(v, ensure_ascii=False)}" for k, v in D.items())+"\n};\n")
