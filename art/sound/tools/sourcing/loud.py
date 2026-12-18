import sys,subprocess,statistics as st,numpy as np,os
# loud.py layer [newids...]: per direction, synth-prop median (A-wtd loudest 100 ms) and each clean recording's offset.
root='/private/tmp/claude-501/s/501662196619/scratchpad/p5-app-rt/render'
layer=sys.argv[1]; new=set(sys.argv[2:])
def aw(f):
  f2=f*f; return (12194**2*f2*f2)/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2))/0.794
def meas(p):
  x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
  w=4410; fr=np.fft.rfftfreq(w,1/44100); A=aw(np.maximum(fr,1))**2; best=-200
  for i in range(0,max(1,len(x)-w),441):
    s=np.abs(np.fft.rfft(x[i:i+w],w))**2; best=max(best,10*np.log10((s*A).sum()/w/w*2+1e-20))
  return best
rows=[l.rstrip('\n').split('\t') for l in subprocess.run(['node','idx.mjs',layer],capture_output=True,text=True,check=True).stdout.splitlines()]
dirs={}
for d,n,k,u,lab in rows: dirs.setdefault(d,[]).append((n,k,u,lab))
for d,lst in dirs.items():
  L={}
  for n,k,u,lab in lst:
    f=f'{root}/{d}/{n}.wav'
    if not os.path.exists(f): print('MISSING',f); continue
    if k=='synth' and not n.startswith(('call','foley','cross')) or k=='real': L[n]=meas(f)
  med=st.median(L[n] for n,k,u,lab in lst if k=='synth' and n in L and not n.startswith(('call','foley','cross')))
  out=[f"{lab}({u.split('/')[-2]}) {L[n]-med:+.1f}" for n,k,u,lab in lst if k=='real' and n in L and (not new or u.split('/')[-2] in new)]
  print(f"{d}: prop median {med:.1f} dBA | "+' | '.join(out))
