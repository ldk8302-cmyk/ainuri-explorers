# 🎞️ 책 그림 → 움직일 수 있는 층(배경판 + 캐릭터). 캐릭터 픽셀은 원본 그대로이고, 원본 파일은 읽기만 해요
#   .venv/bin/python tools/layers.py      → scenes/pu3-p20/media/*.webp · png
# 19 · 20쪽 그림은 배경이 픽셀까지 같아서, 캐릭터가 비킨 자리는 옆 쪽의 진짜 배경(pu3-p19)으로 채워요
import os, sys, cv2, numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SRC = os.path.join(ROOT, "..", "public", "art", "tales", "pu3", "pu3-")
OUT = os.path.join(ROOT, "scenes", "pu3-p20", "media"); os.makedirs(OUT, exist_ok=True)
L = lambda n: cv2.imread(SRC + n + ".webp")
K = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
blur = lambda a, s: cv2.GaussianBlur(a.astype(np.float32), (0, 0), s)
def poly(pts):
    m = np.zeros((960, 1280), np.uint8); cv2.fillPoly(m, [np.int32(pts)], 1); return m
def cut(im, pts, sure=16, base=None, grow=6, holes=()):
    """대강 그린 테두리 안에서 캐릭터만 골라요(GrabCut). base 가 있으면 그 그림과 다른 곳을 실마리로 써요"""
    p = poly(pts); m = np.full(p.shape, cv2.GC_BGD, np.uint8); m[cv2.dilate(p, K(grow)) > 0] = cv2.GC_PR_BGD; m[p > 0] = cv2.GC_PR_FGD
    if base is not None:
        d = blur(np.abs(im.astype(float) - base).max(2), 2); m[(p > 0) & (d < 14)] = cv2.GC_PR_BGD
    m[cv2.erode(p, K(sure)) > 0] = cv2.GC_FGD
    for h in holes: m[poly(h) > 0] = cv2.GC_BGD  # 팔 사이 · 머리카락 사이로 보이는 배경
    cv2.grabCut(im, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 7, cv2.GC_INIT_WITH_MASK)
    f = ((m == 1) | (m == 3)).astype(np.uint8); f = cv2.morphologyEx(cv2.morphologyEx(f, cv2.MORPH_OPEN, K(2)), cv2.MORPH_CLOSE, K(4))
    n, lab, st, _ = cv2.connectedComponentsWithStats(f); f = (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
    inv, lab, st, _ = cv2.connectedComponentsWithStats(1 - f)  # 안쪽의 작은 구멍 메우기
    for i in range(1, inv):
        if st[i, 4] < 500: f[lab == i] = 1
    for h in holes: f[poly(h) > 0] = 0
    return f
def save(name, im, a=None):
    if a is not None: im = np.dstack([im, np.clip(a * 255, 0, 255).astype(np.uint8)])
    cv2.imwrite(os.path.join(OUT, name + ".png"), im)
soft = lambda m, s=1.1: np.clip((blur(m, s) - .18) / .64, 0, 1)
def mix(a, b, m): return (a * (1 - m[..., None]) + b * m[..., None]).astype(np.uint8)
def fill(im, m, r=7):
    """캐릭터 자리를 둘레 색으로 메워요(가장자리 몇 픽셀만 보여요). 종이 결은 둘레에서 가져와요"""
    f = cv2.inpaint(im, cv2.dilate(m, K(r)), 9, cv2.INPAINT_TELEA); g = im.astype(np.float32) - blur(im, 2.5)
    return np.clip(f + np.where(cv2.dilate(m, K(r))[..., None] > 0, np.roll(g, 330, 1) * .6, 0), 0, 255).astype(np.uint8)

P19 = L("p19")
# ① 망설임(19쪽 c): 한 장 그대로
save("s1", L("p19c"))
# ② 달리기(20쪽 b)
B = L("p20b")
run = cut(B, [(345,430),(380,400),(450,420),(470,370),(510,328),(580,312),(635,340),(656,400),(652,470),(655,500),(662,540),(625,552),(600,520),(612,560),(672,592),(686,640),(640,655),(570,628),(562,650),(600,720),(625,815),(662,842),(652,880),(590,905),(555,880),(535,835),(500,775),(470,745),(420,792),(350,792),(330,815),(290,815),(293,760),(308,715),(380,700),(398,670),(388,640),(340,648),(308,620),(322,585),(345,555),(390,515),(430,500),(360,505)], 18, P19, holes=[[(557,616),(573,635),(572,668),(617,756),(631,800),(632,833),(608,836),(600,822),(617,814),(600,778),(578,723),(539,679),(547,651)],[(372,605),(397,605),(414,582),(438,574),(434,594),(419,614),(397,632),(372,629)],[(386,506),(415,512),(440,505),(420,513),(392,524)],[(475,470),(484,470),(480,488),(472,490)],[(593,514),(601,514),(605,537),(596,530)]])
zone = np.maximum(cv2.dilate(run, K(14)), poly([(180,690),(430,690),(470,790),(640,660),(790,660),(800,930),(180,930)]))
plate = mix(B, P19, np.clip(blur(zone, 7), 0, 1)); save("s2-bg", plate); save("s2-girl", B, soft(run))
d = blur(np.abs(B.astype(float) - P19).max(2), .8); sp = np.clip((d - 22) / 45, 0, 1) * (1 - soft(cv2.dilate(run, K(2))))  # 그림 속 물방울만
for n, box in {"a": (190, 715, 410, 880), "b": (435, 695, 765, 925)}.items():
    w = np.zeros(d.shape, np.float32); cv2.rectangle(w, (box[0]+14, box[1]+14), (box[2]-14, box[3]-14), 1, -1)
    save("s2-splash-" + n, B, sp * np.clip(blur(w, 6), 0, 1))
# ③ 외침(20쪽 c)
C = L("p20c")
shout = cut(C, [(200,580),(235,510),(285,460),(272,400),(280,310),(320,230),(400,190),(500,180),(580,205),(625,260),(640,310),(640,370),(648,412),(668,430),(672,500),(700,520),(728,580),(715,600),(745,660),(762,730),(745,785),(690,800),(645,790),(650,860),(658,959),(292,959),(325,860),(345,800),(318,690),(318,640),(270,650),(210,620)], 22, holes=[[(338,488),(371,512),(407,527),(421,533),(401,543),(353,569),(326,593),(319,590),(333,541)],[(283,615),(312,603),(316,640),(280,636)]])
M = np.float32([[.89, 0, 146.37], [0, .89, 90.5]]); fit = lambda im: cv2.warpAffine(im, M, (1280, 960), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)  # 19쪽 배경을 20쪽 c 의 구도에 맞춰요
bear = cut(C, [(962,715),(975,680),(1000,668),(985,645),(988,610),(995,588),(1015,584),(1040,586),(1075,592),(1098,592),(1104,618),(1092,645),(1085,668),(1102,710),(1098,735),(1085,735),(1097,750),(1060,757),(1032,765),(1005,757),(985,755),(965,752),(962,735)], 9, holes=[[(1086,655),(1095,654),(1101,683),(1096,698),(1088,698),(1080,682),(1078,672)]])
C2 = mix(fill(C, shout, 18), fit(P19), np.clip(blur(cv2.dilate(shout, K(9)), 4), 0, 1) * np.clip((np.arange(1280)[None] - 585) / 60., 0, 1))
C2 = mix(C2, fit(L("p20d")), np.clip(blur(cv2.dilate(bear, K(5)), 2), 0, 1))   # 푸언니 뒤의 빈 벤치는 20쪽 d 의 진짜 벤치
save("s3-bg", C2); save("s3-bear", C, soft(bear, .9)); save("s3-girl", C, soft(shout))
# ④ 점프(20쪽 d)
D = L("p20d")
jump = cut(D, [(695,570),(715,555),(755,570),(752,540),(762,500),(785,498),(820,500),(862,500),(895,510),(900,545),(885,570),(930,570),(950,585),(940,625),(895,655),(880,660),(905,710),(895,735),(872,735),(885,765),(868,780),(840,775),(835,745),(805,735),(760,740),(720,742),(703,715),(708,690),(722,668),(755,625),(720,615),(698,600)], 10, holes=[[(893,552),(888,569),(907,576),(892,585),(867,602),(857,606),(875,587),(879,565)],[(831,506),(872,500),(873,507),(855,511),(849,515)],[(742,571),(755,571),(755,586)],[(932,608),(937,616),(915,638),(874,657),(900,646),(920,627)],[(752,636),(758,636),(746,655)]])
sw = np.zeros((960, 1280), np.uint8)  # 20쪽 d 에는 그네가 이 자리에 없어서, 19쪽 배경에서 그네 줄만 지워요
for p, q, w in [((630,486),(765,490),22),((748,485),(718,712),16),((757,488),(806,722),18),((660,662),(732,662),16),((677,490),(677,660),9),((721,490),(721,660),9)]: cv2.line(sw, p, q, 1, w)
P = cv2.inpaint(P19, sw, 5, cv2.INPAINT_TELEA).astype(np.float32); P = np.clip(P + np.roll(P19 - blur(P19, 3), 90, 1) * (sw[..., None] * .8), 0, 255).astype(np.uint8)
save("s4-bg", mix(D, P, np.clip(blur(cv2.dilate(jump, K(9)), 4), 0, 1))); save("s4-bear", D, soft(jump, .9))
# ⑤ 포옹(20쪽)
E_ = L("p20")
hug = cut(E_, [(362,865),(400,805),(450,795),(440,755),(430,730),(450,640),(500,540),(510,520),(460,490),(470,440),(540,400),(548,350),(590,290),(660,270),(740,285),(785,335),(790,400),(765,470),(800,505),(845,545),(842,590),(805,605),(810,655),(800,690),(848,760),(835,800),(800,830),(750,840),(740,868),(690,885),(640,902),(470,890),(455,875),(385,882)], 22, holes=[[(531,435),(552,472),(563,476),(560,480),(540,492),(523,487),(528,454)]])
save("s5-bg", fill(E_, hug, 15)); save("s5-pair", E_, soft(hug))
# 😉 눈 깜빡임: 감은 눈꺼풀 자리의 살색을 바로 옆 피부에서 가져와요(눈 그림 자체는 건드리지 않아요)
EYES = {  # 그림: [(가운데 x, y, 반지름 x, y)…] — scene.js 의 eyes 와 같은 값
 "s1": (L("p19c"), [(455,562,12,13),(488,554,9,13),(307,620,11,13),(337,607,9,12)]),
 "s2-girl": (B, [(595,436,21,20),(635,434,11,19)]),
 "s3-girl": (C, [(531,380,35,28),(620,371,18,27)]),
 "s3-bear": (C, [(1009,636,6,8),(1039,642,6,8)]),
 "s4-bear": (D, [(776,559,7,10),(816,564,7,10)]),
}
for n, (im, es) in EYES.items():
    m = np.zeros((960, 1280), np.uint8)
    for x, y, a, b in es: cv2.ellipse(m, (x, y), (a, b), 0, 0, 360, 1, -1)
    f = cv2.inpaint(im, m, 5, cv2.INPAINT_TELEA).astype(np.float32); f = np.where(m[..., None] > 0, blur(f, 2), f)
    rng = np.random.default_rng(1); f += (blur(rng.normal(0, 1, m.shape), .8) * 9)[..., None] * m[..., None]  # 색연필 결
    save(n + "-lid", np.clip(f, 0, 255).astype(np.uint8))
# 살펴보기: 오린 캐릭터를 분홍 바탕에
if "--sheet" in sys.argv:
    t = []
    for im, m in ((B, run), (C, shout), (D, jump), (E_, hug)): t.append(cv2.resize(mix(np.full_like(im, (255, 0, 255)), im, soft(m)), (960, 720)))
    for n in ("s2-bg", "s3-bg", "s4-bg", "s5-bg"): t.append(cv2.resize(cv2.imread(os.path.join(OUT, n + ".png")), (960, 720)))
    cv2.imwrite(sys.argv[-1], np.vstack([np.hstack(t[i:i+2]) for i in range(0, 8, 2)]))
