// signs drawn for tile 27_25, from the shapes on the photographed signs
(function (L) {
  'use strict';
  const { ART } = L.kitParts;
  const word = (g, t, x, y, s, c, w) => { g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${s}px "Barlow Condensed","Arial Narrow",Arial,sans-serif`; const m = g.measureText(t).width; g.save(); g.translate(x, y); if (w && m > w) g.scale(w / m, 1); g.fillText(t, 0, 0); g.restore(); };
  Object.assign(ART, {
    t27_25_leftonly(g, W, H) { g.strokeStyle = g.fillStyle = '#17181a'; g.lineWidth = W * .15; g.beginPath(); g.moveTo(W * .7, H * .6); g.lineTo(W * .7, H * .46); g.quadraticCurveTo(W * .68, H * .3, W * .4, H * .245); g.stroke(); g.beginPath(); g.moveTo(W * .1, H * .15); g.lineTo(W * .5, H * .1); g.lineTo(W * .38, H * .36); g.fill(); word(g, 'ONLY', W * .5, H * .82, H * .2, '#17181a', W * .82); },
    t27_25_keepleft(g, W, H) { word(g, 'KEEP', W * .5, H * .17, H * .2, '#17181a', W * .74); word(g, 'LEFT', W * .5, H * .37, H * .2, '#17181a', W * .7); g.strokeStyle = g.fillStyle = '#17181a'; g.lineWidth = W * .16; g.beginPath(); g.moveTo(W * .84, H * .58); g.lineTo(W * .42, H * .8); g.stroke(); g.beginPath(); g.moveTo(W * .14, H * .94); g.lineTo(W * .28, H * .66); g.lineTo(W * .56, H * .9); g.fill(); },
    // Norfolk pine seen from the side: level whorls of drooping branches, each with short upright twigs
    t27_25_pine(g, W, H, r) {
      const cx = W / 2, m = H / 16.2, C = ['#3d5434', '#4a633d', '#33482c', '#2c3f28']; g.lineCap = 'round'; g.strokeStyle = '#6a5a4c';
      for (let i = 0; i < 12; i++) { g.lineWidth = m * (.42 - .032 * i); g.beginPath(); g.moveTo(cx, H * (1 - i / 12)); g.lineTo(cx, H * (1 - (i + 1) / 12)); g.stroke(); }
      for (let v = 2.2; v < 15.9; v += .86 * (1 - .3 * v / 16.2)) for (const s of [-1, 1]) for (const f of [1, .62, .3]) {
        const R = (3.3 * (1 - Math.pow((v - 1.2) / 15, 1.25)) + .15) * f * (.86 + .22 * r()) * m, y0 = H - v * m, y = k => y0 + R * (.2 * k - .42 * k * k * k) * (f < 1 ? .5 : 1), n = Math.max(4, R / m * 9 | 0);
        g.strokeStyle = '#4f4638'; g.lineWidth = Math.max(1, .05 * m); g.beginPath(); g.moveTo(cx, y0); for (let k = 0; k <= 1.001; k += .1) g.lineTo(cx + s * R * k, y(k)); g.stroke();
        for (let i = 1; i <= n; i++) { const k = i / n, x = cx + s * R * k, l = m * (.2 + .2 * (1 - k)) * (.8 + .5 * r()); for (const d of [-1, .55]) { g.strokeStyle = C[r() * 4 | 0]; g.lineWidth = .085 * m; g.beginPath(); g.moveTo(x, y(k)); g.lineTo(x + s * l * .75, y(k) + d * l * .6); g.stroke(); } } }
    }
  });
})(window.L3);
