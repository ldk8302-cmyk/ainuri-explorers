# 🎬 「푸언니 마을의 노란 등불」 영화 같은 애니메이션 — 캐릭터는 기준 시트 그대로, 배경 그림은 참고만, 장면은 새로 연출(reference to video)
#   python3 scripts/story/pu_film.py          → docs/art/prompts/pu-film.md
#   python3 scripts/story/pu_film.py <폴더>   → 위의 것 + 기준판 · 장소 참고 그림 · 클립별 녹음 · 글 파일
# 글과 녹음은 앱 그대로예요. 녹음 한 줄 = 장면 하나 이상(" // "로 나눠요), 시간은 녹음 길이에서 저절로 계산해요. 프롬프트에 실명은 쓰지 않아요
import json, math, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import pu_film_refs
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
GAP, MAX = .5, 15  # 줄 사이 쉬는 초 · 클립 하나의 가장 긴 초

SHEET = {"C1": "언니", "C2": "동생", "C3": "푸언니", "C4": "엄마아빠", "C5": "친구들", "C6": "마을곰"}
WHO = [  # 글에 나오는 이름 → 시트 · 한 줄 생김새
 ("Big Sister", "C1", "Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks"),
 ("Little Sister", "C2", "Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks"),
 ("Pu", "C3", "Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height"),
 ("Mom Bear", "C4", "Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister"),
 ("Dad Bear", "C4", "Dad Bear: big yellow cloth bear, round glasses, brown knitted vest, slightly taller than Big Sister"),
 ("Kongi", "C5", "Kongi: Pu-sized yellow bear, green cap, no dress"),
 ("Mongi", "C5", "Mongi: Pu-sized yellow bear, purple ribbon on one ear, no dress"),
 ("Apple Bear", "C5", "Apple Bear: Pu-sized bear in a red apple costume with a stem and leaf on the hood"),
 ("Grandpa Bear", "C6", "Grandpa Bear: big yellow bear, white moustache and eyebrows, gray scarf, cane"),
 ("Baker Bear", "C6", "Baker Bear: big yellow bear, white chef hat, floury apron"),
 ("Baby Bear", "C6", "Baby Bear: tiny yellow bear, blue bib, pacifier"),
 ("Grandma Bear", "C6", "Grandma Bear: big yellow bear, round glasses, pink knitted shawl, long cream skirt"),
]
PLACE = {  # 장소 참고 그림: 이름 → (책 쪽, 설명)
 "room": ("L1_아이방_밤", "03", "the sisters' real bedroom at night: wooden bed, navy blanket with yellow stars, window with curtains, round rug"),
 "warm": ("L0_아이방_저녁", "01", "the sisters' real bedroom in the evening: wooden bed, navy blanket with yellow stars, warm bedside lamp"),
 "tunnel": ("L2_이불터널", "04c", "an endless round tunnel inside the navy blanket, walls of cloth with glowing yellow stars"),
 "village": ("L3_마을풍경", "05", "a valley village made of cloth: patchwork roofs, yarn trees, cotton clouds, button flowers, a yellow lantern in every window, navy night sky"),
 "street": ("L4_마을길", "05c", "the cloth village street at night: cobblestones, patchwork roofs, street lamps, yellow windows"),
 "square": ("L5_빵집광장", "06", "the small village square at night in front of a patchwork bakery with glowing windows"),
 "house": ("L6_푸언니집앞", "07", "the front yard of Pu's patchwork house at night: heart window door, glowing lantern, button flowers, quilt path"),
 "pillow": ("L7_베개언덕", "08b", "Pillow Hill at night: a hill made of giant soft pillows beside a meadow of button flowers"),
 "kitchen": ("L8_부엌", "09b", "Pu's cozy kitchen at night: fireplace, checked cloth, dried lavender, a lantern in the window"),
 "window": ("L9_부엌창가", "10", "the kitchen window at night, looking out over the cloth village"),
 "party": ("L10_언덕잔치", "11b", "a night party on the village hill: strings of paper lanterns, long table with a purple soup pot and star bread, quilt ground"),
 "dark": ("L11_꺼진잔치", "12c", "the same party hill after all lanterns went out: deep navy moonlight, dark lanterns on strings"),
 "hill": ("L12_깜깜한언덕", "13", "a tall stitched cloth hill in deep navy night, a huge unlit cloth lantern on its top, wind"),
 "climb": ("L13_언덕길", "14", "a windy stitched path climbing the dark hill, the unlit village far below, white ribbons of wind"),
 "lantern": ("L14_큰등불", "15b", "the hilltop: one huge round patchwork cloth lantern, three times taller than Mom Bear, dark village below"),
 "nursery": ("L15_어린이집회상", "15c", "a soft sunny memory of a bright white kindergarten room, faded white edges"),
 "toyroom": ("L16_방회상", "16b", "a soft sunny memory of the sisters' bedroom floor in daytime, faded white edges"),
 "glow": ("L17_켜진등불", "16", "the hilltop with the huge patchwork lantern shining bright gold"),
 "homes": ("L18_할머니집", "17b", "a cloth village street at night where lanterns are coming back on, golden sparks in the air"),
 "blue": ("L19_파랑이집", "17c", "one small house with a blue patchwork roof, completely dark, among glowing houses"),
 "bell": ("L20_집앞계단", "18b", "quilted steps in front of Pu's house, a clock tower with a blank face, a small bell, a glowing lantern"),
 "road": ("L21_이불길", "20", "a road made of the navy star blanket, winding above the clouds, the tiny glowing village far away"),
 "morning": ("L22_아이방_아침", "21b", "the sisters' real bedroom in fresh morning sunlight, navy star blanket"),
 "sill": ("L23_밤창가", "22b", "the bedroom window at night, one bright yellow star in the sky"),
}
TOY = "Pu is only a cloth toy in this clip: she never moves, blinks or changes expression by herself."
# 쪽: [(장소, 장면 연출)…] 녹음 한 줄에 하나씩
F = {
1: [("warm", "Wide shot outside the bedroom window at dusk; the camera glides through the curtains into the cozy room where Big Sister fluffs her pillow and Little Sister rolls across the bed"),
    ("warm", "Medium shot: Big Sister leans back, cradles Pu, sings and rocks her from side to side // Close-up: her fingers tuck the blanket under Pu's chin"),
    ("warm", "Full shot: Little Sister springs up on the mattress, turns around and shakes her bottom left and right, the bed bouncing under her // she spins to face Big Sister and stretches out both arms, begging"),
    ("warm", "Over Little Sister's shoulder: Big Sister shakes her head, swings Pu away to her other side and turns her back"),
    ("warm", "Close-up: Little Sister drops down to sit with a bounce, crosses her arms and pushes out her lower lip")],
2: [("room", "Slow pan across the dark sleeping room; outside the window a yellow light blinks on and off, its glow sweeping over the floor and up the bed"),
    ("room", "Low close-up at pillow height: Pu's toe wiggles, then she pushes herself up, tiptoes over the pillow and taps Big Sister's cheek with her paw // she leans in and whispers into Big Sister's ear"),
    ("room", "Extreme close-up: Big Sister's eyes snap open, the yellow light reflected in them"),
    ("room", "Her point of view: Pu stands on the blanket, twirls once and waves hello with both arms"),
    ("room", "Medium wide: Little Sister throws off the blanket, jumps to her feet on the bed and points at Pu with her whole arm, bouncing with excitement")],
3: [("room", "Medium shot: Pu hops along the blanket, puts a paw on her chest and invites the sisters, swinging her arms"),
    ("room", "Close-up: Big Sister tilts her head, looks around the room and opens one hand, puzzled"),
    ("room", "Pu climbs onto a pillow like a small stage and spreads her arms wide to show a big cozy house // Little Sister crawls close and listens with her chin on her hands"),
    ("room", "Slow push-in on Big Sister: her mouth slowly opens, she sits back on her heels and looks at Pu in a new way"),
    ("room", "Pu runs across the bed, leaps up to the window sill and points outside // Over her shoulder: far away on the dark horizon one golden light twinkles")],
4: [("room", "Low angle: Pu slides down from the bed post, takes the corner of the star blanket with both paws and lifts it; golden light spills out over her face"),
    ("tunnel", "The camera dives under the blanket: the dark cloth opens into an endless tunnel and stars light up one after another into the distance"),
    ("room", "Medium shot: Big Sister leans in to look, then steps back and hugs her own arms, golden light flickering on her face"),
    ("room", "Little Sister dives head first under the blanket, her feet kicking and vanishing // her face pops out again from the glowing hole, she waves her sister in"),
    ("tunnel", "The camera flies backward through the tunnel as Little Sister, Pu and Big Sister crawl fast toward us, then bright light bursts and all three tumble out")],
5: [("village", "The camera rises from the three characters on a hilltop up through soft cotton clouds that roll and part"),
    ("village", "Tracking shot beside Little Sister running under a yarn tree; fluffy yarn leaves brush her hair and float down"),
    ("village", "Low close-up: button flowers pop open one by one as Pu skips past them"),
    ("village", "Big sweeping aerial shot: the whole valley appears, windows light up with yellow lanterns like a wave"),
    ("village", "Medium shot: Little Sister grabs Big Sister's sleeve, pulls her forward and points far down the hill"),
    ("street", "Reveal: the camera turns to a street full of yellow village bears who look like Pu, all turning around and waving")],
6: [("square", "Tracking shot: Little Sister runs across the square and jumps into a hug around Grandpa Bear's belly; he wobbles"),
    ("square", "Close-up: Grandpa Bear looks down, his moustache lifts and he chuckles, patting her head"),
    ("square", "Little Sister lets go, spins and hugs Baker Bear around the waist from the side"),
    ("square", "Baker Bear jumps in surprise, his chef hat pops up and a cloud of flour bursts into the air"),
    ("square", "Little Sister bends down, scoops up Baby Bear and hugs it cheek to cheek, very sure this time"),
    ("square", "Close-up: Baby Bear's pacifier drops, its mouth opens wide and it cries; Little Sister freezes with round eyes // Wide shot: Big Sister, Pu, Grandpa Bear and Baker Bear bend over laughing, holding their bellies")],
7: [("house", "Long lens shot: Mom Bear runs down the lantern-lit path with open arms, apron flying, Dad Bear behind her holding his glasses"),
    ("house", "Low tracking shot behind Pu: she drops everything and runs on her short legs, arms wide open"),
    ("house", "Mom Bear drops to her knees, catches Pu in the air and spins her around into a tight hug; Dad Bear wraps his arms around both"),
    ("house", "Medium two-shot: Little Sister tugs Big Sister's sleeve, tilts her head and whispers a question"),
    ("house", "Close-up: Big Sister watches the hug, smiles and gently bumps her shoulder against Little Sister")],
8: [("pillow", "Kongi and Mongi race in from the left, skid to a stop in front of Pu and high-five her // Kongi points up at the giant hill of pillows and runs"),
    ("pillow", "Apple Bear hops in with big bouncy jumps, the leaf on the hood flapping, and lands beside Pu"),
    ("pillow", "Tracking shot: Little Sister sprints past all the bears and climbs the pillows on hands and knees, one fist in the air"),
    ("pillow", "Little Sister rolls down the pillow slope like a ball, pillows puffing, and bumps softly into the last one // she sits up, rubs her head and giggles"),
    ("pillow", "Behind her Pu and Kongi keep rolling; Little Sister stands, brushes off her pajamas, then stops and stares at something in the grass"),
    ("pillow", "Close-up through the grass: a shiny blue button, as big as a cookie, lies between the flowers; her small hand reaches in and picks it up"),
    ("pillow", "Insert shot: she drops the blue button into her front pocket and pats it twice")],
9: [("kitchen", "Overhead shot: Mom Bear sets a basket of steaming star-shaped bread and bowls of purple soup on the checked table // everyone slides onto the chairs"),
    ("kitchen", "Medium shot: Big Sister happily grabs a star bread and takes a big bite // a bowl of purple soup slides in front of her; she stops chewing and leans away a little, only looking"),
    ("kitchen", "Little Sister lifts her bowl and drinks it all, puts it on a stack of empty bowls and holds it up for more, purple soup around her mouth"),
    ("kitchen", "Pu gasps, jumps off her seat and runs across the rug to a little wooden chair by the fire, hugging its back"),
    ("kitchen", "Close-up gliding along the clean shiny wood of the little chair, firelight running over it; Pu sits down and wiggles in it"),
    ("kitchen", "Dad Bear kneels beside the chair, gives it one last proud wipe with a cloth and opens his arm; Pu leans on him")],
10: [("window", "Big Sister walks to the window, stands on her toes and looks closely at the glowing yellow lantern, light dancing on her face"),
     ("window", "Mom Bear comes up beside her, lifts the lantern and answers with a warm smile"),
     ("window", "Close-up: Mom Bear holds the lantern between them, one paw on her heart, golden light glowing on both faces"),
     ("window", "The camera glides out through the window over glowing roofs, then slows and stops on one single house with a dark window"),
     ("window", "Back inside: Mom Bear points at the dark house; Big Sister rests her chin on the sill and listens")],
11: [("party", "Crane shot: strings of lanterns light up one after another above the hill as villagers stream in with bread and drums"),
     ("party", "Little Sister dances in the middle of a ring of clapping bears, spins, jumps and shakes her bottom; Kongi and Mongi copy her"),
     ("party", "Close-up: Big Sister closes her eyes tight, puts a spoon of purple soup into her mouth, waits... her eyes pop open and she smiles"),
     ("party", "Apple Bear leans over the table and shares a secret behind a paw // Pu holds up her own bowl, drinks and licks her lips happily"),
     ("party", "Wide shot: Mom Bear takes Pu's paws and swings her in a dance, both laughing, Dad Bear clapping"),
     ("party", "Slow push-in through the dancers to Big Sister, who stands still and watches Pu, lanterns soft behind her"),
     ("party", "Her point of view: Pu laughs in Mom Bear's arms // Close-up: Big Sister lowers her eyes to her bowl, thinking, with a small wondering smile")],
12: [("party", "Sudden stop: everyone looks up; a huge swirl of dark blue wind rolls over the hill, tablecloth and scarves flying"),
     ("party", "Quick push-in: Kongi grabs his cap with one paw, points at the sky and shouts"),
     ("party", "The camera races along the string of lanterns as they go out one by one, each with a puff of smoke, darkness chasing the light"),
     ("party", "Dad Bear runs forward against the wind, arms up, his glasses slipping, and calls to everyone"),
     ("dark", "Wide shot: the glowing star blanket road at the edge of the hill rolls itself up and slips away into the dark like a shy snake"),
     ("dark", "Little Sister feels for her sister's hand and presses close // Big Sister kneels, pulls her into a hug and strokes her back; Little Sister's shoulders relax")],
13: [("hill", "Pu jumps onto a rock and points up; the camera tilts up the long dark hill to the huge unlit lantern on top"),
     ("hill", "Kongi charges up the slope with pumping arms, slower and slower, until a gust lifts him off his feet"),
     ("hill", "Kongi comes rolling and bouncing down like a ball of cotton, paws waving, funny and unhurt // he lands in Pu's arms and both sit down with a bump"),
     ("hill", "From behind Big Sister, very low: she looks tiny in front of the huge dark hill // Close-up: her hand presses on her chest, wind in her hair"),
     ("hill", "Slow push-in: Big Sister lifts Pu into her arms, hugs her, breathes in, and her face turns brave as she takes the first step")],
14: [("climb", "Close-up on hands: Little Sister's small hand grabs Big Sister's hand // they look at each other and nod"),
     ("climb", "Side tracking shot: both lean into the wind and push forward step by step, hair and pajamas flapping, Pu held tight"),
     ("climb", "Little Sister's legs give up; she plops down on the path, arms hanging, and shakes her head"),
     ("climb", "Big Sister crouches down, smiles and starts to sing, swaying // Little Sister's foot taps, then she jumps up and shakes her bottom to the song while marching uphill"),
     ("climb", "Close-up: Pu, in Big Sister's arms, reaches up and whispers in her ear; Big Sister hugs her more tightly"),
     ("climb", "Big heroic crane shot: the two sisters climb the last steps, Big Sister pulls Little Sister up, and the huge dark lantern rises before them")],
15: [("lantern", "Big Sister walks around the huge lantern, touching the cloth, then turns with empty hands; Little Sister peeks into its round dark hole"),
     ("lantern", "Medium shot: Pu, standing on the lantern's base, puts both paws on her heart, then opens them toward the lantern"),
     ("nursery", "Close-up of Big Sister closing her eyes, dissolving into a sunny memory: Big Sister alone on a rug in a white top and pink dress, holding on to her skirt"),
     ("nursery", "In the memory she pulls Pu out of her backpack, hugs her, and a smile slowly grows as sunlight fills the room"),
     ("lantern", "Extreme close-up inside the dark lantern: a single golden spark pops into life and floats"),
     ("lantern", "The camera pulls back: the spark is only a tiny dot inside the giant dark lantern, the sisters and Pu leaning in to look")],
16: [("toyroom", "Little Sister looks down shyly and speaks, dissolving into a sunny memory: in a yellow T-shirt and blue shorts she bounces Pu on her knees and tells her a secret, showing a thumbs-up"),
     ("lantern", "Close-up: Big Sister turns to Little Sister, eyes growing wide and shiny, the tiny golden light between them"),
     ("lantern", "Big Sister opens her arms and pulls Little Sister and Pu into one big hug; they rock and sing with closed eyes, the light behind them beating brighter like a heart"),
     ("glow", "The huge lantern bursts into golden light; a ring of light rolls outward over the hill, the wind stops, sparks rise around the hugging sisters")],
17: [("homes", "The wave of light reaches the village: Grandma Bear steps out of her door, cups her paws and calls to the sky // the lantern beside her flashes on"),
     ("homes", "Mongi leaps onto a doorstep, throws both arms up and cheers // the lantern next to her bursts on in a shower of sparks"),
     ("village", "Aerial shot flying over the village: lanterns light up street by street, and the star blanket road unrolls down from the sky"),
     ("village", "Very wide shot: the shining village below mirrors the starry sky; Big Sister, Little Sister and Pu are small figures on the hill"),
     ("blue", "The camera flies down and slows: Little Sister stops in front of one completely dark house, tilts her head and touches her pocket")],
18: [("bell", "Close-up: a small bell swings twice, ringing; the camera drops down to Big Sister and Pu on the steps"),
     ("bell", "Big Sister looks at her toes, draws a circle with one foot, then shyly looks at Pu and asks"),
     ("bell", "Pu jumps up, spreads her arms, points far away and then at Big Sister's heart, and holds up two paws, beaming // she hops into Big Sister's lap"),
     ("bell", "Close-up: Big Sister laughs, a tiny happy tear in the corner of her eye // Pu stands on tiptoe and dries it with soft pats, and they touch foreheads")],
19: [("house", "Close-up: Mom Bear's paws finish the last stitch of a shiny yellow button on the sole of Pu's right foot // Pu wiggles the foot, presses the button and it glows once"),
     ("house", "Mom Bear opens her arms wide; Big Sister and Little Sister run in and she lifts both off the ground in a hug"),
     ("house", "Medium shot: Big Sister takes Pu's paw, nods and promises with a bright smile"),
     ("house", "Little Sister pushes in front, stretches out all ten fingers and hops; Dad Bear and Mom Bear burst out laughing")],
20: [("road", "Tracking shot from behind on the star road above the clouds: Big Sister, Pu and Little Sister walk hand in hand, then Pu slows and looks back"),
     ("road", "Her point of view: far away at the end of the road tiny Mom Bear and Dad Bear wave in front of the glowing village"),
     ("road", "Pu runs a few steps back, jumps and waves both arms high, calling"),
     ("road", "Long shot: Dad Bear lifts Mom Bear up so she can wave higher, both calling back"),
     ("road", "The camera pulls away and up: the village shrinks to one golden point of light"),
     ("road", "The point of light floats up into the night sky and becomes a twinkling yellow star; Big Sister, Little Sister and Pu sit side by side, seen from behind, watching it")],
21: [("morning", "Sunlight slides across the star blanket to Pu, lying still between the two sleeping sisters with her stitched smile"),
     ("morning", "Big Sister sits up with messy hair, rubs her eyes, looks under the blanket and finds only the bed sheet"),
     ("morning", "Little Sister jumps up, grabs Pu's right foot and holds it up // Close-up: the yellow button flashes in the sun"),
     ("morning", "Big Sister looks at Pu, then at her sister, and gently puts Pu into Little Sister's arms"),
     ("morning", "Close-up: Little Sister freezes, looks at Pu, then up at her sister with big eyes"),
     ("morning", "Big Sister puts an arm around her; Little Sister hugs Pu, and the sisters fall back laughing onto the pillows")],
22: [("sill", "From outside the window, slowly moving in: Big Sister leans on the sill beside Pu and talks to one yellow star // the star twinkles back"),
     ("sill", "Close-up: soft blue light blinks twice through the cloth of Little Sister's pocket and lights up her chin"),
     ("sill", "Little Sister pulls out the glowing blue button and gasps, remembering // she waves it, points at the sky and tugs her sister toward the bed"),
     ("sill", "Close-up: Big Sister hesitates, bites her lip, then takes Little Sister's hand and squeezes it"),
     ("sill", "The sisters look at the button in the background while the camera pushes in on Pu on the sill: her head turns to us, she winks one eye, and the picture fades to dark")],
}
TITLE = ("village", "Slow aerial glide over the cloth village at night, lanterns twinkling and cotton clouds drifting past, up to a hilltop where Big Sister, Pu and Little Sister stand hand in hand, seen from behind. Leave calm open sky for a title")

