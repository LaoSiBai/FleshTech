const cover=group(),gut=group(),rotors=[],move=[],gold=mat(0xe9af49,88,0xdcbc87),steel=mat(0x364653,52,0x888999),wet=c=>mat(c,79,0x998482,{bumpMap:satin,bumpScale:.005}),lip=wet(0xb53b4b),skin=wet(0xdf8075),plum=wet(0x722542),jade=wet(0x368a85),milk=wet(0xeed4a1),glow=c=>new T.MeshBasicMaterial({color:c}),lit=glow(0x63fff5)
box(S,mat(0x122b30),0,0,-.36,8.7,3.18,.16)
box(S,silver,4.436,0,.08,.118,4.14,1.26)
box(S,silver,4.22,2.015,.08,.48,.11,1.26)
for(let j=0;j<4;j++){
 let y=1.18-j*.78
 box(S,black,4.49,y,.09,.24,.562,.51)
 box(S,gold,4.625,y,.09,.042,.426,.305)
 box(S,black,4.651,y,.09,.03,.374,.249)
}
box(S,black,.772,-1.697,-.36,5.14,.411,.14)
for(let i=0;i<65;i++)if(i!=51)box(S,gold,-1.71+i*.077,-1.744,-.284,.059,.29,.021)
for(let j of [-1,1]){
 for(let i=0;i<90;i++){
 let x=-4.225+i*.094
 box(S,i%4?steel:gold,x,j*1.471,-.202,.056,.186,.102)
 }
 for(let i=0;i<3;i++)tube(gut,i==1?bone:copper,[[-4.22,.8*j,-.08],[-3.92,j*(1.19+i*.12),-.02],[0,j*(1.2+i*.12),0],[3.91,j*(1.19+i*.12),-.02],[4.16,j*.83,-.1]],.064)
 box(cover,graphite,0,j*1.49,.629,8.72,.264,.683)
 box(cover,steel,0,j*1.487,.982,8.56,.145,.084)
 for(let x of [-4.19,-1.44,1.44,4.19]){
 rod(cover,silver,[x,1.47*j,1.02],[x,1.47*j,1.061],.086,6)
 rod(cover,black,[x,1.47*j,1.061],[x,1.47*j,1.066],.045,6)
 }
}
box(cover,black,0,0,.178,8.67,3,.19)
for(let j of [-1,1]){box(cover,black,0,j*1.527,-.541,8.69,.09,1.31);box(cover,steel,j*4.287,0,-.533,.114,3.08,1.36)};for(let i=0;i<132;i++)box(cover,steel,-4.26+i*.065,0,.32,.026,2.95,.154)
for(let x of [-2.888,0,2.888]){
 ring(cover,graphite,x,0,.802,1.31,.141)
 ring(cover,silver,x,0,.941,1.317,.019)
 ring(cover,cyan,x,0,.95,1.369,.019)
 let g=group(cover);g.position.set(x,0,.736);rotors.push(g)
 for(let i=0;i<13;i++){
 let a=i*TAU/13
 surface(g,steel,21,10,(u,v)=>{let r=.243+.916*u,h=a+.56*u*u+.402*v;return [r*cos(h),r*sin(h),.206*(v-.5)+.05*sin(u*PI)]})
 }
 rod(g,rubber,[0,0,-.174],[0,0,.166],.366)
 ring(g,alloy,0,0,.172,.337,.027)
 rod(g,graphite,[0,0,.164],[0,0,.181],.307)
 for(let i=-1;i<=1;i++)box(g,i?alloy:lit,i*.095,0,.192,.058,.272,.018).rotation.z=-.42
}
for(let i=0;i<270;i++){
 let x=rnd()*8.32-4.16,y=(.52+.77*rnd())*(rnd()>.5?1:-1),r=.034+.139*rnd()**2
 ball(gut,[fat,plum,skin,milk,blood][i%5],x,y,.08+.125*rnd(),r,r*1.21,r)
}
for(let i=0;i<27;i++){
 let j=i%2?1:-1,d=rnd()*7-3.6
 tube(gut,[red,blue,tendon,plum][i%4],range(12,u=>[d+u*1.4-.7,j*(.59+.619*sin(u*PI)+.091*sin(i+u*13)),.226+.08*sin(i+u*9)]),.021+.069*rnd())
}
function organ(x,y,z){
 let g=group(gut);g.position.set(x,y,z);return g
}
const maw=organ(-2.822,0,.26)
ball(maw,wine,0,0,0,1.24,1.221,.501)
for(let j=0;j<4;j++){
 let o=ring(maw,[skin,lip,plum,blood][j],0,0,.367+j*.053,1.043-.159*j,.159)
 move.push(t=>o.scale.setScalar(.966+.076*cos(t*6-j*.88)))
}
ball(maw,black,0,0,.526,.627,.627,.14)
for(let i=0;i<32;i++){
 let a=i*TAU/32,g=group(maw);g.rotation.z=a
 let tooth=strand(g,i%4?porcelain:bone,[[.755,0,.619],[.586,.031,.742],[.367+.077*rnd(),.04,.697]],u=>.086*(1-u**2)+.004,18,12)
 let tongue=strand(g,skin,[[.714,.078,.579],[.61,.087,.726],[.484,.069,.812]],u=>.037+.017*sin(PI*u))
 let l=ball(g,i%3?lip:skin,.943,0,.52,.234,.117,.113)
 for(let j=0;j<5;j++)ball(g,j%2?fat:rose,1.084+.079*rnd(),rnd()*.136,.365+rnd()*.06,.029+.034*rnd())
 move.push(t=>{tooth.position.x=.133*sin(6*t+.27*sin(a*4));l.scale.x=.21+.063*sin(6*t-a);tongue.rotation.y=-.14+.145*sin(8*t+i);tongue.position.x=-.125+.129*sin(8*t+i)})
}
for(let i=0;i<5;i++){
 let shard=rod(maw,glow([0x78ffef,0xffb02f,0xe85aff][i%3]),[0,0,0],[0,0,.053],.218,3)
 move.push(t=>{let u=(t*.736+i*.2)%1;shard.position.set(.26*cos(i*7)*(1-u),.29*sin(i*7)*(1-u),1.235-.574*u);shard.scale.setScalar(1-u*u);shard.rotation.z=t*2+i})
}
const route=[[-2,0,.21],[-1.51,-.474,.38],[-1.22,-.885,.52],[-.918,-.63,.61],[-.896,.73,.55],[-.567,.927,.55],[-.32,.664,.54],[-.32,-.688,.57],[.002,-.92,.58],[.315,-.667,.56],[.333,.681,.52],[.657,.919,.53],[.971,.624,.55],[.993,-.636,.52],[1.33,-.818,.44],[1.817,.069,.41]]
let bowel=strand(gut,skin,route,.24,280,24),path=bowel.path
function radius(u,t){return .245+.013*cos(u*550)+.04*sin(u*33-t*5)+.048*pow(.5+.5*cos(u*19-4*t),6)}
move.push(t=>bowel.reset(route,u=>radius(u,t)))
for(let i=0;i<6;i++){
 let vein=strand(gut,[plum,red,tendon,blue,lip,blood][i],route,.017,144,7)
 move.push(t=>vein.reset(range(98,u=>{let p=path.getPointAt(u),a=path.getTangentAt(u),q=.79*sin(u*26+i*1.4)+.089*sin(u*133+i),r=radius(u,t);return [p.x-a.y*r*sin(q),p.y+a.x*r*sin(q),p.z+r*cos(q)]}),i%2?.009:.015))
}
for(let i=0;i<3;i++){
 let b=ball(gut,lit,0,0,0,.079)
 move.push(t=>{let u=(t*4/19+i/3)%1;b.position.copy(path.getPointAt(u));b.position.z+=radius(u,t)})
}
ball(gut,wine,2.841,-.177,-.045,1.453,1.51,.283)
for(let j=0;j<18;j++){
let x=1.495+j*.145
strand(gut,[plum,skin,red,tendon][j%4],range(16,u=>[x+.128*cos(9*u+j),1.213-2.46*u,.17+.116*sin(7*u+j)]),.098)
}
for(let i=0;i<11;i++){
let a=i*TAU/11
strand(gut,i%2?lip:pale,[[3.26,-.565,.566],[3.26+.223*cos(a),-.565+.217*sin(a),.538],[3.26+.406*cos(a+.311),-.565+.38*sin(a+.311),.265]],u=>.047-.023*u)
}
const sacs=[[2.388,.436,.729],[3.482,.598,.474],[3.746,-.145,.296],[1.841,-.436,.389],[2.296,-.816,.27],[2.82,-.636,.36],[3.659,-.842,.23]]
for(let [i,[x,y,r]] of sacs.entries()){
 let g=organ(x,y,.282)
 ball(g,i%2?plum:jade,0,0,0,r,r,r*.86)
 for(let j=0;j<57;j++){
 let a=j*2.4,h=(j+.5)/57,k=r*sqrt(1-h*h)
 ball(g,[milk,wetPearl(),fat,cyan][j%4],k*cos(a),k*sin(a),h*r*.85,.034+r*rnd()*.105)
 }
 ball(g,mat(0x94cdd0,105,0xffffff,{transparent:true,opacity:.243,depthWrite:false}),0,0,0,r*1.152,r*1.152,r*1.021)
 for(let j=0;j<8;j++)strand(g,j%2?lip:pale,range(15,u=>{let a=j*.785+.362*sin(u*5+j),d=1.62*u;return [r*1.136*cos(a)*cos(d),r*1.136*sin(a)*cos(d),r*sin(d)]}),u=>.024*(1-u)+.003)
 move.push(t=>g.scale.setScalar(.964+.079*sin(4*t-i*.624)))
}
function wetPearl(){return bone}
const drain=[[2.4,.269,.91],[3.17,.194,.779],[3.87,.267,.54],[4.28,.372,.162],[4.69,.372,.112]]
tube(gut,plum,drain,.129)
let pipe=tube(gut,skin,drain,.104)
let rev=[[4.16,.37,.397],[3.682,.227,.74],[3.301,.172,.846],[3.246,-.169,.69],[3.262,-.552,.669]]
tube(gut,lip,rev,.071)
let back=new T.CatmullRomCurve3(rev.map(a=>V(...a)))
for(let i=0;i<5;i++){
 let b=box(gut,lit,0,0,0,.152,.118,.051)
 move.push(t=>{let u=(t*.776+i*.2)%1;b.visible=t<24.9;b.position.copy(pipe.geometry.parameters.path.getPointAt(u));b.position.z+=.145})
}
let stray=box(gut,glow(0xffaf31),0,0,0,.156,.121,.06)
let eye=organ(3.262,-.565,.65)
ball(eye,lip,0,0,-.041,.238,.221,.17)
let iris=group(eye)
ball(iris,porcelain,0,0,0,.181)
ball(iris,jade,0,0,.149,.111,.111,.041)
for(let j=0;j<79;j++){
 let a=j*TAU/79
 rod(iris,j%3?copper:gold,[.048*cos(a),.048*sin(a),.188],[.098*cos(a),.098*sin(a),.171],.002)
}
ball(iris,black,0,0,.187,.064,.064,.014)
ball(iris,glow(0xffffff),-.037,.037,.201,.014)
for(let j of [-1,1]){
 let lid=surface(eye,skin,54,14,()=>[0,0,0])
 move.push(t=>lid.change((u,v)=>{let a=(u-.5)*PI,b=j*(v*1.66+(1-v)*(.025+1.014*step(29.61,31.8,t)*(1-step(33.62,34.05,t)+step(34.74,35.09,t))*(1-exp(-((t-37.21)**2)/.008))));return [.208*sin(a),.21*cos(a)*sin(b),.217*cos(a)*cos(b)]}))
}
ring(eye,plum,0,0,.053,.208,.032)
move.push(t=>{let u=step(25.04,28.423,t);stray.visible=t>=24.9&&t<28.416;stray.position.copy(back.getPointAt(u));stray.position.z+=.095;eye.scale.setScalar(.575+.423*step(28.19,30.66,t));iris.rotation.y=-.411+.53*step(35.82,36.25,t)-.214*step(37.2,37.39,t);iris.rotation.x=.22*(1-step(36.31,36.55,t))})
for(let j=0;j<9;j++){
 let g=organ(-1.77+j*.127,1.101,.366)
 let h=.172+.181*rnd()
 strand(g,milk,[[0,0,0],[.027,-.063,h],[.068,.015,h+.087]],u=>.048-.02*u)
 ball(g,blood,.068,.015,h+.087,.044,.051,.078)
 move.push(t=>g.rotation.x=.364*sin(t*3+j))
}
function project(x,y,z){let p=V(x,y,z).project(C);return [(p.x+1)*960,(1-p.y)*540]}
function draw(t){
 let k=step(3.35,5.644,t)
 cover.position.set(-k*1.32,k*7.63,1.021+k*3);cover.rotation.x=-k*.45;cover.visible=k<1
 gut.visible=true
 rotors.forEach(g=>g.rotation.z=-t*5.6)
 move.forEach((f,i)=>f(i<move.length-13?min(t,33.453+i*.004):t))
 let i=A.findLastIndex(a=>a<=t+.056),v=step(0,5.77,t)
 let view=[0,-.145,.74-.46*v,-.445+.635*v,.314-.128*v,7.31-1.137*v],label
 if(t>=5.77){view=[0,-.139,.33,.23-.082*(t-5.77),.167,6.215-.302*(t-5.77)]}
 if(t>=9.22){view=[-2.815,-.064,.91,-.404+.109*(t-9.22),.21,3.563-.246*(t-9.22)];label=[-3.521,.18,.968,'咀嚼胃','MASTICATOR']}
 if(t>=15.19){view=[-.534+.202*(t-15.19),-.014,.58,-.34+.092*(t-15.19),.267,3.49];label=[-.32,.306,.821,'渲染肠','RENDER TRACT']}
 if(t>=18.52){view=[1.742+.219*(t-18.52),-.055,.471,.235,.183,3.981];label=[2.185,.603,1,'显存囊','FRAME SAC']}
 if(t>=21.52){view=[3.575,.072,.479,.809-.106*(t-21.52),.266,2.64];label=null}
 if(t>=24.39){let h=step(25,28.85,t);view=[3.809-.549*h,.215-.801*h,.738,.414-.574*h,.215-.259*h,1.984-1.054*h]}
 if(t>=29.13)view=[3.262,-.586,.794,-.179+.115*(t-29.13),.044,1.014-.063*(t-29.13)]
 if(t>=32.27)view=[2.5,-.093,.52,.28,.137,3.317]
 if(t>=34.691)view=[3.262,-.58,.778,.097-.034*(t-34.69),.051,.971-.069*(t-34.69)]
 camera(V(...view.slice(0,3)),...view.slice(3));render()
 if(t>33.42){ctx.fillStyle="rgba(6,15,35,"+(.336*step(33.42,34,t))+")";ctx.fillRect(0,0,W,H)};if(label)tag(label.slice(0,3),label[3],label[4],166,207,.981)
 if(i>=0&&t<B[i])caption(lines[i])
}
