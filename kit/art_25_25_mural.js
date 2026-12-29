// Painted walls of tile 25_25, curves laid by hand over the squared up photos (s6KF, Xa9L, WVuA): outlines only, no photo points, no shadow lines. Loads after art_25_25.js and replaces its stand-ins.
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
  const WH = '#dfe5ee', OR = '#dca06c', DK = '#3f3f45';
  // sprayed letters on the dark patch at the west corner (WVuA, O5WG); squared frame u 30.1 + x / 302.7, v 2.6 - y / 302.7, wall piece u 30.47 to 31.77, v .95 to 2.42
  // white wall beside 181 with painted clouds, dinosaurs in thin outline, green slope and stone letters (8JIJ, In1r); squared frame .009455 m a point, wall piece u 2 to 6.9, v .4 to 3.1
  // PRIVATE PROPERTY board with the black spray over it (N1Me, OYOI); letters under the spray only half visible in both photos
  ART.t25_25_lotboard = (g, W, H) => { g.fillStyle = '#c3cbdc'; g.fillRect(0, 0, W, H); g.save(); g.scale(W / 472, H / 284); g.translate(-46, -4); const { S } = kit(g), K = '#23283a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 50px Arial'; g.fillStyle = 'rgba(40,46,66,.85)'; g.fillText('PRIVATE', 283, 60, 320); g.fillText('PROPERTY', 283, 116, 380); g.fillStyle = 'rgba(178,180,150,.55)'; g.fillRect(330, 34, 116, 66);
    S(K, 11, '86,108 108,142 90,160 122,168', '190,28 186,70 194,112', '132,172 176,218 226,264', '166,164 204,212 240,250', '100,250 142,236 192,238', '108,192 138,214', '126,92 170,128 214,92', '284,188 270,226 300,254 338,226 356,184 334,162 304,170 290,202', '252,212 282,266', '312,132 372,138 420,128', '404,112 440,120 490,96', '390,186 440,178 486,162', '402,172 406,226', '446,184 492,172 494,206 464,220 444,204', '240,94 268,150 252,184'); g.restore(); };
  // white and lilac lettering on the brick return behind 183 (N1Me, D3ES); squared frame u -.1 + x / 212, v 2.7 - y / 212, wall piece u .1 to 3.08, v .4 to 2.5
  // remains of overpainted scrawl on the long return towards the lot (U1JP, vNLr): pale and green patches; the car hides what lies lower
  // five painted brand plaques one above the other on the white wall (8JIJ, In1r): blank, VICTA, a diamond plate too pale to read, ECHO, Makita, Masport; squared frame 318.2 points a metre, wall piece u .1 to 1.95, v .12 to 3.22
  ART.t25_25_painted = (g, W, H) => { g.save(); g.scale(W / 588.7, H / 986.7); g.translate(-31.8, -57); const { S, F, T } = kit(g), LN = '#8f979c', CR = '#ecd3b4', word = (t, x, y, h, w, c, o, sk = 0, st = 'bold') => { g.save(); g.translate(x, y); g.transform(1, 0, sk, 1, 0, 0); g.font = `${st} ${h}px Arial`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const k = w / g.measureText(t).width; g.scale(k, 1); if (o) { g.strokeStyle = o; g.lineWidth = 7; g.lineJoin = 'round'; g.strokeText(t, 0, 0); } g.fillStyle = c; g.fillText(t, 0, 0); g.restore(); }, plate = (q, c, w = 5) => { g.beginPath(); q.split(' ').forEach((p, i) => { const a = p.split(','); i ? g.lineTo(+a[0], +a[1]) : g.moveTo(+a[0], +a[1]); }); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = LN; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); };
    g.fillStyle = '#eef0f0'; g.fillRect(31, 57, 590, 988);
    plate('70,110 90,84 150,66 560,66 584,80 584,190 600,216 78,216 70,190', '#f4f2ec'); T('#cdb79c', '540,84 582,84 582,200 548,192 540,150');
    plate('78,220 600,220 612,250 612,396 586,420 580,462 446,464 346,402 190,470 96,470 90,424 66,398 66,250', CR); T('#e3b98f', '72,340 130,346 150,392 330,396 210,440 100,452 92,420 72,398'); g.strokeStyle = LN; g.lineWidth = 4; g.strokeRect(236, 252, 306, 128); word('V', 116, 392, 172, 126, '#f6f7f7', LN); word('ICTA', 252, 368, 118, 280, '#f6f7f7', LN);
    plate('100,478 190,476 346,406 446,470 570,474 600,500 600,560 576,578 480,582 346,648 206,584 90,580 68,552 70,504', '#f3f4f4'); T('#6c7577', '232,578 424,578 346,628'); S('rgba(150,150,170,.6)', 3, '120,530 180,524 240,532', '270,522 340,518 400,524', '430,528 500,522 556,530');
    plate('80,586 206,590 346,654 480,588 580,586 600,610 598,736 572,764 86,770 66,744 66,612', CR); word('ECHO', 200, 744, 104, 300, '#6d6e67', '', -.22, 'bold');
    plate('128,790 546,784 590,820 590,900 110,900 110,812', '#f1f0ee', 4); word('makita', 140, 866, 82, 400, '#e6d6d2', '#c4b3b2', -.12, 'bold');
    plate('110,906 590,906 590,1010 576,1024 90,1024 90,940', '#f1f0ee', 4); g.restore(); ART.brandmark(g, 'masport', W * .2, H * .862, W * .68, 0, { c: '#5a7096' }); };
})(window.L3);
