// Below the first screen: the cable's route down the wall, and the small demos in each scene.
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement, run = $('#run'), wire = $('#wire'), wall = $('#wall');
  var M = window.Manfath, MF = window.MF, t = MF.t, IMG = 'assets/landing/img/';

  // ---- the cable ---------------------------------------------------------
  // Rendered pieces on an 8 mm grid: [x0, x1, top, bottom] in millimetres around each piece's origin
  // (written by render/pack2.py). A millimetre is a whole number of eighths of a pixel, so every piece
  // lands on whole pixels and a run meets a corner, a box or the coil without a seam.
  var PIECES = /*PIECES*/{"dr": [-8, 32, 8, -48], "rd": [-8, 48, 8, -48], "dl": [-32, 24, 8, -48], "ld": [-32, 8, 8, -48], "boxl": [-40, 64, 32, -48], "boxr": [-40, 64, 32, -48], "boxd": [-40, 64, 32, -48], "grommet": [-24, 40, 24, -32], "grommetl": [-40, 32, 24, -32], "puck": [-40, 56, 40, -56], "coil": [-48, 96, 104, -88], "bar": [-112, 120, 104, 0]}/*END*/;
  var PHONE_MM = 166.1, R = 24;
  var pool = {}, used = {}, count = {}, mm = 3;
  function el(kind, tag) {
    var n = count[kind] = (count[kind] || 0) + 1, key = kind + n, e = pool[key];
    if (!e) {
      e = pool[key] = document.createElement(tag);
      e.className = 'w' + (tag === 'i' ? ' w' + kind : '');
      if (tag === 'img') { e.alt = ''; e.loading = 'lazy'; e.decoding = 'async'; e.src = IMG + 'w-' + kind + '.webp'; }
      wire.appendChild(e);
    }
    used[key] = 1;
    return e;
  }
  function place(e, x, y, w, h) {         // whole pixels, so neighbours share an edge exactly
    var l = Math.round(x), t = Math.round(y);
    e.style.cssText = 'left:' + l + 'px;top:' + t + 'px;width:' + (Math.round(x + w) - l) + 'px;height:' + (Math.round(y + h) - t) + 'px';
  }
  function piece(name, X, Y, node) {       // origin of the piece at X, Y
    var p = PIECES[name];
    place(node || el(name, 'img'), X + p[0] * mm, Y - p[2] * mm, (p[1] - p[0]) * mm, (p[2] - p[3]) * mm);
  }
  function V(x, y1, y2) { if (y2 > y1) place(el('v', 'i'), x - 8 * mm, y1, 32 * mm, y2 - y1); }
  function H(x1, x2, y) { if (x2 > x1) place(el('h', 'i'), x1, y - 8 * mm, x2 - x1, 32 * mm); }
  // Change lanes: down, across at height y, down again. Returns where the new vertical run starts.
  function jog(xa, xb, y) {
    if (xb > xa) {
      piece('dr', xa, y - R * mm); H(xa + 32 * mm, xb - 32 * mm, y); piece('rd', xb - R * mm, y);
    } else {
      piece('dl', xa, y - R * mm); H(xb + 32 * mm, xa - 32 * mm, y); piece('ld', xb + R * mm, y);
    }
    return y + 48 * mm;
  }
  function build() {
    var wide = innerWidth > 820, wr = wall.getBoundingClientRect(), C = M.cables;
    // In wide windows the leads on the plate run into a bar and the cable leaves it: one scale throughout.
    var attached = wide && wr.width <= innerWidth * 1.35;
    var base = attached ? wr.width : innerWidth * (wide ? 1.2 : 1.515);
    mm = Math.max(10, Math.round(8 * base * .0026047)) / 8;
    root.classList.toggle('attached', attached);
    run.style.setProperty('--mm', mm + 'px');
    run.style.setProperty('--k', (mm * PHONE_MM * .8 / 480).toFixed(5));
    var rr = run.getBoundingClientRect();
    var at = function (e) { var r = e.getBoundingClientRect(); return [Math.round(r.left - rr.left), Math.round(r.top - rr.top)]; };
    var x, y;
    used = {}; count = {};
    if (attached) {
      x = Math.round(wr.left - rr.left + C.stub[0] * wr.width);
      y = Math.round(wr.top - rr.top + C.stub[1] * wr.height);
      piece('bar', x, y);
    } else {
      var s = at($('#wpStart'));
      x = s[0]; y = s[1] + 48 * mm;
      piece('boxd', x, s[1]);
    }
    run.style.setProperty('--x0', x + 'px');
    rr = run.getBoundingClientRect();

    // What the cable meets on its way down, in order.
    var ev = [], g = at($('#anchorG')), p = at($('#anchorP')), e1 = at($('#wpEdge')), e2 = at($('#wpEnd'));
    ev.push({ y: g[1], go: function () {              // a branch leaves through the wall
      var left = g[0] < x;
      V(x, y, g[1] - 32 * mm);
      piece(left ? 'boxl' : 'boxr', x, g[1]);
      if (left) { H(g[0] + 40 * mm, x - 40 * mm, g[1]); piece('grommet', g[0], g[1]); }
      else { H(x + 64 * mm, g[0] - 40 * mm, g[1]); piece('grommetl', g[0], g[1]); }
      y = g[1] + 48 * mm;
    } });
    ev.push({ y: p[1], go: function () {              // the access point sits on the cable; on a phone the cable swings in to it
      var lane = x, away = Math.abs(p[0] - x) >= 64 * mm;
      if (away) { V(x, y, p[1] - 120 * mm); y = jog(x, p[0], p[1] - 88 * mm); x = p[0]; }
      V(x, y, p[1] - 40 * mm);
      piece('puck', x, p[1]);
      y = p[1] + 56 * mm;
      if (away) { V(x, y, p[1] + 56 * mm); y = jog(x, lane, p[1] + 88 * mm); x = lane; }
    } });
    [e1, e2].forEach(function (w) {                    // lane changes
      ev.push({ y: w[1], go: function () {
        if (Math.abs(w[0] - x) < 64 * mm) return;
        V(x, y, w[1] - 32 * mm); y = jog(x, w[0], w[1]); x = w[0];
      } });
    });
    ev.sort(function (a, b) { return a.y - b.y; }).forEach(function (e) { e.go(); });
    // the end: the coil hangs where the last lane change leaves the cable
    var top = Math.max(y, e2[1] + 48 * mm);
    V(x, y, top);
    piece('coil', x, top + PIECES.coil[2] * mm, $('#coil'));

    Object.keys(pool).forEach(function (k) { pool[k].style.display = used[k] ? '' : 'none'; });
  }
  var raf = 0;
  function rebuild() { cancelAnimationFrame(raf); raf = requestAnimationFrame(build); }
  build();
  addEventListener('resize', rebuild);
  addEventListener('load', rebuild);
  addEventListener('manfath:lang', function () { build(); rebuild(); });
  if (window.ResizeObserver) new ResizeObserver(rebuild).observe(run);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);

  // ---- 2. kill: click, confirm, the light goes out ---------------------------
  var kBtn = $('#killBtn'), kRow = $('#killRow'), kSay = $('#killSay'), kShot = $('#killShot'), kAgain = $('#killAgain'), kFoot = $('#killFoot'), kT = 0;
  function kReset() {
    clearTimeout(kT);
    kBtn.classList.remove('confirm'); kBtn.querySelector('b').textContent = t('kill');
    kBtn.setAttribute('aria-label', t('a.kill', { pid: 28471 }));
  }
  kBtn.addEventListener('click', function () {
    if (!kBtn.classList.contains('confirm')) {
      kBtn.classList.add('confirm'); kBtn.querySelector('b').textContent = t('confirmq');
      kBtn.setAttribute('aria-label', t('a.kill2', { pid: 28471 }));
      kT = setTimeout(kReset, 4000);
      return;
    }
    kReset();
    kRow.classList.add('gone'); kRow.setAttribute('aria-hidden', 'true'); kBtn.disabled = true;
    kShot.classList.add('dead');
    kSay.innerHTML = '<span>' + t('b.killed', { pid: 28471, p: 3000 }) + '</span>'; kSay.classList.add('show');
    kFoot.textContent = MF.ports(0); kAgain.hidden = false; kAgain.focus({ preventScroll: true });
  });
  kAgain.addEventListener('click', function () {
    kRow.classList.remove('gone'); kRow.removeAttribute('aria-hidden'); kBtn.disabled = false;
    kShot.classList.remove('dead'); kSay.classList.remove('show');
    kFoot.textContent = MF.ports(1); kAgain.hidden = true; kBtn.focus({ preventScroll: true });
  });

  // ---- 3. share: the provider's button, then the public URL ------------------
  var CLOUD = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 12.5a2.900 2.900 0 0 1-.4-5.800 3.900 3.900 0 0 1 7.500.9 2.500 2.500 0 0 1-.3 4.900z"/></svg>';
  var PROV = { cf: ['s.cf', 'https://example-name.trycloudflare.com'], ng: ['s.ng', 'https://example-name.ngrok-free.app'] };
  var sBody = $('#shareBody'), sSay = $('#shareSay'), prov = 'cf', sState = 'idle', sT = 0;
  function sRender(focus) {
    var u = PROV[prov][1];
    sBody.innerHTML = sState === 'idle' ? '<button type="button" class="btn" data-a="start">' + CLOUD + t(PROV[prov][0]) + '</button>'
      : sState === 'starting' ? '<div class="starting"><i></i>' + t('s.starting') + '</div>'
      : '<div class="url">' + u + '</div><div class="acts"><button type="button" data-a="open">' + t('s.open') + '</button><button type="button" data-a="copy">' + t('s.copyurl') + '</button><button type="button" data-a="stop">' + t('s.stop') + '</button></div>';
    sSay.classList.toggle('show', sState === 'live');
    if (sState === 'live') sSay.innerHTML = '<span>' + t('s.ready', { u: u }) + '</span>';
    var f = focus && $('button', sBody); if (f) f.focus({ preventScroll: true });
  }
  sBody.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.dataset.a;
    if (a === 'start') {
      sState = 'starting'; sRender();
      sT = setTimeout(function () { sState = 'live'; sRender(true); }, reduce ? 0 : 1100);
    } else if (a === 'stop') { sState = 'idle'; sRender(true); }
    else if (a === 'copy') { b.textContent = t('copied'); setTimeout(function () { b.textContent = t('s.copyurl'); }, 1600); }
  });
  $$('#shareDemo .seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      prov = b.dataset.prov; clearTimeout(sT); sState = 'idle';
      $$('#shareDemo .seg button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      sRender();
    });
  });
  sRender();

  // ---- 5. the smaller things -------------------------------------------------
  var duo = $('#duo');
  duo.addEventListener('click', function () {
    var dark = duo.getAttribute('aria-pressed') !== 'true';
    duo.setAttribute('aria-pressed', String(dark)); duo.dataset.theme = dark ? 'dark' : 'light';
  });
  var lang = $('#lang');
  lang.addEventListener('click', function () { lang.setAttribute('aria-pressed', String(lang.getAttribute('aria-pressed') !== 'true')); });
  // the samples and demos follow the page's language
  function relabel() {
    lang.setAttribute('aria-pressed', String(MF.lang === 'ar'));
    if (kRow.classList.contains('gone')) { kSay.innerHTML = '<span>' + t('b.killed', { pid: 28471, p: 3000 }) + '</span>'; kFoot.textContent = MF.ports(0); }
    else { kReset(); kFoot.textContent = MF.ports(1); }
    sRender();
  }
  addEventListener('manfath:lang', relabel);
  relabel();
  var sw = $('#sw');
  sw.addEventListener('click', function () { sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true')); });

  // ---- 6. window light drifts across the wall with the scroll -----------------
  var free = $('#open'), ticking = false;
  function day() {
    ticking = false;
    var r = free.getBoundingClientRect(), p = 1 - (r.top + r.height) / (innerHeight + r.height);
    if (p > -.1 && p < 1.1) free.style.setProperty('--day', (.2 + Math.max(0, Math.min(1, p)) * .6).toFixed(3));
  }
  if (!reduce) {
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(day); } }, { passive: true });
    day();
  }

  // ---- 7. questions: one open at a time --------------------------------------
  var qs = $$('#faq .q');
  qs.forEach(function (q) {
    $('button', q).addEventListener('click', function () {
      var open = !q.classList.contains('open');
      qs.forEach(function (x) { x.classList.toggle('open', x === q && open); $('button', x).setAttribute('aria-expanded', String(x === q && open)); });
    });
  });
})();
