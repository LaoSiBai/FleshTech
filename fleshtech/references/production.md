# 从空目录开拍

以下命令在 Skill 根目录执行。用当前任务工作区中尚不存在的绝对路径代替 PROJECT。路径有空格时加引号。工程创建后进入 PROJECT 执行其余操作。Windows 可使用 python -X utf8，其他环境按实际解释器调整。默认 Python 3.10+、numpy、scipy、playwright、Pillow、FFmpeg 和 FFprobe（libx264、AAC），Chrome、Edge 或 Playwright Chromium 需支持 WebGL 2。确认有可用的中文粗体字，必要时替换 overlays.js 中的微软雅黑。可在项目虚拟环境运行以下命令补齐 Python 依赖。

~~~sh
python -m pip install numpy scipy playwright Pillow
~~~

## 新题材

1. 先看[选片指南](visual-quality.md)。下面用 GPU 举例，可替换为 ONT、RV 或 Television。
~~~sh
python scripts/start.py GPU PROJECT --new
~~~
2. 进入 PROJECT，打开 reference.jpg，读 study.js 的相关部分。引擎在本地。study.js 和 study_effects.py 只供参考，构图、声效和剧情按新对象设计。创建 scene.js，编写下述场景接口。新模式刻意不沿用旧录音、字幕、音效与时间轴。
新工程可先做单帧试镜。写好 scene.js 就能运行 python run.py preview 0，无需录音和 timing.py。未定时模式每句临时占 3 秒，无文案时提供一段空字幕。正式出片必须使用真实时间表。

3. 在 voice.py 的 lines 写入旁白，按顺序放入 say0.mp3、say1.mp3 等单声道录音。也可在允许使用在线语音服务时用 pip 安装 edge-tts 并运行 python voice.py，仅发送台词，已有片段会跳过。改词后移走工作副本中对应的旧音频并重做。可先手写临时时间表试镜。
4. 执行 python align.py，从本地录音生成 timing.py。已存在的时间表会受到保护，需重排时先另存。starts 与 ends 按秒，frames 是总帧数，shots 设成要对照的机位和关键动作时刻。调整节奏后同步检查画面、音效和字幕。effects.py 可直接调用 fx(秒,时长,增益,起始频率,结束频率,噪声比例,声像) 或 put(秒,48000Hz单声道数组,声像)。听清机械原声和组织声的先后关系。
5. 试渲染，打开 review.jpg 与 reference.jpg 分别查看，按[验收表](quality-checklist.md)返工。用自选秒数查看接触前后。通过后出成片。
~~~sh
python run.py preview
python run.py preview 0.5 1 1.5
python run.py film
python run.py check
~~~
6. 交付 film.mp4、film.srt 和可重制工程。工程保留 JS、Python、index.html、say*.mp3、参考图、THREE-LICENSE.txt。film.js 会重新合成，修改源文件。无需交付 silent.mp4 或 track.wav。检查脚本只核对编码、时长、帧数、字幕条数及完整解码，视觉判断仍由制作者承担。

## 复现原片

省略 --new 即复制指定成片的全部场景、音效、合成旁白与手工时间表。进入工程直接运行 preview 或 film。无需联网合成语音。Television 的分句由 splits.py 和 scene.js 同步定义。仅需重混时在已有 silent.mp4 的工程执行 python audio.py。

## 场景接口

引擎顺序见 run.py。所有 JS 片段在同一模块空间运行，避免重定义公共名字。内置 rose、bone、red、light、blue 等变量。自定义变量加场景前缀。遇到 Identifier has already been declared，检查重名并在场景里改名。模型在顶层创建。每帧按绝对秒数 t 求姿态，允许任意跳时试镜。A、B、lines 为每句起点、终点和文案。下列代码演示接口，仅用于检查管壁收缩，正式场景还要完成对象与解剖。

~~~js
const project=FT.project
const vessel=FT.duct(S,[[-2,0,0],[-1,.4,0],[1,-.4,0],[2,0,0]],.24,FT.wet(0xb84751))
function draw(t){
  const u=step(A[0],B[0],t)
  const p=vessel.drive(u)
  camera(V(0,0,0),-.2+.3*u,.12,3)
  render()
  tag(p.toArray(),'收缩波','WAVE',170,202,1)
  const i=A.findLastIndex(a=>a<=t)
  if(i>=0 && t<B[i])caption(lines[i])
}
~~~

anatomy.js 提供 group、ball、box、ring、rod。motion.js 提供 surface.change、tube 和 strand.reset，详见[动作](animation.md)。materials.js 和 biology.js 提供材质、组织、挂点及投影。studio.js 处理深度、遮蔽和色彩，lighting.js 提供灯光。camera 的后几个参数是水平角、俯仰角、画面世界高度和可选滚转角。子节点标注需先用 localToWorld 转成世界坐标。
