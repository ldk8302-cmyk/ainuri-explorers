# 🌟 「푸동이와 초록 단추」 추억 속의 아이들을 "보고만 있는 아이들"로(사용자 요청 2026-12-31)
#   발자국을 따라 들어간 추억에서는 여섯 살 언니 · 여동생 · 파랑이가 따뜻한 빛처럼 반투명하게 비쳐요. 추억 속 사람과 푸언니는 진하게 그대로예요.
#   아이들이 정말 있는 곳(발자국 길 · 깜깜한 길 · 마지막 놀이터)은 바꾸지 않아요. 빛 동그라미로 보는 18b 도 그대로예요.
#   쓰는 법: 1) MODELS=<폴더> python scripts/art/pu3_observer.py <원래 그림 폴더> [이름 …]   (처음부터 다시 만들 때는 꼭 반투명하게 만들기 전 그림으로)
#   모델: 사람 자리 = SAM ViT-B(facebook/sam-vit-base, Apache 2.0) model.safetensors · 뒤 배경 채우기 = LaMa(Carve/LaMa-ONNX, Apache 2.0) lama.onnx
import os,sys,numpy as np,cv2
from PIL import Image
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../public/art/tales/pu3/pu3-p"); MD=os.environ.get("MODELS",".")
# 그림: [(네모, [안쪽 점], [바깥 점]), …] — 1280×960 자리
WHO={
 "08b":[[[240,108,525,885],[[360,190],[440,250],[380,440],[390,660],[300,330],[430,835]],[[180,620],[700,400]]],[[130,500,440,925],[[210,560],[230,760],[330,660],[405,770],[220,890],[165,800]],[[410,440],[440,840]]],[[508,360,805,930],[[600,470],[690,460],[680,620],[600,760],[600,900],[775,520],[540,390]],[[760,820],[850,470]]]],
 "08c":[[[190,30,850,960],[[480,120],[560,350],[620,560],[450,800],[240,450],[700,480],[380,900]],[[930,700],[80,500]]],[[660,265,1130,895],[[880,400],[960,560],[930,750],[1050,650],[720,690],[950,850],[840,280]],[[600,800],[1180,400]]]],
 "10b":[[[25,50,385,905],[[230,110],[270,250],[170,480],[150,700],[120,860],[80,290]],[[430,600],[640,300]]],[[250,355,535,890],[[380,500],[400,620],[350,790],[300,870],[420,865],[500,525]],[[190,480],[600,560]]],[[510,425,672,705],[[580,470],[570,600],[640,580],[565,690]],[[570,760],[480,520]]],[[265,355,490,585],[[330,410],[300,500],[400,390],[285,540]],[[200,480],[540,470],[400,640]]],[[300,375,480,580],[[400,500],[420,440],[380,520]],[]]],
 "10c":[[[0,85,635,840],[[260,120],[300,300],[400,440],[200,650],[560,600],[40,780],[430,670]],[[600,250],[450,780],[860,600],[80,380]]],[[190,180,570,600],[[380,440],[320,420],[480,480],[400,300],[230,470],[470,340]],[[640,300],[450,740]]],[[360,500,560,640],[[430,590],[520,560],[470,600]],[[600,300],[450,760]]]],
 "11":[[[290,150,600,860],[[480,210],[500,330],[420,460],[440,700],[500,840],[330,320],[535,470]],[[230,560],[700,700]]],[[70,385,390,845],[[200,500],[220,650],[130,720],[230,810],[355,720],[290,600]],[[430,600],[60,500]]]],
 "12":[[[780,165,1050,860],[[930,210],[880,300],[900,500],[930,700],[850,810],[980,820],[1015,390]],[[560,560],[700,860]]],[[780,330,880,480],[[840,390],[800,430]],[[700,400]]],[[775,370,830,440],[[803,405],[795,420]],[[760,380]]]],
 "13":[[[285,380,585,935],[[400,440],[450,530],[430,650],[400,780],[320,890],[550,890],[325,410]],[[230,420],[640,480],[300,700],[560,400]]]],
 "13c":[[[675,120,1130,960],[[900,200],[780,300],[1000,420],[900,800],[760,700],[1060,480],[740,900]],[[500,500],[1200,300],[600,850]]]],
 "16":[[[180,110,415,680],[[300,160],[310,240],[290,400],[290,560],[250,650],[205,260]],[[160,500],[430,500]]]],
 "17b":[[[75,340,410,920],[[250,420],[310,470],[230,660],[250,850],[110,840],[160,560]],[[480,780],[380,300]]],[[325,500,555,890],[[420,560],[460,620],[420,740],[440,850],[540,850]],[[250,640],[620,700]]],[[325,500,520,680],[[350,580],[400,520],[440,510],[350,640]],[[250,420],[620,600]]],[[330,650,560,900],[[400,700],[500,730],[380,800],[470,860],[360,760],[545,850]],[[640,800],[200,850]]],[[75,790,180,890],[[110,840],[130,860]],[[60,750]]]],
 "17c":[[[220,40,900,960],[[500,120],[560,350],[560,600],[400,800],[300,480],[800,500],[600,680],[700,880]],[[80,500],[1000,700]]]],
}
SOFT={"08c":(.86,.7),"17c":(.86,.7),"13c":(.82,.6)} # 아이들만 크게 나오거나 창밖에서 보는 그림은 살짝만
def masks(P,ks):
    import torch; torch.set_num_threads(2); from transformers import SamModel,SamConfig; from safetensors.torch import load_file
    m=SamModel(SamConfig()); m.load_state_dict(load_file(os.path.join(MD,"model.safetensors")),strict=False); m.eval(); mean=np.array([123.675,116.28,103.53],"float32"); std=np.array([58.395,57.12,57.375],"float32"); R={}
    for k in ks:
        im=P[k]; H,W=im.shape[:2]; s=1024/max(H,W); h,w=round(H*s),round(W*s); p=np.zeros((1024,1024,3),"float32"); p[:h,:w]=(cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA).astype("float32")-mean)/std; M=np.zeros((H,W),bool)
        with torch.no_grad():
            e=m.get_image_embeddings(torch.tensor(p.transpose(2,0,1))[None])
            for box,pos,neg in WHO[k]:
                o=m(image_embeddings=e,input_points=torch.tensor([[[[a*s,b*s] for a,b in pos+neg]]],dtype=torch.float32),input_labels=torch.tensor([[[1]*len(pos)+[0]*len(neg)]]),input_boxes=torch.tensor([[[v*s for v in box]]],dtype=torch.float32),multimask_output=False)
                l=torch.nn.functional.interpolate(o.pred_masks[0].float(),(1024,1024),mode="bilinear")[0,0].numpy()[:h,:w]; q=cv2.resize(l,(W,H))>0
                n,lb,st,_=cv2.connectedComponentsWithStats(q.astype("uint8")); q=np.isin(lb,[i for i in range(1,n) if st[i,4]>600]); n,lb,st,_=cv2.connectedComponentsWithStats((~q).astype("uint8")); M|=q|np.isin(lb,[i for i in range(1,n) if st[i,4]<500])
        R[k]=cv2.morphologyEx(M.astype("uint8")*255,cv2.MORPH_CLOSE,np.ones((7,7),"uint8"))
    return R
