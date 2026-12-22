<div align="center">
  <img width="108" src="fleshtech/assets/logo.png" alt="FleshTech 的心脏齿轮标志">
  <h1>血肉科技 · FleshTech</h1>
  <p><strong>重新定义无机世界的生理结构。</strong></p>
  <p>一个把日常物件拍成三维解剖纪录片的 Codex Skill</p>
  <p><a href="https://github.com/LaoSiBai/FleshTech/releases/latest/download/fleshtech.zip">下载 Skill</a>　·　<a href="#install">安装</a>　·　<a href="fleshtech/SKILL.md">创作规则</a>　·　<a href="README.en.md">English</a></p>
</div>

<p align="center">
  <img width="752" src="media/mouse.gif" alt="沿着鼠标按键移开半壳，露出脑节、提睑肌和一只会眨眼的腹眼">
</p>

> 鼠标一抬起来，光标为什么就不动了？  
> 翻过来看。它刚才，眨了一下眼。

后脚垫压住液囊，囊液沿着细管流进提睑肌。你抬起鼠标的那一刻，液体回流，眼皮合上。趁你把它挪回原位，它能睡上那么一小会儿。

再看一次滚轮后面。那三枚小囊里，只有中间那枚翻了个面。

[读这集的分镜与建模笔记 →](fleshtech/references/mouse.md)

## 2.0 · 从完整工程开始

![显卡的外壳、剖面和蠕动器官](fleshtech/assets/visual-benchmarks/GPU.jpg)

新对话也能读取同一批视觉基准。选一个接近的样片，检查它的镜头、形变和材质，再为新对象建模。每个工程都含可编辑场景、中文合成旁白、时间表与声效。

[房车](fleshtech/assets/visual-benchmarks/RV.jpg) · [光猫](fleshtech/assets/visual-benchmarks/ONT.jpg) · [显像管电视](fleshtech/assets/visual-benchmarks/Television.jpg) · [工程与验收指南](fleshtech/references/production.md)

## 从一个动作开始

FleshTech 用医学教学片的口吻讲虚构生理学。先找一个每个人都见过的小动作，再从物件本身的缝隙、开口和磨损，推演出一套能动起来的器官。剖面里还会留下一两处用途不明的组织。

| 耳机为什么会漏音？ | 打印机为什么先响两声？ |
| :--- | :--- |
| ![耳罩内的放射状肌肉与声带](media/headphones.jpg) | ![打印机的臼齿、舌头和四色墨腺](media/printer.jpg) |
| 耳垫是它的嘴唇。没贴紧时，旁边的人也听得见。 | 第一声，张嘴。第二声，咬住。 |

<a id="install"></a>
## 安装

在 Codex 里发送下面这句话。

~~~text
请用 $skill-installer 从 https://github.com/LaoSiBai/FleshTech/tree/main/fleshtech 安装 fleshtech。
~~~

也可以[下载压缩包](https://github.com/LaoSiBai/FleshTech/releases/latest/download/fleshtech.zip)，把解压出的整个 `fleshtech` 文件夹放进 `~/.codex/skills/`。Windows 默认目录为 `%USERPROFILE%\.codex\skills\`。如果设置了 `CODEX_HOME`，使用它下面的 `skills` 目录。重启 Codex，在新对话里输入 `$fleshtech`。

## 试拍一集

**先看创意**

~~~text
$fleshtech 为什么订书机偶尔会吐出两根钉子？只写 20 秒旁白，语气克制。
~~~

**再看分镜**

~~~text
$fleshtech 解剖一台自动售货机。跟着一枚硬币走完全程。
给我每镜的时间、剖切方向、器官动作和对白。留一个不解释的细节。
~~~

**制作成片**

~~~text
$fleshtech 做一条 30 秒的雨伞解剖动画，解释它为什么会被风吹翻。
先试渲染静止、外翻、复位三帧，再完成中文配音、字幕和 MP4，保留三维工程。
~~~

| 强度 | 镜头里的变化 |
| --- | --- |
| 克制 | 让一个细小的反射解释日常动作。[卷尺样例](fleshtech/references/tape.md) |
| 猎奇 · 默认 | 揭露物件趁工作满足的生物本能，或留一处用途未明的组织。[打印机换牙](fleshtech/references/printer.md) |
| 强烈 | 再深入一层，展现器官内部的共生、寄生或发育关系。 |

## 运行条件

写设定、旁白和分镜只需能读取 Skill 的创作环境。成片需要环境提供三维渲染、语音合成、中文字体和视频编码工具。安装包包含 Three.js 与其许可、共享引擎、四套工程和 24 帧视觉参考。准备 Python 3.10+、支持 WebGL 2 的 Chrome、FFmpeg 及 FFprobe。以下命令从下载解压后的父目录复现房车，安装依赖后可离线渲染。

~~~sh
python -m pip install numpy scipy playwright Pillow
python fleshtech/scripts/start.py RV rv-demo
cd rv-demo
python run.py preview
python run.py film
~~~

新题材用 --new 创建工作副本，由 AI 编写新场景并制作配音。详见[制作流程](fleshtech/references/production.md)。

默认横屏 16∶9、中文解说、白色器官引线，无品牌角标。把时长、语言或画幅写进提示即可修改。所有解剖设定均为虚构。
