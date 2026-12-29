// signs drawn for tile 27_25, from the shapes on the photographed signs
(function (L) {
  'use strict';
  const { ART } = L.kitParts;
  const word = (g, t, x, y, s, c, w) => { g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${s}px "Barlow Condensed","Arial Narrow",Arial,sans-serif`; const m = g.measureText(t).width; g.save(); g.translate(x, y); if (w && m > w) g.scale(w / m, 1); g.fillText(t, 0, 0); g.restore(); };
  Object.assign(ART, {
    // labels on wheelie bins: s.n = green / red / yellow council label, ice, white, tag, plate, wrap (l0vl JfFs UCCu iyCX bUx3); rows of pictures and lines stand for words nobody can read
    t27_25_binlab(g, W, H, r, s) {
      const R = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(W * x, H * y, W * w, H * h); }, k = s.n, lines = (y0, n, c) => { for (let i = 0; i < n; i++) R(c, .1, y0 + i * .055, i % 3 === 2 ? .55 : .8, .025); };
      if (k === 'green' || k === 'red') { const c = k === 'green' ? '#3f9b52' : '#c23a40'; R('#ece9e4', 0, 0, 1, 1); R(c, 0, 0, 1, .2); R(c, 0, .55, 1, .06); R(c, 0, .93, 1, .07); lines(.25, 5, '#a39c96'); lines(.66, 5, '#b3aca6'); }
      if (k === 'yellow') { R('#e3bf3f', 0, 0, 1, 1); R('#f0e2a4', .08, .06, .84, .08); R('#d9e2e6', 0, .24, 1, .4); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) R(['#6d7f8c', '#8a5b4a', '#4f5a55', '#a5b0b4', '#5d6f86', '#7c7a5a'][(i * 2 + j * 3) % 6], .1 + i * .29, .28 + j * .18, .2, .13); lines(.7, 2, '#b8952f'); R('#eef0ee', 0, .86, 1, .14); }
      if (k === 'ice') { R('#eeeef0', 0, 0, 1, 1); R('#3f9a4c', 0, .92, 1, .08); word(g, 'ICE', W * .5, H * .46, H * .19, '#33363c', W * .5); word(g, 'BATH', W * .5, H * .68, H * .19, '#33363c', W * .7); R('#9a9ca2', .34, .22, .32, .03); }
      if (k === 'white') { R('#e8dfe0', 0, 0, 1, 1); lines(.2, 9, '#c9a9ab'); }
      if (k === 'tag') { R('#e0703a', 0, 0, 1, 1); R('#edb08c', .3, .3, .4, .35); }
      if (k === 'letter') { R('#e39a2e', 0, 0, 1, 1); word(g, 'F', W * .52, H * .54, H * .8, '#22201c', W * .6); }
      if (k === 'plate') { R('#a9ada6', 0, 0, 1, 1); R('#2a2d2e', 0, .58, 1, .42); R('#74796f', .3, .12, .35, .3); R('#8d918c', .1, .68, .8, .05); R('#8d918c', .1, .8, .6, .05); }
      if (k === 'wrap') {      // printed cover with a flowing pattern, much simplified: colour fields, winding bands and ringed circles where the photo has them (UCCu lBYV)
        R('#d9603a', 0, 0, 1, 1); const B = (c, w, P) => { g.strokeStyle = c; g.lineWidth = W * w; g.lineCap = 'round'; g.beginPath(); g.moveTo(W * P[0], H * P[1]); for (let i = 2; i < P.length; i += 4) g.quadraticCurveTo(W * P[i], H * P[i + 1], W * P[i + 2], H * P[i + 3]); g.stroke(); };
        const Q = [.08, -.02, .02, .2, .3, .38, .62, .52, .45, .7, .35, .9, .75, 1.04]; B('#1d1a1a', .34, Q); B('#d9cf62', .24, Q); B('#1d1a1a', .1, [.3, .42, .36, .5, .42, .56]);
        B('#e9e4e0', .15, [1, .06, .6, .3, .82, .52, .4, .7, .62, 1.02]); B('#8f4a3a', .05, [1, .06, .6, .3, .82, .52, .4, .7, .62, 1.02]);
        for (const [x, y, q] of [[.66, .26, .13], [.8, .52, .1], [.56, .74, .17]]) for (const [f, c] of [[1, '#efeae6'], [.8, '#2a2230'], [.62, '#efeae6'], [.44, '#a2502f'], [.24, '#efeae6']]) { g.fillStyle = c; g.beginPath(); g.arc(W * x, H * y, W * q * f, 0, 7); g.fill(); }
      }
    },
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
