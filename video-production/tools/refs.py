# 🧸 3권 그림에서 캐릭터를 오려 흰 바탕 시트 3장, 사람 없는 배경 3장을 만들어요(새로 그리지 않아요). 책 그림은 읽기만 해요
#   .venv/bin/python tools/refs.py      → out/참고/시트1_언니.jpg … 장소2_벤치.jpg
# 배경 지우기: BiRefNet_lite(MIT). 처음 한 번 내려받아 .venv 안에 둬요
import os, urllib.request, numpy as np
from PIL import Image, ImageDraw, ImageFilter
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
M, OUT, TMP = ".venv/birefnet.onnx", "out/참고", "out/참고/오린것"; os.makedirs(TMP, exist_ok=True)
URL = "https://huggingface.co/onnx-community/BiRefNet_lite-ONNX/resolve/main/onnx/model.onnx"
page = lambda p: Image.open(f"../public/art/tales/pu3/pu3-p{p}.webp").convert("RGB")
N = None
def net(im):
    global N
    if N is None:
        import onnxruntime as o
        if not os.path.exists(M): urllib.request.urlretrieve(URL, M)
        N = o.InferenceSession(M)
    x = (np.asarray(im.resize((1024, 1024)), np.float32) / 255 - [.485, .456, .406]) / [.229, .224, .225]
    y = N.run(None, {"input_image": x.transpose(2, 0, 1)[None].astype(np.float32)})[-1].squeeze()
    if y.min() < -.01 or y.max() > 1.01: y = 1 / (1 + np.exp(-y))
    return Image.fromarray((y * 255).astype(np.uint8)).resize(im.size, Image.BICUBIC)
def cut(p, b, out=()):
    """쪽 p 의 네모 b 에서 캐릭터만. out: 빼야 할 다른 것의 테두리(쪽 좌표)"""
    f = f"{TMP}/{p}_{b[0]}_{b[1]}_{b[2]}_{b[3]}.png"
    if not os.path.exists(f):
        im = page(p).crop(b); im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS); im.putalpha(net(im)); im.save(f)
    im = Image.open(f); a = im.getchannel("A"); d = ImageDraw.Draw(a)
    for o in out: d.polygon([((x - b[0]) * 2, (y - b[1]) * 2) for x, y in o], fill=0)
    im.putalpha(a.filter(ImageFilter.GaussianBlur(.6))); return im.crop(a.point(lambda v: 255 * (v > 40)).getbbox())
def ready(n):  # layers.py 가 꼼꼼히 오려 둔 것
    im = Image.open(f"scenes/pu3-p20/media/{n}.png"); im = im.crop(im.getchannel("A").point(lambda v: 255 * (v > 40)).getbbox()); return im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
def white(f, b):
    im = Image.open(f).convert("RGBA").crop(b); return im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
def sheet(name, rows):
    """rows: [(높이, [그림…])…] → 흰 바탕 1920×1080, 서로 겹치지 않게"""
    W = Image.new("RGB", (1920, 1080), "white"); y = 30; k = (1080 - 30 * (len(rows) + 1)) / sum(h for h, _ in rows)
    for h, xs in rows:
        t = [(i if isinstance(i, tuple) else (i, 1)) for i in xs]; z = min(1, 1860 / sum(i.width * h * k * s / i.height for i, s in t)) if t else 1
        t = [i.resize((round(i.width * h * k * s * z / i.height), round(h * k * s * z)), Image.LANCZOS) for i, s in t]; g = (1920 - sum(i.width for i in t)) / (len(t) + 1); x = g
        for i in t: W.paste(i, (round(x), round(y + (h * k + max(j.height for j in t)) / 2 - i.height)), i); x += i.width + g
        y += h * k + 30
    W.save(f"{OUT}/{name}.jpg", quality=95)
def main():
    sheet("시트1_언니", [(1, [cut("18b", (30, 170, 340, 860)), ready("s2-girl"), (cut("17c", (150, 0, 980, 960)), .62), (cut("20c", (150, 160, 860, 960)), .62)])])
    sheet("시트2_동생", [(1, [(cut("22e", (185, 560, 370, 935)), 1), (cut("07", (390, 555, 625, 850)), .8), (cut("14c", (0, 90, 480, 960), [[(480, 90), (424, 90), (420, 300), (415, 383), (402, 492), (352, 528), (348, 562), (480, 562)], [(0, 556), (480, 556), (480, 960), (0, 960)]]), .62)])])
    R = "../docs/art/ref/pu3/pu3-ref2.webp"
    sheet("시트3_푸언니", [(1, [white(R, (340, 215, 625, 790)), white(R, (655, 215, 945, 790)), cut("17", (370, 435, 720, 820), [[(586, 765), (720, 765), (720, 820), (577, 820)]])]), (1, [ready("s4-bear"), ready("s3-bear"), cut("11c", (60, 20, 580, 640))])])
    # 배경: 19쪽 그림에서 푸언니가 앉은 자리만 20쪽 d 의 빈 벤치로
    a, b = page("19"), Image.open("scenes/pu3-p20/media/s4-bg.png").convert("RGB"); m = Image.new("L", a.size, 0); ImageDraw.Draw(m).polygon([(825, 535), (1185, 535), (1185, 860), (825, 860)], fill=255)
    a.paste(b, (0, 0), m.filter(ImageFilter.GaussianBlur(9))); a.resize((1920, 1440), Image.LANCZOS).save(f"{OUT}/장소0_놀이터전체.jpg", quality=95)
    a.crop((0, 90, 780, 930)).resize((1560, 1680), Image.LANCZOS).save(f"{OUT}/장소1_미끄럼틀.jpg", quality=95)  # 벤치가 안 보이는 쪽
    a.crop((640, 305, 1280, 865)).resize((1920, 1680), Image.LANCZOS).save(f"{OUT}/장소2_벤치.jpg", quality=95)
if __name__ == "__main__": main()
