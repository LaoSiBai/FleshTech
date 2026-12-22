const ambient=new T.HemisphereLight(0xfff8eb,0xd4e5ff,1.2);S.add(ambient)
function light(col,p){let l=new T.DirectionalLight(col,p);S.add(l);return l}
let key=light(0xfff6eb,1.84),fill=light(0xccdeff,.67),rim=light(0xe4f4ff,2.04)
key.castShadow=true;key.shadow.mapSize.set(2048,2048)
Object.assign(key.shadow.camera,{left:-4,right:4,bottom:-4,top:4,near:2,far:24});key.shadow.camera.updateProjectionMatrix()
key.shadow.bias=-.00041;key.shadow.normalBias=0;key.shadow.radius=3.2
