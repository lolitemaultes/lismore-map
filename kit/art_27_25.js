// signs drawn for tile 27_25, from the shapes on the photographed signs
(function (L) {
  'use strict';
  const { ART } = L.kitParts;
  const word = (g, t, x, y, s, c, w) => { g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${s}px "Barlow Condensed","Arial Narrow",Arial,sans-serif`; const m = g.measureText(t).width; g.save(); g.translate(x, y); if (w && m > w) g.scale(w / m, 1); g.fillText(t, 0, 0); g.restore(); };
  Object.assign(ART, {
    t27_25_leftonly(g, W, H) { g.strokeStyle = g.fillStyle = '#17181a'; g.lineWidth = W * .15; g.beginPath(); g.moveTo(W * .7, H * .6); g.lineTo(W * .7, H * .46); g.quadraticCurveTo(W * .68, H * .3, W * .4, H * .245); g.stroke(); g.beginPath(); g.moveTo(W * .1, H * .15); g.lineTo(W * .5, H * .1); g.lineTo(W * .38, H * .36); g.fill(); word(g, 'ONLY', W * .5, H * .82, H * .2, '#17181a', W * .82); },
    t27_25_keepleft(g, W, H) { word(g, 'KEEP', W * .5, H * .17, H * .2, '#17181a', W * .74); word(g, 'LEFT', W * .5, H * .37, H * .2, '#17181a', W * .7); g.strokeStyle = g.fillStyle = '#17181a'; g.lineWidth = W * .16; g.beginPath(); g.moveTo(W * .84, H * .58); g.lineTo(W * .42, H * .8); g.stroke(); g.beginPath(); g.moveTo(W * .14, H * .94); g.lineTo(W * .28, H * .66); g.lineTo(W * .56, H * .9); g.fill(); }
  });
})(window.L3);
