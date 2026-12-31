"""تركيب السما والضباب والوهج، وحفظ الخلفية + العمق. python scenepost.py <in.png> <out-base>"""
import sys,json,math,numpy as np
from PIL import Image,ImageFilter
I,O=sys.argv[1:3];K=json.load(open(I[:-4]+'.json'));a=np.asarray(Image.open(I).convert('RGBA')).astype(float)/255;h,w=a.shape[:2]
z=np.asarray(Image.open(I[:-4]+'-z.png'));z=(z[...,0] if z.ndim==3 else z).astype(float);z=z/(65535 if z.max()>255 else 255)*130;al=a[...,3:];z=np.where(al[...,0]>.5,z,130)
H=lambda c:np.array([int(c[i:i+2],16)/255 for i in(1,3,5)]);port=h>w
Y,X=np.mgrid[0:h,0:w].astype(float)
# الأفق من إزاحة الكاميرا
hor=h/2+K['sh']*max(w,h);t=np.clip((hor-Y)/hor,0,1)[...,None]
A,B,C=H(K['top']),H(K['mid']),H(K['hor']);sm=lambda x:x*x*(3-2*x);sky=np.where(t<.3,C+(B-C)*sm(t/.3),B+(A-B)*sm(np.clip((t-.3)/.7,0,1)))
sky0=sky.copy();rng=np.random.default_rng(5)
def fbm(sx,sy,n=5,seed=1):
    r=np.random.default_rng(seed);o=np.zeros((h,w));amp=1;tot=0
    for i in range(n):
        gx,gy=max(2,int(sx*2**i)),max(2,int(sy*2**i));g=Image.fromarray((r.random((gy,gx))*255).astype('uint8')).resize((w,h),Image.BICUBIC);o+=amp*np.asarray(g)/255.;tot+=amp;amp*=.52
    return o/tot
S=w/(800 if port else 1600)
if K.get('neb'):
    n=fbm(3,2,5,4);sky+=(np.clip((n-.46)*3,0,1)*t[...,0])[...,None]*H(K['neb'])*.5
if K.get('stars'):
    im=np.zeros((h,w,3))
    for i in range(int(520*K['stars'])):
        x,y=rng.integers(0,w),int(rng.random()**1.2*hor*.95);b=rng.random()**3*.9+.12;c=np.array([1,.95,.85]) if rng.random()<.3 else np.array([.85,.92,1]);im[y,x]+=c*b
        if b>.7 and 0<x<w-1 and 0<y<h-1:im[y,x-1]+=c*.4;im[y,x+1]+=c*.4;im[y-1,x]+=c*.4;im[y+1,x]+=c*.4
    if w>=800:im=np.maximum.reduce([im,np.roll(im,1,0),np.roll(im,1,1),np.roll(np.roll(im,1,0),1,1)])
    sky+=im*np.clip(t*2.4,0,1)
if K.get('cloud'):
    n=fbm(4,9,6,3)*.75+fbm(9,20,4,8)*.25;m=np.clip((n-.5)*4.2,0,1)*np.clip(t[...,0]*4,0,1)*np.clip(1.25-t[...,0],0,1);sky=sky*(1-m[...,None]*.75)+H(K['cloud'])*(.72+.28*n[...,None])*m[...,None]*.75
if K.get('sun'):
    sx,sy,c=K['sun'];d=np.hypot(X-(w/2+sx*w),Y-(hor-sy*w-.03*w))/w;sky+=H(c)*(np.exp(-(d/.035)**2)*.9+np.exp(-d/.12)*.55+np.exp(-d/.4)*.18)[...,None]
if K.get('moon'):
    mx,my=K['moon'];r=.034*(1.5 if port else 1)*w;cx,cy=w/2+mx*w,hor-my*w*(1.35 if port else 1);d=np.hypot(X-cx,Y-cy);n=fbm(26,17,3,9);sky+=np.array([.75,.85,1])*(np.exp(-d/(r*2.6))*.4)[...,None];m=np.clip((r-d)/1.5,0,1)[...,None];sky=sky*(1-m)+np.array([.97,.96,.9])*(.78+.3*n[...,None])*m
f0,f1,fa=K['fd'];f=(np.clip((z-f0)/(f1-f0),0,1)**.8*fa)[...,None];rgb=a[...,:3]*(1-f)+(H(K['fog'])*.55+sky0*.45)*f;img=sky*(1-al)+rgb*al;img=np.clip(img,0,1.6)
def bl(x,r):return np.asarray(Image.fromarray((np.clip(x,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))).astype(float)/255
g=np.clip(img-.72,0,1);img=img+bl(g,7*S)*.6+bl(g,28*S)*.75;vg=1-.34*np.clip(np.hypot((X/w-.5)*1.5,(Y/h-.45)*1.2)-.35,0,1)[...,None];img=np.clip(img*vg,0,1);l=img.mean(-1,keepdims=True);img=np.clip(l+(img-l)*1.12,0,1)
out=Image.fromarray((img*255+rng.random(img.shape)*.9).clip(0,255).astype('uint8'));out.save(O+'.webp',quality=80,method=6)
# العمق: قريب=أبيض. نعكس المسافة ونوسّع الأجسام القريبة شوي عشان ما تنشرخ الحواف
q=np.clip(9/np.maximum(z,9),0,1);D=Image.fromarray((q*255).astype('uint8')).resize((w//5,h//5),Image.BOX).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2));D.save(O+'-d.webp',quality=92,method=6)