STYLE = ("Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. "
         "Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.")
RULE = "Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character."
NEG = "still image, slideshow, only blinking, warping, morphing, melting shapes, sliding feet, changed face, changed hairstyle, changed clothes, changed size, duplicate characters, extra arms, extra fingers, text, letters, subtitles, logo, watermark, photorealistic, plastic 3D look, scary, honey pot"
CHAP = {1: "1장 · 창문에 온 노란 불빛", 6: "2장 · 모두 푸언니를 닮은 마을", 11: "3장 · 깜깜바람이 부는 밤", 17: "4장 · 집이 두 개라서 좋아"}

SHEET_PR = {
 "C1": "one girl. The four pictures show the SAME girl. Two neat French braids ending in low pigtails, light pink pajamas with tiny yellow stars and a button front, long pants, white socks. Leave out the bear, the spoon and the background.",
 "C2": "one toddler girl. The four pictures show the SAME girl. Short black hair with one tiny ponytail standing up on top, pink hair tie, chubby cheeks, pale yellow pajamas with a front pocket and a small bunny picture on the pocket, long pants, white socks. Leave out the bear, flower, button and background. No green stick in her hair.",
 "C3": "one small yellow cloth bear named Pu. Pink headband, green leaf collar, pink dress, brown nose, rosy cheeks. Smooth soles: no buttons on the feet. Leave out all people and the background.",
 "C4": "two big yellow cloth bears: Mom Bear (white apron, bare arms) in the top row and Dad Bear (round brown glasses, brown knitted vest over a cream shirt, brown pants) in the bottom row. Both have the same height. Leave out the small bear, people and background.",
 "C5": "three small cloth bears of the same height, one row each: Kongi (green cap, no clothes), Mongi (purple ribbon on one ear, no clothes), Apple Bear (round red apple costume with a hood, brown stem and green leaf).",
 "C6": "four yellow cloth bears, one row each: Grandpa Bear (white moustache and eyebrows, gray scarf, white shirt, brown vest and pants, cane), Baker Bear (white chef hat, floury white apron, brown pants), Grandma Bear (round glasses, pink knitted shawl, long cream skirt), Baby Bear (tiny, blue bib with a star, blue pacifier). Leave out the children and background.",
}
def sheet_prompt(k):
    turn = "Show the full body from the front, three-quarter, side and back" + (", then a second row with four big close-ups of the face: happy, surprised, pouting or worried, eyes closed" if k in ("C1", "C2", "C3") else " for each character")
    return (f"Make a clean character model sheet for an animated film from the attached reference board. Subject: {SHEET_PR[k]}\n{turn}. Standing in a relaxed pose, head to toe, nothing cut off, nothing overlapping, same scale.\n"
            "Copy the face, hair, proportions, colors and clothes EXACTLY from the reference board. Do not redesign, beautify or change the age. Keep the same soft colored-pencil picture book texture.\n"
            "Plain white background, even light, no shadows, no props, no text, no labels. Landscape 16:9, high resolution.")

