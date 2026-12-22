const lid=group(),inn=group(),moves=[],wet=c=>mat(c,83,0xb09a91,{bumpMap:satin,bumpScale:.004}),gel=(c,k)=>mat(c,112,0xffffff,{transparent:true,opacity:k,depthWrite:false}),shine=c=>new T.MeshBasicMaterial({color:c})
const green=mat(0x078f69),peach=wet(0xe06a63),dark=wet(0x792344),sea=wet(0x278e88),cream=wet(0xffde9b),garnet=wet(0xb3223a),aqua=shine(0x86ffff),lemon=mat(0xffb800),glass=gel(0x7ee7db,.31),eggfilm=gel(0xff7466,.34)
function at(g,x,y,z){let k=group(g);k.position.set(x,y,z);return k}
function print(g,x,y,z,s,w,h,c='#314457'){
 let cv=canvas(768,164),a=cv.getContext('2d');a.font='bold 115px Arial';a.textAlign='center';a.fillStyle=c;a.fillText(s,384,123,754)
 let m=new T.MeshBasicMaterial({map:tex(cv,1,1,true),transparent:true,depthWrite:false})
 let o=obj(g,new T.PlaneGeometry(w,h),m,x,y,z);o.castShadow=false
}
box(S,ceramic,0,0,-.29,7.92,4.93,.44,.21)
box(S,graphite,0,0,-.065,7.81,4.771,.19,.08)
box(S,ceramic,0,-1.979,.443,7.932,.989,1.039,.182)
box(S,porcelain,0,-2.319,.625,7.914,.172,.513,.08)
box(S,ceramic,0,2.312,.39,7.918,.272,1,.11)
for(let j of [-1,1]){
 box(S,ceramic,3.85*j,.36,.33,.226,3.923,.945,.079)
 for(let i=0;i<24;i++)box(S,gasket,3.965*j,-1.315+i*.141,.354,.017,.054,.562,.006)
}
box(lid,porcelain,0,.461,1.034,7.94,3.923,.324,.158)
for(let j of [-1,1])for(let i=0;i<21;i++)for(let l=0;l<4;l++)box(lid,alloy,j*(1.267+i*.115),1.825-l*.707,1.197,.043,.536,.009,.005)
print(lid,0,.574,1.199,'GPON',1.67,.482)
print(lid,0,.17,1.199,'Optical Network Terminal',2.45,.218)
let leds=[],L=-1.604,Y=-1.842
for(let [i,s] of ['POWER','PON','LOS','LAN1','LAN2','LAN3','LAN4','TEL','WLAN'].entries()){
 let x=L+(i-2)*.802
 print(S,x,-2.138,.97,s,.733,.168)
 ring(S,alloy,x,Y,.967,.126,.018)
 let m=shine(0x24ef8d);leds.push(m)
 ball(S,m,x,Y,.965,.121,.121,.033)
 if(i!=2)ball(S,gel(0xdefff9,.28),x,Y,.968,.125,.125,.059)
}
let halo=canvas(128),a=halo.getContext('2d'),grad=a.createRadialGradient(64,64,0,64,64,64)
grad.addColorStop(0,'#ff622b');grad.addColorStop(.28,'#ff250086');grad.addColorStop(1,'#ff220000');a.fillStyle=grad;a.fillRect(0,0,128,128)
let glare=new T.Sprite(new T.SpriteMaterial({map:tex(halo),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));S.add(glare);glare.position.set(L,Y,1.131);glare.scale.set(.79,.79,1)
tube(S,lemon,[[-10,-1.95,.312],[-6.15,-.438,.394],[-5.48,.623,.404],[-4.221,.754,.45]],.075)
box(S,black,-3.985,.75,.44,.17,.776,.74)
box(S,green,-4.274,.75,.446,.717,.601,.565)
for(let i=0;i<8;i++)box(S,green,-4.654-.054*i,.75,.446,.04,.401-.02*i,.395-.02*i)
for(let j=0;j<4;j++){
 let y=1.649-.844*j
 box(S,lemon,3.659,y,.451,.733,.809,.764)
 box(S,ebony,4.036,y,.456,.06,.652,.566)
 box(S,black,4.07,y,.469,.026,.54,.339)
 for(let i=0;i<8;i++)box(S,copper,4.088,y-.212+i*.061,.555,.018,.032,.124)
 print(S,3.646,y,.839,'LAN '+(j+1),.62,.171)
}
box(inn,wine,0,.348,.089,7.542,3.61,.239,.117)
for(let i=0;i<360;i++){
 let x=rnd()*7.26-3.63,y=rnd()*3.272-1.301,r=.046+.153*rnd()**2
 ball(inn,[fat,plum(),tendon,peach,blood,cream][i%6],x,y,.168+rnd()*.154,r,r*1.12,r)
}
function plum(){return dark}
for(let i=0;i<31;i++){
 let x=-3.248+rnd()*5.76,y=rnd()*2.78-1.12
 tube(inn,[garnet,blue,red,bone][i%4],range(16,u=>[x+u*1.058,y+.131*sin(i+u*7),.354+.049*cos(u*7)]),.014+rnd()*.069)
}
let shaft=[[-3.899,.75,.552],[-3.33,.739,.61],[-2.63,.535,.553],[-2.119,.556,.562],[-1.502,.803,.593],[-1.015,.746,.537]]
tube(inn,dark,shaft,.431)
let food=tube(inn,lemon,shaft,.104)
food.position.z=.372
let fp=food.geometry.parameters.path
for(let i=0;i<18;i++){
 let u=.116+.046*i,p=fp.getPointAt(u),r=at(inn,p.x,p.y,p.z+.222)
 r.rotation.z=atan2(fp.getTangentAt(u).y,fp.getTangentAt(u).x)
 for(let j of [-1,1]){
 let g=at(r,0,j*.386,0)
 ball(g,i%3?peach:rose,0,0,0,.12,.184,.212)
 strand(g,cream,[[0,0,.082],[.055,-j*.132,.243],[.136,-j*.283,.216]],u=>.073*(1-u**1.7)+.002,18,10)
 for(let m=0;m<4;m++)strand(g,red,[[.036*m-.071,j*.131,.092],[.036*m-.071,j*.019,.209],[.021*m-.04,-j*.078,.18]],.007,10,5)
 moves.push(t=>g.position.y=j*(.391+.075*cos(6*t-.583*i)))
 }
}
function flow(path,count,speed,z,sz,mm=aqua,delay=0){
 for(let i=0;i<count;i++){
 let o=ball(inn,mm,0,0,0,sz)
 moves.push(t=>{let u=(t*speed+i/count)%1;o.position.copy(path.getPointAt(u));o.position.z+=z;o.visible=t>=delay&&t<32.69;o.scale.setScalar(sz*(.53+.54*sin(PI*u)))})
 }
}
flow(fp,9,.44,.488,.065)
for(let j=0;j<4;j++){
 let y=1.649-.844*j
 let pts=[[.66,.622,.497],[1.28,.71+.217*(1.5-j),.549],[2.21,y+.141,.621],[2.865,y-.071,.532],[3.398,y,.447]]
 let o=strand(inn,[sea,peach,dark,garnet][j],pts,.196,73,18)
 moves.push(t=>o.reset(pts,u=>.182+.021*cos(96*u)+.047*sin(17*u-6*t+j)))
 flow(o.path,4,.547,.222,.075,aqua,17.1+j*.261)
 for(let k of [-1,1])tube(inn,k<0?bone:blue,pts.map(([x,y,z])=>[x,y+k*.134,z+.101]),.021)
}
let gills=at(inn,-.156,.784,.454)
ball(gills,dark,0,0,0,1.28,1.143,.352)
for(let i=0;i<15;i++){
 let x=(i-7)*.152,h=1.054*sqrt(1-.668*x*x),g=at(gills,x,0,.147)
 let color=[sea,peach,rose,sea][i%4]
 ball(g,color,0,0,0,.112,h,.279)
 ball(g,glass,.006,.024,.023,.134,h*1.029,.318)
 for(let j=-9;j<=9;j++){
 let y=j*.099,d=sqrt(1-y*y)
 let b=ball(g,j%4?cream:fat,.033,y*h,.276*d,.064*d,.021,.041)
 b.rotation.z=-.363*y
 }
 strand(g,tendon,range(20,u=>[.026*sin(u*9),h*(u*2-1),.298*sqrt(max(0,1-(2*u-1)**2))]),.023)
 let light=ball(g,aqua,0,0,.332,.063)
 moves.push(t=>{let w=sin(t*4.33-i*.586);g.scale.set(1.26+.128*w,1+.166*w,1+.386*w);g.rotation.z=.065*w;g.position.z=.188+.086*w;light.position.y=h*.81*w;light.position.z=.32*sqrt(1-.656*w*w);light.visible=t>14&&t<32.66})
}
for(let i=0;i<13;i++){
 let g=at(inn,-3.379+.174*i,1.702+.151*sin(i*.64),.392),r=.116+.245*rnd()
 strand(g,pale,[[0,0,0],[.013,.102,r],[.024,.072,r+.095]],u=>.081-.049*u)
 ball(g,i%2?blue:dark,.024,.072,r+.095,.071,.085,.098)
 ring(g,cream,.024,.072,r+.147,.061,.012)
 moves.push(t=>g.rotation.x=.63*cos(2.1*t-i*.673))
}
const ova=[]
for(let i=0;i<35;i++){
 let q=i*2.4,d=sqrt(i/35),x=.313+1.127*d*cos(q),y=-.822+.474*d*sin(q),z=.511+.302*(1-d),r=.112+.118*rnd()
 let g=at(inn,x,y,z);ova.push(g)
 ball(g,i%3?eggfilm:glass,0,0,0,r,r,r)
 strand(g,cream,range(25,u=>[r*.589*cos(u*9),r*.63*sin(u*9),r*(u-.39)]),u=>r*.184*(1-u)+.012)
 ball(g,garnet,0,0,0,r*.496)
 tube(inn,rose,[[x,y,z],[x+.041,y+.128,.349],[.312,-.41,.323]],.052)
 moves.push(t=>g.scale.setScalar(.992+.118*sin(4*t-q)))
}
let duct=[[-.036,-.726,.802],[-.661,-.993,.811],[-1.196,-.817,.739],[-1.844,-.419,.589],[-2.518,-.607,.639],[-2.53,-1.061,.698],[-1.822,-1.297,.745],[L,-1.547,.841],[L,Y,1.015]]
let dp=strand(inn,gel(0xe7b799,.308),duct,.112,122,22)
let worm=at(S,L,Y,1.03)
ball(worm,cream,0,0,0,.044,.075,.036)
for(let j=0;j<7;j++)ball(worm,j%2?peach:rose,0,.043-.014*j,.019,.044-.002*j,.013,.025)
let shell=ball(worm,eggfilm,0,0,0,.097,.105,.09)
for(let j of [-1,1]){
 ball(worm,black,.019*j,.059,.027,.012)
 strand(worm,blood,[[.014*j,.064,.014],[.024*j,.083,.031],[.042*j,.098,.016]],.003,9,6)
 for(let i=0;i<5;i++){
 let b=at(worm,j*.026,.031-.017*i,0)
 strand(b,i%2?dark:garnet,[[0,0,0],[j*.028,.012,.041],[j*.059,.01,.012],[j*.068,-.019,-.011]],u=>.007-.004*u,12,7)
 moves.push(t=>b.rotation.z=j*.593*sin(t*13+i*1.9+j))
 }
}
function project(x,y,z){let p=V(x,y,z).project(C);return [(p.x+1)*960,(1-p.y)*540]}
function draw(t){
 let e=(a,b)=>step(a,b,t),open=e(5.663,7.715)*(1-e(31.87,33.445))
 lid.position.set(0,6.1*open,2.186*open);lid.rotation.x=-.41*open;lid.visible=open<.998;inn.visible=open>.001
 moves.forEach(f=>f(t))
 let u=e(25.235,29.411),h=e(37.227,39.25)
 let p=dp.path.getPointAt(u)
 dp.reset(duct,k=>.109+.012*sin(119*k)+.056*exp(-((k-u)**2)/.0022))
 dp.visible=t<29.22;worm.visible=t>=25.23;worm.position.copy(p);worm.position.z+=.126*(1-u)+.038*u+.163*e(36.97,37.45)
 worm.scale.setScalar(1+.31*(1-u))
 if(t>36.96)worm.position.z=mix(1.053,1.006,step(0,.216,h))+.231*step(.61,.819,h);worm.position.x+=h*.486;worm.position.y+=h*.471+.028*sin(h*17);worm.rotation.z=-.833*h-.451*sin(h*12)
 shell.visible=t<37.168
 shell.material.opacity=.22;let flash=(.254+.746*pow(.5+.5*cos(8*t),1.6))*(1-e(34.973,35.642))
 leds.forEach((m,i)=>m.color.set(i===2?0x230c18:i==1&&t<33.462||i>2&&sin(5*t+i*3)<0?0x213039:0x28ff90))
 leds[2].color.r+=flash;leds[2].color.g+=flash*.048;glare.material.opacity=flash*(1-.85*e(28.54,29.661))
 let view=[0,-.044,.52,.483,-.537,7.12],tag1
 if(t<5.631){let k=e(.498,3.65);view=[L*k,-1.906*k,.52+.442*k,.483*(1-k),-.537+.381*k,7.12-5.86*k]}
 else if(t<9.07){let k=e(5.67,9.11);view=[-1.487*k,.141,.491,-.547+.365*k,-.457+.29*k,7.004-2.282*k]}
 else if(t<14.666){let k=e(9.04,14.78);view=[-3.491+1.346*k,.692,.803,-.418+.615*k,-.29,3.176-1.49*k];tag1=[-2.519,.893,.972,'刮光刺','OPTICAL BARBS']}
 else if(t<19.916){let k=e(14.671,19.93);view=[-.536+.719*k,.755,.767,-.439+.84*k,.311-.584*k,3.94-1.295*k];tag1=[-.653,.851,1.031,'味鳃','TASTE GILLS']}
 else if(t<22.267)view=[2.933,.395,.488,.868,-.158,4.531]
 else if(t<24.811)view=[.28,-.745,.665,.28-.184*(t-22.267),-.367,2.124];
 else if(t<29.722){view=[p.x,p.y-.052,p.z,.034,-.182,1.641-1.011*u]}
 else if(t<32.811)view=[L,Y-.015,1.048,.042,-.14,.537-.059*(t-29.722)]
 else if(t<36.89)view=[L+.418,Y-.11,.982,.134,-.299,1.509-.177*(t-32.811)]
 else view=[L+.234*h,Y+.225*h,1.118,-.147,-.306,.789]
 camera(V(...view.slice(0,3)),...view.slice(3));render()
 if(tag1)tag(tag1.slice(0,3),tag1[3],tag1[4],171,212,.99)
 let i=A.findLastIndex(v=>v<t+.036);if(i>=0&&t<B[i])caption(lines[i])
}
