# 🎬 「푸언니 마을의 노란 등불」을 영상 AI로 움직이게 하는 묶음(그림 → 영상)
#   python3 scripts/story/pu_ani.py            → docs/art/prompts/pu-ani.md(장면마다 그림 · 본문 · 복사할 프롬프트)
#   python3 scripts/story/pu_ani.py <폴더>     → 위의 것 + 폴더에 그림(jpg) · 녹음(한국어 · 영어) · 글 파일
# 글 · 그림 · 녹음은 앱에 있는 그대로 써요(src/data/stories.ts 의 pu). 프롬프트에는 실명 대신 Big Sister · Little Sister 를 써요
import json, os, re, subprocess, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); os.chdir(ROOT)
GAP = .5  # 줄과 줄 사이 쉬는 초

STYLE = ("Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. "
         "Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion.")
ONE = " One continuous shot, no cuts, no text."
def who(m, img):  # 누가 언니 · 동생인지 옷 색으로(회상 장면은 한 사람뿐이고 옷이 달라요)
    w = [] if img in ("p15c", "p16b") else [f"{k} wears {c} pajamas." for k, c in (("Big Sister", "pink"), ("Little Sister", "yellow")) if k in m]
    return " ".join(w)
NEG = "extra people, extra bears, extra arms, extra fingers, extra legs, morphing face, changed clothes, changed hairstyle, characters growing or shrinking, text, letters, subtitles, logo, watermark, photorealistic, 3D plastic look, fast motion, flicker, scary mood, honey pot, red shirt on the small yellow bear"
DOLL = "The yellow bear is a lifeless toy here: its face and limbs never move by themselves. "

