function surface(g,m,n,h,fn){
 const geo=new T.PlaneGeometry(1,1,n,h),a=obj(g,geo,m),p=geo.attributes.position
 a.change=f=>{for(let j=0;j<=h;j++)for(let i=0;i<=n;i++)p.setXYZ(j*(n+1)+i,...f(i/n,j/h));p.needsUpdate=true;geo.computeVertexNormals()}
 a.change(fn);a.frustumCulled=false;return a
}
function tube(g,m,pts,w,n=42,d=10){
 let path=new T.CatmullRomCurve3(pts.map(a=>V(...a)))
 return obj(g,new T.TubeGeometry(path,n,w,d),m)
}
function strand(g,m,pts,r,n=40,d=10){
 let geo=new T.PlaneGeometry(1,1,d,n),o=obj(g,geo,m),pos=geo.attributes.position
 o.reset=(points,width=r)=>{
 let path=new T.CatmullRomCurve3(points.map(a=>V(...a))),fr=path.computeFrenetFrames(n,false),pp=path.getSpacedPoints(n)
 let v=V()
 for(let j=0;j<=n;j++){
  let rr=typeof width==='function'?width(j/n):width
  for(let i=0;i<=d;i++){
   let a=TAU*i/d
   v.copy(pp[j]).addScaledVector(fr.normals[j],rr*cos(a)).addScaledVector(fr.binormals[j],rr*sin(a));pos.setXYZ(j*(d+1)+i,v.x,v.y,v.z)
  }
 }
 pos.needsUpdate=true;geo.computeVertexNormals();o.path=path}
 o.reset(pts);o.frustumCulled=false;return o
}
