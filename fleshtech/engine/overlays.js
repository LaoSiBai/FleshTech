function tag(p,ch,en,x,y,amount){
 if(amount<=.003)return
 let [px,py]=project(...p),d=x<960?1:-1
 ctx.save();ctx.globalAlpha=amount;ctx.fillStyle='white';ctx.strokeStyle='white';ctx.lineJoin='round';ctx.lineCap='round'
 ctx.textAlign=d>0?'left':'right'
 ctx.font='bold 48px "Microsoft YaHei"'
 let wide=ctx.measureText(ch).width+17
 ctx.font='bold 22px Arial';wide=max(wide,ctx.measureText(en).width+16)
 let knee=x+d*wide
 ctx.shadowColor='#07182f';ctx.shadowBlur=6
 ctx.save();ctx.strokeStyle='rgba(12,24,40,.65)';ctx.lineWidth=5;ctx.font='bold 22px Arial';ctx.strokeText(en,x,y+32);ctx.font='bold 48px "Microsoft YaHei"';ctx.strokeText(ch,x,y-14);ctx.restore()
 ctx.beginPath();ctx.lineWidth=3;ctx.moveTo(x,y);ctx.lineTo(knee,y);ctx.lineTo(px,py);ctx.stroke()
 ctx.beginPath();ctx.arc(px,py,6.2,0,TAU);ctx.fill()
 ctx.fillStyle='#f1f6fa';ctx.fillText(en,x,y+32)
 ctx.font='bold 48px "Microsoft YaHei"';ctx.fillStyle='#fff';ctx.fillText(ch,x,y-14)
 ctx.restore()
}
function caption(str){
 ctx.save()
 let h=ctx.createLinearGradient(0,871,0,1080)
 h.addColorStop(0,'rgba(5,15,27,0)');h.addColorStop(1,'rgba(5,15,27,.29)')
 ctx.fillStyle=h;ctx.fillRect(0,871,1920,209)
 ctx.font='bold 51px "Microsoft YaHei"';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=8
 ctx.strokeStyle='#162231';ctx.shadowColor='#102337';ctx.shadowBlur=6;ctx.fillStyle='#fff'
 ctx.strokeText(str,960,1002);ctx.fillText(str,960,1002);ctx.restore()
}
