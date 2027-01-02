"""이야기 모험 놀이판: 휴대폰 가로(높이 360) 규칙을 가로 화면(.wide)에서도 쓰게 옮겨 적어요 → src/questWide.css
놀이판은 그 규칙 그대로 그린 뒤 .qin 을 통째로 키워요(src/wide.css). src/style.css 의 놀이판 규칙을 고치면 다시 돌려요: python3 scripts/quest_wide.py"""
import re
css = re.sub(r"/\*.*?\*/", "", open("src/style.css", encoding="utf8").read(), flags=re.S)
out, KEY = [], re.compile(r"\.(q[a-z0-9]*|quest|k-[a-z]+)\b")
for m in re.finditer(r"@media ([^{]*)\{", css):
    c = m[1]
    if "portrait" in c or "width" in c or not re.search(r"max-height: ?(4[0-9]\d|5[0-6]\d)px", c): continue
    i, d = m.end(), 1
    while d: d += {"{": 1, "}": -1}.get(css[i], 0); i += 1
    for r in re.finditer(r"([^{}]+)\{([^{}]*)\}", css[m.end():i - 1]):
        sel = [s.strip() for s in r[1].split(",")]
        if not all(KEY.search(s) for s in sel) or any(re.search(r"\.(qtop|qpath|qx|qsay|qnext|qj|qstage|qguide|qbg|qwork)\b", s) or s == ".quest" for s in sel): continue
        b = re.sub(r"([\d.]+)d?vh", lambda v: f"{float(v[1]) * 3.5:.0f}px", r[2]); b = re.sub(r"([\d.]+)d?vw", lambda v: f"{float(v[1]) * 6.6:.0f}px", b)
        out.append(", ".join(".wide .qin " + re.sub(r"^\.quest ", "", s) if not re.match(r"\.k-", s) else ".wide " + s for s in sel) + " {" + b + "}")
open("src/questWide.css", "w", encoding="utf8").write("/* 저절로 만든 파일: scripts/quest_wide.py (고치지 않아요) */\n" + "\n".join(out) + "\n")
print(len(out), "줄")
