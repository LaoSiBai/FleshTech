import * as T from './three.module.js'
const {PI,sin,cos,tan,asin,acos,atan2,sqrt,exp,abs,pow,floor,min,max}=Math,TAU=PI*2
const V=(...a)=>new T.Vector3(...a),sat=x=>max(0,min(1,x)),mix=(a,b,k)=>a+(b-a)*k,ease=x=>sat(x)**2*(3-2*sat(x)),step=(a,b,x)=>ease((x-a)/(b-a)),range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i))
let seed=753
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const W=1920,H=1080,out=document.querySelector('canvas'),ctx=out.getContext('2d')
const R=new T.WebGLRenderer({alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
R.setSize(W,H);R.autoClear=true;R.setClearColor(0,0)
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
const S=new T.Scene(),C=new T.OrthographicCamera(-8,8,4.5,-4.5,1,26)
const sceneRT=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(W,H)})
const aoRT=new T.WebGLRenderTarget(W,H,{depthBuffer:false})
const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qcam=new T.OrthographicCamera(-1,1,1,-1,0,1)
quad.frustumCulled=false
const U={colorTex:{value:sceneRT.texture},depthTex:{value:sceneRT.depthTexture},aoTex:{value:aoRT.texture},size:{value:5}}
const effect=frag=>new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec2 p; void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
varying vec2 p;
uniform float size;
uniform sampler2D colorTex,depthTex,aoTex;
const vec2 px=vec2(1./1920.,1./1080.);
float D(vec2 xy){return textureLod(depthTex,xy,0.).r*25.;}
float noise(vec2 xy){return fract(52.982*fract(dot(xy,vec2(.06711056,.00583715))));}
`+frag})
const ao=effect(`
void main(){
 float z=D(p);
 if(z>24.){gl_FragColor=vec4(1.);return;}
 float dz=size/1080.;
 float a=D(p-vec2(px.x,0.))-z,b=z-D(p+vec2(px.x,0.));
 float c=D(p-vec2(0.,px.y))-z,d=z-D(p+vec2(0.,px.y));
 vec3 N=normalize(vec3(abs(a)<abs(b)?-a:-b,abs(c)<abs(d)?-c:-d,dz));
 float phi=noise(gl_FragCoord.xy)*6.2832;vec2 dir=vec2(cos(phi),sin(phi));
 float total=0.;float weight=0.;
 for(int i=0;i<32;i++){
  dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
  float r=(float(i)+.34)/32.;
  vec2 dif=round((2.+r*r*min(.31/dz,124.))*dir);
  vec3 v=vec3(dif*dz,z-D(p+dif*px));
  float dist=length(v);
  float att=1.-smoothstep(.05,.45,dist);
  total+=max(0.,dot(N,v)/dist-.055)*att;
 }
 gl_FragColor=vec4(vec3(max(.24,exp(-.128*total))),1.);
}`)
const finish=effect(`
void main(){
 vec4 col=texture2D(colorTex,p);
 float z=D(p),avg=0.,wt=0.;
 if(z<24.){
  for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
   vec2 q=p+vec2(float(i),float(j))*px;
   float f=exp(-abs(z-D(q))*84./size)*(.2+1./(1.+float(i*i+j*j)));
   avg+=textureLod(aoTex,q,0.).r*f;wt+=f;
  }
 }
 float contact=z<24.?avg/wt:1.;
 vec3 color=col.rgb*mix(vec3(.13,.05,.026),vec3(1.),contact);
 vec3 bg=mix(vec3(.044,.067,.117),vec3(.124,.182,.266),1.-smoothstep(.09,.78,length((p-vec2(.49,.555))*vec2(1.09,1.))));
 color=color+bg*(1.-col.a);
 color=clamp(color,0.,2.);
 color=mix(color,.69+.31*(1.-exp(-(color-.69)*3.226)),step(.69,color));
 color=mix(12.92*color,1.055*pow(color,vec3(.4166667))-.055,step(.0031308,color));
 color+=(noise(gl_FragCoord.xy)-.5)*.005;
 gl_FragColor=vec4(color,1.);
}`)
function render(){
 U.size.value=9/C.zoom
 R.setRenderTarget(sceneRT);R.render(S,C)
 quad.material=ao;R.setRenderTarget(aoRT);R.render(quad,qcam)
 quad.material=finish;R.setRenderTarget(null);R.render(quad,qcam)
 ctx.drawImage(R.domElement,0,0)
}