# 장면 순서대로 (앱에서 그림이 바뀌는 순서 그대로) [그림, 움직임 1, 움직임 2(글이 길어 한 번 더 이어 만들 때)]
SHOTS = [
 ("p01b", DOLL + "Big Sister sings a lullaby: her lips move softly, she slowly rocks the toy bear in her arms and blinks sleepily. The bedside lamp glows warmly. Slow push-in."),
 ("p01", DOLL + "Little Sister, standing on the bed, wiggles her hips in a funny little dance and reaches both hands toward the bear. Big Sister stays seated and hugs the bear. Camera still.",
         DOLL + "Big Sister gently shakes her head and turns her shoulder to keep the bear close. Little Sister stops dancing and slowly lowers her arms."),
 ("p01c", DOLL + "Little Sister in front pouts: her lower lip pushes out, she looks sideways and lets out a small sigh. Big Sister behind keeps hugging the bear. Camera still."),
 ("p02b", "Dark quiet night. A soft yellow light blinks slowly across the bed from the window. Both sisters sleep, breathing gently. The small yellow bear is alive: it pats Big Sister's cheek twice with its paw and whispers in her ear."),
 ("p02", "Big Sister blinks with wide surprised eyes. The small yellow bear is alive: it waves a paw and talks happily. Little Sister bounces up and points at the bear, her mouth open in delight. The beam of yellow light shimmers."),
 ("p03b", "The small yellow bear sits on the blanket and talks cheerfully, moving its paws. Big Sister listens with her chin on her hands and blinks. Little Sister peeks out from under the blanket and smiles. Very slow push-in.",
          "Big Sister tilts her head and asks a question, her lips moving. The bear nods and answers happily, one paw on its heart. Little Sister giggles under the blanket."),
 ("p03", "Big Sister kneels on the bed and looks at the bear in quiet wonder. The small bear on the window sill gazes at a tiny yellow light far away. The curtain sways and the far light twinkles. Slow push-in toward the window.",
         "The bear on the window sill lifts one paw toward the far yellow light, excited, and turns its head a little. Big Sister leans forward to look. The far light blinks brighter."),
 ("p04b", "All three peek into the star-filled blanket: they hold up its edge and lean in, eyes wide with wonder. The golden stars twinkle one after another and light their faces. Slow push-in."),
 ("p04", "Big Sister pulls back a little and holds her hands to her chest, unsure. The bear holds up the edge of the blanket. The stars inside the tunnel twinkle. Camera still.",
         "Little Sister, on hands and knees in the tunnel, looks back with a big smile, calls out, then crawls deeper into the starlight. Big Sister watches from the bed."),
 ("p04c", "Little Sister crawls on hands and knees toward the camera, laughing. The bear and Big Sister crawl behind her. The camera glides backward through the tunnel as golden stars stream past."),
 ("p05b", "The fluffy cotton cloud drifts slowly and bobs under Big Sister's fingertips. Little Sister bends down and smells a button flower. The small bear bounces happily with open arms.",
          "Yarn leaves and button flowers sway in a light breeze. Little Sister gently touches the flower petals. Big Sister looks around in wonder. Slow pan to the right."),
 ("p05", "Lanterns in the windows of the cloth village glow and flicker softly. Little Sister points at the village, her mouth open in amazement. Big Sister looks from house to house. Cotton clouds drift. Slow wide push-in."),
 ("p05c", "The village bears wave hello and smile. The small yellow bear skips a few steps along the stone path. The two sisters look around in surprise. Slow push-in."),
 ("p06", "Little Sister hugs the grandpa bear tightly and rubs her cheek on him with her eyes closed. The grandpa bear chuckles, his shoulders shaking. The baker bear holds his belly and laughs. Big Sister giggles. Camera still."),
 ("p06b", "Little Sister hugs the baker bear around the waist. He throws up his arms in surprise and a little puff of flour floats in the air. Big Sister laughs with a hand on her forehead. The small yellow bear hops."),
 ("p06c", "Little Sister holds the baby bear, which opens its mouth wide and cries. Her eyes grow round with surprise and she holds it carefully. Camera still.",
          "Everyone bursts out laughing: Big Sister bends over holding her belly, the grandpa bear and the baker bear shake with laughter. Little Sister gently rocks the baby bear."),
 ("p07b", "Seen from behind the two sisters: the mom bear runs toward the camera along the glowing path with open arms, the dad bear follows holding his glasses. The small yellow bear runs away from the camera toward them. The sisters stand and watch."),
 ("p07", "The mom bear hugs the small yellow bear tightly and sways from side to side, eyes closed. The dad bear wipes a happy tear under his glasses. The two sisters watch with soft smiles. Slow push-in."),
 ("p07c", "Little Sister whispers a question into Big Sister's ear behind her hand. Big Sister smiles and nods. Behind them the mom bear keeps hugging the small bear. Camera still."),
 ("p08b", "The three small bears, the bear in the red apple hat and Big Sister run and hop across the grass toward Pillow Hill, bouncing lightly. Lamplight flickers. The camera follows slowly to the right.",
          "Little Sister runs ahead of everyone with one arm raised, laughing. The small bears hop after her. The camera follows slowly to the right."),
 ("p08", "Big Sister and the three small bears slide gently down the soft pillow hill, giggling, and the pillows squish and bounce. Little Sister sits on the grass, rubs her head and laughs.",
         "Little Sister looks curiously at the big blue button in her raised hand and turns it slowly. The small bears wave their paws on the pillows."),
 ("p08c", "Little Sister looks at the big blue button with sparkling eyes, turns it in her hand, then slips it into the front pocket of her yellow pajamas and pats the pocket. Slow push-in."),
 ("p09", "Steam rises from the star-shaped bread and the purple soup. Big Sister holds her bread and looks down at the soup, unsure. The mom bear and dad bear smile. The lamp flame flickers. Camera still.",
         "Little Sister happily eats purple soup with a spoon and looks up for more. The small bear on its little chair swings its feet. The mom bear and dad bear nod warmly."),
 ("p09b", "The small yellow bear hugs its little wooden chair and rubs its cheek on it, eyes closed. Firelight dances on the walls. Big Sister watches with a hand on her heart. Slow push-in.",
          "The kneeling dad bear smiles proudly and talks, the cleaning cloth in his paws. The mom bear pats his shoulder. The small bear on its chair opens its eyes and smiles."),
 ("p10", "Big Sister looks at the glowing lantern on the window sill and asks a question. The mom bear, holding the lantern, turns her head to her and answers kindly. The lantern flame breathes softly. Camera still.",
         "The mom bear and Big Sister look at the lantern together. The village windows outside twinkle. One house in the middle stays completely dark. Slow push-in to the lantern."),
 ("p10b", "The mom bear puts an arm around Big Sister and they look out at the village. All windows twinkle except one house, which stays completely dark. Slow push-in through the window toward the dark house."),
 ("p11b", "A happy night party: Little Sister dances in the middle with her arms up, the small bears hop around her, the bigger bears and Big Sister clap to the beat. Paper lanterns sway on their strings."),
 ("p11c", "Big Sister carefully lifts the spoon of purple soup and tastes it. Her eyes grow bright and she smiles. The small bear beside her drinks from its bowl. Camera still.",
          "The bear in the red apple hat giggles and tells a secret, a paw beside its mouth. The small bear laughs. Big Sister laughs too, holding her spoon."),
 ("p11", "In the background Little Sister and the bears dance in a circle, holding hands. The mom bear laughs with her paws on the small bear's shoulders. Big Sister in front watches, holding her soup bowl. Lanterns sway.",
         "Focus slowly moves to Big Sister's face in front. She blinks and gazes quietly at the small bear with a soft, wondering smile. The dance goes on softly behind her."),
 ("p12b", "A big swirl of dark blue wind turns in the sky. Hair, scarves, tablecloth and lantern strings blow hard to one side. The small bear in the green cap points up. The sisters hold each other. Exciting, not scary."),
 ("p12", "The lanterns on the string go out one by one from right to left, each leaving a thin curl of smoke. The dad bear raises both arms and calls out. The sisters hug each other as the wind blows their hair."),
 ("p12c", "Dark night after the wind. Little Sister leans on Big Sister and looks up at her. The small bear holds on to Little Sister. The dark lanterns above swing slowly. Camera still.",
          "Big Sister gently strokes Little Sister's back and speaks to comfort her. Little Sister calms down and leans closer. A little moonlight brightens their faces. Slow push-in."),
 ("p13b", "The small yellow bear in the pink dress points up at the big unlit lantern on top of the hill. The small bear in the green cap starts to run up the hill and a gust of wind blows its fur. The sisters look up."),
 ("p13", "A gust of wind blows and the small bear on the slope rolls down the hill, soft and light like a ball of cotton, unhurt and funny. Big Sister watches, holding her bear. Leaves fly past.",
         "Big Sister looks up at the dark hill and takes a deep breath, holding her bear close. Grass bends in the wind and clouds drift past the moon. Slow tilt up to the unlit lantern."),
 ("p13c", "Big Sister hugs the small bear, looks up at the hill and takes a deep breath. Her worried face slowly becomes brave and she nods. Wind blows her hair. Slow push-in to her face."),
 ("p14", "Hand in hand, the two sisters walk up the hill path step by step, leaning into the wind. Their hair and pajamas flutter. White ribbons of wind stream past. The camera follows slowly."),
 ("p14b", "Little Sister sits on the path, tired, and lets out a sigh. Big Sister bends down with the bear in one arm and reaches out her hand to her. Wind ribbons stream past. Camera still."),
 ("p14c", "Big Sister sings, her lips moving, and sways with the bear in her arms. Little Sister wiggles her hips and dances happily with her arms up in the circle of moonlight. The wind grows calmer."),
 ("p14d", "The small bear in Big Sister's arms whispers to her. She hugs it more tightly while they walk. Little Sister holds her hand. The wind blows their hair. Slow push-in.",
          "The two sisters climb the last few steps to the huge unlit lantern on the hilltop, pulling each other by the hand. The camera slowly rises to show how big the lantern is."),
 ("p15b", "Little Sister looks into the round dark hole of the huge cloth lantern. Big Sister touches the lantern and asks a question. The small bear in her arm looks up and answers softly. Camera still."),
 ("p15c", "A soft, bright memory with faded white edges: Big Sister sits on the rug, a little nervous, then hugs the small bear closely, and a gentle smile grows on her face. Sunlight moves on the floor. " + DOLL + "Slow push-in."),
 ("p15", "Dark hilltop. Big Sister keeps her eyes closed and hugs the small bear. Inside the big dark lantern one tiny golden spark appears and glows softly, staying very small. Slow push-in toward the spark."),
 ("p16b", "A soft, bright memory with faded white edges: Little Sister hugs the small bear on the floor and tells it a happy secret, her lips moving, rocking from side to side. Sunlight glows. " + DOLL + "Camera still."),
 ("p16c", "The tiny golden light between them flickers. Big Sister looks at Little Sister and her eyes slowly grow wide, touched and surprised. The small bear smiles up at them. Slow push-in."),
 ("p16", "Big Sister hugs Little Sister and the small bear, eyes closed, singing softly and rocking them. Behind them the big lantern grows brighter and brighter until warm golden rays spread everywhere and sparks float up."),
 ("p17b", "The grandma bear in the pink shawl looks up at the sky and calls out with her paws beside her mouth. The big lantern beside her glows brighter. Golden sparks rise over the roofs.",
          "The small bear with the purple ribbon raises both arms and cheers. The lantern beside it lights up in a burst of golden sparks. More windows down the street light up one by one."),
 ("p17", "Wide view: lanterns light up all over the village, wave after wave, and the winding road of stars in the sky shines brighter. The small bears cheer and the sisters watch in joy. One small house stays dark."),
 ("p17c", "Little Sister stands and looks at the one dark house. All the other lanterns glow and twinkle; the dark house stays completely unlit. Slow push-in toward the dark house. Quiet and curious mood."),
 ("p18b", "The small bell sways gently. Big Sister looks down at her feet and shyly asks a question, moving one foot. The small bear looks up at her and listens. The lantern glows. Camera still."),
 ("p18", "The small bear talks happily to Big Sister, bouncing a little with one paw on her cheek. Big Sister listens and laughs with joy. The lantern glows warmly. Camera still.",
         "Big Sister smiles with a tiny happy tear in the corner of her eye. The small bear pats her cheek softly with its paw and wipes the tear away. Slow push-in."),
 ("p19", "The mom bear finishes sewing a yellow button on the sole of the small bear's foot and pats it. The button gleams once. She talks kindly. The sisters lean in to look and the dad bear smiles."),
 ("p19b", "The mom bear hugs both sisters tightly and slowly sways from side to side, talking gently with her eyes closed. The sisters snuggle in. Warm light glows from the open door. Slow push-in."),
 ("p19c", "Big Sister smiles and nods as she answers. Little Sister waves one arm high and calls out cheerfully. The small bear between them swings their hands. Lanterns twinkle. Camera still."),
 ("p20", "On the starry blanket road above the clouds, the small bear and the two sisters stop and look back. The clouds drift slowly. Far away the little village glows and its lanterns twinkle. Camera still."),
 ("p20b", "The small bear stands with its back to the camera and waves its arm at the far glowing village. The sisters hold each other and watch. The far lights blink back. Clouds drift slowly."),
 ("p20c", "The three sit side by side on the blanket road, seen from behind, looking at the one big yellow star. The star twinkles gently as if saying good night. Clouds drift. The camera slowly pulls back and up."),
 ("p21b", DOLL + "Morning sunlight moves softly over the bed. Big Sister sits up, rubs one eye and blinks sleepily. Little Sister sleeps, breathing gently. The curtain sways. Camera still."),
 ("p21c", DOLL + "Little Sister points out the yellow button on the toy bear's foot, her mouth open in delight. Big Sister looks at it with wide eyes. The button gleams in the sunlight. Slow push-in to the button."),
 ("p21", DOLL + "Big Sister gently places the toy bear into Little Sister's arms. Little Sister looks up at her in surprise, blinking. Morning light shimmers on the blanket. Camera still.",
         DOLL + "Little Sister hugs the toy bear and smiles happily. Big Sister nods and talks with a warm smile. Very slow push-in."),
 ("p22b", DOLL + "Big Sister rests her chin on the window sill beside the toy bear, looks up at the yellow star and softly says good night. The star twinkles. The curtain sways. Slow push-in."),
 ("p22c", "The blue button in Little Sister's pocket blinks with soft blue light, twice, and lights up both faces. Both sisters look down at it in surprise. Camera still.",
          "Little Sister looks up with a bright idea and talks excitedly, holding her pocket open. The blue light keeps blinking softly. Big Sister listens and looks at the button."),
 ("p22", "Big Sister looks a little nervous, then squeezes Little Sister's hand and smiles. Blue light pulses in the pocket. The small bear on the window sill holds a playful wink and tilts its head slightly. The star twinkles."),
]
COVER = "Seen from behind, Big Sister, the small yellow bear and Little Sister stand hand in hand on the hill. The village lanterns twinkle, cotton clouds drift and thin smoke rises from the chimneys. Very slow push-in. Keep the sky calm for a title."
CHAP = {1: "1장 · 창문에 온 노란 불빛", 6: "2장 · 모두 푸언니를 닮은 마을", 11: "3장 · 깜깜바람이 부는 밤", 17: "4장 · 집이 두 개라서 좋아"}