def fill(n,im,m,grow=7): # 아이들 뒤의 배경을 채워요
    m=cv2.dilate(m,np.ones((3,3),"uint8"),iterations=grow); H,W=m.shape; ys,xs=np.where(m>0); cx,cy=(xs.min()+xs.max())//2,(ys.min()+ys.max())//2; s=min(H,int(max(np.ptp(xs),np.ptp(ys))*1.35)); x0=int(np.clip(cx-s//2,0,W-s)); y0=int(np.clip(cy-s//2,0,H-s)); c=im[y0:y0+s,x0:x0+s]; mm=m[y0:y0+s,x0:x0+s]>0
    a=cv2.resize(c,(512,512),interpolation=cv2.INTER_AREA).astype("float32")/255; b=(cv2.resize(mm.astype("uint8"),(512,512),interpolation=cv2.INTER_NEAREST)>0).astype("float32"); i=n.get_inputs()
    o=n.run(None,{i[0].name:a.transpose(2,0,1)[None],i[1].name:b[None,None]})[0][0].transpose(1,2,0); o=np.clip(o*255 if o.max()<=2 else o,0,255); o=cv2.resize(o,(s,s),interpolation=cv2.INTER_CUBIC)
    t=cv2.GaussianBlur(np.random.default_rng(3).normal(0,1,mm.shape).astype("float32"),(0,0),1.1); o=o+(t/t.std()*4.5)[...,None]; A=cv2.GaussianBlur(mm.astype("float32"),(0,0),3)[...,None]; A=np.where(mm[...,None],np.maximum(A,.5),A); r=im.astype("float32"); r[y0:y0+s,x0:x0+s]=c*(1-A)+o*A; return np.clip(r,0,255)
def ghost(im,bg,m,al=.62,foot=.3,rim=.55,sat=1.3): # 머리는 또렷하게 · 발은 옅게 · 따뜻한 빛 테두리
    im=im.astype("float32"); H,W=m.shape; B=lambda x,s:cv2.GaussianBlur(x,(0,0),s); D=lambda n:cv2.dilate(m,np.ones((3,3),"uint8"),iterations=n); f=m.astype("float32")/255; o=D(2).astype("float32")/255; d=B(o,1.3)[...,None]; A=np.zeros((H,W),"float32"); n,lb,st,_=cv2.connectedComponentsWithStats(D(3))
    for c in range(1,n):
        y0,h=st[c,1],st[c,3]; t=np.clip((np.arange(H)-(y0+h*.45))/(h*.55),0,1)*(.35 if y0+h>=H-4 else 1); A=np.where(lb==c,(al+(foot-al)*t)[:,None],A)
    A=B(A.astype("float32"),2)[...,None]; glow=np.array([255,240,214],"float32"); g=im.mean(2,keepdims=True); kid=255-(255-np.clip(g+(im-g)*sat,0,255))*.86; out=bg*(1-d)+d*((bg*.72+glow*.28)*(1-A)+kid*A)
    r=np.clip(np.clip(np.maximum(B(o,9)*.9-B(f,2)*.95,B(o,2.2)-B(f,2.2)),0,1)[...,None]*rim*1.7,0,.85); return np.clip(out*(1-r)+glow*r,0,255).astype("uint8")
if __name__=="__main__":
    import onnxruntime as ort; src=sys.argv[1]; ks=sys.argv[2:] or list(WHO); F=lambda k:next(p for p in(os.path.join(src,f"pu3-p{k}.{e}") for e in("webp","png")) if os.path.exists(p))
    P={k:np.array(Image.open(F(k)).convert("RGB").resize((1280,960),3)) for k in ks}; M=masks(P,ks); so=ort.SessionOptions(); so.intra_op_num_threads=2; n=ort.InferenceSession(os.path.join(MD,"lama.onnx"),so,providers=["CPUExecutionProvider"])
    for k in ks:
        a=SOFT.get(k,(.62,.3)); g=ghost(P[k],fill(n,P[k],M[k],20 if k=="11" else 7),M[k],*a); Image.fromarray(g).save(OUT+k+".webp",quality=86,method=6); print(k,"아이 자리",round(float((M[k]>0).mean()),3),os.path.getsize(OUT+k+".webp")//1000,"KB",flush=True)
