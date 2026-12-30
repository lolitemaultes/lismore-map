// Lamas + Brown Optometrists (four places) and the hanging board of The Spotted Pig, 26_22 (logo director, 30 Dec): thin round capitals drawn as strokes, measured in 6v4p (4 m), HChA, 7g_U and pU5P_; no photo picture points
(function (L) {
  'use strict'; const { ART } = L.kitParts;
  const o = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
  const st = (g, c, w, d) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'butt'; g.lineJoin = 'miter'; g.miterLimit = 1.6; g.stroke(new Path2D(d)); };
  const LAMAS = 'M43 56V157H80' + o(133, 127, 30, 33) + 'M163 92V163M208 163V92M208 118C208 88 246 88 246 118V163M246 118C246 88 285 88 285 118V163' + o(353, 127, 30, 33) + 'M383 92V163M455 105c-7-14-30-12-30 4 0 19 31 10 31 31 0 19-28 21-36 3', PLUS = 'M523 121H577M550 93V149',
    BROWN = 'M643 157V61H665c28 0 28 44 0 44H643M665 105c38 0 38 52 0 52H643M736 163V92M736 118c0-17 8-23 23-22' + o(819, 127, 32, 33) + 'M880 91L906 156L927 95L948 156L974 91M1011 163V91M1011 118c0-30 48-30 48 2V163';
  const WORD = o(62, 100, 45, 46) + 'M151 146V57H178c27 0 27 49 0 49H151M231 56H276M254 56V146' + o(349, 100, 45, 46) + 'M436 146V54L479 140L522 54V146M610 56H567V141H610M567 98H610M646 54H690M668 54V143M727 143V55H752c27 0 27 45 0 45H727M753 100L781 143M825 50V143M917 65c-6-20-44-19-44 6 0 26 46 16 46 45 0 30-44 32-50 5M949 53H995M972 53V142M1074 63c-6-20-44-19-44 6 0 26 46 16 46 45 0 30-44 32-50 5';
  // the word cut in three lines, dark on white; box 0..590 x 0..700, letters from 23 to 562 and 35 to 675
  const block = (g, c) => { st(g, c, 24, o(165, 175, 129, 129) + 'M388 312V58H470c103 0 103 127 0 127H388'); st(g, c, 17, 'M28 361H118M72 361V517' + o(240, 432, 83, 83) + 'M388 517V354L469 503L550 354V517'); st(g, c, 13, 'M98 576H47V666H98M47 620H94M112 576H168M140 576V672M206 672V576H235c37 0 37 49 0 49H206M236 625L269 672M308 570V672M396 592c-6-27-48-25-48 3 0 29 52 16 52 47 0 34-50 34-57 4M418 576H472M445 576V672M550 592c-6-27-48-25-48 3 0 29 52 16 52 47 0 34-50 34-57 4'); };
  const at = (g, x, y, sx, sy, f) => { g.save(); g.translate(x, y); g.scale(sx, sy); f(); g.restore(); }, box = (g, W, H, w, h) => { g.clearRect(0, 0, W, H); g.save(); g.scale(W / w, H / h); };
  const name = (g, c, w) => st(g, c, w || 11, LAMAS + PLUS + BROWN);
  // awning board: r 1.10,4.60,3.85,4.62
  ART.t26_22_optofas = (g, W, H) => { box(g, W, H, 700, 154); at(g, 161 - 38 * .367, 10 - 56 * .4, .367, .4, () => name(g, '#f4fafc', 13)); at(g, 12 - 12 * .628, 77 - 50 * .67, .628, .67, () => st(g, '#f4fafc', 11, WORD)); g.restore(); };
  // white plate with the blue head, whole: on the wall and small at the left end of the awning board
  ART.t26_22_optoplate = (g, W, H) => { box(g, W, H, 202, 328); g.fillStyle = '#f0f1ef'; g.fillRect(0, 0, 202, 328); g.fillStyle = '#93cfec'; g.fillRect(4, 5, 193, 87); at(g, 47 - 38 * .256, 13 - 56 * .256, .256, .256, () => st(g, '#f4fafc', 13, LAMAS)); at(g, 101 - 550 * .2, 49 - 121 * .2, .2, .2, () => st(g, '#f4fafc', 12, PLUS)); at(g, 46 - 638 * .256, 57 - 56 * .256, .256, .256, () => st(g, '#f4fafc', 13, BROWN)); at(g, 17 - 23 / 3.155, 105 - 35 / 3.04, 1 / 3.155, 1 / 3.04, () => block(g, '#262a3e')); g.restore(); };
  // boards at the back, letters only (the white square comes with it): upper r .187,4.387,3.15,4.10, lower r .12,4.55,2.45,3.10
  ART.t26_22_optorear1 = (g, W, H) => { box(g, W, H, 630, 142.5); g.fillStyle = '#e9ebea'; g.fillRect(40, 0, 114, 140.5); at(g, 46 - 23 * .191, 9 - 35 * .191, .191, .191, () => block(g, '#1f2433')); at(g, 182, 22.5, .3886, .39, () => name(g, '#eceeee')); g.restore(); };
  ART.t26_22_optorear2 = (g, W, H) => { box(g, W, H, 1100, 161); st(g, '#eceeee', 10, WORD); g.restore(); };
  // hanging board of The Spotted Pig, whole: r .08,1.69,2.72,3.24
  ART.t26_22_pigboard = (g, W, H) => { box(g, W, H, 482, 158); g.fillStyle = '#dedad0'; g.fillRect(0, 0, 482, 158);
    const a = x => o(x, 71.5, 8, 8) + `M${x + 8} 62V81`, e = x => `M${x - 8} 71H${x + 8}a8 8 0 1 0 -3 6.500`, y = x => `M${x} 62L${x + 8} 79M${x + 16} 62L${x + 4} 90`;
    st(g, '#26262a', 3, 'M205 56H226M215.500 56V81' + a(236) + 'M253 53V81M265 62L254 72L267 81' + e(278) + a(301) + 'M314 62L320 79L326 64L332 79L338 62' + a(352) + y(364) + 'M390 71H401M416 81V56H421c17 0 17 24 0 24H416' + e(446) + 'M459 53V81M467 62V81M467 54V57');
    g.save(); g.translate(0, 39); st(g, '#26262a', 3, 'M264 59c-3-6-14-5-14 1 0 8 15 5 15 14 0 9-14 8-16 1M273 81V62M273 69c0-8 10-8 10 0V81M283 69c0-8 10-8 10 0V81' + a(307) + 'M322 53V81M329 53V81' + o(343, 71.5, 8, 8) + 'M351 62V82c0 9-14 9-16 3' + o(364, 71.5, 8, 8) + o(384, 71.5, 8, 8) + o(404, 71.5, 8, 8) + 'M412 53V81M428 66c-3-5-9-4-9 0 0 5 10 3 10 9 0 6-9 6-11 1'); g.restore();
    g.save(); g.translate(26, 11); g.beginPath(); g.rect(0, 0, 150, 134); g.clip(); const c = document.createElement('canvas'); c.width = Math.round(W * 150 / 482 * 2); c.height = Math.round(H * 134 / 158 * 2); ART.t26_22_pigmark(c.getContext('2d'), c.width, c.height); g.drawImage(c, 0, 0, 150, 134); g.restore(); g.restore(); };
})(window.L3);
