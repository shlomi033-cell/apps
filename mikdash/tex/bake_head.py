# ראש הכהן: צורה ומרקם מתוך שתי התמונות ששלומי יצר ב-Gemini (פנים וגוף מלא). שימוש: python3 bake_head.py <face.jpg> <body.jpg>
import numpy as np, sys, base64; from PIL import Image; from scipy.ndimage import map_coordinates as mc, gaussian_filter as gf
F=np.asarray(Image.open(sys.argv[1]).convert('RGB'),float)/255; B=np.asarray(Image.open(sys.argv[2]).convert('RGB'),float)/255; F=F**2.2; B=B**2.2
OUT=__file__.rsplit('/',1)[0]+'/' if '/' in __file__ else ''
K=.00066; CX,CZ,EY=643,1880,540
T=np.array([# y, קדימה, אחורה (בתמונת הצד), חצי רוחב (בתמונת הפנים)
[84,1985,1985,1],[92,2045,1890,95],[110,2092,1832,150],[130,2130,1790,188],[170,2182,1722,248],[220,2222,1672,290],[300,2250,1612,322],[370,2254,1582,334],[430,2260,1566,338],[480,2270,1556,338],[540,2250,1549,334],[600,2238,1560,322],[650,2236,1600,300],[700,2250,1640,272],[760,2262,1650,252],[800,2262,1682,249],[830,2266,1722,246],[870,2275,1800,234],[930,2280,1880,204],[980,2270,1960,152],[1020,2240,2060,86],[1038,2165,2165,2]],float)
I=lambda y,c:np.interp(y,T[:,0],T[:,c])
def sm(a,b,x): x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)
G=lambda x,s:np.exp(-(x/s)**2)
def surf(s,y):  # s ב-[-1,1] סביב הראש (0 = פנים), y בפיקסלים -> x,y,z בפיקסלים
    ph=s*np.pi*(.45+.55*s*s); f,b,w=(gf(I(np.arange(1100),c),7)[np.clip(y,0,1099).astype(int)] if c<3 else gf(I(np.arange(1100),3),5)[np.clip(y,0,1099).astype(int)] for c in (1,2,3))
    c=(f+b)/2; d=(f-b)/2; n=2.25; r=((np.abs(np.sin(ph))/np.maximum(w,1))**n+(np.abs(np.cos(ph))/np.maximum(d,1))**n)**(-1/n)
    x=r*np.sin(ph); z=c+r*np.cos(ph)
    edge=372+(2250-z)*.53; skin=sm(-4,16,y-edge)*(1-sm(640,760,y)); x*=1-.13*skin*sm(1700,2000,z); z-=14*skin*sm(1950,2150,z)
    fr=sm(.9,.3,np.abs(ph)); z+=fr*np.interp(y,[500,540,580,620,660,684,700,716],[0,8,34,62,86,62,16,0])*G(x,np.interp(y,[520,600,665,700],[26,30,44,50]))
    z-=fr*34*G(np.abs(x)-106,50)*G(y-545,34); z+=fr*8*G(np.abs(x)-95,70)*G(y-488,24); z+=fr*10*G(np.abs(x)-120,60)*G(y-640,50); z+=fr*9*G(x,80)*G(y-740,26)
    return x,y,z
def cam(im,px,py): return np.dstack([mc(im[...,i],[py,px],order=1,mode='nearest') for i in range(3)])
W,H=1280,1024; s,v=np.meshgrid((np.arange(W)+.5)/W*2-1,(np.arange(H)+.5)/H); y=84+v*954
x,y,z=surf(s,y); gx=lambda a:np.gradient(a,axis=1); gy=lambda a:np.gradient(a,axis=0)
P=np.dstack([x,-y,z]); N=np.cross(np.dstack([gy(P[...,i]) for i in range(3)]),np.dstack([gx(P[...,i]) for i in range(3)])); N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-9
if N[500,640,2]<0: N=-N
fr=cam(F,CX+x,y); mid=sm(-2,14,y-372-(2250-z)*.53)*(1-sm(590,640,y)); sd=cam(F,z*(1-mid)+np.minimum(z,2052+.06*z-123)*mid,y); bk=cam(B,2037-x/3.98,65+(y-85)/3.98)
# איזון צבע בין התמונות, במקומות שבהם שתיהן רואות
ov=(np.abs(np.abs(N[...,0])-.7)<.12)&(N[...,2]>0)
for lo,hi in ((84,420),(420,700),(700,1038)):
    m=ov&(y>=lo)&(y<hi); sdm=sd[m].mean(0); k=fr[m].mean(0)/sdm; a=sm(lo-40,lo+40,y)*(1-sm(hi-40,hi+40,y)); sd=sd*(1+(k**.6-1)*a[...,None])
