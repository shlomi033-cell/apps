# מרכיב את המרקמים של האתר מצילומי Poly Haven (CC0): פני אבן אמיתיים בתוך הנדבכים של המודל
# מקור: github.com/zuujis-cc0/polyhaven-textures-*, תיקיות 1k (diff, disp). מורידים אל src/ בשם <name>_diff.jpg
import numpy as np, sys; from PIL import Image; from scipy.ndimage import gaussian_filter as gf
S='src/';O='/home/claude/apps/mikdash/tex/';R=np.random.default_rng(5)
def im(n,g=False): a=np.asarray(Image.open(S+n+'.jpg').convert('L' if g else 'RGB'),dtype=float)/255; return a
def ratio(n,hp=0):  # צבע יחסי לממוצע; hp מסיר כתמים גדולים כדי שהחזרה לא תבלוט
    a=im(n+'_diff')**2.2; m=a.mean((0,1)); r=a/m
    if hp: b=gf(r,(hp,hp,0),mode='wrap'); r=r/(b*.75+.25)
    return r
def h_(n,hp=60): a=im(n+'_disp',1); a=a-gf(a,hp,mode='wrap'); return a/(a.std()+1e-6)
def hexc(s): return np.array([int(s[i:i+2],16)/255 for i in (1,3,5)])**2.2
def rs(a,k): 
    if k==1: return a
    q=lambda c:np.asarray(Image.fromarray(c.astype('float32')).resize((int(a.shape[1]*k),int(a.shape[0]*k)),Image.LANCZOS))
    return q(a) if a.ndim==2 else np.dstack([q(a[...,i]) for i in range(3)])
def save(n,c,h,st,q=80):
    c=np.clip(c,0,1)**(1/2.2); Image.fromarray((c*255).astype('uint8')).save(O+n+'.webp',quality=q,method=6)
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))/2*st; dy=(np.roll(h,-1,0)-np.roll(h,1,0))/2*st; nz=np.ones_like(h); l=np.sqrt(dx*dx+dy*dy+1)
    Image.fromarray((np.dstack([-dx/l,dy/l,nz/l])*127.5+127.5).astype('uint8')).save(O+n+'_n.webp',quality=q+4,method=6)
