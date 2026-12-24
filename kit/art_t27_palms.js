// Tile 27_21: hanging fronds of the street palms, drawn by hand as thin leaflets on arching stalks (no photo pixels).
(function (L) {
  'use strict';
  const { ART } = L.kitParts;
  // o.queen: long limp leaflets, some brown fronds; otherwise fresher green and shorter. The trunk stands in the middle, the crown sits at o.top of the height
  ART.t27_fronds = (g, W, H, r, s) => {
    const cx = W / 2, cy = H * (s.top || .3), P = s.gold ? ['#8a8232', '#a3923c', '#6f7230', '#5b6529', '#b8a04a'] : s.queen ? ['#8aa04a', '#a5b25a', '#6d8640', '#bdb964', '#5a7434'] : ['#5b7a35', '#6f8f40', '#48652b', '#87a04c'], dead = ['#7d5c36', '#694c2e', '#8c6a42'];
    g.lineCap = 'round';
    const frond = (sd, a, len, drop, col) => { // stalk: starts at angle a, bends over; leaflets hang from it
      let x = cx, y = cy, t = a; const n = s.queen ? 72 : 46, st = len / n, pts = []; for (let i = 0; i <= n; i++) { pts.push([x, y, t]); x += sd * Math.cos(t) * st; y -= Math.sin(t) * st; t -= drop * (.35 + 1.3 * i / n) / n; }
      for (let i = 4; i <= n; i++) { const f = i / n, [px, py, q] = pts[i], l = len * (s.queen ? .27 : .2) * Math.sin(Math.PI * Math.min(.96, .16 + .8 * f)) * (.8 + .4 * r()); for (const k of [-1, 1, 0]) { const hang = s.queen ? .78 : .5, bx = sd * Math.cos(q + k * 1.05) * (1 - hang * .8), by = -Math.sin(q + k * 1.05) * (1 - hang) + hang; g.strokeStyle = col[r() * col.length | 0]; g.globalAlpha = 1; g.lineWidth = Math.max(1.4, W * (s.queen ? .0024 : .0036)); g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + bx * l * .6, py + by * l * .35, px + bx * l * .85 + (r() - .5) * l * .16, py + by * l); g.stroke(); } }
      g.strokeStyle = '#8c8a50'; g.lineWidth = Math.max(2, W * .006); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
    const M = Math.min(W / 2, H * .8), A = s.queen ? [[.05, .75, 1.6, 1], [.45, .95, 2.0], [.85, 1, 2.35], [1.15, 1, 2.2], [1.36, 1, 1.8], [1.48, .92, 1.1]] : [[-.2, .85, 1.0], [.25, .95, 1.5], [.7, .97, 1.8], [1.15, .82, 1.6]];
    for (const [a, l, d, dd] of A) for (const sd of [-1, 1]) frond(sd, a + (r() - .5) * .25, M * l * (.88 + .12 * r()), d * (.9 + .25 * r()), dd && r() < .4 ? dead : P);
  };
})(window.L3);
