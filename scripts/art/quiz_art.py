# 퀴즈 그림(이모지)을 그림책 화풍으로 바꾸기: 퀴즈에서 자주 나오는 그림부터 프롬프트를 만들어요
#   python3 scripts/art/quiz_art.py [개수=200]
# - src/quiz/ 의 문제에 이모지가 몇 번 나오는지 세어 많은 순으로 골라요
# - 버튼·표시용 기호(별·하트·체크·화살표·숫자·얼굴 등)는 빼요(앱 곳곳의 표시라 그대로 둬요)
# - docs/art/prompts/quiz.md 를 만들어요. 파일 이름: em-<이모지 코드>.png → public/art/emoji/<코드>.webp
import os, re, glob, sys, collections, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tale_art import STYLE, GREEN_RULE, block

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
RE = re.compile("(?:[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B50\u2B55\u231A-\u23FF])\ufe0f?(?:\u200d[\U0001F300-\U0001FAFF\u2600-\u27BF]\ufe0f?)*")
BAD = ["MARK", "SIGN", "ARROW", "BUTTON", "SQUARE", "KEYCAP", "SPEAKER", "CHECK", "CROSS", "EXCLAMATION", "QUESTION", "HEART", "STAR", "SPARKLE",
       "FACE", "DIGIT", "SYMBOL", "CIRCLE", "DIAMOND", "TRIANGLE", "LETTER", "BLOCK", "NUMBER", "INPUT", "CHART", "PLUS", "MINUS", "DIVISION",
       "MULTIPL", "TROPHY", "MEDAL", "PARTY", "CONFETTI", "BALLOON"]
key = lambda s: "-".join(f"{ord(c):x}" for c in s if ord(c) != 0xFE0F)

def pick(n=200):
    cnt = collections.Counter()
    for f in glob.glob(os.path.join(ROOT, "src", "quiz", "**", "*.ts"), recursive=True):
        for m in RE.findall(open(f, encoding="utf-8").read()): cnt[m.replace("\ufe0f", "")] += 1
    keys = set(open(os.path.join(ROOT, "src", "art", "emojiSet.ts"), encoding="utf-8").read().split('"')[1].split())
    out = []
    for e, c in cnt.most_common():
        try: nm = " ".join(unicodedata.name(ch) for ch in e if ch not in "\u200d\ufe0f")
        except ValueError: continue
        if any(b in nm for b in BAD) or key(e) not in keys: continue
        out.append((e, c, nm.lower()))
    return out[:n]

# 이모지 이름만으로는 헷갈리는 그림은 무엇을 그릴지 한국어로 콕 집어 줘요
HINT = {
    "1f9fc": "하얀 비누 한 개와 비누 거품 몇 방울(얼굴 없음)",
    "1f3c3": "두 팔을 흔들며 신나게 달리는 아이 한 명",
    "1f440": "사람의 두 눈만(동그란 까만 눈동자와 속눈썹, 동물이나 얼굴 전체가 아님)",
    "1f443": "사람의 코 하나만 옆에서 본 모습(얼굴 전체가 아님)",
    "1f442": "사람의 귀 하나만 옆에서 본 모습(동물 귀가 아님)",
    "1f526": "켜진 손전등 하나, 앞으로 노란 빛줄기",
    "1f4c5": "달력 한 장, 칸만 있고 글자·숫자는 없음",
    "1f342": "바닥에 떨어진 주황·빨강 낙엽 세 장",
    "1f6b6": "앞을 보고 천천히 걸어가는 아이 한 명",
    "1f444": "사람의 입술만(빨간 입술, 얼굴 전체가 아님)",
    "1f30c": "밤하늘에 반짝이는 은하수와 작은 별들이 그려진 둥근 그림",
    "1f577": "다리가 여덟 개인 귀여운 까만 거미 한 마리(무섭지 않게)",
    "1f693": "흰색과 파란색의 한국 경찰차 한 대, 지붕에 빨강·파랑 경광등(글자 없음)",
    "1f3ca": "물안경을 쓰고 물속에서 팔을 저으며 수영하는 아이 한 명, 둘레에 파란 물결",
    "1f6b4": "헬멧을 쓰고 자전거를 타는 아이 한 명",
    "1f647": "두 손을 모으고 허리를 숙여 공손히 인사(절)하는 아이 한 명을 옆에서 본 모습",
    "1f4c4": "아무것도 쓰이지 않은 하얀 종이 한 장, 한쪽 귀퉁이가 살짝 접힘",
}

def prompt(e, nm, k=""):
    if k in HINT:
        return f"{STYLE}\n{GREEN_RULE}\n[그림] {HINT[k]}. 이모지 {e} 가 뜻하는 것을 그림책 그림으로, 글자·숫자 없이."
    person = any(w in nm for w in ["person", "man", "woman", "boy", "girl", "child", "baby", "teacher", "princess", "older", "people"])
    who = "사람은 둥근 3등신의 귀여운 한국 아이·어른으로, 한 명만." if person else "그 물건(또는 동물) 하나만, 사람·손은 그리지 않음."
    return f"{STYLE}\n{GREEN_RULE}\n[그림] 이모지 {e} 가 뜻하는 것({nm})을 그림책 그림으로. {who} 아이가 한눈에 무엇인지 알아보게 가장 흔한 모습으로."

def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    L = pick(n)
    out = [f"# 퀴즈 그림 프롬프트 — 자주 나오는 {len(L)}개 (단색 초록 배경)\n",
           "> 퀴즈 문제에 많이 나오는 순서예요(괄호 안은 문제 속 등장 횟수). 다 만들면 `scripts/art/process.py`가 `public/art/emoji/`에 넣어요.\n"]
    for i, (e, c, nm) in enumerate(L, 1):
        out.append(f"\n## {i}. {e} {nm} ({c}번) — `em-{key(e)}.png`\n\n" + block(prompt(e, nm, key(e))))
    open(os.path.join(ROOT, "docs", "art", "prompts", "quiz.md"), "w", encoding="utf-8").write("".join(out))
    print(len(L), "개")

if __name__ == "__main__":
    main()
