/* 26_22 (logo director, 26 Dec): BLUEYS CAFE on the awning edge, wide squared letters followed in pr63 (checked against 6gAZ): 3.84 x .36 m, clear ground. Shapes only, no photo points. */
"use strict";
(function (L3) {
  const ART = L3.kitParts.ART;
  ART.t26_22_blueys = (g, W, H) => {
    // q = box x0 y0 x1 y1 with the radii of its corners (top left, top right, bottom right, bottom left)
    const q = (x, y, X, Y, a = 0, b = 0, c = 0, d = 0, rev = 0) => { const P = [[x + a, y], [X - b, y], [X, y, X, y + b], [X, Y - c], [X, Y, X - c, Y], [x + d, Y], [x, Y, x, Y - d], [x, y + a], [x, y, x + a, y]]; if (rev) { g.moveTo(x, y + a); g.lineTo(x, Y - d); g.quadraticCurveTo(x, Y, x + d, Y); g.lineTo(X - c, Y); g.quadraticCurveTo(X, Y, X, Y - c); g.lineTo(X, y + b); g.quadraticCurveTo(X, y, X - b, y); g.lineTo(x + a, y); g.quadraticCurveTo(x, y, x, y + a); } else P.forEach((p, i) => i ? p.length > 2 ? g.quadraticCurveTo(...p) : g.lineTo(...p) : g.moveTo(...p)); g.closePath(); };
    const p = a => { for (let i = 0; i < a.length; i += 2) g[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); g.closePath(); };
    g.clearRect(0, 0, W, H); g.save(); g.scale(W / 1387, H / 130); g.fillStyle = '#363c4f'; g.fillRect(1, 7, 776, 119);
    g.beginPath(); // CAFE
    q(893, 33, 1016, 47, 16, 16); q(893, 33, 920, 101, 16, 0, 0, 16); q(893, 87, 1017, 101, 0, 0, 16, 16); q(990, 33, 1016, 57, 0, 16); q(990, 77, 1017, 101, 0, 0, 16);
    p([1066, 33, 1110, 33, 1150, 101, 1119, 101, 1111, 88, 1065, 88, 1058, 101, 1028, 101]); p([1087, 49, 1071, 76, 1104, 76]);
    p([1166, 33, 1258, 33, 1258, 47, 1192, 47, 1192, 61, 1251, 61, 1251, 75, 1192, 75, 1192, 101, 1166, 101]); p([1264, 33, 1355, 33, 1355, 47, 1290, 47, 1290, 60, 1350, 60, 1350, 73, 1290, 73, 1290, 87, 1355, 87, 1355, 101, 1264, 101]); g.fill();
    g.fillStyle = '#eceee9'; g.beginPath(); // BLUEYS
    q(45, 28, 154, 101, 0, 18, 18, 0); q(73, 43, 127, 57, 0, 5, 5, 0, 1); q(73, 71, 128, 87, 0, 5, 5, 0, 1); p([168, 28, 196, 28, 196, 86, 250, 86, 250, 101, 168, 101]);
    g.moveTo(262, 28); g.lineTo(290, 28); g.lineTo(290, 78); g.quadraticCurveTo(290, 86, 298, 86); g.lineTo(336, 86); g.quadraticCurveTo(344, 86, 344, 78); g.lineTo(344, 28); g.lineTo(372, 28); g.lineTo(372, 82); g.quadraticCurveTo(372, 101, 353, 101); g.lineTo(281, 101); g.quadraticCurveTo(262, 101, 262, 82); g.closePath();
    p([386, 28, 488, 28, 488, 43, 414, 43, 414, 57, 483, 57, 483, 71, 414, 71, 414, 86, 490, 86, 490, 101, 386, 101]); p([486, 28, 518, 28, 545, 58, 573, 28, 605, 28, 559, 75, 559, 101, 531, 101, 531, 75]);
    q(607, 28, 721, 42, 16, 16); q(607, 28, 634, 72, 16, 0, 0, 14); q(695, 28, 721, 51, 0, 16); q(607, 58, 723, 72, 0, 14, 0, 14); q(696, 58, 723, 101, 0, 14, 16); q(606, 87, 723, 101, 0, 0, 16, 16); q(606, 78, 632, 101, 0, 0, 0, 16); g.fill(); g.restore(); };
})(window.L3);
