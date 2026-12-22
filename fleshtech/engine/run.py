"""Build an editable scene and render previews or a complete film."""
from pathlib import Path
import argparse, json, os, subprocess, sys
os.chdir(Path(__file__).resolve().parent)
if len(sys.argv)>1 and sys.argv[1]=="preview" and not Path("timing.py").exists():
    from voice import lines
    lines = lines or [""]
    starts = [3*i for i in range(len(lines))]
    ends = [a+2.8 for a in starts]
    frames, shots = 24*max(60,len(lines)*3), [0]
    print("Untimed preview only. Set timing.py before making the film.")
else:
    from timeline import starts, ends, frames, shots, lines, cues

def call(*args):
    subprocess.run(args,check=True)

def check():
    raw=subprocess.check_output(["ffprobe","-v","error","-show_streams","-of","json","film.mp4"])
    streams=json.loads(raw)["streams"]
    v=next(s for s in streams if s["codec_type"]=="video")
    a=next(s for s in streams if s["codec_type"]=="audio")
    if (v["codec_name"],v["width"],v["height"],int(v["nb_frames"]),v["r_frame_rate"])!=("h264",1920,1080,frames,"24/1"):
        raise RuntimeError("Check video dimensions, codec, frame rate and count")
    if a["codec_name"]!="aac" or any(abs(float(s["duration"])-frames/24)>.05 for s in (v,a)):
        raise RuntimeError("Check audio and video duration")
    if Path("film.srt").read_text(encoding="utf-8-sig").count(" --> ") != len(cues):
        raise RuntimeError("Check subtitles")
    call("ffmpeg","-v","error","-xerror","-i","film.mp4","-f","null","-")
    print(frames,"frames,",len(cues),"subtitle cues, H.264/AAC OK")

p=argparse.ArgumentParser()
p.add_argument("mode",choices=["preview","film","check"])
p.add_argument("seconds",type=float,nargs="*")
args=p.parse_args()
if args.mode=="check":
    check()
    sys.exit()
if args.mode=="film" and args.seconds:
    p.error("Extra timestamps are only used for previews")
def source(part):
    return Path(part+".js").read_text(encoding="utf8")
parts="studio anatomy motion materials lighting camera overlays biology".split()
data=json.dumps([starts,ends,lines],ensure_ascii=False)
Path("film.js").write_text("\n".join([*map(source,parts),"const [A,B,lines]="+data,source("scene"),source("api")]),encoding="utf8")
if args.mode=="preview":
    times=args.seconds or shots
    if not times or any(not 0<=t<frames/24 for t in times):
        p.error("Preview timestamp outside the scene")
    call(sys.executable,"-X","utf8","render.py",*map(str,times))
    from PIL import Image
    sheet=Image.new("RGB",(640*min(2,len(times)),360*((len(times)+1)//2)))
    for i,t in enumerate(times):
        with Image.open(f"v{t}.jpg") as im:
            sheet.paste(im.resize((640,360)),(640*(i%2),360*(i//2)))
    sheet.save("review.jpg",quality=94)
    print("Review review.jpg against reference.jpg")
else:
    for i in range(len(lines)):
        if not Path(f"say{i}.mp3").is_file():
            p.error(f"Missing narration say{i}.mp3")
    call(sys.executable,"-X","utf8","render.py")
    call(sys.executable,"-X","utf8","audio.py")
    check()
