# 방향 견줌 판: python3 dirsheet.py <폴더> <출력> <영웅,…> [x|0|both]  (폴더/R L U D 아래의 f_w_*)
import glob,sys
from PIL import Image,ImageDraw
D,out,ids,aw=sys.argv[1],sys.argv[2],sys.argv[3].split(','),(sys.argv[4] if len(sys.argv)>4 else 'x'); rows=[]
for h in ids:
    for a in ({'x':['_x'],'0':[''],'both':['','_x']}[aw]):
        for d in 'RLUD':
            k='w_'+h+a; L=sorted(glob.glob(f'{D}/{d}/f_{k}_[0-9]*.png')); n=len(L)
            if not n: print('없음',k,d); continue
            o=Image.new('RGB',(1952,310))
            for i in range(8):
                im=Image.open(L[min(n-1,round(3+i*(n-4)/7))]).convert('RGB'); w,hh=im.size; o.paste(im.crop((0,max(0,hh//2-250),w,hh//2+245)).resize((244,310)),(i*244,0))
            ImageDraw.Draw(o).text((4,2),k+' '+d,fill='#ffff00'); rows.append(o)
o=Image.new('RGB',(1952,310*len(rows)))
for i,r in enumerate(rows): o.paste(r,(0,i*310))
o.save(out,quality=82); print(out,len(rows))
