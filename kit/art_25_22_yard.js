// Spray paintings in the yard behind 18 and 12 Molesworth Street: colour fields and shapes laid by hand over GwdU (the only camera that sees them, 44 m and 55 m); no lettering can be read from there, so none is drawn.
(function (L) {
  'use strict';
  const { ART } = L.kitParts;
  const F = (g, c, p) => { const q = p.split(' ').map(v => v.split(',').map(Number)), n = q.length; g.fillStyle = c; g.beginPath(); for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2; i ? g.quadraticCurveTo(a[0], a[1], x, y) : g.moveTo(x, y); } const a = q[0], b = q[1]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); g.closePath(); g.fill(); };
  // low wing of 18: 15.6 x 4.4 m, 100 points a metre, left = the end by the lane wall
  // brown brick wall behind 12: 6.7 x 4.1 m dark blue, pale blue rounded shapes in its lower half
})(window.L3);
