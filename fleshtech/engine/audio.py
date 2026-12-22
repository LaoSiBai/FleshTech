import numpy as np,subprocess,os
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
from voice import lines
from sound import read
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
sr=48000
from timing import frames
s=np.zeros((frames*(sr//24),2))
rng=np.random.default_rng(27)
def put(t,y,p=0):
 a=int(sr*t)
 if a<0 or a>=len(s):raise ValueError(t)
 n=min(len(y),len(s)-a)
 s[a:a+n]+=y[:n,None]*np.array([1-p,1+p])
def fx(t,d,volume,f0,f1,noise=0,p=0,attack=.06,decay=.25,buzz=.15):
 x=np.arange(int(sr*d))/sr;u=x/d
 phi=2*np.pi*(f0*x+.5*(f1-f0)*x*u)
 env=np.minimum(1,u/attack)*np.minimum(1,(1-u)/decay)
 y=np.sin(phi)+buzz*np.sin(2*phi)+buzz*.42*np.sin(3*phi)
 if noise:
  n=sosfilt(butter(2,[120,1600],fs=sr,btype='bandpass',output='sos'),rng.normal(size=len(x)))
  y=(1-noise)*y+noise*n*3
 put(t,y*volume*env**1.5,p)
def fmt(v):
 x=round(v*1000);return f'{x//3600000:02d}:{x//60000%60:02d}:{x//1000%60:02d},{x%1000:03d}'
sub=''
from timing import starts,ends
from scipy.signal import resample_poly
def subtitle(t,e,line):
 global sub
 sub+=f'{sub.count("-->")+1}\n{fmt(t)} --> {fmt(e)}\n{line}\n\n'
for i,(t,end) in enumerate(zip(starts,ends)):
 y=read(i)
 if t+len(y)/sr>end+.05:raise ValueError(f'Line {i} exceeds its slot')
 y=y*.095/np.sqrt(np.mean(y*y))
 put(t,y);put(t+.031,y*.03,.35)
from timeline import cues
for t,end,line in cues:subtitle(t,end,line)
Path('film.srt').write_text(sub,encoding='utf-8-sig')
exec(Path('effects.py').read_text(encoding='utf8'))
s=.943*np.tanh(1.44*s)
write('track.wav',sr,np.int16(32767*s))
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','silent.mp4','-i','track.wav','-c:v','copy','-c:a','aac','-b:a','224k','-movflags','+faststart','film.mp4'],check=True)