def key(t): return re.sub(r"\s+", " ", re.sub("[‘’]", "'", re.sub("[“”]", '"', t))).strip().lower()
def vhash(t):
    x = 0x811c9dc5
    for c in key(t): x = ((x ^ ord(c)) * 0x01000193) & 0xffffffff
    return f"{x:08x}"
def rec(t, l):
    f = f"public/voice/{'ko/' if l == 'ko' else ''}{vhash(t)}.mp3"; assert os.path.exists(f), (t, f); return f
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
def nameless(e):  # 영상 AI에 주는 글에는 실명 대신 언니 · 동생
    e = e.replace("Her little sister Chae-eun", "Little Sister").replace("Brave Chae-eun", "Brave Little Sister").replace("Chaebin", "Big Sister").replace("Chae-eun", "Little Sister")
    assert not re.search(r"chae|bin\b", e, re.I), e
    return e

def read():
    s = open("src/data/stories.ts", encoding="utf8").read(); i = s.index('{ k: "pu",'); b = s[i:s.index("quiz:", i)]
    title, en = re.search(r'title: "(.*?)", en: "(.*?)"', b).groups()
    cuts = json.loads(re.search(r"cuts: (\[.*?\])", b)[1])
    rows = [json.loads("[" + m + "]") for m in re.findall(r"^    \[(.*)\],?$", b, re.M)]
    out = [dict(n=0, p=0, img="p00", ko=[title], en=[en], mv=[COVER])]; it = iter(SHOTS)
    for p, c in enumerate(cuts, 1):
        rs = [r for r in rows if r[3] == p - 1]; assert len(rs) == len(c), p
        for m in re.finditer(r"(.)\1*", c):
            img, *mv = next(it); want = f"p{p:02d}" + ("" if m[1] == "a" else m[1]); assert img == want, (img, want)
            x = rs[m.start():m.end()]; out.append(dict(n=len(out), p=p, img=img, ko=[r[0] for r in x], en=[r[2] for r in x], mv=mv))
    assert next(it, None) is None
    for o in out:
        o["sec"] = sum(dur(rec(t, "ko")) for t in o["ko"]) + GAP * len(o["ko"])
        o["clip"] = [5 if o["sec"] <= 5.6 else 10] if len(o["mv"]) == 1 else [10, 5 if o["sec"] <= 15.6 else 10]
        assert o["sec"] <= sum(o["clip"]) * 1.2 + .1, (o["img"], o["sec"], o["clip"])
        o["name"] = f"{o['n']:02d}_{o['img']}"
        o["pr"] = ["\n".join(x for x in (m, who(m, o["img"]), STYLE + ONE) if x) for m in o["mv"]]; assert all(len(x) <= 1000 for x in o["pr"]), (o["img"], [len(x) for x in o["pr"]])
    return out

