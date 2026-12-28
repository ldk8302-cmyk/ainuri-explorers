# 🗣️ 화면 글 → 읽을 글: 숫자를 우리말로(12개 → 열두 개, 7시 30분 → 일곱 시 삼십분), 낱자 · 기호 · 그림 글자 정리
import re
D="영일이삼사오육칠팔구"
def num(n):
    if n==0: return "영"
    o=""; 
    if n>=10000: k=n//10000; o+=("" if k==1 else num(k))+"만 "; n%=10000
    for u,w in ((1000,"천"),(100,"백"),(10,"십")):
        k=n//u; n%=u
        if k: o+=("" if k==1 else D[k])+w
    return (o+(D[n] if n else "")).strip()
CNT={1:"한",2:"두",3:"세",4:"네",5:"다섯",6:"여섯",7:"일곱",8:"여덟",9:"아홉",10:"열"}; MON={6:"유",10:"시"}; TEN={1:"열",2:"스물",3:"서른",4:"마흔",5:"쉰",6:"예순",7:"일흔",8:"여든",9:"아흔"}
def cnt(n): return num(n) if n<1 or n>99 else "스무" if n==20 else CNT.get(n) or TEN[n//10]+(CNT[n%10] if n%10 else "")   # 세는 말 앞: 열두 개 · 스무 명
UNIT=re.compile(r"(\d+) ?(번째|번(?![을과이은])|개(?!월)|장|명|마리|시간|시(?!작)|칸|살|달(?!러)|벌|그루|걸음|권|송이|바퀴|판|묶음|글자|조각|켤레|자루|문제|대(?![0-9]))")
SYM={"🍎":"사과","🍓":"딸기","🌵":"선인장","○○가":"무엇무엇이","○○":"무엇무엇","❓":"물음표","🔊":"소리","🤖":"로봇","⭐":"별","ㄱ":"기역","ㄴ":"니은","ㄷ":"디귿","ㄹ":"리을","ㅁ":"미음","ㅂ":"비읍","ㅅ":"시옷","ㅇ":"이응","TV":"티브이"," · ":", "}
def read(t):
    for a,b in SYM.items(): t=t.replace(a,b)
    t=re.sub("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F]","",t).replace("……","...").replace("…","...").replace("‘","").replace("’","").replace("•",". ")
    t=re.sub(r"^[+−×=] (?=[가-힣])","",t.strip()); t=re.sub(r"\(([^)]*)\)",r", \1,",t); t=re.sub(r"\s*\+\s*"," 더하기 ",t); t=re.sub(r"\s*[−–]\s*"," 빼기 ",t); t=re.sub(r"(\d)\s*=\s*",r"\1은 ",t); t=re.sub(r"(\d) 은 ",r"\1은 ",t); t=re.sub(r"\s*[→~]\s*",", ",t); t=re.sub(r",\s*(?=[,.?!]|$)","",t)
    t=re.sub(r"'(?!\w)|(?<!\w)'","",t); t=re.sub(r"\s+"," ",t).strip()
    t=re.sub(r"(\d+)월",lambda x:MON.get(int(x[1]),num(int(x[1])))+"월",t); t=UNIT.sub(lambda x:("첫" if x[1]=="1" and x[2]=="번째" else cnt(int(x[1])))+" "+x[2],t)
    t=re.sub(r"\d+(?:,\d{3})*",lambda x:num(int(x[0].replace(",","") or 0)),t).replace("만원","만 원"); return t if t and t[-1] in ".?!" else t+"."
