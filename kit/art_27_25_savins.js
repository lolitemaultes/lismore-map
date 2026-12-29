/* 27_25, row 310 (logo director, 25 Dec): SAVINS board on the Ewing Street flank of 112 Dawson Street */
(function (L) {
  'use strict';
  const { ART } = L.kitParts, S = 'Arial,"Liberation Sans",Helvetica,sans-serif';
  const tx = (g, t, x, y, px, c, w, st, o) => { o = o || {}; g.save(); g.font = `${st || 'bold'} ${px}px ${o.f || S}`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; const m = g.measureText(t).width; g.translate(x, y); if (o.r) g.rotate(o.r); if (w) g.scale(w / m, 1); if (o.out) { g.strokeStyle = o.out; g.lineWidth = o.lw || px * .12; g.lineJoin = 'round'; g.strokeText(t, 0, 0); } g.fillStyle = c; g.fillText(t, 0, 0); g.restore(); };
  const rect = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  Object.assign(ART, {
    t27_25_savinsb(g, W, H) { rect(g, '#1f45ae', 0, 0, W, H); g.save(); g.scale(W / 1828, H / 237.5); const c = '#d3def2'; [['AIR CONDITIONING', 16, 397, 56.5], ['RADIATORS', 16, 237, 122], ['FUEL TANKS', 16, 258, 187]].forEach(([t, x, w, y]) => tx(g, t, x, y, 41, c, w, '900', { al: 'left' }));
      if (ART.savins_mark) { g.save(); g.translate(504, 59); ART.savins_mark(g, 778, 101, 0, { rim: 10, c: '#be3e51' }); g.restore(); g.save(); g.translate(628, 180); ART.savins_mark(g, 548, 43, 0, { part: 'line' }); g.restore(); }
      tx(g, 'Phone:', 1490, 72.5, 43, c, 160, 'italic 900');
      g.translate((7.22 * 190), .2 * 190); g.scale(190 / 600, 190 / 600); g.fillStyle = c;
      const S = [[20, 0, 150, 0, 150, 40, 58, 40, 52, 46, 52, 62, 135, 62, 150, 78, 150, 157, 132, 175, 18, 175, 0, 157, 0, 20], [52, 100, 98, 100, 98, 135, 52, 135]], T = [[10, 0, 137, 0, 155, 18, 155, 78, 135, 98, 62, 135, 150, 135, 150, 175, 0, 175, 0, 128, 14, 112, 105, 72, 105, 40, 10, 40]], O = [[14, 40, 62, 0, 75, 0, 75, 175, 14, 175]], V = [[50, 0, 145, 0, 145, 175, 85, 175, 85, 125, 0, 125, 0, 92], [85, 42, 85, 90, 46, 90]];
      [[S, 60], [S, 240], [T, 413], [O, 586], [V, 722], [T, 905], [O, 1070], [T, 1165]].forEach(([d, x]) => { g.beginPath(); d.forEach(a => { for (let i = 0; i < a.length; i += 2) g[i ? 'lineTo' : 'moveTo'](x + a[i] + .2 * (175 - a[i + 1]), 205 + a[i + 1]); g.closePath(); }); g.fill('evenodd'); }); g.restore(); },
  });
})(window.L3);
