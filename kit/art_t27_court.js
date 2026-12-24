// Tile 27_21, Zadoc Street court houses: brick pattern and small boards redrawn by hand (no photo pixels).
(function (L) {
  'use strict';
  const { ART, txt } = L.kitParts, SER = 'Georgia, "Times New Roman", serif', SAN = 'Arial, Helvetica, sans-serif';
  const relief = (g, t, x, y, h, w) => { txt(g, t, x + h * .05, y + h * .06, h, '#8d6a55', SER, { w, style: '700' }); txt(g, t, x, y, h, '#e4cfa6', SER, { w, style: '700' }); };
  Object.assign(ART, {
    t27c_hit(g, W, H, r) { const bw = 21, bh = 8, k = 110 / 100; for (let y = 4, j = 0; y < H; y += bh * 2 * k * 1.12, j++) for (let x = (j * 71) % 88 - 40; x < W;) { g.fillStyle = r() < .8 ? '#26262b' : '#4c4a50'; g.globalAlpha = r() < .16 ? 0 : 1; g.fillRect(x, y + (r() < .5 ? 0 : bh * k), bw * k, bh * k); x += bw * k * (1.7 + 2.6 * r()); } g.globalAlpha = 1; },
    t27c_name(g, W, H) { relief(g, 'COURT HOUSE', W * .5, H * .7, H * .42, W * .92); relief(g, 'VR', W * .5, H * .24, H * .34, W * .14); g.fillStyle = '#e4cfa6'; for (const x of [.36, .64]) { g.beginPath(); g.arc(W * x, H * .26, H * .06, 0, 7); g.fill(); } },
    t27c_ch(g, W, H) { txt(g, 'COURT HOUSE', W * .5, H * .5, H * .8, '#e9e4e2', SAN, { w: W * .98, style: '700' }); },
    t27c_c4(g, W, H) { txt(g, 'LISMORE COURTHOUSE', W * .5, H * .28, H * .42, '#b9b6b2', SAN, { w: W * .98, style: '700' }); txt(g, 'COURT 4', W * .78, H * .76, H * .42, '#b9b6b2', SAN, { w: W * .4, style: '700' }); },
    t27c_board(g, W, H, r) { g.fillStyle = '#3d4656'; g.fillRect(0, 0, W, H); g.fillStyle = '#b9b9b4'; g.fillRect(0, 0, W, H * .2); g.textAlign = 'left'; txt(g, 'Lismore', W * .3, H * .38, H * .16, '#d9dce0', SAN, { style: '700' }); txt(g, 'Courthouse', W * .37, H * .56, H * .16, '#d9dce0', SAN, { style: '700' }); g.fillStyle = '#a9adb5'; for (let x = W * .12; x < W * .5; x += W * .03) g.fillRect(x, H * .86, W * .02, H * .05); },
    t27c_fire(g, W, H, r) { g.fillStyle = '#f2ecec'; for (const [a, b] of [[.12, .3], [.62, .86]]) for (let i = 0; i < 2; i++) for (let x = W * a; x < W * b; x += W * .032) g.fillRect(x, H * (.1 + .08 * i), W * .022, H * .05); }
  });
})(window.L3);
