<div align="center">
  <img src="fleshtech/assets/logo.png" width="108" alt="FleshTech heart and gear">
  <h1>FleshTech · 血肉科技</h1>
  <p>A Codex Skill for fictional 3D anatomy documentaries about everyday objects.</p>
  <p><a href="README.md">中文</a> · <a href="https://github.com/LaoSiBai/FleshTech/releases/latest/download/fleshtech.zip">Download Skill</a></p>
  <img src="media/mouse.gif" width="752" alt="A computer mouse opens to reveal a blinking eye, tendons and a fluid sac.">
</div>

Why does the pointer stop when you lift a mouse? Take a look underneath. It just blinked.

FleshTech starts with a familiar motion, builds an imaginary physiology around it, and narrates the result with a straight face. Watch the three little sacs behind the wheel. Only the middle one turns over.

## Install

Ask Codex to install the Skill.

~~~text
Use $skill-installer to install https://github.com/LaoSiBai/FleshTech/tree/main/fleshtech
~~~

Or extract the [release archive](https://github.com/LaoSiBai/FleshTech/releases/latest/download/fleshtech.zip) into `~/.codex/skills/` so the entry point is `~/.codex/skills/fleshtech/SKILL.md`. Restart Codex and start a new conversation.

## Try it

~~~text
$fleshtech Why does a stapler sometimes spit out two staples? Write a restrained
20-second voiceover in English. Leave one organ unexplained.
~~~

~~~text
$fleshtech Make a 30-second 3D cutaway of an umbrella turning inside out.
Follow the tendons from handle to canopy. Use English narration and subtitles.
Deliver an MP4 and the editable scene.
~~~

The instructions and [three examples](fleshtech/references) are in Chinese. You can request a different output language. Choose restrained, uncanny (default), or intense. The anatomy is fictional.

## Version 2.0

The download includes a shared Three.js engine, 24 reference frames and four editable films with Mandarin voice clips and timed sound effects. [Compare the four examples](fleshtech/references/visual-quality.md). With Python 3.10+, Chrome with WebGL 2, Chinese fonts, FFmpeg and FFprobe installed, run these commands from the parent directory of the extracted skill.

~~~sh
python -m pip install numpy scipy playwright Pillow
python fleshtech/scripts/start.py RV rv-demo
cd rv-demo
python run.py preview
python run.py film
~~~

Use --new for a different subject. The agent writes the scene and supplies new narration. [Production guide](fleshtech/references/production.md).
