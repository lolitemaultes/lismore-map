// Larkin Lane murals of tile 25_22, original drawings in the manner of the painted wall; no photo pixels.
(function (L) {
  'use strict';
  const { ART } = L.kitParts, N = (n, f) => { ART['t25_22_' + n] = f; };
  const path = (g, W, H, P, close) => { g.beginPath(); P.forEach((p, i) => { const n = P[(i + 1) % P.length], mx = (p[0] + n[0]) / 2 * W, my = (p[1] + n[1]) / 2 * H; if (!i) g.moveTo(close ? mx : p[0] * W, close ? my : p[1] * H); else if (close || i < P.length - 1) g.quadraticCurveTo(p[0] * W, p[1] * H, mx, my); else g.lineTo(p[0] * W, p[1] * H); }); if (close) { const n = P[1]; g.quadraticCurveTo(P[0][0] * W, P[0][1] * H, (P[0][0] + n[0]) / 2 * W, (P[0][1] + n[1]) / 2 * H); } };
  const joints = (g, W, H, h, c) => { g.fillStyle = c; const s = H / h * .086; for (let y = 0, k = 0; y < H; y += s, k++) { g.fillRect(0, y, W, s * .12); for (let x = (k % 2) * s * 1.4; x < W; x += s * 2.8) g.fillRect(x, y, s * .12, s); } };
  const blob = (g, W, H, x, y, rx, ry, c, o, lw, r) => { g.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * 6.283, k = 1 + .16 * Math.sin(a * 3 + r); const X = W * x + rx * H * k * Math.cos(a), Y = H * y + ry * H * k * Math.sin(a); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.closePath(); g.fillStyle = c; g.fill(); if (o) { g.strokeStyle = o; g.lineWidth = lw * H; g.stroke(); } };
})(window.L3);
