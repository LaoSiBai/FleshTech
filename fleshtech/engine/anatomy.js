function group(parent=S){const o=new T.Group;parent.add(o);return o}
function obj(g,geo,m,x=0,y=0,z=0){let a=new T.Mesh(geo,m);g.add(a);a.position.set(x,y,z);a.castShadow=!m.transparent;a.receiveShadow=true;return a}
const unit=new T.SphereGeometry(1,56,36),small=new T.SphereGeometry(1,20,14)
function ball(g,m,x,y,z,rx,ry=rx,rz=rx){let a=obj(g,max(rx,ry,rz)<.135?small:unit,m,x,y,z);a.scale.set(rx,ry,rz);return a}
function rod(g,m,a,b,r,n=40,r2=r){let av=V(...a),bv=V(...b),dir=bv.clone().sub(av);let o=obj(g,new T.CylinderGeometry(r2,r,dir.length(),n),m);o.position.copy(av.lerp(bv,.5));o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o}
function ring(g,m,x,y,z,r,w,axis='z',num=96){let a=obj(g,new T.TorusGeometry(r,w,14,num),m,x,y,z);if(axis==='y')a.rotation.x=PI/2;if(axis==='x')a.rotation.y=PI/2;return a}
function box(g,m,x,y,z,w,h,d,r=.04){
 let a=new T.BoxGeometry(w,h,d,10,10,10),p=a.attributes.position;r=min(r,w*.497,h*.497,d*.497)
 let lim=V(w/2-r,h/2-r,d/2-r)
 for(let i=0;i<p.count;i++){let v=V().fromBufferAttribute(p,i),q=v.clone().clamp(lim.clone().negate(),lim);v.sub(q).normalize().multiplyScalar(r).add(q);p.setXYZ(i,v.x,v.y,v.z)}
 a.computeVertexNormals();return obj(g,a,m,x,y,z)
}
