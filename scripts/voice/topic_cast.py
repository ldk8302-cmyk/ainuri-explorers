# 🎙️ 앱 안내 · 주제 카드 · 퀴즈 글을 책 읽기 지문 목소리(cast/narr.ogg)로 한꺼번에 녹음해요(책이 아닌 한국어 글은 모두 이 목소리)
#   TOPIC_OUT=need.json npx vitest run topicCards      ← 읽을 글 {열쇠: 글}
#   MODELS=<모델 폴더> python3 scripts/voice/topic_cast.py need.json <작업 폴더> [묶음 24]
#   python3 scripts/voice/topic_join.py need.json <작업 폴더> public/voice
# - 문장마다 힌트 없이 다시 듣고(글자) 기준 목소리와 견주어, 모자란 것만 다시 만들어요(ROUNDS=4 번까지). 결과는 <작업 폴더>/log.json
# - 준비물은 story_cast.py 와 같아요(Qwen3-TTS 1.7B Base, Apache-2.0)
import os,sys,json,time,re,zlib,difflib; import hashlib; src,out=sys.argv[1:3]; BS=int(sys.argv[3]) if len(sys.argv)>3 else 24
R=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,R); os.environ.setdefault("THREADS","4")
import numpy as np,soundfile as sf,story_cast as c; os.makedirs(out,exist_ok=True); torch,asr,m=c.tools("base")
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
UNIT=re.compile(r"(\d+)(번째|번(?![을과이은])|개(?!월)|장|명|마리|시간|시(?!작)|칸|살|달(?!러)|벌|그루|걸음|권|송이|바퀴|판|묶음|글자|조각|켤레|자루|대(?![0-9]))")
SYM={"❓":"물음표","ㄱ":"기역","ㄴ":"니은","ㄷ":"디귿","ㄹ":"리을","ㅁ":"미음","ㅂ":"비읍","ㅅ":"시옷","ㅇ":"이응","TV":"티브이"," · ":", "}
SAY=json.load(open(R+"/topic_say.json"))  # 받침을 잘못 이어 읽는 낱말만 소리 나는 대로 적어 줘요(화면 글은 그대로)
def say(t):
    for a,b in SYM.items(): t=t.replace(a,b)
    t=c.speak(t,"ko"); t=re.sub("|".join(sorted(SAY,key=len,reverse=True)),lambda x:SAY[x[0]],t); t=re.sub(r"(\d+)월",lambda x:MON.get(int(x[1]),num(int(x[1])))+"월",t); t=UNIT.sub(lambda x:("첫" if x[1]=="1" and x[2]=="번째" else cnt(int(x[1])))+" "+x[2],t)
    t=re.sub(r"\d[\d,]*",lambda x:num(int(x[0].replace(",",""))),t).replace("만원","만 원"); return t if t[-1] in ".?!" else t+"."
y0=sf.read(c.REFS+"/narr.ogg",dtype="float32")[0]; pr=m.create_voice_clone_prompt(ref_audio=(y0,c.SR),ref_text=c.VOICES["narr"][1]); f0=c.pitch(y0)[0]
def emb(y): e=m.model.extract_speaker_embedding(audio=y,sr=c.SR).float().numpy(); return e/np.linalg.norm(e)
e0=emb(y0); M={hashlib.md5(t.encode()).hexdigest()[:10]:t for t in json.load(open(src)).values()}; LOG=out+"/log.json"; G=json.load(open(LOG)) if os.path.exists(LOG) else {}
def heard(y,x):
    import librosa; h="".join(s.text for s in asr.transcribe(np.concatenate([np.zeros(4800,np.float32),librosa.resample(y,orig_sr=c.SR,target_sr=16000),np.zeros(6400,np.float32)]),language="ko",beam_size=3)[0]); a=c.norm(say(h) if h.strip() else ""); return difflib.SequenceMatcher(None,c.norm(x),a,autojunk=False).ratio(),h.strip()
# 아주 짧은 낱말(두 글자까지)은 "정답은, 별."로 말하게 하고, 쉬는 자리에서 잘라 뒤 낱말만 써요(한 글자만 말하게 하면 소리가 흐려요)
CAR="정답은, "; tiny=lambda t:len(c.norm(say(t)))<=2
def cut(y):
    import librosa; w=240; e=np.sqrt((y[:len(y)//w*w].reshape(-1,w)**2).mean(1)); q=e<e.max()*.03; best=(0,0); i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if i>15 and j<len(q)-8 and j-i>best[0]: best=(j-i,j)
            i=j
        else: i+=1
    if best[0]<6: return None
    z=y[max(0,best[1]*w-900):]; return z if .12<len(z)/c.SR<1.6 else None
OK=float(os.environ.get("OK",".86"))
for rnd in range(int(os.environ.get("ROUNDS","4"))):
    todo=sorted([h for h in M if G.get(h,{}).get("sc",-1)<OK and G.get(h,{}).get("n",0)<=rnd],key=lambda h:len(M[h]))
    for i in range(0,len(todo),BS):
        B=todo[i:i+BS]; X=[(CAR if tiny(M[h]) else '')+say(M[h]) for h in B]; t0=time.time(); torch.manual_seed(1000*rnd+i+7); a,sr=m.generate_voice_clone(text=X,language=["Korean"]*len(B),voice_clone_prompt=pr*len(B),temperature=.7 if rnd<2 else .55,subtalker_temperature=.7,max_new_tokens=max(c.opts(x)["max_new_tokens"] for x in X)); t1=time.time(); bad=0
        for h,x,y in zip(B,X,a):
            try:
                y=c.tidy(y,sr); (f,wd),(q,hh)=c.pitch(y),max(heard(y,x),heard(y,M[h])) if say(M[h])!=M[h] and any(k in M[h] for k in SAY) else heard(y,x); sim,dp,per=float(emb(y)@e0),12*np.log2(f/f0),len(y)/c.SR/max(4,len(c.norm(x)))
                sc=q-max(0,.93-sim)*4-max(0,abs(dp)-3.5)*.05-max(0,per-.45)*2
            except Exception as ex: sc,hh,q,sim,dp=-1,"오류 "+str(ex)[:40],0,0,0
            if tiny(M[h]):
                z=cut(y) if sc>0 else None
                if z is None: sc=-.5
                else: y=z
            n=G.get(h,{}).get("n",0)+1
            if sc>G.get(h,{}).get("sc",-9): sf.write(f"{out}/{h}.wav",y,c.SR); G[h]=dict(sc=round(float(sc),3),q=round(q,2),sim=round(sim,3),dp=round(float(dp),1),h=hh,t=M[h])
            G[h]["n"]=n; bad+=G[h]["sc"]<OK
        json.dump(G,open(LOG,"w"),ensure_ascii=False); print(rnd,i+len(B),"/",len(todo),"만들기",round(t1-t0),"초 · 듣기",round(time.time()-t1),"초 · 다시",bad,flush=True)
print("끝",sum(v["sc"]>=OK for v in G.values()),len(M),flush=True)