def key(t): return re.sub(r"\s+", " ", re.sub("[‘’]", "'", re.sub("[“”]", '"', t))).strip().lower()
def vhash(t):
    x = 0x811c9dc5
    for c in key(t): x = ((x ^ ord(c)) * 0x01000193) & 0xffffffff
    return f"{x:08x}"
def rec(t, l):
    f = f"public/voice/{'ko/' if l == 'ko' else ''}{vhash(t)}.mp3"; assert os.path.exists(f), (t, f); return f
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))

def pack(ls):
    """한 쪽의 줄을 15초 이하 클립으로: 클립 수를 가장 적게, 길이는 고르게"""
    best = {0: ((0, 0), [])}
    for j in range(1, len(ls) + 1):
        for i in range(j):
            s = sum(x["sec"] for x in ls[i:j])
            if math.ceil(s) <= MAX and i in best:
                (n, v), c = best[i]; cand = ((n + 1, v + s * s), c + [ls[i:j]])
                if j not in best or cand[0] < best[j][0]: best[j] = cand
    return best[len(ls)][1]

def read():
    s = open("src/data/stories.ts", encoding="utf8").read(); i = s.index('{ k: "pu",'); b = s[i:s.index("quiz:", i)]
    title, en = re.search(r'title: "(.*?)", en: "(.*?)"', b).groups()
    rows = [json.loads("[" + m + "]") for m in re.findall(r"^    \[(.*)\],?$", b, re.M)]
    mk = lambda ko, e, d: dict(ko=ko, en=e, pl=d[0], shots=d[1].split(" // "), sec=dur(rec(ko, "ko")) + GAP)
    out = [dict(p=0, ls=[mk(title, en, TITLE)])]; out[0]["ls"][0]["sec"] = 8
    for p in range(1, 23):
        rs = [r for r in rows if r[3] == p - 1]; assert len(rs) == len(F[p]), (p, len(rs), len(F[p]))
        out += [dict(p=p, ls=c) for c in pack([mk(r[0], r[2], d) for r, d in zip(rs, F[p])])]
    for n, o in enumerate(out): o["n"] = n; build(o)
    return out

