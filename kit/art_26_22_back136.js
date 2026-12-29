// Lane side of the back of 136: blue sky with violet clouds and an orange splash, read off cPNSr (39 m away: shapes and colours only)
(function (L) {
  'use strict'; const { ART } = L.kitParts;
  ART.t26_22_back136 = (g, W, H) => { const a = g.createLinearGradient(0, 0, 0, H); a.addColorStop(0, '#9a86c4'); a.addColorStop(.2, '#7f8fd0'); a.addColorStop(.3, '#3f7cc4'); a.addColorStop(.75, '#5b9ad2'); a.addColorStop(1, '#8fb0cf'); g.fillStyle = a; g.fillRect(0, 0, W, H);
    const P = (q, c) => { g.fillStyle = c; g.beginPath(); q.forEach(([x, y], i) => i ? g.lineTo(x * W, y * H) : g.moveTo(x * W, y * H)); g.closePath(); g.fill(); };
    P([[.2, .3], [.3, .27], [.42, .3], [.55, .26], [.66, .3], [.8, .28], [.84, .4], [.88, .55], [.86, .7], [.76, .78], [.72, .9], [.64, .8], [.55, .88], [.44, .79], [.34, .9], [.28, .78], [.12, .8], [.18, .66], [.14, .5]], '#2f5fa8');
    P([[.23, .34], [.33, .31], [.43, .34], [.55, .3], [.65, .34], [.77, .32], [.8, .42], [.83, .55], [.81, .67], [.73, .74], [.7, .83], [.63, .75], [.55, .82], [.45, .74], [.35, .84], [.3, .74], [.17, .76], [.22, .65], [.18, .5]], '#e79a35');
    P([[.36, .42], [.52, .38], [.66, .44], [.68, .58], [.56, .66], [.4, .62], [.33, .52]], '#efb24d'); };
})(window.L3);
