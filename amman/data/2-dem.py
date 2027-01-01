import math,subprocess,io,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
Z=13;B=(35.78,31.86,36.06,32.08);n=2**Z
tx=lambda l:(l+180)/360*n
ty=lambda a:(1-math.asinh(math.tan(math.radians(a)))/math.pi)/2*n
x0,x1=int(tx(B[0])),int(tx(B[2]));y0,y1=int(ty(B[3])),int(ty(B[1]));print(x0,x1,y0,y1)
def g(q):
    x,y=q;return q,subprocess.run(['curl','-sS','-m','40',f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{Z}/{x}/{y}.png'],capture_output=True).stdout
A=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
with ThreadPoolExecutor(8) as e:
    for (x,y),b in e.map(g,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]):
        im=np.asarray(Image.open(io.BytesIO(b)).convert('RGB')).astype(np.float32);A[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=im[...,0]*256+im[...,1]+im[...,2]/256-32768
np.savez('/tmp/claude-0/s/685545952057/scratchpad/amd/dem.npz',A=A,x0=x0,y0=y0,z=Z);print(A.shape,A.min(),A.max())
