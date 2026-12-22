"""Copy a complete editable project. Never modify the installed skill."""
import argparse
from pathlib import Path
import shutil

root = Path(__file__).resolve().parents[1]
p = argparse.ArgumentParser()
p.add_argument("example", choices=["GPU", "ONT", "RV", "Television"])
p.add_argument("destination", type=Path)
p.add_argument("--new", action="store_true", help="Start a new subject without sample voice or timings")
args = p.parse_args()
dest = args.destination.resolve()
if dest == root or root in dest.parents:
    p.error("Choose a new working folder outside the skill")
dest.mkdir(parents=True, exist_ok=False)
for folder in [root/"engine", root/"examples"/args.example]:
    for file in folder.iterdir():
        if args.new and (file.suffix == ".mp3" or file.name in ("splits.py", "timing.py", "effects.py")):
            continue
        if file.is_file():
            shutil.copyfile(file, dest/file.name)
shutil.copyfile(root/"assets/visual-benchmarks"/(args.example+".jpg"), dest/"reference.jpg")
print(dest)

if args.new:
    voice = dest/"voice.py"
    text = voice.read_text(encoding="utf8")
    voice.write_text("\n".join("lines=[]" if line.startswith("lines=") else line for line in text.splitlines())+"\n",encoding="utf8")
    (dest/"effects.py").write_text("# Add timed sounds with fx(t, duration, gain, start_hz, end_hz).\n",encoding="utf8")
    (dest/"scene.js").rename(dest/"study.js")
    shutil.copyfile(root/"examples"/args.example/"effects.py",dest/"study_effects.py")
