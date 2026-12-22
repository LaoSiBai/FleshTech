from timing import starts, ends, frames, shots
from voice import lines
from pathlib import Path

if Path("splits.py").is_file():
    from splits import splits
else:
    splits = {}
if not (len(starts) == len(ends) == len(lines) > 0):
    raise ValueError("Check line and cue counts")
cues = []
for i, (a,b,line) in enumerate(zip(starts, ends, lines)):
    if not (0 <= a < b <= frames/24 and (i==0 or a >= ends[i-1])):
        raise ValueError(f"Invalid timing at line {i}")
    if i in splits:
        mid, left, right = splits[i]
        if left+right != line or not a < mid < b:
            raise ValueError(f"Invalid split at line {i}")
        cues.extend([(a,mid,left),(mid,b,right)])
    else:
        cues.append((a,b,line))