def build(o):
    txt = " ".join(x for l in o["ls"] for x in l["shots"]); L = o["ls"]
    has = [w for w in WHO if re.search(rf"\b{w[0]}\b", txt)]
    o["refs"] = [(k, f"{k}_{SHEET[k]}") for k in SHEET if k in {w[1] for w in has}]; o["pls"] = list(dict.fromkeys(l["pl"] for l in L))
    num = {k: i + 1 for i, (k, _) in enumerate(o["refs"])}; pn = {k: len(num) + i + 1 for i, k in enumerate(o["pls"])}
    o["sec"] = max(4, math.ceil(sum(l["sec"] for l in L))); t, rows = 0, []
    ends = []
    for l in L:
        w = l["sec"] / len(l["shots"])
        for x in l["shots"]: t += w; ends.append((round(t * 2) / 2, x, l["pl"]))
    ends[-1] = (o["sec"],) + ends[-1][1:]; a = 0; prev = None
    for k, (e, x, pl) in enumerate(ends, 1):
        rows.append(f"[{a:g}-{e:g}s] {('@Image%d place. ' % pn[pl]) if len(pn) > 1 and pl != prev else ''}{x}."); assert e > a, o; a, prev = e, pl
    note = []
    if o["p"] in (1, 21): note.append(TOY)
    if o["p"] == 22: note.append(TOY.replace("in this clip", "until the final wink") if any("winks" in x for x in ends_txt(L)) else TOY)
    if any(p in ("nursery", "toyroom") for p in o["pls"]): note.append("Inside the sunny memory Pu is only a cloth toy and does not move by herself. The sister wears daytime clothes there, not pajamas.")
    if o["p"] >= 19 and "C3" in num: note.append("A cookie-sized yellow button is sewn on the sole of Pu's right foot only.")
    if o["p"] in (12, 13, 14): note.append("The mood is exciting, never frightening.")
    if "blue" in o["pls"]: note.append("The dark house stays completely unlit until the end.")
    cast = [f"@Image{num[w[1]]} {w[2]}." for w in has]; place = [f"@Image{pn[k]} place: {PLACE[k][2]}." for k in o["pls"]]
    o["pr"] = "\n".join([f"{o['sec']}-second animated film sequence, {len(rows)} shot{'s' if len(rows) > 1 else ''}, 16:9.", *cast, *place, "", *rows, "", *note, RULE, STYLE, "No spoken voices, no music, no on-screen text; only soft natural sound effects."])
    assert not re.search(r"chae", o["pr"], re.I); assert len(o["pr"]) <= 3000, (o["p"], len(o["pr"]))
    o["name"] = f"{o['n']:02d}_{'표지' if not o['p'] else '%d쪽' % o['p']}"