tb=(y<600)&(N[...,2]<-.5); bk*=F[150:250,500:800].reshape(-1,3).mean(0)*.9/bk[tb].mean(0)
NZ=N[...,2]/(np.hypot(N[...,0],N[...,2])+1e-6); mid=sm(420,470,y)*(1-sm(600,660,y)); wf=sm(.45-.2*mid,.8-.38*mid,gf(NZ,6))[...,None]; wf=wf*(1-mid*sm(178,212,np.abs(x)))[...,None]; wb=sm(.55,.85,-NZ)[...,None]*(1-sm(800,860,y))[...,None]
C=sd*(1-wf)*(1-wb)+fr*wf+bk*wb*(1-wf)
# תחתית הזקן: במקום רקע אפור, שיער
hairc=F[900:980,560:740].reshape(-1,3).mean(0); gray=(np.abs(C-C.mean(2,keepdims=True)).max(2)<.022)&(C.mean(2)>.33)&(y>640); g=gf(gray.astype(float),3)[...,None]; g=np.maximum(np.clip(g*2.5,0,1),sm(985,1015,y)[...,None])
src=cam(F,560+np.abs((s*900)%360-180),860+np.abs((v*1900)%200-100)); C=C*(1-g)+src*g
# מסכת שיער, לגיוון בין הכהנים
L=gf(C.mean(2),1.5); edge=372+(2250-z)*.53; c_=gf(C,(3,3,0)); sat=(c_[...,0]-c_[...,2])/(c_[...,0]+1e-3); sk=sm(.5,.62,sat)*sm(.15,.24,gf(C.mean(2),3)); lips=G(x,105)*G(y-785,17)*fr[...,0]**0*(z>CZ+150)
hair=sm(.16,.08,L)*sm(4,24,y-edge)*sm(195,225,np.abs(x))*sm(470,500,y)*(1-sm(700,740,y)); hair=np.maximum(hair,sm(688,728,y)*(1-sk)*(1-lips))
hair=np.maximum(hair,sm(800,815,y)*(np.abs(x)<190)*sm(CZ+40,CZ+100,z))
def save(n,c): Image.fromarray((np.clip(c,0,1)**(1/2.2)*255).astype('uint8')).save(OUT+n+'.webp',quality=82,method=6)
lum=(C*[.3,.59,.11]).sum(2,keepdims=True); h=gf(hair,2)[...,None]; skin=(1-h)*sm(0,20,y-edge)[...,None]
save('head0',C); save('head1',C*(1-h)+h*(lum*[.62,.5,.42])+skin*C*([-.16,-.2,-.24])); save('head2',C*(1-h)+h*(.10+lum*1.7)*[1,.98,.95]+skin*C*([.03,.0,-.02]))
# הצורה, 73 על 61 נקודות
n,m=73,61; s,t=np.meshgrid(np.linspace(-1,1,n),np.linspace(0,1,m)); x,y,z=surf(s,84+t*954); q=np.dstack([x*K,.02+(EY-y)*K,(z-CZ)*K]); q[:,0]=q[:,-1]=(q[:,0]+q[:,-1])/2; q[0]=q[0].mean(0); q[-1]=q[-1].mean(0)
open(OUT+'../head.js','w').write('// נוצר על ידי tex/bake_head.py\nconst HEAD = { n: %d, m: %d, d: "%s" };\n'%(n,m,base64.b64encode((q*60000).round().astype('<i2').tobytes()).decode())); print(q.reshape(-1,3).min(0),q.reshape(-1,3).max(0))

# אריג הכתונת, מתוך החזה בתמונת הגוף: רק המרקם, בלי האור
a=B[345:565,440:660].mean(2); a=a/gf(a,14); n=a.shape[0]; e=np.clip(np.minimum(np.arange(n),n-1-np.arange(n))/40,0,1); wgt=np.minimum.outer(e,e); b=np.roll(a,(n//2,n//2),(0,1)); a=a*wgt+b*(1-wgt); Image.fromarray((np.clip(a*.9,0,1)**(1/2.2)*255).astype('uint8')).resize((256,256),3).save(OUT+'linen.webp',quality=80)
