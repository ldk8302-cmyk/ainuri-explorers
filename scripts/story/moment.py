# 🎬 장면 프롬프트 틀(모든 책 공통) — 사용자 요청: "대사내용과 앞뒤사정 시점 등 프롬프트 디테일하고 구체적으로 … 표정이 지멋대로야"
#   장면마다 꼭 적어요: before(바로 앞에 무슨 일) · now(지금 이 순간, 때) · line(지금 하는 말과 말투) · faces(나오는 이마다 마음+눈+눈썹+입+몸짓+보는 곳) · after(이 뒤에 무슨 일) · cam(보는 자리)
#   빠지면 멈춰요. 웃지 않는 장면은 smile=() 로 두면 "아무도 웃지 않음"이 자동으로 들어가요
import re
STYLE = "Children's picture book illustration, square 1:1 (1024x1024), soft colored pencil and gouache texture, warm brown outlines. "
FACE = ("THE FACES TELL THE STORY. Draw every feeling big and clear, so that a five-year-old who cannot read understands it at once. The attached pictures show only how the characters look: do NOT copy their smiles or poses. ")
RULE = (" Every head, hand, paw and foot is fully inside the frame with some space above and below. No text, no letters, no speech bubbles, no borders, no logos. Original designs only; do not copy any movie or cartoon character.")
PARTS = ("eyes", "brow", "mouth", "look|watch")   # 얼굴 글에 꼭 있어야 하는 것: 눈 · 눈썹 · 입 · 보는 곳
def scene(name, cast, before, now, line, faces, after, cam, extra="", smile=(), edit=""):
    """cast: {열쇠: (이름, 생김새)} · faces: {열쇠: (마음, 얼굴과 몸짓)} · smile: 이 장면에서 웃어도 되는 이"""
    o = [edit or STYLE, f"STORY MOMENT. Just before: {before} Right now: {now} " + (f"Spoken now: {line} " if line else "") + f"Next: {after} ", FACE]
    for k, (feel, how) in faces.items():
        miss = [p for p in PARTS if not re.search(p, how)]
        assert not miss, (name, k, "얼굴 글에 빠진 것", miss)
        assert k in smile or not re.search(r"(?<!not )(?<!no )\b(smil|grin|giggl|laugh)", how), (name, k, "웃지 않는 장면인데 웃는 말이 있어요")
        o.append(f"{cast[k][0]} feels {feel}: {how} ")
    no = [cast[k][0] for k in faces if k not in smile]
    if no: o.append(("Nobody in this picture smiles. " if len(no) == len(faces) else "NOT smiling at all: " + ", ".join(no) + ". "))
    o.append(f"CAMERA: {cam} ")
    if extra: o.append(extra + " ")
    o.append("LOOKS: " + "; ".join(f"{cast[k][0]} is {cast[k][1]}" for k in faces) + ".")
    return re.sub(r"(?<=[.!?] )[a-z]", lambda m: m.group().upper(), "".join(o)) + RULE

def fix(name, cast, before, now, line, faces, after, extra="", smile=(), kids=False, ratio="square 1:1"):
    """이미 있는 그림의 표정만 고치기: 표정을 맨 앞에 · 이야기 · 그대로 둘 것 · 끝내기 전 확인(줄을 나눠 읽기 쉽게)"""
    scene(name, cast, before, now, line, faces, after, "-", extra, smile)  # 빠진 것 · 웃는 말 검사
    N = {k: cast[k][0] for k in faces}; up = lambda t: re.sub(r"(?<=[.!?] )[a-z]", lambda m: m.group().upper(), t[0].upper() + t[1:])
    o = ["Edit the attached picture. It is one page of a picture book for children. THE FACES ARE WRONG for this moment of the story. Repaint the faces and the body language exactly as written here.", "",
         "FACES (the most important part; draw every feeling big and clear):"]
    o += [f"{i}. {up(N[k])}: {f.upper()}. {up(how)}" for i, (k, (f, how)) in enumerate(faces.items(), 1)]
    no = [N[k] for k in faces if k not in smile]
    if no: o.append("NO SMILE for " + ", ".join(no) + ": no upturned mouth corners, no happy cheeks.")
    o += ["", "STORY MOMENT:", up("Before: " + before), up("Now: " + now)] + ([up("Words spoken now: " + line)] if line else []) + [up("Next: " + after)]
    if extra: o += ["", "ALSO: " + extra]
    o += ["", f"KEEP EXACTLY AS IT IS: the place, light, colors, drawing style, clothes, hair, body sizes, all things, the number of characters, the camera and the picture shape ({ratio}). Characters not listed above do not change."]
    if kids: o.append("The children must stay recognizable: the same face shape, eyes, hair, age and clothes. Only their feelings change.")
    o += ["", "CHECK BEFORE YOU FINISH: " + " ".join(f"Does {n} look {f}?" for n, f in ((N[k], faces[k][0]) for k in faces)) + " A five-year-old who cannot read must see it at once. If not, make the face stronger.",
          "No text, letters, speech bubbles, borders or logos. Original designs only."]
    return "\n".join(o)
