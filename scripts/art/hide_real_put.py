"""진짜 숨은그림 넣기: 장면과 보기 그림을 함께 만들어요.
  python3 scripts/art/hide_real_put.py 01 [02 …]   # OpenCV 필요 → public/art/hide/real-NN.webp + real-NN/<물건>.webp
보기 그림은 예쁜 물건 그림(art/…)을 숨은 물건과 같은 쪽 · 같은 개수로 돌려 놓은 것이에요(사용자 요청: 보기와 숨은 그림이 같아야 해요).
SEE: 장면 → {이름: (그림, 뒤집기, 돌리기(왼쪽으로 몇 도), 몇 번째 조각(짝이 있는 그림에서 하나만 · 없으면 None))}"""
import os, sys
import cv2, numpy as np
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
SEE = {"01": {"pencil": ("emoji/270f", 1, 0, None), "fish": ("emoji/1f41f", 1, 0, None), "umbrella": ("emoji/2602", 0, -24, None), "sock": ("emoji/1f9e6", 0, 0, 1), "key": ("emoji/1f511", 1, 84, None), "heart": ("items/it-pl-heart", 0, 0, None), "apple": ("emoji/1f34e", 0, 0, None), "cap": ("emoji/1f9e2", 1, 0, None)}}
def see(src, flip, rot, part):
    a = cv2.imread(f"{R}/public/art/{src}.webp", -1); a = a if a.shape[2] == 4 else cv2.cvtColor(a, cv2.COLOR_BGR2BGRA)
    if part is not None: n, lab, st, _ = cv2.connectedComponentsWithStats((a[..., 3] > 60).astype(np.uint8)); k = cv2.dilate((lab == part).astype(np.uint8), np.ones((3, 3), np.uint8)); a[..., 3] = a[..., 3]*k
    if flip: a = a[:, ::-1].copy()
    h, w = a.shape[:2]; q = int(np.hypot(h, w))+4; M = cv2.getRotationMatrix2D((w/2, h/2), rot, 1); M[:, 2] += [(q-w)/2, (q-h)/2]; p = a.astype(np.float32); p[..., :3] *= p[..., 3:]/255
    p = cv2.warpAffine(p, M, (q, q), flags=cv2.INTER_CUBIC); p[..., :3] /= np.maximum(p[..., 3:], 1)/255; p = np.clip(p, 0, 255).astype(np.uint8); ys, xs = np.where(p[..., 3] > 30); p = p[ys.min():ys.max()+1, xs.min():xs.max()+1]
    h, w = p.shape[:2]; s = max(h, w); return cv2.resize(cv2.copyMakeBorder(p, (s-h)//2, s-h-(s-h)//2, (s-w)//2, s-w-(s-w)//2, cv2.BORDER_CONSTANT), (240, 240), interpolation=cv2.INTER_AREA)
if __name__ == "__main__":
    for k in sys.argv[1:]:
        im = cv2.imread(f"{R}/art-src/hide/hide-{k}.png"); assert im.shape[0] == im.shape[1], f"{k}: 정사각형이 아니에요 {im.shape}"
        cv2.imwrite(f"{R}/public/art/hide/real-{k}.webp", cv2.resize(im, (1280, 1280), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 80]); os.makedirs(f"{R}/public/art/hide/real-{k}", exist_ok=True)
        for n, v in SEE[k].items(): cv2.imwrite(f"{R}/public/art/hide/real-{k}/{n}.webp", see(*v), [cv2.IMWRITE_WEBP_QUALITY, 88])
