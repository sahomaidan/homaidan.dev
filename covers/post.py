import sys
from PIL import Image,ImageFilter,ImageDraw,ImageChops
src,dst=sys.argv[1:3];im=Image.open(src).convert('RGBA');w,h=im.size;f=int(w*.05)
m=Image.new('L',(w,h),0);ImageDraw.Draw(m).rectangle((f,f,w-f,h-f),fill=255);m=m.filter(ImageFilter.GaussianBlur(f*.42))
r,g,b,a=im.split();solid=a.point(lambda v:255 if v>235 else 0)
a2=ImageChops.multiply(a,m);im.putalpha(Image.composite(a,a2,solid));im.save(dst,**({'quality':88,'method':6} if dst.endswith('webp') else {}))