INTRO = """# 🎬 「푸언니 마을의 노란 등불」 애니메이션 만들기 — 그림 · 본문 · 프롬프트

> 회색 칸 오른쪽 위의 복사 단추를 누르면 프롬프트가 통째로 복사돼요. 프롬프트는 영어가 잘 통해서 영어로 썼고, 한글 본문은 그 위에 있어요.

- 그림 {n}장(표지 포함) · 영상 조각 {c}개 · 한국어 녹음에 맞춘 전체 길이 약 {t}
- 새로 그리지 않고 **책 그림을 첫 화면으로 올려 움직이게 하는 방식**(image to video)이에요. 그래야 얼굴 · 옷이 책과 똑같아요.

## 만드는 순서
1. 영상 AI에서 **이미지 → 영상(Image to Video)** 을 골라요.
2. 그 장면의 그림을 **첫 화면(시작 프레임)** 으로 올리고, 회색 칸의 프롬프트를 붙여 넣어요.
3. 비율은 **원본(4:3)**, 길이는 장면에 적힌 초로. AI가 만드는 **소리는 꺼요**(책 녹음을 써요).
4. "이어서" 프롬프트가 있는 장면은, 첫 조각의 **마지막 화면을 저장해 다시 첫 화면으로** 올려 만들어요.
5. 조각을 순서대로 잇고 같은 번호의 녹음을 얹어요. 영상이 조금 짧으면 살짝 느리게, 길면 끝을 잘라요. (초는 한국어 기준이에요. 영어 녹음은 몇 장면이 더 길어서 영상을 더 느리게 해야 해요.)

## 제외할 것 (Negative prompt 칸이 있으면 모든 장면에 똑같이)
```text
{neg}
```

## 꼭 봐요
- 비율에 4:3이나 "원본 유지"가 없는 AI는 머리와 발이 잘릴 수 있어요. 결제하기 전에 확인해요.
- **아이들 보호**: 두 아이 이름은 프롬프트에 넣지 않았어요(Big Sister · Little Sister). 실제 사진은 올리지 말고, 이름이 나오는 녹음은 영상 AI가 아니라 편집할 때만 얹어요. "공개 갤러리"와 "학습에 쓰기"는 꺼요.
- **01 → 14 → 45번을 먼저 시험**해 보고(조용한 장면 · 여럿이 있는 장면 · 빛이 터지는 장면) 마음에 들면 나머지를 만들어요.
- 만든 조각마다 얼굴이 바뀌지 않는지 · 손과 팔 수 · 곰의 수 · 푸언니 크기를 봐요. 이상하면 같은 프롬프트로 다시 만들어요.
- 1쪽 · 회상 장면 · 21쪽 · 60번의 푸언니는 **움직이지 않는 인형**이에요. 움직이면 다시 만들어요.
- 48번에서 **파랑이네 집은 끝까지 깜깜해야** 해요(2탄으로 이어지는 단서).
"""

