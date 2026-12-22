// A little fantail on a separate 4:3 broadcast stage. Coordinates are in screen units.
const tank=new T.Scene(),fishCam=new T.OrthographicCamera(-2.4,2.4,1.8,-1.8,.1,13)
fishCam.position.z=6
const signalRT=new T.WebGLRenderTarget(1024,768,{samples:4,depthBuffer:true})
const fish=group(tank),fins=[],threads=[],paddles=[],bubbles=[]
const lightFish=new T.DirectionalLight(0xffecd5,2.21);lightFish.position.set(-3,7,4);tank.add(lightFish)
const edgeFish=new T.DirectionalLight(0xffc165,2.8);edgeFish.position.set(3,2,-4);tank.add(edgeFish)
tank.add(new T.HemisphereLight(0xfff5e2,0xadcbdb,1.52))
const gill=mat(0xe6450d,24,0x794222),flame=mat(0xfc7614,36,0x784628),orange=mat(0xeb5b09,40,0x9c4a1d),peach=mat(0xffdf9e,35,0xdfa147)
const sun=mat(0xffb638,39,0x994c1c),pupilM=mat(0x0a0a15,88,0x1c1e25)
const finM=mat(0xff630e,24,0x823619,{transparent:true,opacity:.84,depthWrite:false})
const finRay=mat(0xffb943,41,0xba623a),finDark=mat(0xe84108,21,0xae5729)
let scaleMat=[0xf75a09,0xf9500a,0xff7908,0xff9008,0xffab0a,0xffc12c,0xffbb50,0xffd080].map(c=>mat(c,32,0x7f4815))
let belly=ball(fish,flame,-.18,.017,0,.909,.634,.482)
ball(fish,peach,-.237,-.154,0,.754,.501,.435)
ball(fish,flame,.52,.064,0,.365,.241,.192)
let head=ball(fish,orange,-.758,-.015,0,.504,.531,.467)
ball(fish,flame,-.866,.103,0,.335,.359,.421)
const kiss=group(fish);kiss.position.set(-1.232,-.114,0)
ball(kiss,gill,0,0,0,.079,.063,.082)
ball(kiss,flame,-.014,.028,0,.074,.041,.09)
ball(kiss,peach,0,-.029,0,.047,.032,.08)
for(let k of [-1,1]){
 for(let j=-4;j<=4;j++){
  let v=j*.183
  for(let i=0;i<11;i++){
   let u=i*.137-.38+.062*(j%2),q=1-u*u-v*v
   if(q<.043||u<-.39)continue
   let a=ball(fish,scaleMat[min(7,~~(abs(j)*1.25+rnd()*1.87))],-.18+u*.909,v*.634+.017,k*.482*sqrt(q),.117,.084,.032)
   a.rotation.order='YXZ';a.rotation.y=k*atan2(u*.54,sqrt(q));a.rotation.x=-k*asin(v*.72)
  }
 }
 let eyeG=group(fish);eyeG.position.set(-.973,.106,k*.403)
 ball(eyeG,gill,0,0,0,.164,.161,.069)
 ball(eyeG,peach,-.007,0,k*.023,.131,.133,.083)
 ball(eyeG,sun,-.024,0,k*.063,.106,.111,.069)
 ball(eyeG,pupilM,-.042,.004,k*.102,.078,.082,.044)
 ball(eyeG,new T.MeshBasicMaterial({color:0xfffbea}),-.066,.042,k*.143,.023)
 let cheek=group(fish)
 cheek.position.set(-.666,-.133,.385*k)
 ball(cheek,flame,0,0,0,.239,.303,.109)
 strand(cheek,gill,[[.078,.289,0],[.194,.146,.081*k],[.191,-.1,.076*k],[.032,-.295,.038*k]],u=>.018*sin(u*PI)+.002,23,6)
 paddles.push(cheek)
}
function finForm(shape,n,fill,stroke,w){
 let skin=surface(fish,fill,30,20,(u,v)=>shape(u,v,0));fins.push([skin,shape])
 for(let i=0;i<=n;i++){
 let line=tube(fish,stroke,range(16,u=>shape(u,i/n,0)),w,19,5)
 threads.push([line,shape,i/n,w])
 }
}
for(let k of [-1,1]){
 finForm((u,v,t)=>{
 let phi=t*3.7-3*u+.86*v
 return [.362+(1.331-.37*v+.179*sin(PI*v))*u-.116*u*sin(phi)+.065*sin(v*PI)*u*u,
  .048+k*(.061*(1-v)+(.677*(1-v)+.129*sin(v*PI))*u+.131*sin(PI*u)*(v-.5))+.092*u*sin(phi*1.33),
  .479*u*sin(phi)+k*(.073+.219*v)*u+.048*sin(58*v)*u]
 },13,finM,k===1?finRay:finDark,.009)
 finForm((u,v,t)=>[-.503+u*(.446+v*.12),-.154-u*(.097+.388*v)+.117*sin(3.5*t)*u,.406*k+k*u*(.311+.101*cos(t*3.5))],6,finM,finRay,.008)
}
finForm((u,v,t)=>[-.548+u*(.833+.366*v),.386+.535*(1-v)*sin(PI*pow(u,.7))-.237*u+.086*sin(9*u),.064*sin(t*4+u*4)],9,finM,finDark,.008)
const airMat=mat(0x90effe,47,0xe3fcff,{opacity:.34,transparent:true})
for(let j=0;j<17;j++){
 let s=.014+.069*rnd()**2,b=group(tank)
 ball(b,airMat,0,0,0,s)
 ball(b,new T.MeshBasicMaterial({color:0xb5f4ff}),-.338*s,.584*s,.673*s,s*.164)
 bubbles.push([b,j%2?1.63+rnd()*.319:-1.962+rnd()*.38,rnd()*4,.291+.236*rnd()])
}
function swim(t,mini=false){
 let now=t*1.08
 fish.position.set(-.099+.211*sin(.86*t),.053+.11*sin(1.65*t),0)
 fish.rotation.set(.068*sin(t*2.1),.177*sin(2.412*t)+.069,-.064*sin(t*1.56))
 fish.scale.setScalar(mini?.993:1.128)
 kiss.scale.y=.87+.23*sin(t*6.7)
 for(let [g,fn] of fins)g.change((u,v)=>fn(u,v,now))
 for(let [line,fn,v,w] of threads){
  let pos=line.geometry.attributes.position
  for(let j=0;j<=19;j++){
   let p=fn(j/19,v,now)
   for(let i=0;i<=5;i++){let a=TAU*i/5;pos.setXYZ(j*6+i,p[0],p[1]+cos(a)*w,p[2]+sin(a)*w+.006)}
  }
  pos.needsUpdate=true;line.geometry.computeVertexNormals()
 }
 paddles.forEach(a=>a.rotation.y=.109*sin(t*5.41))
 bubbles.forEach(([g,x,y,s])=>{g.visible=!mini;g.position.set(x+.064*sin(t*2+y),(y+t*s)%4-2,-.37)})
 R.setRenderTarget(signalRT);R.render(tank,fishCam)
}
// Curved phosphor glass. The electronic image collapses out of raster before the zoom into its last point.
const displayU={inputImage:{value:signalRT.texture},clock:{value:0},squash:{value:1},dotSize:{value:0},dream:{value:0},scan:{value:-1},tint:{value:1},pitchDots:{value:0}}
const displayM=new T.ShaderMaterial({uniforms:displayU,vertexShader:`
varying vec2 coords;void main(){coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,fragmentShader:`
uniform sampler2D inputImage;
uniform float pitchDots,clock,squash,dotSize,dream,scan,tint;
varying vec2 coords;
float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 fishAt(vec2 uv){
 vec4 source=texture2D(inputImage,uv);
 float caustic=sin(13.*uv.x-2.8*uv.y+.58*clock+sin(uv.y*4.+clock*.37))*sin(uv.x*17.+clock*.48);
 vec3 ocean=mix(vec3(.001,.016,.044),vec3(.013,.32,.397),pow(uv.y,1.45))*(.92+.19*caustic);
 ocean+=vec3(.015,.046,.048)*pow(max(0.,1.-length((uv-.54)*vec2(.9,1.))),2.);
 return source.rgb+(1.-source.a)*ocean;
}
void main(){
 vec2 u=coords;
 vec2 p=(u-.5)*vec2(1.333333,1.);
 float r=length(p);
 vec3 c=vec3(.0035,.007,.012);
 if(squash>.001){
  vec2 q=(u-.5)/vec2(max(.001,min(1.,squash*2.3)),max(.003,squash*squash))+.5;
  if(min(q.x,q.y)>=0.&&max(q.x,q.y)<=1.){
   vec3 image=fishAt(q);
   if(pitchDots>.0001){
    vec2 g=(q-vec2(.462,.575))*vec2(4.658,3.474)/pitchDots;
    float diamond=mod(floor(g.y/.987+.5),2.);
    vec2 id=vec2(floor(g.x/1.146+.5-.5*diamond)+.5*diamond,floor(g.y/.987+.5))*vec2(1.146,.987);
    vec2 off=g-id;
    vec3 tri=vec3(length(off-vec2(-.267,.143)),length(off-vec2(.267,.143)),length(off-vec2(0.,-.302)));
    vec3 bulbs=1.-smoothstep(vec3(.169),vec3(.221),tri);
    vec3 col=fishAt(vec2(.462,.575)+id*pitchDots/vec2(4.658,3.474));
    float visibility=smoothstep(.0021,.015,pitchDots);
    image=mix(image,vec3(.01,.018,.034)+(bulbs+.103)*col*1.67,visibility);
   }
   float sy=scan;
   if(scan>=0.){
    float row=floor(scan*14.);
    float pos=fract(scan*14.);
    float lineY=1.-(row+.5)/14.;
    float done=smoothstep(lineY-.007,lineY+.007,q.y);
    float write=(1.-smoothstep(.031,.039,abs(lineY-q.y)))*(1.-smoothstep(pos-.008,pos+.008,q.x));
    image*=mix(.081,1.,max(done,write));
    image+=vec3(.37,.65,.7)*exp(-abs(q.y-lineY)*239.)*(1.-smoothstep(pos,pos+.015,q.x));
    image+=vec3(1.3,1.24,.916)*exp(-length((q-vec2(pos,lineY))*vec2(1.31,1.))*57.);
   }

   float stripe=.916+.084*cos(q.y*6.283185*177.);
   float grain=(noise(floor(q*vec2(600.,490.))+floor(clock*23.))-.5)*.022;
   c+=max(vec3(0.),image*stripe*(1.-r*r*.52)+grain);
   c+=vec3(.47,.735,.755)*pow(1.-squash,3.);
  }
 }
 if(dotSize>.0001){
  float d=r/dotSize;
  vec3 glow=vec3(.65,.94,1.)*(1.67*exp(-d*d*1.7)+.42*exp(-d*.66));
  c+=glow*(1.-dream);
  if(dream>.001){
   vec2 st=p/dotSize;float inside=sqrt(max(.0,1.-d*d));
   vec4 fry=texture2D(inputImage,(st*vec2(.61,.766))*(1.-inside*.065)+.5);
   vec3 liquid=mix(vec3(.019,.095,.17),vec3(.092,.49,.529),inside*inside*.61+.123);
   vec3 egg=fry.rgb+liquid*(1.-fry.a);
   egg+=vec3(.57,.867,.85)*pow(1.-inside,1.28);
   egg+=vec3(.92,.99,1.)*exp(-pow(abs(d-.937)*54.,2.))*.34;
   egg+=vec3(1.)*.75*exp(-dot((st-vec2(-.4,.69))*vec2(5.,15.),(st-vec2(-.4,.69))*vec2(5.,15.)));
   egg+=vec3(.17,.47,.89)*exp(-dot(st-vec2(.3,-.72),st-vec2(.3,-.72))*12.);
   c+=dream*mix(vec3(.18,.55,.79)*.34*exp(-max(0.,d-1.)*4.),egg,1.-smoothstep(.991,1.004,d));
  }
 }
 float glare=smoothstep(.718,.744,u.y-u.x*.286)*(.58+u.x)*(1.-smoothstep(.22,.61,u.x));
 c+=vec3(.052,.071,.087)*glare;
 c+=vec3(.055,.065,.069)*pow(smoothstep(.48,.822,r),3.)+vec3(.009,.013,.017)*u.y;
 gl_FragColor=vec4(c*tint,1.);
}`})


const tv=group(),casework=group(tv),side=group(tv),chamber=group(tv),front=group(tv)
const X=-.64, Y=.028, Z=2.246,WR=2.329,HR=1.737
const steel=mat(0xb6b9b5,80,0xbab9b0),brass=mat(0xbd9966,59,0xd9b579),sand=mat(0xd6c5a1,34,0x6c5843),umber=mat(0x4c2919,30,0x512e23),bakelite=mat(0x282222,23,0x4b3c32,{bumpMap:fine,bumpScale:.004}),ink=mat(0x100f10,21,0x34312c)
const wood=canvas(1536,512),wd=wood.getContext('2d'),grainIm=wd.createImageData(1536,512)
for(let y=0;y<512;y++){
 let dz=0
 for(let x=0;x<1536;x++){
 let u=x/1536,v=y/512
 let d=2.7*sin(6*u+9*v)+1.46*sin(v*23-6*u)
 let f=y+1.21*d+1.44*sin(y*.1+d*.13+u*3)+.36*sin(41*u+8*v)
 let r=sin(f*.469)+.43*sin(f*1.233)+.47*sin(f*2.765)+.116*sin(f*8.948)
 dz=.918*dz+.3*(rnd()-.5)
 let w=r*.079+dz*.095+.076*sin(35*v+d*.36)+.064*sin(13*v)+.019*rnd()
 grainIm.data.set([142+w*169,75+w*128,37+w*81,255],4*(x+1536*y))
 }
}
wd.putImageData(grainIm,0,0)
const walnut=mat(0xffffff,37,0x624f40,{map:tex(wood,1,1,true),bumpMap:tex(wood),bumpScale:.016})
const mahogany=mat(0xc1916c,39,0x573d2a,{map:tex(wood,1,1,true)})
const basic=(color,opts)=>new T.MeshBasicMaterial({color,side:T.DoubleSide,...opts})
const screw=(g,x,y,z,r=.061,axis='z')=>{
 let a=group(g);a.position.set(x,y,z);if(axis==='x')a.rotation.y=-PI/2
 rod(a,ink,[0,0,-.014],[0,0,.008],r*1.24,24);rod(a,alloy,[0,0,.008],[0,0,.02],r,24)
 let b=group(a);b.rotation.z=rnd()*PI
 for(let j=0;j<2;j++)box(b,black,0,0,.021,r*1.43,r*.3,.009,.002).rotation.z=PI*.5*j
}
function lettering(g,str,w,h,x,y,z,color='#eadfc1'){
 let f=canvas(1024,144),a=f.getContext('2d')
 a.fillStyle=color;a.font='bold 106px Arial';a.textAlign='center';a.fillText(str,512,111)
 let m=basic(0xffffff,{map:tex(f,1,1,true),transparent:true,depthWrite:false})
 let o=obj(g,new T.PlaneGeometry(w,h),m,x,y,z);o.castShadow=false;return o
}
const signed=(v,k)=>Math.sign(v)*pow(abs(v),k)
function curve(a,rx,ry,k=.347,z=0){
 let x=rx*signed(cos(a),k),y=ry*signed(sin(a),k)
 return [X+x,Y+y,z]
}
const glassZ=(x,y)=>Z-.145*(x/WR)**2-.1*(y/HR)**2
function bezel(rx,ry,z,rx2,ry2,z2,m,k=.347,n=148){
 let arr=(a,r,b,l)=>curve(a,r,b,k,l)
 return surface(front,m,n,5,(u,v)=>arr(u*TAU,mix(rx,rx2,v),mix(ry,ry2,v),mix(z,z2,v)))
}
// Machine cabinet. The full side service door lifts off without moving the faceplate.
for(let s of [-1,1]){
 box(casework,walnut,0,s*2.137,.172,6.905,.188,3.786,.068)
 box(casework,mahogany,0,s*2.133,2.046,6.941,.191,.112,.037)
 box(casework,brass,0,s*2.051,2.079,6.743,.018,.033,.007)
 box(casework,black,0,s*1.934,-1.712,6.55,.205,.203)
 let g=s<0?side:casework
 box(g,walnut,3.356*s,0,.161,.19,4.158,3.765,.065)
 box(casework,mahogany,3.375*s,0,1.949,.176,4.206,.304,.041)
 box(casework,sand,s*3.262,.003,2.022,.041,4.053,.088,.016)
 for(let y of [-1.925,1.925])for(let z of [-1.53,1.614])if(s<0)screw(g,3.458*s,y,z,.054,'x')
 for(let j=0;j<16;j++)box(g,bakelite,s*3.451,-1.65,-1.453+.117*j,.016,.4,.039,.008)
}
for(let i of [-1,1])for(let k of [-1,1]){
 let x=2.615*i,z=.212+1.291*k
 box(casework,bakelite,x,-2.297,z,.799,.167,.517,.055)
 box(casework,brass,x,-2.383,z,.694,.033,.447)
 box(casework,rubber,x,-2.451,z,.605,.108,.391,.039)
}
box(casework,bakelite,3.219,0,-1.841,.311,4.116,.37,.093)
box(casework,walnut,0,0,-1.68,6.678,4.188,.172,.056)
casework.children.at(-1).visible=false
for(let s of [-1,1]){
 let g=s===-1?side:casework,w=s===-1?2.729:3.86,xi=X+s*w/2
 box(g,bakelite,xi,0,-1.728,w,4.152,.153,.036)
 box(g,graphite,X+s*1.094,.029,-2.142,2.193,2.913,.839,.155)
 box(g,ebony,X+s*.96,.03,-2.622,1.923,2.365,.189,.088)
 for(let j=0;j<13;j++){
 box(g,ink,X+s*1.107,.971-j*.156,-2.724,1.385,.056,.038,.016)
 if(s<0)box(g,black,X-2.191,.976-j*.156,-2.151,.012,.06,.459)
 }
}
// Speaker, long-travel mechanical controls and aluminium border
box(front,ink,0,0,1.921,6.563,4.134,.194,.066)
box(front,gasket,X,0,2.019,5.243,4.055,.073,.036)
box(front,black,X,0,2.056,5.184,3.982,.104,.052)
box(front,ebony,2.604,0,2.022,1.281,4.06,.111,.042)
box(front,brass,1.962,0,2.089,.041,4.027,.059)
box(front,steel,3.218,0,2.085,.027,4.014,.042)
for(let j=0;j<27;j++)box(front,matGrille(),2.601,-1.822+.0456*j,2.103,1.001,.018,.051,.009)
function matGrille(){return alloy}
for(let j=0;j<4;j++){
 let x=2.24+.236*j
 box(front,ink,x,-.304,2.122,.185,.298,.113,.029)
 box(front,j===3?mat(0xbd4428):sand,x,-.298,2.171,.148,.232,.106,.024)
 box(front,j===3?copper:brass,x,-.351,2.231,.134,.028,.012)
}
let knobs=[]
for(let j=0;j<2;j++){
 let y=1.452-1.054*j,g=group(front);g.position.set(2.592,y,2.104)
 rod(g,bakelite,[0,0,-.02],[0,0,.041],.507,100)
 ring(g,alloy,0,0,.029,.506,.012)
 let scale=canvas(512),a=scale.getContext('2d')
 a.translate(256,256);a.fillStyle='#efe0c2';a.font='bold 30px Arial';a.textAlign='center';a.textBaseline='middle'
 for(let i=0;i<48;i++){
 let b=mix(-PI*.818,PI*.818,i/48)
 a.save();a.rotate(b);a.fillRect(-1.6,-204,3.2,i%4?12:24)
 if(i%4===0){a.save();a.translate(0,-226);a.rotate(-b);a.fillText(j?String(i/4):String(i/4+1),0,0);a.restore()}
 a.restore()
 }
 obj(g,new T.PlaneGeometry(1.013,1.013),basic(0xffffff,{transparent:true,map:tex(scale,1,1,true),depthWrite:false}),0,0,.045)
 let knob=group(g);knobs.push(knob)
 rod(knob,ink,[0,0,.046],[0,0,.164],.35,88)
 for(let i=0;i<54;i++){
 let a=i*TAU/54
 box(knob,graphite,.349*cos(a),.349*sin(a),.107,.03,.027,.135,.006).rotation.z=a
 }
 rod(knob,steel,[0,0,.163],[0,0,.203],.327,90,.314)
 ring(knob,brass,0,0,.211,.289,.012)
 rod(knob,alloy,[0,0,.204],[0,0,.215],.26,81)
 for(let i=1;i<=10;i++)ring(knob,silver,0,0,.217,.021*i,.0023,'z',57)
 box(knob,ink,0,.094,.226,.08,.421,.027,.011)
 box(knob,porcelain,0,.233,.246,.029,.121,.014)
 knob.rotation.z=j?-.996:.57
}
lettering(front,'V H F      |      U H F',1.152,.071,2.602,1.978,2.117)
lettering(front,'V O L     •     T O N E',1.113,.076,2.59,-.526,2.116)
const ledM=basic(0xff5833)
ball(front,ledM,2.181,-1.937,2.113,.036)
lettering(front,'C O L O R',1.217,.089,2.689,-1.942,2.131)
// Rounded rectangular CRT lip. Front glass vertices are distributed in elliptical rings.
bezel(2.556,1.945,2.115,2.523,1.917,2.156,steel,.244)
bezel(2.524,1.918,2.158,2.481,1.871,2.16,brass,.251)
bezel(2.482,1.873,2.156,2.354,1.765,2.277,graphite,.304)
bezel(2.361,1.77,2.278,WR,HR,2.255,alloy)
bezel(WR,HR,2.257,WR+.016,HR+.016,1.945,black)
const glass=surface(front,displayM,224,74,(u,v)=>{
 let [x,y]=curve(u*TAU,WR*v,HR*v)
 return [x,y,glassZ(x-X,y-Y)]
})
glass.castShadow=false
const G=glass.geometry,at=G.attributes
for(let i=0;i<at.uv.count;i++)at.uv.setXY(i,.5+.5*(at.position.getX(i)-X)/WR,.5+.5*(at.position.getY(i)-Y)/HR)
box(front,ink,X,0,2.022,4.923,3.699,.055).visible=false
// The physical screen recess is carved out of the front plate.
for(let m of front.children.slice(0,3)){
 m.visible=false
}
for(let i of [-1,1]){
 box(front,ink,X+i*2.473,0,1.913,.275,4.082,.233,.024)
 box(front,ebony,X,i*1.894,1.921,4.68,.28,.237,.043)
}
surface(front,bakelite,180,4,(u,v)=>{
 let a=u*TAU
 let [xx,yy]=curve(a,2.6,2.034,.081)
 let [x1,y1]=curve(a,WR,HR,.347)
 return [mix(xx,x1,v),mix(yy,y1,v),2.083]
})
// Telescoping antenna with ball joints and two retaining collars
let antBase=[.917,2.27,-.553]
ball(casework,ebony,...antBase,.682,.198,.45)
ball(casework,gasket,.917,2.307,-.553,.513,.197,.324)
const wires=[]
for(let s of [-1,1]){
 let p=[.914+.207*s,2.42,-.553],q=[.916+s*(2.496+(s<0?.771:0)),3.75+(s<0?.163:0),-.678]
 ball(casework,silver,...p,.136)
 const point=u=>p.map((a,j)=>mix(a,q[j],u))
 for(let j=0;j<3;j++){
 let a=j/3,b=(j+1)/3
 rod(casework,steel,point(a),point(b),.043-j*.009)
 rod(casework,alloy,point(a),point(a+.033),.057-j*.01)
 }
 rod(casework,ebony,point(.963),q,.054)
 ball(casework,bakelite,...q,.057)
 wires.push(point)
}


// Sagittal model. P(longitudinal, vertical, toward viewer) follows the axis of the tube.
const P=(z,y,h=0)=>[X-h,Y+y,z],point=(z,y,h=0)=>V(...P(z,y,h))
const body=group(chamber),nerveTree=group(body)
const slim=(a,k=.15)=>u=>a*(k+(1-k)*max(0,sin(PI*u))**.64)
const organs=[0x9c273a,0xe2615d,0xb53e4c,0xe87b6d,0xf6a391].map(c=>mat(c,31,0x7e4944,{bumpMap:fiber,bumpScale:.011}))
const veil=tissue(0xfcb4a0),vine=tissue(0x624473),cortex=mat(0x211a29,19,0x141528),retina=mat(0x294055,52,0x48587b),vein=tissue(0x31556d)
const bulge=(g,m,z,y,h,l,b,a)=>ball(g,m,...P(z,y,h),a,b,l)
const cord=(g,m,pts,r,n=42,d=9)=>strand(g,m,pts.map(a=>P(...a)),typeof r==='function'?r:slim(r),n,d)
const trunk=(g,m,pts,r,n=39,d=10)=>tube(g,m,pts.map(a=>P(...a)),r,n,d)
const radial=(g,m,z,r,w)=>ring(g,m,...P(z,0),r,w,'z')
const shift=(g,m,x1,x2,y,h,r,r2=r)=>rod(g,m,P(x1,y,h),P(x2,y,h),r,52,r2)
// Faraday housing and dark interior. A continuous visible cut rim follows the bell.
box(body,ink,...P(.033,0,-2.416),.098,4.026,3.378,.051)
box(body,ebony,...P(-2.068,0,-.662),.111,2.663,1.245,.091)
box(body,gasket,...P(-2.55,0,-.078),.201,2.41,.059,.024)
box(body,ebony,...P(-1.719,1.728,-.317),.722,.678,.187,.052)
box(body,ebony,...P(-1.719,-1.728,-.317),.722,.631,.187,.052)
box(body,graphite,...P(.056,-1.934,.12),2.443,.124,3.333)
box(body,sand,...P(.064,-1.878,1.331),.027,.038,3.291,.012)
const bellW=z=>step(-1.01,1.859,z)
const rad=z=>.334+1.392*(.477*bellW(z)+.523*sat((z+1.07)/2.866)**1.64)
const wide=z=>.343+1.872*(.426*bellW(z)+.574*sat((z+1.07)/2.866)**1.64)
const throat=(u,v,dr=0)=>{
 let z=mix(-1.331,1.848,u),k=mix(1,.494,bellW(z)),a=PI*(.5-v)
 return P(z,(rad(z)+dr)*signed(sin(a),k),-(wide(z)+dr)*signed(cos(a),k))
}
surface(body,retina,111,70,throat)
surface(body,rubber,111,70,(u,v)=>throat(u,v,.093))
for(let sign of [-1,1]){
 let v=sign===1?0:1
 surface(body,tendon,99,4,(u,d)=>throat(u,v,d*.093))
 tube(body,bone,range(75,u=>throat(u,v,.017)),.031,89)
 tube(body,rose,range(75,u=>throat(u,v,.092)),.049,89)
}
for(let u of [.136,.285,.418,.802,.937]){
 tube(body,mat(0x41617a,44),range(44,v=>throat(u,v,-.014)),.012,64)
}
let innerM=mat(0x628384,39,0x546c85)
surface(body,innerM,52,58,(u,v)=>P(1.832+.096*(1-(2*v-1)**2)*(1-u*u),1.723*(2*v-1),-2.156*u))
for(let i=0;i<3;i++){
 let m=[mat(0xead4b4,48,0x96938b),mat(0x355268),mat(0x0d1f2e)][i]
 tube(body,m,range(58,v=>P(1.827+.118*sin(v*PI)+.054*i,mix(-1.739,1.739,v),0)),.034,67)
}
// Filament linings and the long ocular muscles wrapping the bell.
for(let sign of [-1,1]){
 for(let i=0;i<13;i++){
  let a=i*.081
  let line=range(17,u=>{
   let z=mix(-.669+.064*i,1.734-.037*i,u),r=rad(z)
   return [z,sign*min(1.88,(r+.151+.29*a*sin(u*PI)+.041*sin(4*u+i))),.066+sin(PI*u)*(.132+.046*sin(i))]
  })
  cord(body,organs[i%4],line,slim(.072,.294),37)
  if(i%3===0)cord(body,tendon,line.map(([z,y,h])=>[z,y,h+.056]),.015)
 }
 for(let j=0;j<3;j++){
  let pts=range(32,u=>{
   let z=mix(-.56,1.784,u)
   return [z,sign*min(1.89,(rad(z)+.151+.098*j+.067*sin(6*u+j))),.167+.162*sin(PI*u)]
  })
  cord(body,[red,blue,rose][j],pts,u=>.013+.026*max(0,sin(u*PI))**.46,48,9)
  for(let n of [6,11,19,24]){
   let [z,y,h]=pts[n]
   cord(body,j===0?red:vine,[[z,y,h],[z+.048,y+sign*.092,h+.012],[z+.108,y+sign*.171,h-.009],[z+.207,y+sign*.254,h-.118]],.013,16,6)
  }
 }
 for(let j=0;j<10;j++){
  let z=.154+.161*j,y=sign*(rad(z)+.109)
  bulge(body,j%3===0?pale:bone,z,y,.087,.125,.064,.069).rotation.x=-sign*.534
 }
}
// Ganglion receiving the antenna impulse.
const brain=group(nerveTree)
brain.position.set(...P(-.89,1.378,.274));brain.rotation.x=.133
bulge(body,wine,-.887,1.388,.101,.836,.537,.41)
const gyri=[0xe37982,0xf5948b,0xffae96,0xea8179,0xffaf9e].map(tissue)
const brainPoint=(ph,th,dr=0)=>{
 let a=ph+.068*sin(7*th+.34)+.039*sin(13*th)
 return [-(.406+dr)*cos(a)*cos(th),(.492+dr)*sin(a)+.029*sin(th*4.34),(.756+dr)*cos(a)*sin(th)]
}
ball(brain,tissue(0xb6505a),0,0,0,.394,.503,.759)
for(let j=0;j<12;j++){
 let a=mix(-1.563,1.563,j/11)
 let pts=range(32,v=>brainPoint(mix(-1.41,1.381,v),a+.111*sin(11*v+2.51*a)+.087*cos(17*v+8*a),.027))
 strand(brain,gyri[j%5],pts,t=>.044+.07*pow(sin(t*PI),.61),54,14)
}
brain.updateWorldMatrix(true,true)
const cortexGeo=[...brain.children],brainRay=new T.Raycaster()
function veinOnBrain(path,m,r){
 let points=new T.CatmullRomCurve3(path.map(([x,y])=>V(-1,y,x))).getPoints(40).map(p=>{
  brainRay.set(brain.localToWorld(p.clone()),V(1,0,0))
  let h=brainRay.intersectObjects(cortexGeo,false)[0]
  return [h?brain.worldToLocal(h.point).x-.002:-.21,p.y,p.z]
 })
 for(let j=0;j<2;j++){let copy=points.map(p=>p[0]);for(let i=1;i<40;i++)points[i][0]=min(copy[i]+.0028,(copy[i+1]+copy[i-1]+2*copy[i])/4)}
 points[0][0]+=.027;points[40][0]+=.028
 strand(brain,m,points,u=>r*(1-.919*u),47,7)
}
for(let j=0;j<4;j++){
 let x=-.54+j*.334,d=j%2?1:-1
 let pts=[[x,.383],[x+.081,.218],[x+.041,.105],[x-.045,.021],[x+.078,-.118],[x+.124,-.272],[x+.064,-.348]]
 veinOnBrain(pts,j%2?red:vine,.024)
 for(let k of [2,3,4]){
 let [a,b]=pts[k],s=k%2?d:-d
 veinOnBrain([[a,b],[a+.078*s,b-.032],[a+.126*s,b-.106],[a+.185*s,b-.092]],j%2?red:vine,.008)
 }
}
const afferent=[[-.554,2.122,-1.54],[-.445,1.982,-.571],[-.6,1.89,.087],[-.901,1.895,.408],[-1.053,1.725,.65],[-.951,1.612,.729]]
let aerial=trunk(body,yellow,afferent,.071,64,16)
for(let i=0;i<6;i++){
 trunk(body,i%2?tendon:fat,afferent.map(([z,y,h],j)=>[z+.059*cos(TAU*i/6+j*.147),y+.064*sin(TAU*i/6+j*.147),h+.024]),.015,47)
}
for(let i=0;i<10;i++){
 let z=-1.44+.306*i
 bulge(body,i%2?bone:tendon,z,1.923,-.322,.205,.116,.159)
}
const nervePaths=[]
for(let i=0;i<3;i++){
 let pts=[[-1.41+i*.136,1.302,.631],[-1.747+.023*i,1.243-i*.068,.59],[-2.031,.973-i*.09,.456],[-2.312+.075*i,.839-.085*i,.376],[-2.401+.061*i,.515,.228],[-2.347,.217-.214*i,.114]]
 let g=trunk(body,i===0?yellow:i===1?fat:bone,pts,.044,46,12)
 nervePaths.push(g.geometry.parameters.path)
 trunk(body,red,pts.map(([z,y,h])=>[z,y+.013,h+.045]),.009)
}
for(let i=0;i<11;i++){
 let z=-1.61+.174*i
 cord(body,organs[i%5],[[z,1.848,-.452],[z+.058,1.494,-.453],[z-.112,.945,-.376],[z+.166,rad(z+.166)+.392,-.017],[z+.201,rad(z+.201)+.165,.085]],.129)
}
for(let i=0;i<7;i++)bulge(body,i%2?pale:rose,-2.125+.095*i,.666,.129,.119,.321,.182).rotation.x=.422
// Emission assembly. Three open cathode apertures and their retaining hardware.
const emitters=[],rays=[],rimLights=[]
shift(body,graphite,-2.477,-2.37,0,-.075,.589)
shift(body,brass,-2.417,-2.313,0,-.081,.512)
shift(body,blood,-2.297,-1.382,0,-.491,.261)
for(let i=0;i<3;i++){
 let y=.215*(1-i)
 shift(body,alloy,-2.38,-1.548,y,0,.103)
 for(let j=0;j<6;j++)shift(body,j%2?copper:brass,-2.249+.081*j,-2.224+.081*j,y,0,.116)
 shift(body,steel,-1.819,-1.511,y,0,.1,.074)
 let m=basic([0xff7251,0xa4ffc3,0x77acff][i])
 emitters.push(m)
 shift(body,m,-1.567,-1.451,y,0,.067)
 bulge(body,m,-1.441,y,0,.034,.051,.058)
}
for(let i=0;i<5;i++){
 let z=-2.311+.143*i
 bulge(body,organs[i%4],z,-.522,-.134,.135,.249,.175)
 bulge(body,mucosa,z,.506,-.169,.124,.168,.185)
}
for(let sign of [1,-1]){
 trunk(body,bone,[[-2.421,.287*sign,.187],[-2.371,.396*sign,.222],[-2.04,.445*sign,.278],[-1.762,.423*sign,.235],[-1.48,.34*sign,.132]],.045)
 trunk(body,red,[[-2.439,.383*sign,.133],[-2.247,.527*sign,.256],[-1.846,.491*sign,.293],[-1.39,.437*sign,.178]],.023)
}
const flexors=[]
for(let i=0;i<2;i++){
 let g=group(body);flexors.push(g)
 g.position.set(...P(-1.229+.427*i,0,0))
 let rad=.428+i*.038
 for(let s of [-1,1]){
 let part=group(g)
 for(let j=0;j<10;j++){
 let angle=PI*j/9,x=.125*cos(angle),dy=.096*sin(angle),d=.101*i
 let path=range(17,u=>[-(rad+dy)*sin(u*PI),(rad+dy)*cos(u*PI),x+.044*sin(2*PI*u)+.031*sin(j+u)])
 strand(part,organs[(i+j)%4],path,t=>.021+.042*pow(sin(PI*t),.61),34,8)
 }
 part.rotation.z=s>0?0:PI
 }
 for(let k of [-1,1])ring(g,k>0?brass:bone,0,0,.164*k,rad+.018,.038)
 for(let j=0;j<6;j++)ring(g,j%2?tendon:copper,0,0,-.119+.047*j,rad+.139,.01)
 for(let k of [-1,1])cord(body,i?red:yellow,[[-1.008,1.227,.326],[-1.268+.315*i,.854,.369],[-1.28+.402*i,.669,.351],[-1.3+.453*i,.505,.206*k]],.037)
}
// Unlabelled ciliated pouch, attached inside the rear grille. Not part of the scan path.
const fringe=[]
bulge(body,wine,-1.199,-1.157,.142,.827,.504,.316)
for(let i=0;i<13;i++){
 let z=-1.563+.192*i
 cord(body,organs[i%4],[[z,-1.834,-.516],[z+.126,-1.516,-.344],[z+.17,-max(1.243,rad(z+.17)+.328),-.24],[z+.087,-max(.792,rad(z+.087)+.149),-.233]],.158)
}
for(let i=0;i<5;i++){
 let g=group(body),f=group(g),sz=[.69,.881,1,.804,.588][i]
 fringe.push(f)
 g.position.set(...P(-1.764+.311*i,-1.149+.027*sin(i),.437))
 g.scale.setScalar(sz)
 ball(g,rose,0,0,0,.134,.367,.139)
 ball(g,cortex,-.087,0,0,.114,.289,.111)
 let b=ring(g,veil,-.138,0,0,.107,.025,'x');b.scale.y=2.537
 ball(f,mat(0xf1d9a9,115,0xefd6c6),-.16,.014,0,.096,.133,.091)
 for(let j=0;j<12;j++){
 let a=j*TAU/12,x=.104*sin(a),y=.269*cos(a)
 strand(f,j%2?bone:pale,[[-.138,y,x],[-.194,y*.93,x*.93],[-.251,y*.912,x*.828],[-.29,y*.834,x*.666]],u=>.012*(1-.88*u),12,6)
 }
}
for(let j=0;j<9;j++){
 let z=-1.441+j*.334
 bulge(body,j%3===0?fat:bone,z,-1.724,.508,.183,.094+.074*rnd(),.128).rotation.x=.19
}
for(let k=0;k<4;k++){
 let pts=range(29,u=>[-2.361+3.854*u,-.612-1.09*step(.003,.143,u)+.062*sin(19*u+k)+.049*k,.399+.066*k])
 cord(body,[blue,red,tendon,red][k],pts,.034,58)
}
for(let i=0;i<4;i++){
 let z=-.341+.284*i
 bulge(body,tissue([0xb64046,0xe6827a,0xa93438,0xcd6665][i]),z,-1.342,.157,.199,.362,.273).rotation.x=-.77
}
for(let z of [-1.491,1.536])for(let y of [-1.858,1.887]){
 box(body,brass,...P(z,y,1.2),.103,.213,.206,.022)
 screw(body,X-1.264,y+Y,z,.051,'x')
}


// Matched end faces for the dissected bundles. Their centres track the two moving bands.
let bandFaces=[]
for(let k=0;k<2;k++){
 let g=group(body);bandFaces.push(g)
 for(let sign of [1,-1]){
 let y=sign*(.454+.049*k)
 ball(g,organs[k+2],0,y,0,.049,.12,.179)
 for(let j=0;j<5;j++)for(let v=0;v<3;v++){
  let z=(j-2)*.056+(v%2)*.012
  let b=y+(v-1)*.061
  let x=-.043+.047*(Math.abs(z)/.16)**2
  ball(g,gyri[(j+v)%5],x,b,z,.016,.029,.026)
  ball(g,organs[(v+j)%3],x-.012,b,z,.008,.017,.018)
 }
 }
}

// Signal and scan. The rays are schematic paths and their apparent speed is intentionally reduced.
const stop=new T.Plane(V(-1,0,0),X+.191)
const gate=new T.Plane(V(1,0,0),10)
R.localClippingEnabled=true
flexors.forEach(g=>g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.clippingPlanes=[gate,stop];o.material.clipShadows=true}}))
const nerveWave=[aerial.geometry.parameters.path,...nervePaths].map((p,i)=>range(13,u=>{
 let part=ball(body,basic(new T.Color(1,.87-.43*u,.6-.47*u)),0,0,0,(.063-.034*u)*(i===0?1:.62))
 part.castShadow=false;return part
}))
// Supporting connective tissue, a row of little cartilage struts and hair-thin daughter branches.
for(let i=0;i<10;i++){
 let z=.016+.16*i
 let u=sin(i*1.72)
 bulge(body,gyri[i%5],z,1.836-.084*max(0,cos(.16*i)),.072,.143,.159,.121)
 let h=.816+.97*bellW(z)
 cord(body,i%2?fat:bone,[[z+.082,1.926,.111],[z+.137,(h+1.916)*.5,.269],[z+.109,h+.102,.259],[z+.039,h,.146]],.067,23)
}
for(let i=0;i<12;i++){
 let z=-.659+.171*i
 cord(body,i%2?tendon:rose,[[z,-1.816,.372],[z-.032,-1.766,.536],[z+.043,-1.72,.622],[z+.149,-1.6,.54]],.014,19,7)
}
for(let j of [0,1,2,3]){
 let r=.024*j
 cord(body,j%2?blue:rose,[[-2.21,-.49,.089],[-2.22+r,-.812,.159],[-2.12+r,-1.246,.214],[-1.953+r,-1.489,.339],[-1.587,-1.731+r,.567]],.031,39)
}
for(let a of [-1,1]){
 for(let i=0;i<8;i++){
 let z=-1.5+i*.057
 bulge(body,i%2?bone:tendon,z,.624*a,-.159,.063,.131,.1)
 }
}
let phosphorRows=[]
for(let j=0;j<44;j++){
 let y=-1.643+j*.0765
 for(let i=0;i<3;i++){
 let color=[0xff5650,0x61f6a2,0x559afa][i]
 let m=basic(color)
 let o=bulge(body,m,1.824+.102*cos(y*.83),y+.019*(i-1),.052,.019,.009,.024)
 o.castShadow=false;phosphorRows.push([o,y,new T.Color(color)])
 }
}
function softDisc(c){
 let f=canvas(128),a=f.getContext('2d'),gr=a.createRadialGradient(64,64,0,64,64,64)
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.13,'rgba(255,255,255,.72)');gr.addColorStop(.44,'rgba(255,255,255,.224)');gr.addColorStop(1,'rgba(255,255,255,0)')
 a.fillStyle=gr;a.fillRect(0,0,128,128)
 return new T.SpriteMaterial({map:tex(f),color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
}
function flare(g,color,w){
 let o=new T.Sprite(softDisc(color));g.add(o);o.scale.set(w,w,1);return o
}
let beamG=group(body)
let beams=[0,1,2].map((i)=>{
 let m=basic([0xffccab,0xedfff9,0xabc9ff][i],{transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 let m2=basic([0xff8750,0x57ffb3,0x3885ff][i],{transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.14})
 let initial=[[-1,0,0],[1,0,0]]
 let b=strand(beamG,m,initial,.009,39,7)
 let outer=strand(beamG,m2,initial,.03,41,8)
 const spot=flare(beamG,[0xff7640,0x7bffe1,0x84aaff][i],.256)
 let dot=ball(beamG,m,0,0,0,.03)
 const rush=range(6,u=>ball(beamG,m,0,0,0,.015))
 return {b,outer,spot,dot,rush}
})
const glowEye=flare(body,0xb8ffff,.464)
let phaseAt=(t,a,b)=>((t-a)/b+400)%1
function actuate(t,opt={}){
 const e=(a,b)=>step(a,b,t),pulse=(a,b,r=.18)=>e(a,a+r)*(1-e(b-r,b))
 let rx=phaseAt(t,20.41,.689),ry=floor((t-20.41)/.689)%7
 let active=opt.active??(1-e(41.917,43.37))
 let line=(t>=20.41&&t<25.59),sx=line?rx:phaseAt(t,0,.964)
 let yin=line?(1-ry/3):sin(t*4.464)
 let endH=active*(line?mix(-1.23,1.06,sx):.548*sin(t*4.16))
 let endY=active*(line?yin*1.228:1.094*sin(t*3.84))
 let charge=opt.charge??(1-e(47.1,47.57))
 let open=opt.open??max(pulse(11.492,14.342,.41),pulse(20.544,24.431,.32),pulse(41.616,47.729,.536))
 gate.constant=mix(4,-X+.008,open)
 if(open>0)gate.constant=-X+.198+(1-open)*.597
 for(let [i,f] of flexors.entries()){
  let q=(i?yin:2*sx-1)*active
  let show=(i===0?pulse(17.443,18.994):pulse(18.991,20.421))
  f.scale.set(1+.104*q+.124*show,1-.076*q+.083*show,1-.095*q-.087*show)
  f.rotation.x=(i?1:-1)*.108*q
  f.position.y=Y+(i?-.048:.035)*q
  let c=bandFaces[i];c.visible=open>.82
  if(c.visible){
  c.position.copy(f.position);c.rotation.copy(f.rotation);c.scale.copy(f.scale)
  c.position.x=X-.223-(1-open)*.58
  c.scale.z*=.03+.97*step(.82,.989,open)
  }
 }
 let time=opt.time??t
 fringe.forEach((f,i)=>{
  let v=step(14.46,15.862,time-.116*i),o=step(16.08,16.79,time-.13*i)
  f.scale.set(1-.49*(v-o),1-.841*(v-o),1-.094*(v-o))
  f.rotation.z=.096*sin(2.173*time+.6*i)
 })
 nerveWave.forEach((arr,i)=>{
  let path=i===0?aerial.geometry.parameters.path:nervePaths[i-1]
  arr.forEach((p,k)=>{
   let u=i?phaseAt(t-i*.081,9.64,1.105):phaseAt(t,7.6,1.59)
   u-=.019*k
   p.visible=u>0&&u<1&&(i?t>=9.746&&t<13.6:t>7.66&&t<10.62)
   if(p.visible){p.position.copy(path.getPointAt(u));p.position.x-=i?.043:.054}
  })
 })
 let len=1.761+.119*cos(endY*.877)
 let hit=P(len,endY,.135+endH)
 let shut=e(41.92,43.44)
 for(let [j,o] of beams.entries()){
  let y=(1-j)*.215
  let pts=range(22,u=>{
   let z=mix(-1.456,len,u),k=sat((z+.757)/(len+.757))
   let weight=k*(1.-.76*(1.-k)**7)
   return P(z,mix(y,endY+.014*(1-j)*(1-shut),weight*(1-shut)+u*shut),.06+(endH+.075)*weight)
  })
  for(let a of [o.b,o.outer])a.reset(pts)
  let power=charge*(.58+.406*sin(7*t+j*.9)**2)
  if(t>10.5&&t<14.1)power*=.11+.89*step(10.5+j*.328,11.398+j*.31,t)
  o.b.material.opacity=power;o.outer.material.opacity=.128*power
  o.spot.position.set(...hit);o.spot.material.opacity=power*.689
  o.dot.position.set(...hit)
  o.rush.forEach((dot,i)=>{let u=phaseAt(t+i/7,0,1.02);dot.position.copy(o.b.path.getPointAt(u))})
 }
 glowEye.position.set(...hit);glowEye.material.opacity=charge*(.356+.317*shut)
 for(let [o,y,c] of phosphorRows){
  o.material.color.copy(c).multiplyScalar(.111+charge*(.225+.932*exp(-((endY-y)**2)/.016)))
 }
}
// Magnified phosphor plate. Dot pitch and scan rate are exaggerated for clarity.
const dots=group(S)
const rgb=[0xff200c,0x10ff39,0x174cff]
const lamps=[],dotsHot=[]
let hex=1.146
const phosphorSurface=mat(0x202837,52,0x4b5676)
box(dots,phosphorSurface,0,0,-.22,22,17,.39,.11)
const spec=new T.SphereGeometry(1,26,15),socketSpec=new T.CylinderGeometry(.228,.227,.106,24)
const mounts=new T.InstancedMesh(socketSpec,graphite,1200)
const glassPoints=new T.InstancedMesh(spec,mat(0xffffff,66,0x414147),1200)
dots.add(mounts);dots.add(glassPoints)
let temp=new T.Object3D()
let num=0
for(let j=-7;j<=7;j++)for(let i=-10;i<=10;i++){
 const px=(i+.5*(j%2))*hex,py=j*.987
 for(let k of [0,1,2]){
  let x=px+[-.267,.267,0][k],y=py+[.143,.143,-.302][k]
  lamps.push([x,y,k])
  temp.position.set(x,y,.011);temp.rotation.x=PI*.5;temp.scale.set(1,1,1);temp.updateMatrix();mounts.setMatrixAt(num,temp.matrix)
  temp.rotation.x=0;temp.position.z=.039;temp.scale.set(.204,.204,.091);temp.updateMatrix();glassPoints.setMatrixAt(num,temp.matrix)
  glassPoints.setColorAt(num,new T.Color(rgb[k]))
  num++
 }
}
mounts.count=num;glassPoints.count=num
for(let k=0;k<3;k++){
 const [x,y]=[[-.267,.143],[.267,.143],[0,-.302]][k]
 ring(dots,alloy,x,y,.064,.208,.013)
 let glow=flare(dots,rgb[k],1.215);glow.position.set(x,y,.155)
 let ballA=ball(dots,basic(0xe3f9ff),x,y,1,.035)
 const ray=rod(dots,basic(0xcaf0ff,{transparent:true,opacity:.49,blending:T.AdditiveBlending,depthWrite:false}),[x,y,.117],[x-.73,y+1.39,3.2],.01)
 ballA.castShadow=false;ray.castShadow=false;dotsHot.push([glow,ballA,ray])
}
const ice=basic(0xf8ffff,{transparent:true,depthWrite:false,opacity:.39})
function driveDots(t){
 let at=[29.221,29.828,30.461]
 let intens=[1,.208,.002]
 let q=step(31.473,32.479,t),q2=step(32.417,33.356,t),q3=step(33.528,34.153,t)
 let flood=step(34.331,35.788,t)
 const range3=[q,q2,q3]
 let f=new T.Color()
 for(let i=0;i<num;i++){
  let [x,y,k]=lamps[i],d=sqrt(x*x+y*y)
  let m=t<28.672?.498+.114*cos(1.3*t+2*k):.261
  if(t>=28.4&&t<28.81)m=mix(.511,.261,step(28.4,28.81,t))
  let center=d<.4
  if(center)m=mix(m,.667,step(at[k],at[k]+.079,t))
  else m*=1-.613*step(28.446,29.24,t)
  let p=center?range3[k]:step(34.263+d*.047,34.592+d*.107,t)
  m=mix(m,intens[k],p)
  f.set(rgb[k]).multiplyScalar(m*1.261)
  f.r+=.004;f.g+=.005;f.b+=.008
  glassPoints.setColorAt(i,f)
  if(center){
   let [glow,ballA,ray]=dotsHot[k],delta=at[k]-t
   let b=step(at[k]-.32,at[k]-.158,t)*(1-step(at[k],at[k]+.144,t))
   ray.material.opacity=.549*b;ballA.visible=delta>-.009&&delta<.383
   ballA.position.set(x-2.33*delta,y+4.453*delta,.129+9.844*delta)
   glow.material.opacity=.593*m+.63*exp(-delta*delta/.007)+flood*intens[k]*.59
  }
 }
 glassPoints.instanceColor.needsUpdate=true
}
function signal(t,override={}){
 const e=(a,b)=>step(a,b,t)
 const dot=override.dot??(e(1.3,1.44)*(1-e(3.302,3.655))+e(46.554,47.283)*(1-e(53.961,54.387)))
 let squash=override.squash??(1-e(1.004,1.441)+e(3.929,4.311)-e(40.22,40.57))
 let dream=override.dream??e(50.366,51.489)
 let scan=override.scan??(t>22.88&&t<25.63?step(22.893,25.464,t):-1)
 let walk=override.time??t
 let frameTime=t>31.2&&t<37.338?36.66:walk
 if(t>37.338&&t<40.91)frameTime=walk-.678
 swim(frameTime,dream>.002)
 displayU.clock.value=walk;displayU.squash.value=squash
 displayU.dotSize.value=dot*(.019+.00065*cos(4*t))
 displayU.dream.value=dream;displayU.scan.value=scan
 ledM.color.set(squash>.3?0xff5238:0x532519)
}


function project(x,y,z){
 let p=V(x,y,z).project(C);return [(p.x+1)*960,(1-p.y)*540]
}
const magnified=canvas(1920,1080)
function pupilZoom(t,k){
 let scaleHeight=mix(.27,4.914,k)
 camera(V(X-.176*(1-k),Y+.26*(1-k),Z),-.012*k,.02*k,scaleHeight)
 displayU.pitchDots.value=.026*(1-step(.022,.219,k))
}
function micro(t,h,turn,tilt){
 tv.visible=false;dots.visible=true;driveDots(t)
 camera(V(0,.007,.1),turn,tilt,h)
 render()
}
function draw(t){
 const e=(a,b)=>step(a,b,t),show=(a,b,r=.22)=>e(a,a+r)*(1-e(b-r,b))
 let split=e(5.38,6.88)
 tv.visible=true;dots.visible=false
 side.visible=t<7.02||t>=22.91&&t<40.819||t>=47.318
 chamber.visible=t>5.38&&t<22.91||t>=40.819&&t<47.318
 let apart=t<7.05?split:0
 side.position.set(-apart*3.522,apart*.157,-apart*9.327)
 side.rotation.y=.32*apart
 if(t>=7.02&&t<22.91||t>=40.819&&t<47.318){side.visible=false}
 knobs[0].rotation.z=.57+.428*e(3.901,4.24)
 knobs[1].rotation.z=-.996-.57*e(39.594,40.241)
 displayU.pitchDots.value=0
 let k=0,direct=true
 if(chamber.visible)actuate(t)
 if(t<26.34||t>35.53)signal(t)
 if(t<3.847){
 k=e(.354,3.863)
 camera(V(mix(-.07,X,k),mix(.358,.087,k),mix(.093,Z,k)),-.613*(1-k),.123*(1-k),8.81-5.929*k)
 }else if(t<7.118){
 k=e(4.178,7.217)
 camera(V(mix(0,X,k),mix(.25,.024,k),.1),-.36-1.075*k,.097-.079*k,8.682-2.035*k)
 }else if(t<10.629){
 k=e(7.265,10.424)
 camera(point(-.857-.192*k,1.838-.714*k,.23),-1.428-.246*k,.051+.084*k,5.297-2.343*k)
 }else if(t<14.207){
 k=e(10.61,14.32)
 camera(point(-1.678+.856*k,.056-.053*k,.03),-1.654+.031*k,.026+.041*k,2.141+.924*k)
 }else if(t<17.552){
 k=e(14.163,17.582)
 camera(point(-1.156+.179*k,-.486+.134*k,.174),-1.311-.381*k,.084-.222*k,3.547-.323*k)
 }else if(t<20.386){
 k=e(17.64,20.422)
 camera(point(-1.048,.052,.04),-1.764+.227*k,.114-.092*k,2.32+.603*k)
 }else if(t<22.91){
 k=e(20.41,22.979)
 camera(point(-.126,.128,.144),-1.632+.273*k,.029+.019*k,6.5-.861*k)
 }else if(t<25.39){
 k=e(22.912,25.44)
 camera(V(mix(-.167,X,k),Y+.05,Z-.818*(1-k)),-.494*(1-k),.076*(1-k),5.991-1.421*k)
 }else if(t<26.331){
 k=1-e(25.377,26.339)
 pupilZoom(t,k)
 }else if(t<35.597){
 let w=e(26.38,28.92)
 let q=e(28.91,31.289)
 let p=e(34.586,35.616)
 micro(t,6.078-4.38*w+.138*q+8.433*p,(-.569+.409*w+.16*q)*(1-p),(.322-.115*w-.207*q)*(1-p))
 direct=false
 }else if(t<38.55){
 k=e(35.61,38.469)
 pupilZoom(t,k)
 }else if(t<40.819){
 k=e(38.63,40.823)
 camera(V(.04,.391,.136),-.632+.372*k,.136-.093*k,8.746-.931*k)
 }else if(t<43.198){
 k=e(40.821,43.198)
 camera(point(-1.057+.528*k,.027,.287),-1.429-.222*k,.054,2.452+1.442*k)
 }else if(t<47.318){
 k=e(43.192,47.341)
 camera(point(-.098+1.116*k,0,.063),-1.647+.035*k,.049-.051*k,6.176-2.464*k)
 }else if(t<49.495){
 k=e(47.308,49.495)
 camera(V(mix(-.126,X,k),Y+.041*(1-k),Z),-.166*(1-k),.029*(1-k),4.81-2.763*k)
 }else{
 k=e(49.541,51.767)
 camera(V(X,Y,Z),0,0,2.047*pow(.127,k)-.035*e(51.767,53.982))
 }
 if(direct)render()
 // Match the scanned scale and the lattice at the same screen centre.
 if(t>25.981&&t<26.331||t>35.597&&t<35.931){
  magnified.getContext('2d').drawImage(out,0,0)
  let inward=t<30,f=inward?1-e(25.982,26.331):e(35.597,35.931)
  micro(t,inward?6.078+f*4.66:10.26+f*3,inward?-.569:0,inward?.322:0)
  ctx.save();ctx.globalAlpha=f;ctx.drawImage(magnified,0,0);ctx.restore()
 }
 const note=(z,y,h,cn,en,x,s,a,b)=>tag(P(z,y,h),cn,en,x,s,show(a,b))
 note(-2.029,.05,.118,'电子枪','ELECTRON GUN',181,381,6.239,7.094)
 note(.824,.934,.086,'显像管','PICTURE TUBE',1728,286,6.288,7.091)
 if(t>=7.12&&t<10.63){
 tag(wires[0](.225),'天线','ANTENNA',163,248,show(7.17,8.444))
 note(-.865,1.397,.752,'神经节','GANGLION',1762,263,8.201,10.563)
 }
 note(-2.134,.066,.126,'电子枪','ELECTRON GUN',136,328,10.66,14.18)
 note(-1.224,.146,.566,'水平偏转肌','HORIZONTAL',131,238,14.368,18.971)
 note(-.801,-.096,.558,'垂直偏转肌','VERTICAL',1776,274,16.107,20.313)
 note(-1.921,.126,.138,'电子枪','ELECTRON GUN',166,371,20.432,22.894)
 note(1.853,.661,.076,'荧光屏','PHOSPHOR SCREEN',1786,211,20.786,22.894)
 if(t>=22.91&&t<25.39){
 let dyn=displayU.scan.value
 if(dyn>=0)tag([X+WR*.506,Y+HR*(1-2*(floor(dyn*14)+.5)/14),glassZ(.5*WR,0)],'扫描线','SCAN LINE',1785,281,show(23.041,25.279))
 }
 if(t>26.334&&t<34.629){
 tag([-.267,.143,.126],'红','RED',157,241,max(show(27.142,28.888),show(31.106,34.545)))
 tag([.267,.143,.126],'绿','GREEN',1756,242,max(show(27.428,28.891),show(32.212,34.545)))
 tag([0,-.302,.13],'蓝','BLUE',1701,806,max(show(27.677,28.881),show(33.285,34.545)))
 }
 note(-.815,.351,.31,'偏转肌','DEFLECTOR',1739,209,41.024,43.153)
 note(1.869,.017,.12,'中心亮点','CENTRAL SPOT',1731,292,45.139,47.287)
 let i=A.findLastIndex(u=>u<=t+.035)
 if(i>=0&&t<B[i]){
 let str=lines[i]
 if(i===6)str=t<22.513?'看慢动作。它们用磁场，':'把电子束一行一行扫过屏幕。'
 if(i===10)str=t<36.017?'退远了看，':'正好是金鱼身上的一片橙色鱼鳞。'
 if(i===12)str=t<43.2?'有时候，偏转肌先松了，':'电子束还没停。'
 caption(str)
 }
}
