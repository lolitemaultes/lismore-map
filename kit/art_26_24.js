// Drawn signs of tile 26_24 (redrawn by hand, no photo pixels)
(function(L){ const {ART,rnd,speck,blot,txt}=L.kitParts; const F='"Arial Black",Impact,Arial,sans-serif';
const T=(g,s,x,y,h,c,f,o)=>{ o=o||{}; g.save(); g.translate(x,y); if(o.a)g.rotate(o.a); g.font=(o.w||'bold')+' '+h+'px '+(f||'Arial,sans-serif'); g.textAlign=o.al||'center'; g.textBaseline='middle'; const m=g.measureText(s).width; if(o.fit&&m>o.fit)g.scale(o.fit/m,1); if(o.stroke){g.strokeStyle=o.stroke;g.lineWidth=o.lw||h*.12;g.strokeText(s,0,0);} g.fillStyle=c; g.fillText(s,0,0); g.restore(); };
L.T2624=T;
const diag=(g,W,H,x0,y0,x1,y1,th,bg,lines,c,f)=>{ const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0); g.save(); g.translate((x0+x1)/2,(y0+y1)/2); g.rotate(a); g.fillStyle=bg; g.fillRect(-l/2,-th/2,l,th); lines.forEach((t,i)=>T(g,t,0,th*(lines.length>1?(i-.5)*.44:0),th*(lines.length>1?.42:.6),c,f,{fit:l*.94})); g.restore(); };
ART.t26_24_antR=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); const p=s||W/2.2; diag(g,W,H,W*.07,H*.2,W*.93,H*.84,H*.29,'#dfca6a',['ANTIQUES &','BRIC-A-BRAC'],'#3a3218',F); };
ART.t26_24_antL=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); diag(g,W,H,W*.06,H*.84,W*.95,H*.16,H*.26,'#34363a',['Antiques & Garage'],'#c9cbc6','Georgia,serif'); };
ART.t26_24_dtag=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); g.strokeStyle='#b04a86'; g.lineWidth=W*.035; g.beginPath(); for(let i=0;i<9;i++){const x=W*(.2+.07*i),y=H*(.72+.05*Math.sin(i*2.1)); i?g.quadraticCurveTo(x-W*.09,y-H*.1,x,y):g.moveTo(x,y);} g.stroke(); };
})(window.L3);
