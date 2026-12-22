import asyncio,subprocess,os
lines=['显卡丢掉的那一帧，去哪儿了？','我们剥开这张刚刚吃饱的显卡。','风扇下面，是三颗共用一根肠子的胃。','左边这颗，专门嚼碎三角形。','牙缝里的肉芽，会把碎屑舔干净。','中间这段渲染肠，每蠕动一次，','就把一团像素挤进右边的显存囊。','成熟的画面，会从接口排出。','偶尔，有一帧会掉头往回爬。','它钻进最小的那颗囊里，','用里面的油脂，慢慢长出一只眼睛。','现在，把游戏关掉。','看。','刚才你盯着它看的时候，','它也记住了你的脸。']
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
