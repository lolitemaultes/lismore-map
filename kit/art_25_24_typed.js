// Real marks in place of names that stood there in plain letters (25_24): Family Support Network (A8iY GNVC), agent's card (DsEn).
(function (L) {
  'use strict';
  const { ART } = L.kitParts, BM = (...a) => ART.brandmark(...a), BP = (...a) => ART.brandpart(...a), bg = (g, c, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); };
  const T = (g, t, x0, x1, y, h, c, f) => { g.font = (f || '700') + ' 100px "Open Sans",Arial,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const q = g.measureText(t).width; g.save(); g.translate(x0, y); g.scale((x1 - x0) / q, h / 72); g.fillStyle = c; g.fillText(t, 0, 0); g.restore(); };
  const bars = (g, c, a) => { g.fillStyle = c; for (const [x, y, w, h] of a) g.fillRect(x, y, w, h); }, pl = (g, c, p) => { g.fillStyle = c; g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); g.closePath(); g.fill(); };
  const on = (n, w, h, f) => { ART[n] = (g, W, H, r, s) => { g.save(); g.scale(W / w, H / h); g.lineJoin = g.lineCap = 'round'; f(g, w, h, s || {}); g.restore(); }; };
  on('t25_24_fsnplate', 520, 680, g => { bg(g, '#dfe4ea', 520, 680); BP(g, 'fsn', [0, 0, 1, .6], 60, 124, 400, 84); BP(g, 'fsn', [0, .68, .535, 1], 60, 222, 390, 52); BP(g, 'fsn', [.553, .68, 1, 1], 106, 290, 306, 48); bars(g, '#8a93a0', [[222, 432, 88, 14]]); bars(g, '#4d5664', [[106, 536, 310, 20]]); bars(g, '#a0708a', [[106, 616, 310, 12]]); });
  on('t25_24_fsncard', 390, 280, g => { bg(g, '#e3e8ec', 390, 280); BP(g, 'fsn', [0, 0, .45, .6], 105, 32, 186, 50); [['F', 105, 156, '#3b8587'], ['S', 170, 226, '#b0374c'], ['N', 238, 292, '#3f8a70']].forEach(([t, a, b, c]) => T(g, t, a, b, 168, 72, c, '900')); bars(g, '#3f6f7c', [[72, 208, 180, 13]]); bars(g, '#a05a72', [[256, 208, 66, 13]]); });
  on('t25_24_pidcard', 860, 460, g => { bg(g, '#cbc9b6', 860, 460); ART.pidcock(g, 76, 6, 690); g.fillStyle = '#3b4356'; g.fillRect(0, 300, 860, 160); T(g, '6622 1001', 34, 830, 434, 108, '#e6e6e0', '800'); });
})(window.L3);
