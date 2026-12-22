import numpy as np,subprocess
def read(i):
 x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'say{i}.mp3','-ar','48000','-f','f32le','-']),dtype='f')
 a=np.where(abs(x)>.005)[0];return x[max(a[0]-2400,0):a[-1]+4000]
