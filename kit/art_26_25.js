// 26_25: own drawings (spray lettering in the spirit of what is on the walls, faded painted signs, notices)
(function(L){ const {ART}=L.kitParts;
  const R=s=>{let a=(s||1)*7919+13;return()=>{a=(a*16807)%2147483647;return a/2147483647;};};
  const path=(g,W,H,p)=>{g.beginPath();p.forEach((q,i)=>{if(q.length===2){i?g.lineTo(q[0]*W,q[1]*H):g.moveTo(q[0]*W,q[1]*H);}else g.bezierCurveTo(q[0]*W,q[1]*H,q[2]*W,q[3]*H,q[4]*W,q[5]*H);});};
  // bubble letters: fill, dark outline, second line outside
  ART.t26_25_bub=(g,W,H,r,s)=>{const rr=R(s.n_||1),n=s.k_||4; g.lineJoin='round';g.lineCap='round';
    for(let i=0;i<n;i++){const x=(i+.08)/n,w=.9/n,y0=.1+rr()*.12,y1=.86+rr()*.1,m=.32+rr()*.3,p=[[x,y0+.05],[x+w*.25,y0-.08,x+w*.4,y0,x+w*.5,y0+.12],[x+w*.6,y0-.06,x+w,y0-.06,x+w,y0+.14],[x+w*1.06,m,x+w*.72,m+.05,x+w*.95,m+.2],[x+w*1.1,y1,x+w*.75,y1+.06,x+w*.6,y1-.08],[x+w*.45,y1+.08,x+w*.05,y1+.05,x+w*.08,y1-.12],[x-.02*w,m+.2,x+w*.2,m+.05,x+.01*w,m],[x-.08*w,y0+.2,x-.04*w,y0+.1,x,y0+.05]];
      path(g,W,H,p);if(s.f_){g.fillStyle=s.f_;g.fill();}g.strokeStyle=s.c_||'#16181c';g.lineWidth=H*(s.w_||.035);g.stroke();
      path(g,W,H,[[x+w*.35,m-.06],[x+w*.5,m-.14,x+w*.6,m-.02,x+w*.5,m+.04]]);g.stroke();path(g,W,H,[[x+w*.4,y1-.28],[x+w*.42,y1-.16,x+w*.6,y1-.18,x+w*.55,y1-.3]]);g.lineWidth=H*(s.w_||.035)*.7;g.stroke();}};
  // quick one-line tag
  ART.t26_25_tag=(g,W,H,r,s)=>{const rr=R(s.n_||1),n=s.k_||5;g.lineCap='round';g.lineJoin='round';g.strokeStyle=s.c_||'#22242a';g.lineWidth=H*(s.w_||.07);g.beginPath();let x=.06;g.moveTo(x*W,(.3+rr()*.3)*H);
    for(let i=0;i<n;i++){const d=.88/n;g.bezierCurveTo((x+d*.2)*W,(.05+rr()*.2)*H,(x+d*.3)*W,(.75+rr()*.2)*H,(x+d*.5)*W,(.8-rr()*.3)*H);g.bezierCurveTo((x+d*.6)*W,(.2+rr()*.2)*H,(x+d*1.1)*W,(.15+rr()*.3)*H,(x+d)*W,(.4+rr()*.3)*H);x+=d;}g.stroke();if(s.u_){g.beginPath();g.moveTo(.1*W,.95*H);g.quadraticCurveTo(.5*W,.82*H,.95*W,.93*H);g.stroke();}};
  // stains running down a painted band: grey-black mould, denser at the top
  ART.t26_25_mould=(g,W,H,r,s)=>{const rr=R(s.n_||3);for(let i=0;i<W*H/900*(s.k_||1);i++){const x=rr()*W,y=Math.pow(rr(),2.2)*H*(s.h_||1),l=(4+rr()*26)*(1-y/H*.6),w=1+rr()*5;g.fillStyle='rgba('+[[48,54,50],[66,70,62],[92,92,78]][i%3].join(',')+','+(.05+rr()*.2)+')';g.fillRect(x,y,w,l);}for(let i=0;i<W*H/9000;i++){g.fillStyle='rgba(120,112,92,'+(.06+rr()*.12)+')';g.beginPath();g.ellipse(rr()*W,rr()*H,4+rr()*18,2+rr()*8,rr()*3,0,7);g.fill();}};
  ART.t26_25_est=(g,W,H)=>{g.fillStyle='#5f625c';g.textAlign='center';g.textBaseline='middle';g.font='bold '+H*.86+'px Liberation Sans, Arial, sans-serif';g.fillText('EST.1946',W/2,H*.54,W*.98);};
  ART.t26_25_ghost=(g,W,H,r,s)=>{g.fillStyle='#cdbb6b';g.fillRect(0,0,W,H);const rr=R(5);g.fillStyle='rgba(222,212,160,.9)';g.font='bold '+H*.62+'px Liberation Sans, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('HAMPTON LARSSON',W/2,H*.55,W*.92);for(let i=0;i<260;i++){g.fillStyle='rgba('+(rr()<.5?'184,146,104':'205,184,146')+','+(.25+rr()*.6)+')';g.fillRect(rr()*W,Math.floor(rr()*8)*H/8,W*.045,H/8.6);}};
  ART.t26_25_hl=(g,W,H)=>{const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,'#cfc9ab');q.addColorStop(1,'#b9ad8b');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#8f7c50';g.beginPath();g.ellipse(W*.76,H*.26,W*.16,H*.13,-.3,0,7);g.fill();g.fillStyle='#33352f';g.textAlign='center';g.textBaseline='middle';g.font=H*.21+'px Liberation Sans, Arial, sans-serif';g.fillText('hampton larsson',W/2,H*.56,W*.94);g.fillStyle='#6f6a58';g.fillRect(W*.3,H*.72,W*.4,H*.03);};
  ART.t26_25_note=(g,W,H,r,s)=>{g.fillStyle=s.f_||'#f1f1ec';g.fillRect(0,0,W,H);g.fillStyle=s.c_||'#2f6cb0';g.fillRect(0,0,W,H*(s.h_||.3));g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='bold '+H*(s.h_||.3)*.62+'px Liberation Sans, Arial, sans-serif';g.fillText(s.x_||'NOTICE',W/2,H*(s.h_||.3)*.54,W*.9);g.fillStyle='#4a4d52';for(let i=0;i<5;i++)g.fillRect(W*.1,H*((s.h_||.3)+.1+i*.11),W*(.8-.16*(i%3)),H*.035);};
  // cut-out alpha mesh of the gate leaves: welded squares
  ART.t26_25_gate=(g,W,H,r,s)=>{g.strokeStyle=s.c_||'#8f9a88';g.lineWidth=Math.max(1,W*.004);const p=s.p_||22;for(let x=0;x<=W;x+=p){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}for(let y=0;y<=H;y+=p){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}};
  ART.t26_25_patbrick=(g,W,H,r,s)=>{};
  // speed limit: black figures in a red ring on white
  ART.t26_25_ring=(g,W,H,r,s)=>{g.fillStyle='#f0f0ec';g.fillRect(0,0,W,H);const R=Math.min(W,H)*.42;g.strokeStyle='#c22b2d';g.lineWidth=R*.2;g.beginPath();g.arc(W/2,H/2,R,0,6.2832);g.stroke();g.fillStyle='#1c1d1f';g.textAlign='center';g.textBaseline='middle';g.font='bold '+R*1.05+'px Liberation Sans, Arial, sans-serif';g.fillText(s.n_||'',W/2,H/2+R*.04);};
})(window.L3);
