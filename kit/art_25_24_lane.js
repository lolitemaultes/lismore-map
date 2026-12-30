// Painted wall of tile 25_24 behind 183 Keen Street, curves laid by hand over the squared up photos (N1Me, OYOI, Sbb3, 40 to 49 m): outlines only, no photo points, no shadow lines.
(function (L) {
  'use strict';
  const { ART } = L.kitParts;
  const kit = g => {
    const pts = s => s.trim().split(/\s+/).map(p => p.split(',').map(Number));
    const curve = (P, closed) => { const n = P.length; g.beginPath(); g.moveTo(P[0][0], P[0][1]); const at = i => closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } if (closed) g.closePath(); };
    const S = (c, w, ...q) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; for (const s of q) { curve(pts(s)); g.stroke(); } };
    const F = (c, ...q) => { g.fillStyle = c; for (const s of q) { curve(pts(s), 1); g.fill(); } };
    const T = (c, ...q) => { g.fillStyle = c; for (const s of q) { g.beginPath(); pts(s).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); } };
    const Z = (c, w, s) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'miter'; g.beginPath(); pts(s).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
    const E = (c, x, y, a, b, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
    // hand print: palm, four fingers, thumb
    const hand = (c, x, y, s = 1, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); E(c, 0, 4, 7, 7.5); g.strokeStyle = c; g.lineCap = 'round'; g.lineWidth = 3.1; for (const [a, b, d, e] of [[-5, -1, -8, -10], [-2, -3, -3, -14], [2, -3, 2.5, -14], [5, -1, 8, -10], [5, 7, 13, 1]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.stroke(); } g.restore(); };
    // boomerang: painted outline, dark inside
    const boom = (c, s, w = 27, i = 9) => { S(c, w, s); S('#3f3f45', i, s); };
    return { S, F, T, Z, E, hand, boom };
  };
  // squared frame: u = X / 122.2 - 3, v = 3.9 - y / 122.2; wall piece u .2 to 10.25, v 0 to 2.88. What the parked cars hide stays plain blue
})(window.L3);
