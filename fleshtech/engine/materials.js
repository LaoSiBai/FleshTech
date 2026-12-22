const mat=(color,shine=32,sp=0x363636,opts={})=>new T.MeshPhongMaterial({color,shininess:shine,specular:sp,side:T.DoubleSide,...opts})
function canvas(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function tex(c,u=1,v=1,rgb=false){let t=new T.CanvasTexture(c);if(rgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v);t.anisotropy=8;return t}
const grain=canvas(512),gc=grain.getContext('2d'),im=gc.createImageData(512,512)
for(let i=0;i<im.data.length;i+=4){let k=rnd()*255;im.data.set([k,k,k,255],i)}
gc.putImageData(im,0,0)
let fine=tex(grain,4,1.65),fiber=tex(grain,.37,.025),satin=tex(grain,1,1)
const tissue=c=>mat(c,50,0x624645,{bumpMap:satin,bumpScale:.0032})
const ebony=mat(0x151a21,26,0x242b32),black=mat(0x080c13,18,0x15171a),graphite=mat(0x292e37,30,0x343b44,{bumpMap:fine,bumpScale:.003}),rubber=mat(0x20232a,19,0x222528,{bumpMap:satin,bumpScale:.006}),silver=mat(0x88929d,89,0xd5ddee),alloy=mat(0x535d69,85,0x939da6),ceramic=mat(0xe4e5df,44,0x4a4b4d,{bumpMap:fine,bumpScale:.0026}),porcelain=mat(0xf3f0e7,56,0x59595a,{bumpMap:fine,bumpScale:.0026}),gasket=mat(0x424953,36),copper=mat(0xc77748,68,0xcb957a),cyan=mat(0x23ada4),blood=mat(0x461222,14,0x180a12),red=tissue(0xb8293a),blue=tissue(0x504a87),fat=tissue(0xf7c780),bone=tissue(0xffdfbc),mucosa=tissue(0xeb8780),rose=tissue(0xd35a62),tendon=tissue(0xffcfaf),wine=tissue(0x89323d),pale=tissue(0xf5b3a3),yellow=tissue(0xffcc58)
