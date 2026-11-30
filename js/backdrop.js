/* Port of theme.rs backdrop(): a 4-corner diagonal gradient (bg_a -> bg_b) under three domain-warped
   sine glows (accent / glow2 / glow3). Computed on a small grid and smoothly upscaled by the browser,
   which matches the app's coarse vertex mesh. 48 s seamless loop, same as the app. */
(function () {
  var cv = document.getElementById('bg');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var img = ctx.createImageData(W, H), d = img.data;
  var A = [50, 55, 66], B = [21, 23, 28];
  var G1 = [37, 99, 235], G2 = [30, 70, 180], G3 = [96, 125, 190];
  var LOOP = 48, TAU = Math.PI * 2, asp = 1;
  function sizeAsp() { asp = Math.max(0.2, window.innerWidth / Math.max(1, window.innerHeight)); }
  function band(f) { return 0.5 + 0.5 * Math.sin(f); }
  function draw(ph) {
    for (var j = 0; j < H; j++) {
      var v = j / (H - 1), y = v;
      for (var i = 0; i < W; i++) {
        var u = i / (W - 1), x = u * asp;
        var wx = x + 0.30 * Math.sin(2.1 * y + 0.9 + ph) + 0.12 * Math.sin(5.3 * y + 1.7 * x - ph);
        var wy = y + 0.26 * Math.sin(1.9 * x + 0.4 - ph) + 0.10 * Math.sin(4.6 * x - 1.3 * y + ph);
        var w1 = Math.pow(band(3.1 * wx + 2.2 * wy + 0.5 + ph), 3) * 0.26;
        var w2 = Math.pow(band(2.6 * wy - 2.0 * wx + 2.4 - ph), 3) * 0.20;
        var w3 = Math.pow(band(3.9 * (wx + wy) + 4.0 + ph), 4) * 0.08;
        var t = (u + v <= 1) ? 0.45 * u + 0.8 * v : 0.45 * (1 - v) + 0.8 * (1 - u) + (u + v - 1);
        var a = Math.min(w1 + w2 + w3, 0.9), k = 4 * (j * W + i);
        for (var c = 0; c < 3; c++) {
          var base = A[c] + (B[c] - A[c]) * t;
          d[k + c] = Math.min(255, G1[c] * w1 + G2[c] * w2 + G3[c] * w3 + base * (1 - a));
        }
        d[k + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  sizeAsp(); draw(0);
  window.addEventListener('resize', function () { sizeAsp(); if (reduce) draw(0); });
  if (reduce) return;
  var last = 0;
  function tick(ms) {
    if (ms - last > 50 && !document.hidden) { last = ms; draw(((ms / 1000) % LOOP) / LOOP * TAU); }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
