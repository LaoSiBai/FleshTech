const car=group(),wall=group(car),gut=group(car),land=group(),motion=[]
const mint=mat(0x277e79),teal=mat(0x164345),ivory=mat(0xffedca),orange=mat(0xf68b37),pane=mat(0x163041,65,0xbbddea),wood=mat(0xab6239,25,0x42332a,{bumpMap:fiber,bumpScale:.018}),cloth=mat(0x408b89,14,0x444444,{bumpMap:fine,bumpScale:.016}),wet=c=>mat(c,79,0xab8984,{bumpMap:satin,bumpScale:.004}),lip=wet(0xcd4f55),blush=wet(0xff9a84),berry=wet(0x892342),turq=wet(0x26777e),gel=mat(0x88fffe,94,0xffffff,{transparent:true,opacity:.36,depthWrite:false}),litMat=c=>new T.MeshBasicMaterial({color:c}),ice=litMat(0x9bfffc),white=litMat(0xffffff)
function at(g,x,y,z){let k=group(g);k.position.set(x,y,z);return k}
function b(g,m,x,y,z,w,h,d,r=.04){return box(g,m,x,y,z,w,h,d,r)}
let soil=mat(0x536450,18,0x161817,{bumpMap:fine,bumpScale:.031})
b(land,soil,-4,-.196,0,49,.373,5.16,.18)
b(land,mat(0x444335),-4,-.32,0,49,.28,5.12,.122)
for(let i=0;i<290;i++){
 let x=rnd()*37-24,z=(rnd()>.5?1:-1)*(1.86+rnd()*.63),r=.019+rnd()*.094
 let peb=obj(land,new T.DodecahedronGeometry(r),[silver,alloy,wood,teal][i%4],x,.003,z);peb.scale.set(1.7,.674,1)
 if(i%5==1)for(let j=-2;j<=2;j++)rod(land,mat(0x92a658),[x,0,z],[x+j*.051,.119+rnd()*.19,z+.036],.022,5,.002)
}
function sign(x,s){
 let g=at(land,x,0,1.922)
 b(g,wood,0,.78,0,.138,1.578,.125)
 b(g,ivory,0,1.57,0,1.377,1.103,.146,.07)
 b(g,teal,0,1.57,.073,1.286,1.016,.04)
 let cv=canvas(512,400),a=cv.getContext('2d')
 a.fillStyle='#fff1cf';a.font='bold 78px Arial';a.textAlign='center';a.fillText('C A M P',256,100);a.font='bold 285px Arial';a.fillText(s,256,349)
 let o=obj(g,new T.PlaneGeometry(1.25,.99),new T.MeshBasicMaterial({map:tex(cv,1,1,true),transparent:true}),0,1.57,.098);o.castShadow=false
}
sign(5.75,'08');sign(-17.529,'07')
for(let x of [-16,-10,-17.26,-16.2,4.83,6.38,8.719]){
 let h=1.89+rnd()*1.648
 rod(land,wood,[x,0,-2],[x,h,-2],.123)
 for(let j=0;j<4;j++)rod(land,j%2?mint:teal,[x,h*(.122+.189*j),-2],[x,h*(.74+.144*j),-2],.876-.145*j,11,0)
}
b(car,graphite,.1,.982,0,9.08,.33,2.71,.095)
b(car,ivory,.993,4.081,0,7.314,.296,3.25,.14)
b(car,ivory,1.161,2.536,-1.471,6.955,3.19,.163)
b(car,ivory,4.558,2.516,0,.195,3.194,3.109,.085)
b(car,ivory,-2.206,2.588,0,.179,3.172,3.119)
b(car,ivory,-3.29,3.783,0,2.86,.894,3.216,.394)
b(car,graphite,-3.51,3.301,0,1.929,.097,2.81)
b(car,mint,-3.498,1.448,0,2.784,1.163,2.882,.192)
b(car,ivory,-3.68,1.943,0,2.489,.531,2.873,.187)
b(car,pane,-3.402,2.655,0,1.93,1.29,2.728,.124)
b(car,pane,-4.43,2.671,0,.149,1.333,2.671,.06).rotation.z=-.393
b(car,black,-4.926,1.469,0,.103,.746,1.773)
for(let i=0;i<7;i++)b(car,silver,-4.988,1.18+i*.093,0,.047,.032,1.666)
b(car,graphite,-4.909,.999,0,.33,.361,2.974,.127)
b(car,silver,-5.049,1.022,0,.114,.118,2.579)
for(let j of [-1,1]){
 b(car,ivory,-4.441,2.679,j*1.331,.113,1.377,.108).rotation.z=-.393
 b(car,ivory,-2.502,2.691,j*1.37,.229,1.344,.119)
 b(car,ivory,-3.992,2.69,j*1.38,.076,1.322,.104)
 b(car,black,-2.838,2.048,j*1.447,.26,.078,.061)
 b(car,ivory,-4.907,1.666,j*1.161,.12,.348,.481)
 b(car,orange,-4.915,1.372,j*1.161,.109,.136,.461)
 rod(car,graphite,[-4.173,2.349,1.34*j],[-4.27,2.497,1.761*j],.046)
 b(car,graphite,-4.285,2.626,1.777*j,.193,.502,.261,.078)
 b(car,mint,-3.332,3.766,j*1.611,1.827,.122,.032)
 b(car,orange,-3.332,3.937,j*1.611,1.827,.062,.031)
 b(car,black,4.675,1.573,1.293*j,.092,.76,.243)
 b(car,lip,4.728,1.599,1.293*j,.033,.453,.184)
}
for(let i=0;i<5;i++)b(car,orange,-4.704,3.922,(i-2)*.535,.063,.106,.184)
b(car,ceramic,.519,4.398,0,1.73,.365,1.622,.141)
for(let i=0;i<14;i++)b(car,gasket,-.117+i*.097,4.398,.808,.044,.162,.021)
for(let x of [2.617,-1.614])b(car,pane,x,4.255,0,1.471,.093,1.768)
b(wall,ivory,1.208,2.523,1.522,6.833,3.202,.159,.078)
b(wall,mint,1.208,1.354,1.61,6.844,.896,.086)
b(wall,orange,1.208,1.987,1.605,6.842,.167,.071)
b(wall,teal,1.208,2.176,1.609,6.842,.079,.053)
b(wall,alloy,1.208,3.897,1.671,6.286,.175,.178)
for(let x of [-1.308,2.863]){
 b(wall,graphite,x,3.015,1.622,1.529,1.036,.128,.06)
 b(wall,pane,x,3.015,1.695,1.386,.867,.069)
 b(wall,silver,x,3.015,1.743,.051,.891,.04)
}
b(wall,teal,.311,2.231,1.662,1.15,2.648,.085)
b(wall,ivory,.311,2.236,1.72,1.047,2.52,.065)
b(wall,pane,.311,2.913,1.772,.707,.856,.079)
b(wall,black,.679,2.016,1.778,.129,.221,.072)
for(let i=0;i<6;i++)b(wall,graphite,1.451,1.348+.071*i,1.661,.589,.039,.028)
for(let i=0;i<10;i++)b(wall,silver,4.119,1.38+.267*i,1.779,.576,.043,.068)
for(let x of [3.843,4.398])b(wall,silver,x,2.615,1.786,.051,3.303,.072)
let mark
for(let x of [-3.375,2.786])for(let j of [-1,1]){
 let g=at(car,x,.79,1.509*j);if(j<0)g.rotation.y=PI
 rod(g,rubber,[0,0,-.237],[0,0,.239],.734,64)
 ring(g,rubber,0,0,.14,.63,.152)
 for(let i=0;i<46;i++){
 let a=TAU*i/46;b(g,graphite,.754*sin(a),.754*cos(a),0,.082,.058,.373,.012).rotation.z=-a
 }
 rod(g,silver,[0,0,.237],[0,0,.303],.442)
 ring(g,alloy,0,0,.308,.394,.033)
 ball(g,alloy,0,0,.296,.209,.209,.096)
 for(let i=0;i<9;i++){
 let a=i*TAU/9
 ball(g,black,.296*cos(a),.296*sin(a),.309,.054,.054,.013)
 ball(g,silver,.157*cos(a),.157*sin(a),.36,.03)
 }
 if(j==1&&x<0)mark=ball(g,white,-.182,.567,.295,.066,.079,.018)
}


