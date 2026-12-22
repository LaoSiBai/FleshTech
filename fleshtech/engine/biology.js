// Shared scene helpers. Coordinates are local to parent. Sample paths by arc length.
const FT = {
  wet(color, gloss=76) {
    return mat(color,gloss,0x99837f,{bumpMap:satin,bumpScale:.004})
  },
  membrane(color=0x9ad9db,opacity=.24) {
    return mat(color,100,0xffffff,{transparent:true,opacity,depthWrite:false})
  },
  anchor(parent,x,y,z) {
    const g=group(parent)
    g.position.set(x,y,z)
    return g
  },
  project(x,y,z) {
    const p=V(x,y,z).project(C)
    return [(p.x+1)*W/2,(1-p.y)*H/2]
  },
  // Phase 0..1 follows a bulge immediately ahead of a contracting ring.
  duct(parent,points,radius,material=tissue(0xb74352)) {
    const wall=strand(parent,material,points,radius,112,18)
    function drive(phase,power=1,anchors=points) {
      const p=sat(phase)
      wall.reset(anchors,u=>{
        const gap=u-p, edge=sin(PI*u)**.6
        const wave=.39*exp(-((gap/.068)**2))-.31*exp(-(((gap+.109)/.052)**2))
        return radius*(1+edge*(sat(power)*wave+.026*cos(136*u)))
      })
      return wall.path.getPointAt(p)
    }
    return {wall,drive}
  }
}
