# 选择与当前对象最接近的镜头

打开图片本身。每张从左到右、从上到下排列六帧，时间见对应 timing.py。先找成片会暴露细节的最大特写，再决定模型精度。

| 基准 | 适用问题 | 源码入口 |
|---|---|---|
| [显卡](../assets/visual-benchmarks/GPU.jpg) | 多种器官挤在薄壳里。看牙根的过渡、肠壁沿程变形、大小囊泡和支撑它们的筋膜。 | [GPU](../examples/GPU/scene.js) 中的 maw、bowel、sacs |
| [光猫](../assets/visual-benchmarks/ONT.jpg) | 同一束光如何通过整机。看接头、鳃片层次、透过膜能数清的细腿及足尖落点。 | [ONT](../examples/ONT/scene.js) 中的 gills、duct、worm |
| [房车](../assets/visual-benchmarks/RV.jpg) | 大型物件。先建立完整体积与舱室，再沿床垫、耳、脊管、腿追踪传动。轮胎白点可用于检查相对运动。 | [RV](../examples/RV/scene.js) 中的 wall、spine、legs |
| [电视机](../assets/visual-benchmarks/Television.jpg) | 跨尺度观察。看木纹、玻璃反射、管颈剖面和屏幕微结构如何维持同一节目。 | [Television](../examples/Television/scene.js) 中的 swim、actuate、driveDots |

只借用可迁移的建模与镜头方法。保留当前物件特有的结构，避免把已有的牙、眼、腿和剧情套在新物件上。
