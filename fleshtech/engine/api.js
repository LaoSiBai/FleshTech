window.draw=draw;window.frame=async (t,preview=false)=>{draw(t);let el=can;if(preview){el=document.createElement('canvas');el.width=928;el.height=522;el.getContext('2d').drawImage(can,0,0,928,522)}return await new Promise(r=>el.toBlob(b=>r(b),'image/jpeg',.956))}
window.run=async(start,end)=>{for(let i=start;i<end;i++)await fetch('/f',{method:'POST',body:await window.frame(i/24)})}
window.ready=true