def md(S):
    t = sum(o["sec"] for o in S); L = [INTRO.format(n=len(S), c=sum(len(o["mv"]) for o in S), t=f"{int(t // 60)}분 {int(t % 60)}초", neg=NEG)]
    for o in S:
        if o["p"] in CHAP and S[o["n"] - 1]["p"] != o["p"]: L.append(f"\n# {CHAP[o['p']]}\n")
        L.append(f"## {o['n']:02d}번 · {'표지' if not o['p'] else str(o['p']) + '쪽'} (그림: {o['name']}.jpg)\n\n<img src=\"https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-{o['img']}.webp\" width=\"420\">\n")
        L += [f"- {k}<br>{e}" for k, e in zip(o["ko"], o["en"])]
        L.append(f"\n녹음 {o['sec']:.0f}초 → 영상 {' + '.join(f'{c}초' for c in o['clip'])}\n")
        for i, x in enumerate(o["pr"]): L.append(("이어서(앞 조각의 마지막 화면을 올려요)\n\n" if i else "") + f"```text\n{x}\n```\n")
    return "\n".join(L)

def whole(S):
    """장면 여러 개를 한꺼번에 받는 AI용 — 장마다 한 덩어리(본문은 실명을 뺀 영어)"""
    L, st = [], [0, *(next(o["n"] for o in S if o["p"] == p) for p in list(CHAP)[1:]), len(S)]
    for i, (a, b) in enumerate(zip(st, st[1:])):
        L.append(f"========== {list(CHAP.values())[i]} (여기부터 다음 줄까지 복사 · 그림 {S[a]['name']} ~ {S[b - 1]['name']} 를 함께 올려요) ==========\n")
        L.append("Make one animated storybook video from the attached images. Use each image as the first frame of its shot, in this exact order. Do not redraw or replace the images. "
                 "Keep the 4:3 aspect ratio. No generated voices, no subtitles: the STORY lines explain what happens and the narration is recorded separately.\n\nSTYLE: " + STYLE +
                 "\n\nCHARACTERS: Big Sister = pink star pajamas, two low ponytails (tallest child). Little Sister = pale yellow pajamas with a front pocket, short hair with a tiny top ponytail. "
                 "Pu Unni = the small yellow cloth bear with a pink headband and pink dress, half of Little Sister's height. Mom bear = white apron. Dad bear = round glasses and knitted vest. "
                 "Kongi = small bear with a green cap. Mongi = small bear with a purple ribbon. Apple Pu = small bear with a red apple hat.\n\nAVOID: " + NEG + "\n")
        for o in S[a:b]:
            L.append(f"SHOT {o['n']:02d} | image {o['name']}.jpg | {round(o['sec'])} seconds\nSTORY: {' '.join(map(nameless, o['en']))}\nMOTION: {' Then: '.join(o['mv'])}\n")
    return "\n".join(L)

