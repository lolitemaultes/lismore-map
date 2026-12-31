// dark scrawl on the low brick wall of 226, Keen Street: followed on the squared photo rt91fW, place crossed with -NCHS4
(function (L) {
  'use strict'; const { ART } = L.kitParts;
  ART.t25_26_gr_lowwall = (g, W, H) => { g.clearRect(0, 0, W, H); g.save(); g.scale(W / 640, H / 180); g.translate(-320, -188); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#38241f';
    for (const [o, w, d] of [[0.85, 7, 'M340 345L345 295Q360 275 385 275M435 255L470 258Q505 285 510 340M522 235Q555 280 560 358M570 252L600 256Q622 300 615 353M650 282Q672 300 670 325M660 262L705 265Q725 300 722 340M762 288L780 332M785 283L815 283Q840 310 832 348M868 262L910 262Q945 290 942 348'], [0.6, 6, 'M375 270L372 225M388 305L397 322M470 258L490 232M600 256L615 235M705 265L720 240L720 205M778 205Q770 250 800 280L825 280L828 230L815 197M920 197L918 245L908 262M870 205L875 235']]) { g.globalAlpha = o; g.lineWidth = w; g.stroke(new Path2D(d)); }
    g.restore(); };
})(window.L3);

