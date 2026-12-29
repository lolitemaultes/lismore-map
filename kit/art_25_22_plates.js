// Two kerb plates of Molesworth Street that art_signs.js does not have in this layout, made of its letters, symbol and arrows.
(function (L) {
  'use strict';
  const { ART } = L.kitParts;
  const back = (g, W, H, y) => { g.clearRect(0, 0, W, H); g.fillStyle = '#f1f2f0'; g.beginPath(); g.roundRect(0, 0, W, H, W * .09); g.fill(); g.fillStyle = '#59615e'; for (const q of [.036, .957]) { g.beginPath(); g.arc(W * .5, H * q, W * .026, 0, 7); g.fill(); } };
  const arrow = (g, W, H, k, y, c) => { const a = .22 * W, b = .78 * W, t = .011 * H, q = k === 'l' ? -1 : 1, e = q > 0 ? b : a; g.fillStyle = c; g.fillRect(q > 0 ? a : a + .1 * W, y * H - t, b - a - .1 * W, 2 * t); g.beginPath(); g.moveTo(e, y * H); g.lineTo(e - q * .15 * W, (y - .03) * H); g.lineTo(e - q * .11 * W, y * H); g.lineTo(e - q * .15 * W, (y + .03) * H); g.fill(); };
  // P + wheelchair with the large blue square, measured on 6rZd (no ONLY) and pQ5T (s.only)
  ART.t25_22_dis = (g, W, H, r, s) => { s = s || {}; back(g, W, H); ART.roadtext(g, 'P', W * .36, W * .66, H * .08, H * .285, '#1d5b43'); g.fillStyle = '#1f56b4'; g.beginPath(); g.roundRect(W * .165, H * .345, W * .67, W * .67, W * .05); g.fill(); ART.wheelchair(g, W * .2, H * .36, W * .6, '#f4f4f2'); if (s.only) ART.roadtext(g, 'ONLY', W * .22, W * .76, H * .72, H * .79, '#1f56b4'); arrow(g, W, H, s.ar, .9, '#1d5b43'); };
  // TAXI ZONE over 1/2P with small hours, one plate (L1gF from 5 m); the grey row under the red field is not readable and is left out
  ART.t25_22_taxip = (g, W, H) => { const R = '#c0252f', G = '#1d5b43', w = '#f6f3f1', T = (t, a, b, u, v, c) => ART.roadtext(g, t, W * a, W * b, H * u, H * v, c); back(g, W, H); g.fillStyle = R; g.fillRect(W * .07, H * .065, W * .86, H * .32); T('TAXI', .22, .78, .1, .205, w); T('ZONE', .22, .78, .24, .35, w);
    T('1', .22, .29, .47, .53, G); T('2', .41, .57, .535, .605, G); T('P', .61, .92, .475, .59, G); g.strokeStyle = G; g.lineWidth = W * .016; g.beginPath(); g.moveTo(W * .25, H * .59); g.lineTo(W * .42, H * .5); g.stroke();
    [['6', '', 'MON-FRI'], ['12', '30', 'SAT']].forEach((q, i) => { const y = .65 + i * .12; T('8', .14, .29, y, y + .07, G); T('30', .31, .41, y, y + .03, G); T('AM', .31, .41, y + .04, y + .07, G); g.fillStyle = G; g.fillRect(W * .47, H * (y + .034), W * .06, H * .009); T(q[0], q[0].length > 1 ? .56 : .62, .79, y, y + .07, G); if (q[1]) T(q[1], .82, .92, y, y + .03, G); T('PM', .82, .92, y + .04, y + .07, G); T(q[2], i ? .42 : .3, i ? .58 : .7, y + .082, y + .102, G); });
    arrow(g, W, H, 'r', .92, G); };
})(window.L3);
