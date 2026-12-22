import asyncio,subprocess,os
lines=['你还记得，老电视关机时，最后那颗白点吗？', '假如这台彩电是活的，咱们切开看看。', '天线收到的信号，先送进这团神经节。', '它控制着三束电子，决定每一束有多强。', '显像管脖子上，缠着两组偏转肌。', '一组管左右，一组管上下。', '看慢动作。它们用磁场，把电子束一行一行扫过屏幕。', '玻璃内侧，密密麻麻地长着三种荧光点。', '电子打在哪儿，哪儿就亮。', '红的亮一些，绿的暗一点，蓝的先关掉。', '退远了看，正好是金鱼身上的一片橙色鱼鳞。', '现在，关机。', '有时候，偏转肌先松了，电子束还没停。', '剩下的电子全打在正中间。', '这就是那颗白点。', '再放大一点。', '鱼还在里面。']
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
