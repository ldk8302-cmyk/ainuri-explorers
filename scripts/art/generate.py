# Gemini 이미지 모델로 그림을 만들어요(docs/art/prompts/*.md 의 프롬프트를 그대로 보내요)
#   echo "gemini-2.5-flash-image redhood-p01.png out/redhood-p01.png" | python3 scripts/art/generate.py
# 한 줄에 "모델 파일이름 저장경로". 이미 있는 파일은 건너뛰어요. 거절되면 이름을 일반 묘사로 바꿔 다시 시도해요.
# API 키는 이 클라우드 환경의 네트워크 비밀값으로 자동으로 붙어요(코드에 키를 넣지 마세요).
import os
DOCS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs")
import json,urllib.request,time,base64,re,sys,concurrent.futures as cf
def prompt(fn):
    for f in ["characters","items","cinderella","snowwhite","aladdin","pigs","redhood","jack","race"]:
        md=open(os.path.join(DOCS, "art", "prompts", f + ".md")).read()
        i=md.find("`"+fn+"`")
        if i>=0: return re.search(r"```text\n(.*?)\n```",md[i:],re.S).group(1)
def gen(model,fn,out,tries=6):
  for t_ in range(tries):
    r_=gen1(model,fn,out,strip=t_>=1)
    if ' ok ' in r_: return r_
    time.sleep(5)
  return r_
def gen1(model,fn,out,strip=False):
    p=prompt(fn)
    if strip:
        p=re.sub(r"\[(등장인물|캐릭터)\] [^:\n]+: ",lambda m:'['+m.group(1)+'] ',p); p=re.sub(r"그림책 「[^」]+」 \d+쪽\. ","",p)
        for a,b in [("신데렐라","금발 소녀"),("백설공주","까만 단발머리 소녀"),("공주님","소녀"),("알라딘","곱슬머리 소년"),("램프의 요정 지니","연보라 요정"),("지니","연보라 요정"),("일곱 난쟁이","작은 할아버지 일곱 명"),("난쟁이","작은 할아버지"),("요술 램프","금빛 램프"),("왕비","여왕"),("왕자님","소년 왕자"),("요정 할머니","마법 할머니")]: p=p.replace(a,b)
    body={"model":model,"prompt":p,"n":1,"response_format":"b64_json"}
    r=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/openai/images/generations",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","Authorization":"Bearer proxy-injected"})
    t=time.time()
    try: d=json.load(urllib.request.urlopen(r,timeout=300))
    except urllib.error.HTTPError as e: return f"{out} ERR {e.code} {e.read().decode()[:150]}"
    if not d.get("data"): return f"{out} NODATA {json.dumps(d)[:200]}"
    b=base64.b64decode(d["data"][0]["b64_json"]); open(out,"wb").write(b)
    return f"{out} ok {round(time.time()-t)}s {len(b)//1024}KB"
if __name__=="__main__":
    import os
    jobs=[l.split() for l in sys.stdin if l.strip()]
    jobs=[j for j in jobs if not os.path.exists(j[2])]  # model fn out
    with cf.ThreadPoolExecutor(4) as ex:
        for r in ex.map(lambda j: gen(*j), jobs): print(r)
