import os,threading,http.server,sys,time,subprocess,base64
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv)==1:from timing import frames
class Server(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_POST(self):
  global n
  if self.path!='/f' or len(sys.argv)>1:return self.send_error(404)
  buf=self.rfile.read(int(self.headers['Content-Length']))
  proc.stdin.write(buf)
  n+=1
  if n%48==0:print(n,round(time.time()-then,2),flush=True)
  self.send_response(200);self.end_headers()
with http.server.ThreadingHTTPServer(('127.0.0.1',0),Server) as server,sync_playwright() as pw:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 for channel in ('chrome','msedge',None):
  try:
   b=pw.chromium.launch(channel=channel,args=['--enable-gpu','--disable-background-timer-throttling'])
   break
  except Exception:
   if channel is None:raise
 a=b.new_page()
 a.on('pageerror',lambda e:print(e,flush=True))
 a.on('console',lambda m:print(m.text[:500],flush=True))
 a.goto('http://127.0.0.1:'+str(server.server_port))
 a.wait_for_function('window.ready===true',timeout=60000)
 if len(sys.argv)>1:
  for t in sys.argv[1:]:
   data=a.evaluate("async t=>{let d=await frame(t,true);return new Promise(r=>{let f=new FileReader;f.onload=()=>r(f.result);f.readAsDataURL(d)})}",float(t))
   open('v'+t+'.jpg','wb').write(base64.b64decode(data.split(',')[1]))
 else:
  n=0;then=time.time()
  proc=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','15','-pix_fmt','yuv420p','silent.mp4'],stdin=subprocess.PIPE)
  try:
   a.evaluate(f'run(0,{frames})')
  finally:
   proc.stdin.close();status=proc.wait()
  if status or n!=frames:raise RuntimeError((status,n,frames))

 b.close();server.shutdown()
