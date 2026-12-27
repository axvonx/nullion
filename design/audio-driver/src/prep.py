# prep.py <fs dir>: cuts the CC0 recordings (Freesound) to 32 kHz mono WAV one-shots, and writes samples/credits.json
import sys,json,numpy as np,librosa,soundfile as sf
src=sys.argv[1]
# name: id, start, length, gain-shaping fade, retune ratio (so the loudest ring lands on a note of A minor), highpass
P={'anvil':(270588,.425,.55,1,120),'gate':(406557,0,1.5,1760/1865,150),'pipe':(406556,0,.4,1,60),'tube':(426434,0,1.3,98/93,45),'slam':(841804,0,1.4,880/991,60),
'relay':(384698,.055,.12,1,200),'latch':(384701,.04,.4,1,100),'door':(340509,1.0,.5,1,45),'floppy':(628241,.04,1.1,1,120),'floppy2':(628243,.07,.9,1,120),
'steam':(520071,.35,1.1,1,300),'zap':(512471,0,.22,1,300),'modem':(881764,1.25,2.6,1,200),'scratch':(610668,.03,.42,1,100)}
from scipy.signal import butter,sosfilt
cr=[]
for n,(i,a,l,r,hp) in P.items():
    y,sr=librosa.load(f'{src}/{i}.wav',sr=44100); y=y[int(a*sr):int((a+l/1)*sr)]
    if r!=1: y=librosa.resample(y,orig_sr=sr,target_sr=int(sr/r))
    y=sosfilt(butter(2,hp,'highpass',fs=sr,output='sos'),y); f=int(.03*sr); y[-f:]*=np.linspace(1,0,f); y[:22]*=np.linspace(0,1,22)
    y=librosa.resample(y,orig_sr=sr,target_sr=32000); y=y/np.abs(y).max()*.95; sf.write(f'samples/{n}.wav',y,32000,subtype='PCM_16')
    j=json.load(open(f'{src}/{i}.json')); cr.append({'k':n,'name':j['name'],'by':j['username'],'url':f'https://freesound.org/s/{i}/','lic':'CC0'})
json.dump(cr,open('samples/credits.json','w'),indent=1); print(len(cr))
