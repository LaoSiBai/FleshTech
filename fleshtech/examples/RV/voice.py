import asyncio,subprocess,os
lines=['房车停稳以后，为什么还要长出四条腿？','先看床垫下面。','这里挤着一排倒挂的耳朵。','它们只听一种声音。','鼾声。','一旦确认全车的人都睡着了，','耳蜗就开始往床底下吐泡泡。','气泡顺着脊管，钻进四颗腿心。','每吞下一口气，腿心就往下挤一截骨头。','脚掌贴地，脚趾依次扒开。','直到四个轮子，刚好离开地面。','现在，注意左前轮。','我在轮胎上，点了一滴白漆。','一整晚，它都没转过。','但第二天早上，','房车已经回到了上一个营地。']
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
