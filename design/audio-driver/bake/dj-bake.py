# the stage's six found models -> small lists of triangles by colour (int16), and the song's moments
import os,struct,json,base64,io,colorsys,numpy as np
from PIL import Image
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; G=A+'src/stage/glb/'; M=dict(tower='fhFGDsv5jje',table='96Vhd1riedz',decks='2cMmIwTHoc-',truss='8x8z_A617L6',lamp='eaQqgLn0oJ')
LIFT=dict(tower=1.5,table=.42,decks=1.15,truss=.8,lamp=2.6)
CT={5126:('f4',4),5123:('u2',2),5125:('u4',4),5121:('u1',1)}; N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
srgb=lambda c: np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055)
def load(k):
    b=open(G+M[k]+'.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); bn=b[28+n:]
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t,sz=CT[a['componentType']]; c=N[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride') or sz*c
        return np.stack([np.frombuffer(bn,t,c,o+q*st) for q in range(a['count'])]) if st!=sz*c else np.frombuffer(bn,t,a['count']*c,o).reshape(-1,c)
    imgs=[]
    for im in j.get('images',[]):
        v=j['bufferViews'][im['bufferView']]; imgs.append(np.asarray(Image.open(io.BytesIO(bn[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB'))/255.)
    out=[]
    def mat(n):
        if 'matrix' in n: return np.array(n['matrix']).reshape(4,4).T
        T=np.eye(4); T[:3,3]=n.get('translation',[0,0,0]); x,y,z,w=n.get('rotation',[0,0,0,1]); R=np.eye(4); R[:3,:3]=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]; return T@R@np.diag([*n.get('scale',[1,1,1]),1])
    def walk(i,P):
        n=j['nodes'][i]; W=P@mat(n)
        if 'mesh' in n:
            for p in j['meshes'][n['mesh']]['primitives']:
                pos=acc(p['attributes']['POSITION']).astype(float); pos=(np.c_[pos,np.ones(len(pos))]@W.T)[:,:3]; ix=acc(p['indices']).ravel().astype(int) if 'indices' in p else np.arange(len(pos)); T=pos[ix].reshape(-1,3,3)
                m=j['materials'][p['material']]['pbrMetallicRoughness']; f=np.array(m.get('baseColorFactor',[1,1,1,1])[:3])
                if 'baseColorTexture' in m: # its picture, one colour a triangle
                    im=imgs[j['textures'][m['baseColorTexture']['index']]['source']]; uv=acc(p['attributes']['TEXCOORD_0'])[ix].reshape(-1,3,2).mean(1)%1; px=im[(uv[:,1]*im.shape[0]).astype(int).clip(0,im.shape[0]-1),(uv[:,0]*im.shape[1]).astype(int).clip(0,im.shape[1]-1)]; lin=np.where(px<=.04045,px/12.92,((px+.055)/1.055)**2.4)*f
                else: lin=np.repeat(f[None],len(T),0)
                out.append((T,lin))
        for c in n.get('children',[]): walk(c,W)
    for i in j['scenes'][j.get('scene',0)]['nodes']: walk(i,np.eye(4))
    T=np.concatenate([o[0] for o in out]); C=np.concatenate([o[1] for o in out])
    # the editor page's toon(): lightness lifted in the renderer's own (linear) numbers
    def tone(c):
        h,l,s=colorsys.rgb_to_hls(*c); h,s=(.66,.1) if s<.08 else (h,s); return colorsys.hls_to_rgb(h,min(.62,max(.012,l*LIFT[k]+(0 if k=='table' else .012))),s)
    C=np.array([tone(c) for c in C]); C=np.round(srgb(C)*255/(12 if k=='tower' else 1))*(12 if k=='tower' else 1)
    e=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); keep=np.linalg.norm(e,axis=1)>1e-9*np.ptp(T.reshape(-1,3),axis=0).max()**2; T,C=T[keep],C[keep].clip(0,255).astype(int)
    lo,hi=T.reshape(-1,3).min(0),T.reshape(-1,3).max(0); s=(hi-lo).max(); q=np.round((T-(lo+hi)/2)/s*60000).clip(-32767,32767).astype('<i2')
    parts=[]
    for c in np.unique(C,axis=0): parts.append(['#%02x%02x%02x'%tuple(c),base64.b64encode(q[(C==c).all(1)].tobytes()).decode()])
    print(k,len(q),'tris',len(parts),'colours'); return parts
models={k:load(k) for k in M}
o=json.load(open(A+'saves/final-2026-12-26.json')); s=o['song']; EV={}
for k in ('kick','fx','voice'):
    t=s['tracks'][k]; EV[k]=[] if t['mute'] else [[c*64+e['s'],e['l'],e['p'],round(e['v'],2)] for c,p in enumerate(t['arr']) if p for e in sorted(t['patterns'][p],key=lambda e:e['s'])]
print({k:len(v) for k,v in EV.items()}, s['bpm'], EV['fx'][:12])
js='// Made by the bake script from the found models and the owner\'s finished song (2026-12-26): do not edit by hand.\nwindow.SP_DJ = '+json.dumps(dict(bpm=s['bpm'],steps=len(s['tracks']['kick']['arr'])*64,ev=EV,models=models),separators=(',',':'))+';\n'
open(A+'../fidelity/props3t/dj.data.js','w').write(js); print(len(js))