b(gut,wood,1.103,1.061,0,6.532,.196,2.931)
b(gut,wood,-1.133,2.341,-.41,1.924,2.234,1.792)
for(let i=0;i<3;i++){
 b(gut,ivory,-1.156,1.891+i*.598,.491,1.782,.542,.102)
 b(gut,alloy,-1.156,2.016+i*.598,.56,.518,.059,.109)
}
b(gut,ivory,-1.13,3.541,-.291,1.971,.174,2.321)
b(gut,pane,2.202,3.462,-1.332,2.338,.707,.07)
b(gut,wood,2.173,2.774,.021,4.415,.131,2.528)
let bed=at(gut,2.173,2.821,.021)
b(bed,ivory,0,.171,0,4.326,.336,2.449,.161)
b(bed,cloth,-.422,.422,0,3.532,.377,2.51,.182)
b(bed,ivory,1.742,.453,0,.809,.283,1.84,.139).rotation.z=.141
for(let i=0;i<7;i++)b(bed,orange,-1.939+i*.081,.428,0,.041,.389,2.518,.02)
b(gut,wine,2.148,2.02,.328,4.267,1.383,.542,.251)
for(let i=0;i<128;i++){
 let r=.049+.109*rnd()
 ball(gut,[fat,blush,bone,lip,berry][i%5],.146+rnd()*4.019,1.531+rnd()*1.071,.607,r,r*1.26,r)
}
for(let i=0;i<14;i++){
 let x=.07+i*.303
 tube(gut,i%3?red:blue,[[x,2.703,.7],[x+.081,2.38,.794],[x-.06,1.833,.741],[x+.118,1.434,.902]],.046)
}
for(let i=0;i<6;i++){
 let x=.39+i*.668,h=at(gut,x,2.674,.954),g=at(h,0,-.511,0)
 let k=.85+.151*sin(i*5)
 g.scale.setScalar(k)
 ball(g,lip,0,0,0,.306,.491,.174)
 ball(g,berry,.018,-.058,.126,.232,.322,.108)
 ball(g,blood,.038,.059,.219,.123,.129,.028)
 strand(g,blush,[[.186,.231,.143],[.173,.363,.122],[-.022,.424,.099],[-.211,.283,.129],[-.253,.014,.142],[-.24,-.257,.166],[-.073,-.423,.171],[.136,-.401,.152],[.247,-.194,.181],[.222,.038,.19],[.097,.116,.203]],u=>.073+.024*sin(u*9),71,16)
 strand(g,rose,[[-.126,.201,.213],[-.102,.018,.254],[-.138,-.179,.246],[-.037,-.261,.22],[.093,-.183,.217],[.068,-.079,.263]],.047)
 for(let j=0;j<7;j++)strand(g,bone,[[.025,.062,.234],[.092,.062+j*.014,.299],[.15,.034+j*.028,.316]],u=>.009*(1-u),13,5)
 for(let j=0;j<3;j++)tube(gut,j==0?blue:red,[[x-.136+j*.055,2.67,.952],[x-.148,2.313,.813],[x-.153,1.715,.839],[x,1.462,.983]],.026)
 motion.push(t=>{let q=sin(7*t-.88*i)*step(8.771,9.53,t);h.rotation.x=.242*q;h.rotation.z=.116*q;g.scale.x=k*(1+.224*q)})
}
for(let i=0;i<9;i++){
 let g=at(gut,-1.885+i*.188,3.629,.704),r=.081+.173*rnd()
 strand(g,tendon,[[0,0,0],[.025,r*.6,.025],[.007,r,.06]],.041)
 ball(g,turq,.007,r,.062,.076,.084,.067)
 for(let j=-1;j<=1;j++)strand(g,bone,[[.007,r,.09],[.028*j,r+.053,.101],[.046*j,r+.122,.131]],u=>.009*(1-u)+.001)
 motion.push(t=>g.rotation.z=.401*cos(i+t*2.47))
}
let main=[[-1.924,1.456,1.091],[-.814,1.361,1.056],[.541,1.444,1.068],[1.851,1.343,1.055],[3.921,1.443,1.077]]
let spine=strand(gut,turq,main,.196,132,16)
motion.push(t=>spine.reset(main,u=>.179+.02*cos(144*u)+.031*sin(t*6+u*14)))
for(let i=0;i<6;i++){
 let x=.386+i*.667
 let duct=[[x,2.001,1.033],[x+.055,1.778,1.156],[x-.021,1.43,1.282]]
 tube(gut,berry,duct,.085)
 for(let j=0;j<3;j++){
 let bub=group(gut);ball(bub,gel,0,0,0,.096);ball(bub,ice,-.026,.023,.064,.027)
 motion.push(t=>{let u=(t*.854+j/3+i*.193)%1;bub.visible=t>13.351+i*.154;bub.position.set(x+.051*sin(5*u),1.913-.54*u,1.224+.147*u);bub.scale.setScalar(.29+.874*u)})
 }
}
for(let i=0;i<16;i++){
 let g=group(gut);ball(g,gel,0,0,0,.081);ball(g,ice,.018,.024,.057,.026)
 motion.push(t=>{let u=(i/16+t*.307)%1;g.position.copy(spine.path.getPointAt(u));g.position.z+=.187;g.visible=t>15.342})
}
for(let i=0;i<6;i++){
 let x=.39+i*.668
 for(let j=0;j<12;j++){
 let y=1.671+rnd()*.951
 let q=ball(gut,i%2?fat:blush,x+.282+.036*sin(j),y,.923,.038+rnd()*.05)
 motion.push(t=>q.scale.y=.046+.035*sin(j*.86+t*5))
 }
 for(let j=0;j<3;j++)strand(gut,j==1?blue:red,range(9,u=>[x+.226+.047*cos(u*12+j),2.664-1.11*u,.927+.021*j]),.014)
}
let legs=[]
for(let x of [-1.792,3.938])for(let j of [1,-1]){
 let front=x<0,sg=front?1:-1,z=j*1.224
 let heart=at(gut,x,1.396,z)
 ball(heart,berry,0,0,0,.423,.481,.238)
 for(let i=0;i<10;i++){
 let a=i*TAU/10
 strand(heart,i%2?lip:rose,range(10,u=>{let h=a+u*.963,d=.092+.264*sin(u*PI);return [d*cos(h),.939*(u-.5),d*sin(h)]}),u=>.049+.069*sin(PI*u))
 }
 for(let m=0;m<5;m++)ring(heart,m%2?bone:blue,0,-.307+m*.156,0,.227+.195*sin(m*PI/4),.021,'y')
 let foot=at(car,x,0,z),toes=[]
 ball(foot,berry,0,.122,0,.264,.127,.256)
 for(let i=0;i<8;i++){
 let a=i*TAU/8,f=at(foot,0,.11,0);f.rotation.y=a
 let toe=at(f,.093,.006,0)
 ball(toe,i%2?lip:blush,.145,0,0,.19,.087,.09)
 ball(toe,creamMat(),.321,-.003,0,.096,.042,.063)
 toes.push(toe)
 }
 let leg=at(car,x,.996,z),tubes=[]
 for(let i=0;i<7;i++)tubes.push(strand(leg,i==0?bone:i%3?lip:blue,[[0,0,0],[0,-.3,0]],.05,24,10))
 let rings=Array.from({length:6},(_,n)=>ring(leg,n%2?blush:berry,0,0,0,.15,.033,'y'))
 legs.push((t,lift,d)=>{
 let k=step(18.74,22.439,t-(j<0?.393:0)),r=step(22.316,24.412,t),beat=sin(t*7+sg)
 heart.scale.set(1+.152*beat,1-.156*beat,1+.134*beat)
 let ph=(d/2.24+(j*sg>0?0:.5))%1
 let w=step(0,.87,d)*(1-step(10.33,11.2,d))
 let dx=w*(ph<.5?(ph-.25)*2.24:.56-1.12*step(.5,1,ph))
 let dy=ph<.5?0:w*.471*sin((ph-.5)*TAU)**2
 let y=(1-k)*.646+dy-lift
 foot.position.set(x+dx,y,z);foot.scale.setScalar(.536+.464*k)
 toes.forEach((o,i)=>o.rotation.z=(1-step(22.07+i*.182,23.124+i*.182,t))*1.214+.634*dy)
 let length=.884-y
 for(let i=0;i<7;i++){
 let a=i*TAU/6
 tubes[i].reset(range(6,u=>[u*dx+sg*.206*sin(PI*u)*k+(i?.114*cos(a+u):0),-length*u,i?.114*sin(a+u):0]),u=>i?.026+.017*sin(PI*u):.12+.042*cos(PI*u)**2)
 }
 rings.forEach((o,n)=>{let u=n*.091;o.position.set(u*dx+sg*.206*sin(PI*u)*k,-length*u,0);o.scale.setScalar(1+.21*cos(n-6*t))})
 })
}
function creamMat(){return bone}
function project(x,y,z){let p=V(x,y,z).project(C);return [(p.x+1)*960,(1-p.y)*540]}
function draw(t){
 const e=(a,b)=>step(a,b,t)
 let k=e(3.475,5.21)*(1-e(25.33,27.331))
 wall.position.set(.8*k,6.11*k,3.912*k);wall.rotation.x=-.306*k;wall.visible=k<.998;gut.visible=k>.001
 let d=11.2*e(32.842,41.543),lift=.421*e(25.126,27.129)+.036*sin(d*5.61)
 land.position.x=d;car.position.y=lift
 mark.visible=t>=30.97;mark.scale.setScalar(.067*e(30.97,31.42))
 bed.scale.y=1+.135*sin(4*t)*e(8.813,9.375)
 motion.forEach(f=>f(t));legs.forEach(f=>f(t,lift,d))
 let v,label
 if(t<5.353){let a=e(.1,5.38);v=[.214+.615*a,1.825+.277*a,0,-.637+.564*a,.242-.128*a,8.566-2.453*a]}
 else if(t<13.101){let a=e(5.355,13.11);v=[1.28+1.397*a,2.267,1.192,-.34+.606*a,.041,2.674-1.07*a];if(t<8.913)label=[1.083,2.358,1.21,'眠耳','SLEEP PINNA']}
 else if(t<15.575){v=[2.181,1.779,1.16,.095,-.247,1.791]}
 else if(t<18.539){let a=e(15.607,18.473);v=[1.177-2.907*a,1.481,1.258,.192-.39*a,.24,2.552-.536*a];label=[-.511,1.439,1.218,'脊管','DORSAL DUCT']}
 else if(t<22.193){v=[-1.79,1.154-.463*e(18.67,22.17),1.38,.33-.106*(t-18.5),.136,2.816];label=[-1.842,1.539,1.675,'腿心','CRURAL HEART']}
 else if(t<24.93){v=[-1.76,.237,1.255,.578-.308*(t-22.19),.36,1.42]}
 else if(t<27.783){v=[0,1.722,0,-.253,-.065,6.746]}
 else if(t<33.204){let a=e(27.857,31.172);v=[-2.628-.744*a,1.202,1.53,-.307+.29*a,.024,3.859-1.407*a]}
 else{let a=e(33.198,37.93);v=[-3.374+3.156*a,1.196+.658*a,1.531*(1-a),-.212*a,.158*a,2.454+6.972*a]}
 camera(V(...v.slice(0,3)),...v.slice(3));render()
 if(label)tag(label.slice(0,3),label[3],label[4],173,214,.973)
 let i=A.findLastIndex(a=>a<=t+.035);if(i>=0&&t<B[i])caption(lines[i])
}
