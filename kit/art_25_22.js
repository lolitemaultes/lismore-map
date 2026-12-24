(function(L){ const {ART,rnd,speck,blot,txt}=L.kitParts;
const ban=(bg,fg,hi)=>(g,W,H,r,s)=>{ g.fillStyle=bg; g.fillRect(0,0,W,H);
  g.save(); g.translate(W*.27,H*.05); g.rotate(Math.PI/2); g.textBaseline='middle'; g.textAlign='left'; g.font='900 '+Math.round(W*.4)+'px Arial Black, Arial, sans-serif'; const q=H*.6,t=g.measureText('LISMORE').width; g.scale(q/t,1); g.fillStyle='#f4f1ec'; g.fillText('LISMORE',0,0); g.restore();
  for(let i=0;i<60;i++){ const x=r()*W,y=H*(.8+.2*Math.sqrt(r())),z=W*(.03+.035*r()); g.save(); g.translate(x,y); g.rotate(r()*6.28); g.fillStyle=r()<.6?fg:hi; g.beginPath(); if(i%4===0) g.arc(0,0,z,0,6.3); else if(i%4===1) g.ellipse(0,0,z*1.8,z*.5,0,0,6.3); else if(i%4===2){ g.moveTo(-z,z); g.lineTo(0,-z*1.4); g.lineTo(z,z); } else g.rect(-z*1.4,-z*.3,z*2.8,z*.6); g.fill(); g.restore(); }
  for(let i=0;i<4;i++){ g.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.09)'; g.fillRect(W*(.12+.23*i),0,W*.09,H); } };
ART.t25_22_banner_r=ban('#4b2126','#e2b3a4','#f0ece6'); ART.t25_22_banner_g=ban('#1d3f44','#f0ece6','#a9c4c2');
})(window.L3);