def ends_txt(L): return [x for l in L for x in l["shots"]]

INTRO = """# 🎬 「푸언니 마을의 노란 등불」 진짜 애니메이션 만들기

> 회색 칸 오른쪽 위의 복사 단추를 누르면 프롬프트가 통째로 복사돼요.

- 책 그림을 움직이는 것이 아니라, **캐릭터만 그대로 두고 장면은 새로 연출**해요. 카메라 · 연기 · 구도가 모두 새것이에요.
- 클립 {n}개 · 장면 {s}개 · 전체 약 {t}(한국어 녹음 길이에 맞췄어요) · 화면은 영화처럼 가로 16:9

## 꼭 이 기능으로 만들어요
**"이미지 → 영상(첫 화면)"이 아니라 "참고 → 영상"** 을 골라요(Reference to Video · Elements · 캐릭터 참고). 첫 화면 칸에 책 그림을 넣으면 예전처럼 그림이 일그러져요.

## 순서
1. **캐릭터 시트 6장**(아래 1부): 그림 AI에 기준판(C1~C6)을 올려 만들어요. 책과 똑같은지 꼼꼼히 보고, 다르면 다시 뽑아요. **여기서 닮아야 영상도 닮아요.**
2. **시험**: **43번(등불이 켜지는 장면)과 12번(여럿이 나오는 장면)** 두 개를 먼저 만들어 봐요.
3. **본 작업**(2부): 클립마다 적힌 그림을 **적힌 순서대로** 올리고 프롬프트를 붙여 넣어요. `@Image1`은 첫 번째로 올린 그림이에요. AI마다 부르는 법이 다르면(@이름 · @Element1) 그것으로 바꿔요.
4. 같은 번호의 녹음을 얹고 이어요. AI가 말소리를 넣으면 꺼요.

## 제외할 것 (Negative prompt 칸이 있으면 똑같이)
```text
{neg}
```

## 만들면서 봐요
- 얼굴 · 옷 · 키 순서(엄마 아빠 곰 > 언니 > 동생 > 푸언니), 손과 팔 수, 같은 인물이 둘 나오지 않는지.
- 1쪽 · 21쪽 · 22쪽 · 회상 속 푸언니는 **움직이지 않는 인형**이에요(22쪽 맨 끝 윙크만 빼고).
- 파랑이네 집은 끝까지 깜깜해요. 노란 단추는 19쪽부터 푸언니 **오른발**에만 있어요.
- **아이들 보호**: 실제 사진은 올리지 않아요. 이름이 나오는 녹음은 편집할 때만 얹고, "공개 갤러리"와 "학습에 쓰기"는 꺼요.
"""
def md(S):
    t = sum(o["sec"] for o in S); L = [INTRO.format(n=len(S), s=sum(len(l["shots"]) for o in S for l in o["ls"]), t=f"{t // 60}분 {t % 60}초", neg=NEG), "\n# 1부 · 캐릭터 시트 6장(그림 AI)\n"]
    for k in SHEET: L.append(f"## {k} {SHEET[k]}\n올릴 그림: 기준판 `{k}_{SHEET[k]}.jpg` → 저장 이름: `시트_{k}_{SHEET[k]}`\n\n```text\n{sheet_prompt(k)}\n```\n")
    L.append("\n# 2부 · 영상 클립\n"); done = set()
    for o in S:
        if o["p"] in CHAP and o["p"] not in done: L.append(f"\n# {CHAP[o['p']]}\n")
        done.add(o["p"]); ups = [f"`시트_{f}`" for _, f in o["refs"]] + [f"`{PLACE[k][0]}`" for k in o["pls"]]
        L.append(f"## {o['name'].replace('_', '번 · ')} ({o['sec']}초)\n\n" + "\n".join(f"- {l['ko']}<br>{l['en']}" for l in o["ls"]) + "\n\n올릴 그림(순서대로): " + " → ".join(ups) + f"\n\n```text\n{o['pr']}\n```\n")
    return "\n".join(L)

