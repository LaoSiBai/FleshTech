import asyncio,subprocess,os
lines=['光猫闪红灯的时候，先别着急重启。','这只，正在产卵。','掀开背甲，可以看见一条黄色的光纤。','它每天只吃一小截玻璃丝。','食道里这几排倒刺，负责把光刮下来。','刮下来的光，挤进这副半透明的鳃。','每片鳃，都会尝一口。','甜的，送进四个网口。','剩下的，攒在肚子底下。','注意这条细管。','每断一次网，它就往红灯里挤一颗卵。','隔着灯罩，能数清它的腿。','现在，网络恢复了。','红灯也灭了。','刚刚那颗呢？']
async def speak(i,l):
 import edge_tts
 p=f'say{i}.mp3'
 for j in range(3):
  try:
   if not os.path.exists(p) or os.path.getsize(p)<1000: await edge_tts.Communicate(l,'zh-CN-YunxiNeural',rate='+4%').save(p)
   d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
   print(i,d,l,flush=True);return
  except Exception as e:print(e)
async def main():
 for i in range(0,len(lines),3):await asyncio.gather(*(speak(j,lines[j]) for j in range(i,min(i+3,len(lines)))))
if __name__=='__main__':asyncio.run(main())
