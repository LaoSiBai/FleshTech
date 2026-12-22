"""Time a new project from its local narration clips. Do not overwrite hand edits."""
from pathlib import Path
import math, os
os.chdir(Path(__file__).resolve().parent)
from voice import lines
from sound import read
if not lines:
    raise SystemExit("Write lines in voice.py first")
if Path("timing.py").exists():
    raise SystemExit("Save the existing timing.py under another name before re-timing")
starts, ends = [], []
t = .32
for i in range(len(lines)):
    starts.append(round(t, 3))
    t += len(read(i))/48000 + .16
    ends.append(round(t, 3))
    t += .32
frames = math.ceil((ends[-1]+1.35)*24)
shots = [round((a+b)/2, 3) for a,b in zip(starts,ends)]
Path("timing.py").write_text(f"{starts=}\n{ends=}\n{frames=}\n{shots=}\n", encoding="utf8")
print(frames, "frames. Set shots to key poses before preview.")