def tile(a,N): r=-(-N//a.shape[0]); return np.tile(a,(r,r)+(1,)*(a.ndim-2))[:N,:N]
def masonry(N,rows,wmin,wmax,surf,base,margin,joint,boss,vary,off=None):
    C=np.zeros((N,N,3));H=np.zeros((N,N)); bh=N//rows; yy,xx=np.mgrid[0:bh,0:1]
    for r in range(rows):
        ws=[];t=0
        while t<N: w=int(R.uniform(wmin,wmax)*bh); ws.append(w); t+=w
        ws=[int(w*N/t) for w in ws]; ws[-1]+=N-sum(ws); x0=int(R.integers(0,N))
        for w in ws:
            rt,hh,b,mg=surf[R.integers(len(surf))]; K=rt.shape[0]; sy,sx=R.integers(0,K,2); iy=(sy+np.arange(bh))%K; ix=(sx+np.arange(w))%K
            if R.random()<.5: ix=ix[::-1]
            p=rt[np.ix_(iy,ix)]; q=hh[np.ix_(iy,ix)]
            wob=gf(R.normal(size=(bh,w)),6)*14
            Y,X=np.mgrid[0:bh,0:w]; d=np.minimum(np.minimum(X,w-1-X),np.minimum(Y,bh-1-Y))+wob*.35
            g=np.clip((d-joint)/2.5,0,1)            # 0 במישק
            bs=np.clip((d-margin)/5,0,1) if margin else g # הבלטה מתוך השוליים המסותתים
            tone=(1+R.normal()*vary)*(1+R.normal(size=3)*vary*.08)
            c=b*tone*np.clip(p,.35,1.9)**(.45+.35*bs[...,None])*(.55+.45*g[...,None])*(1-.1*(1-bs[...,None])*(g[...,None]))
            hgt=g*5+bs*boss+q*(.35+.9*bs)*mg
            ii=np.ix_((r*bh+np.arange(bh)),(x0+np.arange(w))%N); C[ii]=c; H[ii]=hgt
            x0+=w
    return C,H
want=sys.argv[1:]
def on(n): return not want or n in want
wr=(ratio('worn_rock_natural_01',50),h_('worn_rock_natural_01')); rb=(ratio('rock_boulder_dry',45),h_('rock_boulder_dry')); sc=(ratio('sandstone_cracks',50),h_('sandstone_cracks')); mb=(ratio('rock_surface',60),h_('rock_surface')); pw=(ratio('plastered_wall',60),h_('plastered_wall')); gc=(ratio('granular_concrete',60),h_('granular_concrete'))
gray=lambda r,k=.16: r.mean(2,keepdims=True)*(1-k)+r*k
if on('stone'):
    b=hexc('#e0cfae'); c,h=masonry(2048,16,1.3,3.1,[(gray(wr[0]),wr[1],b,1.5),(gray(rb[0]),rb[1],b*[1.02,1.02,1.05],1.3),(gray(sc[0]),sc[1],b*[1,.97,.92],1.3)],b,13,2,3.2,.09); save('stone',c,h,.42,76)
if on('pave'):
    b=hexc('#d3c3a0'); c,h=masonry(1024,4,.8,1.5,[(gray(mb[0]),mb[1],b,.5),(gray(wr[0]),wr[1],b,.4),(gray(rb[0])**.6,rb[1],b,.4)],b,0,2.5,0,.1); save('pave',c,h,.42)
if on('lime'):
    r=gray(ratio('white_plaster_02',90),.2)**.5; h=h_('white_plaster_02')*1.1+pw[1]*.5; save('lime',hexc('#f6f1e6')*r,h,.5)
if on('sand'):
    N=1024; y,x=np.mgrid[0:N,0:N]/N*2*np.pi; wp=gf(R.normal(size=(N,N)),70,mode='wrap'); wp/=wp.std(); am=gf(R.normal(size=(N,N)),90,mode='wrap'); am=np.clip(am/am.std()*.35+.6,.1,1)
    p=np.sin(22*y+3*x+wp*2.0); rip=(np.maximum(p,-.4)+.25*np.sin(44*y+6*x+wp*4+1))*am
    g=tile(gc[0],N); peb=tile(sc[1],N); c=hexc('#d9b27c')*gray(g,.3)**.8*(1+.05*rip[...,None])*(1+.045*np.clip(peb,-2,2)[...,None])*(1+.05*(wp/2)[...,None]); save('sand',c,rip*4.2+tile(gc[1],N)*.7+peb*.7,.34)
if 'marble' in want:
    N=1024; w=gf(R.normal(size=(N,N)),46,mode='wrap'); w/=w.std(); w2=gf(R.normal(size=(N,N)),9,mode='wrap'); w2/=w2.std(); w3=gf(R.normal(size=(N,N)),90,mode='wrap'); w3/=w3.std()
    v=np.exp(-np.abs(w+w2*.16)*22)*np.clip(w3+.6,0,1)*.42+np.exp(-np.abs(w3+w*.35+w2*.07)*30)*.3; cl=1+.035*w+.02*w2
    c=hexc('#f2ede2')*cl[...,None]*(1-v[...,None]*np.array([.62,.66,.7]))*gray(mb[0],.1)**.12; save('marble',c,mb[1]*.25-v*1.5,.22)
if on('wood'):
    r=ratio('coated_pine',120); save('wood',hexc('#94643a')*gray(r,.5)**.85,h_('coated_pine')*.8+(r.mean(2)-1)*3,.45)
if on('rock'):
    r=ratio('cliff_side',140); save('rock',hexc('#b98258')*gray(r,.55)**.8,h_('cliff_side',120)*3.2,.6)
if on('hill'):
    r=ratio('aerial_grass_rock',120); save('hill',hexc('#9c9366')*gray(r,.45)**.8,h_('aerial_grass_rock')*1.3,.5)
if on('det'):  # פירוט זעיר למבט מקרוב, אפור סביב חצי
    a=gray(wr[0],0)[...,0]*.5+gray(gc[0],0)[...,0]*.5; a=(a-a.mean())/a.std(); b=(wr[1]+gc[1])*.7; q=np.clip(np.dstack([a,b,a*0])*.16+.5,0,1); Image.fromarray((q*255).astype('uint8')).resize((512,512),Image.LANCZOS).save(O+'det.webp',quality=82)
