/* 26_22, row 311 (logo director, 25 Dec): hanging board of Lismore Osteopathy, both faces, after GbhF and 7lXl with the logo of the practice's own page; the tiny line under the name is not readable and stays a faint line */
"use strict";
(function (L3) {
  const ART = L3.kitParts.ART;
  // s.left = 1: the face towards the east (nBTT, pr63): arrow at the left, pointing up and left, name a little further left
  ART.t26_22_osteo = (g, W, H, r, s) => { const L = !!(s && s.left), k = L ? -24 : 0; g.fillStyle = '#2d282a'; g.fillRect(0, 0, W, H); g.save(); g.scale(W / 1404, H / 291);
    g.save(); g.translate(388 + k, -6); ART.lismoreosteo_mark && ART.lismoreosteo_mark(g, 687, 292); g.restore();
    g.fillStyle = 'rgba(150,146,62,.55)'; g.fillRect(400 + k, 274, 262, 4); g.fillRect(900 + k, 276, 160, 4);
    if (L) { g.translate(1404, 0); g.scale(-1, 1); }
    g.fillStyle = '#d6d03a'; g.beginPath(); [[1222, 60], [1367, 58], [1299, 190], [1268, 158], [1167, 219], [1133, 166], [1240, 92]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill();
    g.strokeStyle = '#a09a35'; g.lineWidth = 5; g.beginPath(); g.moveTo(1180, 238); g.lineTo(1284, 180); g.stroke(); g.restore(); };
})(window.L3);
