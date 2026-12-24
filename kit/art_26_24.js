// Drawn signs of tile 26_24 (redrawn by hand, no photo pixels)
(function(L){ const {ART,rnd,speck,blot,txt}=L.kitParts; const F='"Arial Black",Impact,Arial,sans-serif';
const T=(g,s,x,y,h,c,f,o)=>{ o=o||{}; g.save(); g.translate(x,y); if(o.a)g.rotate(o.a); g.font=(o.w||'bold')+' '+h+'px '+(f||'Arial,sans-serif'); g.textAlign=o.al||'center'; g.textBaseline='middle'; const m=g.measureText(s).width; if(o.fit&&m>o.fit)g.scale(o.fit/m,1); if(o.stroke){g.strokeStyle=o.stroke;g.lineWidth=o.lw||h*.12;g.strokeText(s,0,0);} g.fillStyle=c; g.fillText(s,0,0); g.restore(); };
L.T2624=T;
const diag=(g,W,H,x0,y0,x1,y1,th,bg,lines,c,f)=>{ const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0); g.save(); g.translate((x0+x1)/2,(y0+y1)/2); g.rotate(a); g.fillStyle=bg; g.fillRect(-l/2,-th/2,l,th); lines.forEach((t,i)=>T(g,t,0,th*(lines.length>1?(i-.5)*.44:0),th*(lines.length>1?.42:.6),c,f,{fit:l*.94})); g.restore(); };
ART.t26_24_antR=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); const p=s||W/2.2; diag(g,W,H,W*.07,H*.2,W*.93,H*.84,H*.29,'#dfca6a',['ANTIQUES &','BRIC-A-BRAC'],'#3a3218',F); };
ART.t26_24_antL=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); diag(g,W,H,W*.06,H*.84,W*.95,H*.16,H*.26,'#34363a',['Antiques & Garage'],'#c9cbc6','Georgia,serif'); };
ART.t26_24_dtag=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); g.strokeStyle='#b04a86'; g.lineWidth=W*.035; g.beginPath(); for(let i=0;i<9;i++){const x=W*(.2+.07*i),y=H*(.72+.05*Math.sin(i*2.1)); i?g.quadraticCurveTo(x-W*.09,y-H*.1,x,y):g.moveTo(x,y);} g.stroke(); };
})(window.L3);
(function(L){ const {ART}=L.kitParts,T=L.T2624;
// three marks opening to the right: two slim crescents and a big C
const mark=(g,x,y,h,c,sc)=>{ g.save(); g.translate(x,y); g.scale(h/10,h/10); g.fillStyle=c; g.beginPath(); g.moveTo(0,5); g.quadraticCurveTo(1.6,3.6,1.9,2.2); g.lineTo(1.9,7.8); g.quadraticCurveTo(1.6,6.4,0,5); g.fill(); g.beginPath(); g.moveTo(2.3,5); g.quadraticCurveTo(2.7,2.4,4.4,1); g.lineTo(4.4,9); g.quadraticCurveTo(2.7,7.6,2.3,5); g.fill(); g.beginPath(); g.moveTo(10,0); g.bezierCurveTo(2.9,.4,2.9,9.6,10,10); g.lineTo(10,7.2); g.bezierCurveTo(6.9,6.8,6.9,3.2,10,2.8); g.fill(); g.restore(); };
ART.t26_24_logo=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); mark(g,W*.02,H*.04,Math.min(W*.96,H*.92),'#f0eee8'); };
ART.t26_24_con=(g,W,H,r,s)=>{ g.fillStyle='#d9d2da'; g.fillRect(0,0,W,H); mark(g,W*.05,H*.18,H*.36,'#26242a'); T(g,'Northern Rivers',W*.22,H*.28,H*.18,'#2b2930','Arial,sans-serif',{al:'left',w:'500',fit:W*.5}); T(g,'Conservatorium',W*.22,H*.48,H*.18,'#2b2930','Arial,sans-serif',{al:'left',w:'500',fit:W*.5}); T(g,'For the love of music',W*.05,H*.87,H*.09,'#3a373f','Arial,sans-serif',{al:'left',w:'500'}); g.save(); g.beginPath(); g.rect(W*.76,0,W*.24,H); g.clip(); mark(g,W*.79,H*.02,H*.46,'#e2715d'); mark(g,W*.79,H*.52,H*.46,'#e2715d'); mark(g,W*1.0-H*.18,H*.27,H*.46,'#e2715d'); g.restore(); };
})(window.L3);
(function(L){ const {ART}=L.kitParts,T=L.T2624;
ART.t26_24_mas=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); g.letterSpacing=H*.17+'px'; T(g,': MASONIC  TEMPLE :',W/2,H*.52,H*.86,'#a56a55','"Arial Black",Arial,sans-serif',{fit:W*.97,w:'900'}); };
// square and compasses
ART.t26_24_sq=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); g.strokeStyle='#7d4238'; g.lineCap='round'; g.lineWidth=W*.11; g.beginPath(); g.moveTo(W*.18,H*.88); g.lineTo(W*.5,H*.1); g.lineTo(W*.82,H*.88); g.stroke(); g.lineWidth=W*.09; g.beginPath(); g.moveTo(W*.08,H*.5); g.lineTo(W*.5,H*.82); g.lineTo(W*.92,H*.5); g.stroke(); };
})(window.L3);
(function(L){ const {ART}=L.kitParts,T=L.T2624;
ART.t26_24_lib=(g,W,H,r,s)=>{ g.clearRect(0,0,W,H); T(g,'Lismore City Library',W/2,H*.5,H*.74,'#eceae4','"Trebuchet MS",Verdana,Arial,sans-serif',{fit:W*.98,w:'500'}); };
ART.t26_24_lblue=(g,W,H,r,s)=>{ g.fillStyle='#e9ebea'; g.fillRect(0,0,W,H); g.fillStyle='#2f5596'; g.fillRect(0,H*.36,W,H*.4); g.fillStyle='#dfe6f2'; g.fillRect(W*.08,H*.47,W*.5,H*.07); g.fillRect(W*.08,H*.6,W*.36,H*.06); g.fillStyle='#3f66a8'; g.beginPath(); g.arc(W*.87,H*.17,H*.1,0,7); g.fill(); g.fillStyle='#7b8590'; g.fillRect(W*.08,H*.86,W*.42,H*.05); };
})(window.L3);
(function(L){ const {ART}=L.kitParts,T=L.T2624; ART.t26_24_1902=(g,W,H)=>{ g.clearRect(0,0,W,H); T(g,'1902',W/2,H*.52,H*.95,'#7d3a35','"Trebuchet MS",Arial,sans-serif',{fit:W*.95}); }; })(window.L3);
