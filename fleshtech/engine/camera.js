function camera(target,yaw,pitch,height,roll=0){
 C.position.copy(target).add(V(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)).multiplyScalar(14))
 C.zoom=9/height;C.up.set(0,1,0);C.lookAt(target);C.rotateZ(roll);C.updateProjectionMatrix();C.updateMatrixWorld()
 key.position.copy(V(-4,7,5).applyQuaternion(C.quaternion))
 fill.position.copy(V(6,1,4).applyQuaternion(C.quaternion));rim.position.copy(V(1,4,-5).applyQuaternion(C.quaternion))
}

const can=out