def main():
    S = read(); doc = md(S); open("docs/art/prompts/pu-film.md", "w", encoding="utf8").write(doc)
    print("클립", len(S), "초", sum(o["sec"] for o in S), [o["sec"] for o in S], "가장 긴 글", max(len(o["pr"]) for o in S), "참고 그림 최대", max(len(o["refs"]) + len(o["pls"]) for o in S))
    if len(sys.argv) < 2: return
    from concurrent.futures import ThreadPoolExecutor
    from PIL import Image
    out = sys.argv[1]; pu_film_refs.main(f"{out}/1_캐릭터_기준판")
    for d in ("2_장소_참고", "3_녹음_한국어", "3_녹음_영어"): os.makedirs(f"{out}/{d}", exist_ok=True)
    for f, p, _ in PLACE.values(): Image.open(f"public/art/tales/pu/pu-p{p}.webp").convert("RGB").save(f"{out}/2_장소_참고/{f}.jpg", quality=90)
    def snd(o):
        for l, d in (("ko", "3_녹음_한국어"), ("en", "3_녹음_영어")):
            fs = [rec(x[l], l) for x in o["ls"]]; n = range(len(fs))
            f = "".join(f"[{i}:a]aresample=24000,apad=pad_dur={GAP}[a{i}];" for i in n) + "".join(f"[a{i}]" for i in n) + f"concat=n={len(fs)}:v=0:a=1"
            subprocess.run(["ffmpeg", "-v", "error", "-y", *sum((["-i", x] for x in fs), []), "-filter_complex", f, "-ac", "1", "-b:a", "96k", f"{out}/{d}/{o['name'] if not o['p'] else o['name']}.mp3"], check=True)
    with ThreadPoolExecutor(4) as ex: list(ex.map(snd, S))
    open(f"{out}/4_본문과_프롬프트.txt", "w", encoding="utf-8-sig").write(doc.replace("<br>", "\n  ").replace("> 회색 칸 오른쪽 위의 복사 단추를 누르면 프롬프트가 통째로 복사돼요.", "> ```text 와 ``` 사이가 복사할 프롬프트예요."))
if __name__ == "__main__": main()