def main():
    S = read(); doc = md(S); open("docs/art/prompts/pu-ani.md", "w", encoding="utf8").write(doc)
    print("그림", len(S), "조각", sum(len(o["mv"]) for o in S), "영상 초", sum(sum(o["clip"]) for o in S), "녹음 초", round(sum(o["sec"] for o in S)), "가장 긴 프롬프트", max(len(x) for o in S for x in o["pr"]))
    if len(sys.argv) < 2: return
    from concurrent.futures import ThreadPoolExecutor
    from PIL import Image
    out = sys.argv[1]
    for d in ("1_그림", "2_녹음_한국어", "2_녹음_영어"): os.makedirs(f"{out}/{d}", exist_ok=True)
    def one(o):
        Image.open(f"public/art/tales/pu/pu-{o['img']}.webp").convert("RGB").save(f"{out}/1_그림/{o['name']}.jpg", quality=90)
        for l, d in (("ko", "2_녹음_한국어"), ("en", "2_녹음_영어")):
            fs = [rec(t, l) for t in o[l]]
            f = "".join(f"[{i}:a]aresample=24000,apad=pad_dur={GAP}[a{i}];" for i in range(len(fs))) + "".join(f"[a{i}]" for i in range(len(fs))) + f"concat=n={len(fs)}:v=0:a=1"
            subprocess.run(["ffmpeg", "-v", "error", "-y", *sum((["-i", x] for x in fs), []), "-filter_complex", f, "-ac", "1", "-b:a", "96k", f"{out}/{d}/{o['name']}.mp3"], check=True)
    with ThreadPoolExecutor(4) as ex: list(ex.map(one, S))
    txt = re.sub(r"<img[^>]*>\n\n?", "", doc).replace("<br>", "\n  ").replace("> 회색 칸 오른쪽 위의 복사 단추를 누르면 프롬프트가 통째로 복사돼요. ", "> ```text 와 ``` 사이가 복사할 프롬프트예요. ")
    open(f"{out}/3_장면별_본문과_프롬프트.txt", "w", encoding="utf-8-sig").write(txt)
    open(f"{out}/4_장마다_한번에_프롬프트.txt", "w", encoding="utf-8-sig").write(whole(S))
main()
