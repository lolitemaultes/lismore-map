// signs of the car showroom, tile 27_25: drawn from their shapes in the photographs
(function (L) {
  'use strict';
  const { ART } = L.kitParts, S = 'Arial,Helvetica,sans-serif';
  const tx = (g, t, x, y, px, c, w, st, f) => { g.save(); g.font = `${st || 'bold'} ${px}px ${f || S}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const m = g.measureText(t).width; g.translate(x, y); if (w) g.scale(w / m, 1); g.fillStyle = c; g.fillText(t, 0, 0); g.restore(); };
  const rect = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const gear = (g, x, y, r, c) => { g.save(); g.translate(x, y); g.strokeStyle = c; g.lineWidth = r * .1; g.beginPath(); for (let i = 0; i <= 96; i++) { const a = Math.PI * 2 * i / 96, k = i % 8 < 4 ? 1 : .82; g[i ? 'lineTo' : 'moveTo'](r * k * Math.cos(a), r * k * Math.sin(a)); } g.stroke(); g.lineWidth = r * .08; g.beginPath(); g.arc(0, 0, r * .55, 0, 7); g.stroke(); g.restore(); };
  const tgr = (g, x, y, w, h) => { rect(g, '#1d2024', x, y, w, h); gear(g, x + w / 2, y + h / 2, h * .42, '#c9cccd'); rect(g, '#1d2024', x + w * .05, y + h * .39, w * .9, h * .22); tx(g, 'TGR AUTOMOTIVE', x + w / 2, y + h * .5, h * .22, '#d8413a', w * .9, '900'); };
  const apex = (g, x, y, w, h) => { rect(g, '#e2582c', x, y, w, h); tx(g, 'APEX', x + w * .5, y + h * .36, h * .5, '#1d1a1a', w * .55, 'italic 900', '"Trebuchet MS",' + S); rect(g, '#1d1a1a', x + w * .05, y + h * .66, w * .9, h * .24); tx(g, 'AUTOMOTIVE DETAILING', x + w / 2, y + h * .785, h * .19, '#f2ece4', w * .86, '800'); };
  const glass = (g, W, H, f) => { g.clearRect(0, 0, W, H); f(); };
  Object.assign(ART, {
    t27_25_tgr(g, W, H) { tgr(g, 0, 0, W, H); },
    t27_25_apex(g, W, H) { apex(g, 0, 0, W, H); },
    t27_25_tgrapex(g, W, H) { tgr(g, 0, 0, W, H * .49); rect(g, '#e6e3dc', 0, H * .49, W, H * .07); for (let i = 0; i < 3; i++) { tx(g, '»', W * (.06 + i * .05), H * .52, H * .07, '#d8413a'); tx(g, '»', W * (.82 + i * .05), H * .52, H * .07, '#d8413a'); } apex(g, 0, H * .56, W, H * .44); },
    t27_25_flagshowa(g, W, H) { glass(g, W, H, () => { const q = g.createLinearGradient(0, 0, W * .25, H); q.addColorStop(0, '#3d4f9a'); q.addColorStop(.5, '#8f8fc4'); q.addColorStop(1, '#b23a5c'); g.fillStyle = q; g.fillRect(0, H * .04, W * .25, H * .9); g.strokeStyle = 'rgba(230,235,245,.7)'; g.lineWidth = W * .015; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(W * .03, H * (.7 - i * .08)); g.lineTo(W * .23, H * (.2 + i * .1)); g.stroke(); } gear(g, W * .47, H * .85, W * .12, '#c9cccd'); tx(g, 'TGR AUTOMOTIVE', W * .47, H * .85, W * .055, '#d8413a', W * .4, '900'); }); },
    t27_25_flagshowb(g, W, H) { glass(g, W, H, () => { rect(g, '#d9dbd9', W * .08, H * .24, W * .09, H * .14); rect(g, '#7f8890', W * .1, H * .27, W * .05, H * .03); tx(g, 'Entry Via', W * .76, H * .2, H * .05, '#e4e6e6', W * .17); tx(g, 'Ewing Street', W * .76, H * .26, H * .05, '#e4e6e6', W * .2); tx(g, '➔', W * .76, H * .33, H * .07, '#e4e6e6', W * .2); tx(g, '108', W * .77, H * .42, H * .1, '#e4e6e6', W * .1); }); },
    t27_25_flagshowc(g, W, H) { glass(g, W, H, () => { rect(g, '#5c7f9c', W * .35, H * .62, W * .11, H * .38); tx(g, '≡', W * .405, H * .78, H * .2, '#c9d6df', W * .07); rect(g, '#a08250', W * .555, H * .62, W * .11, H * .38); tx(g, '≡', W * .61, H * .78, H * .2, '#4b3a22', W * .07); }); }
  });
})(window.L3);
