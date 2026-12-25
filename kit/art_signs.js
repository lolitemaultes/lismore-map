// Standard road and public signs (user rule R42), shared by all tiles. Made by tools/logo_make.py; sign numbers and sources: plan/logos/brands.csv.
(function (L) {
  'use strict';
  const { ART } = L.kitParts, D = {
/*DATA*/
    /*END*/
  }, C = {};
  // roadsign(g, name, x, y, w, h, o): x,y = left top; h = 0 keeps the true proportion. o.c = colours for the parts in order (a string: one for all; null: leave that part out), o.a = opacity
  ART.roadsign = (g, n, x, y, w, h, o) => { const d = D[n], q = o || {}, c = C[n] = C[n] || d.p.map(p => new Path2D(p[1])); h = h || w * d.b[1] / d.b[0]; g.save(); g.translate(x, y); g.scale(w / d.b[0], h / d.b[1]); d.p.forEach((p, i) => { const k = q.c === undefined ? p[0] : typeof q.c === 'string' ? q.c : q.c[i] === undefined ? p[0] : q.c[i], e = p[2] || {}; if (!k) return; g.globalAlpha = (q.a || 1) * (e.a || 1); if (e.w) { g.strokeStyle = k; g.lineWidth = e.w; g.stroke(c[i]); } else { g.fillStyle = k; g.fill(c[i], e.e ? 'evenodd' : 'nonzero'); } }); g.restore(); };
})(window.L3);
