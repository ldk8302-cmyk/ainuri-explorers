"""🏅 배지 스티커 만들기: 섬 정복 배지(xi)의 테두리 + 앱에 이미 있는 그림. 저장소 맨 위에서 python3 scripts/art/badges.py"""
from PIL import Image,ImageDraw,ImageFilter
A='public/art/'; SS=4; cx,cy,r=128.5,114.5,78.5
base=Image.open(A+'stickers/xi.webp').convert('RGBA')
def disc(col):
    im=Image.new('RGBA',(256*SS,)*2,(0,0,0,0))
    g=Image.new('RGB',(1,256)); 
    for y in range(256):
        t=min(1,max(0,(y-36)/157)); g.putpixel((0,y),tuple(round(a+(b-a)*t) for a,b in zip(*col)))
    return g.resize((256*SS,)*2,Image.BICUBIC).convert('RGBA')
mask=Image.new('L',(256*SS,)*2,0); ImageDraw.Draw(mask).ellipse([(cx-r)*SS,(cy-r)*SS,(cx+r)*SS,(cy+r)*SS],fill=255)
def make(id,src,col=((255,248,226),(255,224,190)),size=122,dy=0,scene=False,crop=None):
    a=Image.open(A+src).convert('RGBA')
    if crop:a=a.crop(crop)
    bg=disc(col)
    if scene:
        s=round(2*r*SS)+4; a=a.resize((s,s),Image.LANCZOS); bg.paste(a,(round((cx-r)*SS)-2,round((cy-r)*SS)-2),a)
    else:
        a=a.crop(a.getbbox()); k=size*SS/max(a.size); a=a.resize((round(a.width*k),round(a.height*k)),Image.LANCZOS)
        x=round(cx*SS-a.width/2); y=round((cy+dy)*SS-a.height/2)
        sh=Image.new('RGBA',bg.size,(0,0,0,0)); sh.paste((150,90,50,70),(x,y+8),a.getchannel('A')); bg=Image.alpha_composite(bg,sh.filter(ImageFilter.GaussianBlur(9)))
        t=Image.new('RGBA',bg.size,(0,0,0,0)); t.paste(a,(x,y),a); bg=Image.alpha_composite(bg,t)
    o=base.resize((256*SS,)*2,Image.LANCZOS); o.paste(bg,(0,0),mask)
    # 안쪽 갈색 테두리
    ImageDraw.Draw(o).ellipse([(cx-r)*SS,(cy-r)*SS,(cx+r)*SS,(cy+r)*SS],outline=(176,112,64,255),width=round(1.7*SS))
    o=o.resize((256,256),Image.LANCZOS); o.save(A+f'stickers/{id}.webp',quality=90,method=6); return o
pink=((255,240,245),(255,214,226)); sky=((222,243,255),(255,247,226)); mint=((232,250,240),(255,247,220))
L=[make('xo','quest/library/mouse-books.webp',size=130,dy=3),make('xw','quest/star/sol-earth.webp',((190,226,255),(226,240,255)),124),make('xp','world/lm-namsan.webp',scene=True,crop=(70,40,570,540)),make('xu','items/it-crown.webp',mint,122,0),make('xf','quest/grad/gr-flower.webp',pink,130,2),make('xy','emoji/1f4c5.webp',sky,108)]



