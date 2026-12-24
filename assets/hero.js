/* The dots in the hero follow the forward process of a diffusion model (DDPM):
     x_t = sqrt(ab_t) * x_0 + sqrt(1 - ab_t) * eps,   linear beta schedule, T = 1000
   x_0 is a point sampled from the word, eps is that dot's own fixed Gaussian noise. Running t from 1000
   down to 0 is what a perfect denoiser would do. */
(function () {
  "use strict";
  var T = 1000, ab = new Float64Array(T + 1);
  ab[0] = 1;
  for (var i = 1; i <= T; i++) ab[i] = ab[i - 1] * (1 - (1e-4 + (0.02 - 1e-4) * (i - 1) / (T - 1)));

  function rng(seed) { // mulberry32: the same noise on every visit
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  window.DenoiseField = function (canvas, onNoise) {
    var ctx = canvas.getContext("2d"), N = window.innerWidth < 640 ? 1500 : 2700;
    var eps = new Float32Array(N * 2), x0 = new Float32Array(N * 2), tilt = new Float32Array(N), reach = [2, 2];
    var sprite = document.createElement("canvas");
    var W = 0, H = 0, t = T, raf = 0, colors = null, word = "X", waiting = null; // waiting: a chosen word that is not in the dots yet
    var rand = rng(2240);
    for (var k = 0; k < N; k++) {
      var r = Math.sqrt(-2 * Math.log(1 - rand())), a = 2 * Math.PI * rand();
      eps[2 * k] = r * Math.cos(a); eps[2 * k + 1] = r * Math.sin(a); tilt[k] = rand();
    }

    // x_0: points spread evenly inside the word, scaled to unit variance like the data a diffusion model sees.
    // reach is how far the word extends from its centre, so that a long word still fits the canvas.
    function sample(text) {
      var c = document.createElement("canvas"), size = 260, g = c.getContext("2d", { willReadFrequently: true });
      var font = "800 " + size + "px " + getComputedStyle(document.body).fontFamily;
      g.font = font; c.width = Math.ceil(g.measureText(text).width) + 40; c.height = Math.ceil(size * 1.4);
      g.font = font; g.textBaseline = "middle"; g.fillText(text, 20, c.height / 2);
      var px = g.getImageData(0, 0, c.width, c.height).data, inside = [], x, y, to = new Float32Array(N * 2), far = [0.1, 0.1];
      for (y = 0; y < c.height; y += 2) for (x = 0; x < c.width; x += 2) if (px[(y * c.width + x) * 4 + 3] > 128) inside.push(x, y);
      var pick = rng(7), n = inside.length / 2, mx = 0, my = 0, v = 0, m;
      if (!n) return { x0: x0, reach: reach };
      for (k = 0; k < N; k++) { // stratified: walk the pixels in order so the letter fills without clumps
        m = Math.min(n - 1, Math.floor((k + pick()) / N * n));
        to[2 * k] = inside[2 * m] + pick() * 2; to[2 * k + 1] = inside[2 * m + 1] + pick() * 2;
        mx += to[2 * k]; my += to[2 * k + 1];
      }
      mx /= N; my /= N;
      for (k = 0; k < N; k++) { to[2 * k] -= mx; to[2 * k + 1] -= my; v += to[2 * k] * to[2 * k] + to[2 * k + 1] * to[2 * k + 1]; }
      v = Math.sqrt(v / (2 * N));
      for (k = 0; k < 2 * N; k++) { to[k] /= v; far[k % 2] = Math.max(far[k % 2], Math.abs(to[k])); }
      return { x0: to, reach: far };
    }
    function use(w) { x0 = w.x0; reach = w.reach; waiting = null; }

    function rgb(name) {
      var s = getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace("#", "");
      if (s.length === 3) s = s.replace(/./g, "$&$&");
      return [0, 2, 4].map(function (o) { return parseInt(s.slice(o, o + 2), 16) || 0; });
    }
    function readColors() { colors = { signal: rgb("--signal"), noise: rgb("--noise") }; }

    function draw() {
      if (!W) return;
      var s = Math.sqrt(ab[Math.round(t)]), n = Math.sqrt(1 - ab[Math.round(t)]), mix = s * s, dpr = canvas.width / W;
      var unit = Math.min(W / 4.5, H / 3.6, 0.485 * W / reach[0], 0.485 * H / reach[1]), dot = W < 460 ? 2.4 : 3.1;
      // one round dot, coloured between noise and signal, stamped N times
      var g = sprite.getContext("2d"), px = Math.ceil(dot * dpr);
      sprite.width = sprite.height = px;
      g.fillStyle = "rgb(" + colors.signal.map(function (v, j) { return Math.round(v * mix + colors.noise[j] * (1 - mix)); }).join(",") + ")";
      g.beginPath(); g.arc(px / 2, px / 2, px / 2, 0, 2 * Math.PI); g.fill();
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < N; j++) {
        ctx.globalAlpha = 0.5 + 0.5 * tilt[j];
        ctx.drawImage(sprite, W / 2 + unit * (s * x0[2 * j] + n * eps[2 * j]) - dot / 2, H / 2 + unit * (s * x0[2 * j + 1] + n * eps[2 * j + 1]) - dot / 2, dot, dot);
      }
      ctx.globalAlpha = 1;
    }
    function set(v) { t = Math.max(0, Math.min(T, v)); if (onNoise) onNoise(Math.round(t)); draw(); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function run(from, to, ms, ease, done, each) {
      stop(); var start = performance.now();
      (function step(now) {
        var p = Math.min(1, Math.max(0, (now - start) / ms));
        if (each) each(p);
        set(from + (to - from) * ease(p));
        if (p < 1) raf = requestAnimationFrame(step); else { raf = 0; if (done) done(); }
      })(start);
    }
    function out(p) { return 1 - Math.pow(1 - p, 2.4); }
    function still() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }

    function resize() {
      var b = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      if (!b.width) return;
      W = b.width; H = b.height; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0); draw();
    }
    readColors(); use(sample(word));
    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas); else window.addEventListener("resize", resize);
    resize();

    return {
      start: function (animate) { if (animate && !still()) run(T, 0, 2800, out); else set(0); },
      noise: function (v) { stop(); if (waiting) use(waiting); set(v); },
      recolor: function () { readColors(); draw(); },
      refont: function () { use(sample(word)); draw(); }, // the web font can arrive after the first draw
      word: function (text) {
        if (text === word) return;
        word = text;
        var next = sample(text), from = reach;
        if (still()) { use(next); set(0); return; }
        waiting = next;
        // add noise until the old word is gone (easing into the new word's scale), swap x_0, denoise into it
        run(t, 760, 520, function (p) { return p * p; }, function () { use(next); run(760, 0, 1700, out); }, function (p) {
          reach = [from[0] + (next.reach[0] - from[0]) * p, from[1] + (next.reach[1] - from[1]) * p];
        });
      }
    };
  };
})();
