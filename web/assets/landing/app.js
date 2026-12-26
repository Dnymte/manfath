(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var root = document.documentElement;
  var pop = $('#pop'), list = $('#list'), icon = $('#mfIcon'), banner = $('#banner'), wall = $('#wall');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MF = window.MF, t = MF.t, IMG = 'assets/landing/img/';

  // ---- icons -------------------------------------------------------------
  var I = {
    open: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9.5M9 3h4v4M13 3 7.5 8.5"/></svg>',
    cloud: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M4.6 12.5a2.9 2.9 0 0 1-.4-5.8 3.9 3.9 0 0 1 7.5.9 2.5 2.5 0 0 1-.3 4.9z"/></svg>',
    stop: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="5.6"/><rect x="6" y="6" width="4" height="4" rx=".6" fill="currentColor" stroke="none"/></svg>',
    trash: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5h10M6.2 4.5V3h3.6v1.5M4.4 4.5l.5 8a1 1 0 0 0 1 .9h4.2a1 1 0 0 0 1-.9l.5-8"/></svg>'
  };
  var BRAND = {
    next: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="var(--p-ink)"/><path d="M5.4 11V5h1.1l4.3 5.9M10.7 5v3.6" fill="none" stroke="var(--p-hi)" stroke-width="1.15"/></svg>',
    postgres: '<svg viewBox="0 0 16 16"><path d="M8 1.2c-3.3 0-5.2 1.8-5.2 4.700 0 2.200.9 4.600 2.300 5.800.7.600 1.300.400 1.600-.200l.3 2.300c.1.900.8 1.200 1.700 1.100 1.100-.100 1.700-.800 1.800-1.900l.2-2.600c2-.300 3-2 2.900-4.600C13.500 2.900 11.300 1.200 8 1.200z" fill="#336791"/><circle cx="6.300" cy="5.600" r=".8" fill="#fff"/><path d="M10.200 4.600c.6.900.7 2.300.2 3.700" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round"/></svg>',
    vite: '<svg viewBox="0 0 16 16"><path d="M15 2.500 8.400 14.700a.5.5 0 0 1-.9 0L1 2.500a.5.5 0 0 1 .5-.7L8 3l6.500-1.200a.5.5 0 0 1 .5.700z" fill="#7c6cff"/><path d="M10.800.800 6.100 1.700a.3.3 0 0 0-.2.300l-.3 5a.3.3 0 0 0 .4.300l1.300-.300-.4 2.900a.3.3 0 0 0 .5.200l3.200-5.600a.3.3 0 0 0-.3-.4l-1.400.300.700-3.200a.3.3 0 0 0-.4-.400z" fill="#ece8ff"/></svg>',
    redis: '<svg viewBox="0 0 16 16"><path d="m8 2.200 6.500 2.500L8 7.200 1.500 4.700z" fill="#e0372c"/><path d="m1.500 7.200 6.500 2.500 6.500-2.500v1.900L8 11.600 1.500 9.100z" fill="#c22a20"/><path d="m1.500 10.500 6.500 2.500 6.500-2.500v1.900L8 14.900l-6.500-2.500z" fill="#a3221a"/></svg>',
    mongo: '<svg viewBox="0 0 16 16"><path d="M8 .8c2.300 2.600 3.500 5 3.500 7.200 0 2.700-1.500 4.400-3.200 5.100L8 15.200l-.3-2.100C6 12.400 4.500 10.700 4.500 8 4.500 5.800 5.700 3.400 8 .8z" fill="#12a150"/><path d="M8 2.400v11" stroke="#0b6b36" stroke-width=".7"/></svg>',
    nginx: '<svg viewBox="0 0 16 16"><path d="M8 .9 14.200 4.500v7L8 15.100l-6.200-3.600v-7z" fill="#119639"/><path d="M5.600 11V5l4.800 6V5" fill="none" stroke="#fff" stroke-width="1.300" stroke-linejoin="round" stroke-linecap="round"/></svg>'
  };

  // ---- data: the same six ports the plate is labelled with -----------------
  var JACKS = [3000, 5173, 5432, 6379, 8080, 27017];
  var LIT_IN_PHOTO = { 3000: 1, 5173: 1, 5432: 1, 6379: 1, 27017: 1 };
  var FIRST_CABLE = 5173;   // plugged in as the page loads
  var ports = [
    { port: 3000, icon: 'next', name: 'next dev', proj: 'my-app', pid: 28471, cwd: '~/dev/my-app', exe: 'node', fw: 'Next.js' },
    { port: 5173, icon: 'vite', name: 'vite', proj: 'dashboard', pid: 31108, cwd: '~/dev/dashboard', exe: 'node', fw: 'Vite' },
    { port: 5432, icon: 'postgres', name: 'postgres', proj: 'homebrew', pid: 2778, cwd: '/opt/homebrew/var/postgresql@16', exe: 'postgres', fw: 'PostgreSQL', http: null },
    { port: 6379, icon: 'redis', name: 'redis-server', proj: '', pid: 4812, cwd: '/opt/homebrew/var/db/redis', exe: 'redis-server', fw: 'Redis', http: null },
    { port: 27017, icon: 'mongo', name: 'mongod', proj: 'data', pid: 2210, cwd: '/opt/homebrew/var/mongodb', exe: 'mongod', fw: 'MongoDB', http: null }
  ];
  var queue = [
    { port: 8080, icon: 'nginx', name: 'nginx', proj: 'homebrew', pid: 40212, cwd: '/opt/homebrew/var/www', exe: 'nginx', fw: 'nginx' }
  ];
  var expanded = null, hovered = null, bannerTimer = null;
  var tunnels = {};

  // ---- render ------------------------------------------------------------
  function pill(kind, icon, label, aria) {
    return '<button type="button" class="pill ' + kind + '-p" data-act="' + kind + '" aria-label="' + aria + '">' + icon + '<b>' + label + '</b></button>';
  }
  function rowHTML(p, i) {
    var tun = tunnels[p.port];
    var dim = (p.proj ? '<bdi class="sep">' + p.proj + '</bdi>' : '') + '<bdi class="sep hide-s">' + p.pid + '</bdi>';
    var h = '<div class="row' + (tun ? ' tunneled' : '') + (expanded === p.port ? ' open' : '') + '" data-port="' + p.port + '" style="--i:' + i + '">' +
      '<div class="row-main">' +
      '<button type="button" class="row-info" data-act="inspect" aria-expanded="' + (expanded === p.port) + '">' +
      '<span class="port">' + p.port + '</span><span class="ico">' + BRAND[p.icon] + '</span>' +
      '<span class="name" dir="ltr">' + p.name + '</span><span class="dim">' + dim + '</span>' +
      (tun === 'live' ? '<span class="live">' + t('live') + '</span>' : '') +
      '</button><div class="pills">' +
      pill('open', I.open, t('open'), t('a.open', { p: p.port })) +
      pill('tun', tun ? I.stop : I.cloud, t(tun === 'starting' ? 'starting' : tun ? 'stop' : 'tunnel'), t(tun ? 'a.unshare' : 'a.share', { p: p.port })) +
      pill('kill', I.trash, t('kill'), t('a.kill', { pid: p.pid })) +
      '</div></div>';
    if (expanded === p.port) {
      h += '<dl class="inspect"><dt>cwd</dt><dd><bdi dir="ltr">' + p.cwd + '</bdi></dd><dt>exec</dt><dd><bdi dir="ltr">' + p.exe + ' · ' + p.fw + '</bdi></dd>' +
        (p.http === null ? '' : '<dt>http</dt><dd class="ok"><bdi dir="ltr">200 OK</bdi></dd>') +
        '<dt>lan</dt><dd><bdi dir="ltr">http://192.168.1.24:' + p.port + '</bdi><bdi class="sep">' + t('qr') + '</bdi></dd></dl>';
    }
    return h + '</div>';
  }
  function render() {
    list.innerHTML = ports.map(rowHTML).join('') ||
      '<div class="row"><div class="row-main"><span class="row-info"><span class="dim">' + t('nothing') + '</span></span></div></div>';
    $('.pop-foot').style.setProperty('--i', ports.length);
    meta('0.8s');
    plate();
  }
  function meta(ago) {
    var n = ports.length;
    $('#popMeta').innerHTML = MF.ports(n) + '<span class="ago">' + t('lastscan', { t: MF.ago(ago) }) + '</span>';
    $('#mbCount').textContent = n;
  }
  function say(msg) {
    banner.innerHTML = '<span>' + msg + '</span>';
    banner.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { banner.classList.remove('show'); }, 3200);
  }
  function find(port) { return ports.filter(function (p) { return p.port === port; })[0]; }

  // ---- the plate follows the popover ---------------------------------------
  // A jack's LED is lit while its port is listening; a lead is plugged in while it is shared.
  function plate() {
    var hot = hovered || expanded;
    JACKS.forEach(function (port) {
      var live = !!find(port);
      $('.ledp[data-port="' + port + '"]', wall).classList.toggle('on', live !== !!LIT_IN_PHOTO[port]);
      var h = $('.halo[data-port="' + port + '"]', wall);
      h.classList.toggle('hot', hot === port);
      h.classList.toggle('dead', !live);
    });
  }
  function hover(e) {
    var r = e.target.closest ? e.target.closest('.row[data-port]') : null;
    hovered = r ? +r.dataset.port : null;
    plate();
  }
  list.addEventListener('pointerover', hover);
  list.addEventListener('pointerleave', function () { hovered = null; plate(); });
  list.addEventListener('focusin', hover);
  list.addEventListener('focusout', function () { hovered = null; plate(); });

  // ---- cables: rendered frames of the plug going in, one set of shadows per jack ----
  // Geometry in % of the wall photograph, written by render/pack.py.
  var CABLES = /*CABLES*/{"frames": 14, "ref": 2, "dx": [-16.054, -8.046, 0.0, 8.085, 16.209, 24.372], "dy": [-0.498, -0.249, 0.0, 0.251, 0.502, 0.755], "obj": [40.167, 66.611, 10.292, 53.389], "cols": 7, "rows": 2, "sh": [[24.9, 63.867, 75.1, 60.933], [32.9, 64.133, 67.1, 60.667], [40.9, 64.533, 59.1, 60.267], [49.0, 64.4, 51.0, 60.4], [57.1, 64.667, 42.9, 60.133], [65.3, 64.933, 34.7, 59.867]], "stub": [0.51146, 1.48]}/*END*/;
  var LAST = CABLES.frames - 1;
  var IN_MS = 46, OUT_MS = 26, OUT_FRAMES = [10, 8, 6, 4, 2, 0];
  var cab = {}, sheets = {};
  function sheet(src) {
    if (!sheets[src]) sheets[src] = new Promise(function (ok) {
      var im = new Image(); im.onload = im.onerror = function () { ok(); }; im.src = src;
    });
    return sheets[src];
  }
  function cableAssets(j) { return Promise.all([sheet(IMG + 'cable.webp'), sheet(IMG + 'shadow' + j + '.webp')]); }
  function box(el, b) { el.style.left = b[0] + '%'; el.style.top = b[1] + '%'; el.style.width = b[2] + '%'; el.style.height = b[3] + '%'; }
  JACKS.forEach(function (port, j) {
    var sh = document.createElement('i'), cord = document.createElement('i');
    sh.className = 'shadow'; cord.className = 'cord';
    box(sh, CABLES.sh[j]);
    box(cord, [CABLES.obj[0] + CABLES.dx[j], CABLES.obj[1] + CABLES.dy[j], CABLES.obj[2], CABLES.obj[3]]);
    sh.style.backgroundSize = CABLES.cols * 100 + '% ' + CABLES.rows * 100 + '%';
    cord.style.backgroundSize = CABLES.frames * 100 + '% 100%';
    $('#shadows').appendChild(sh);
    cab[port] = { j: j, sh: sh, cord: cord, f: -1, timer: 0, run: 0 };
  });
  // cords go in after every shadow, so a lead is never darkened by its neighbour's shadow layer
  JACKS.forEach(function (port) { wall.insertBefore(cab[port].cord, $('.halo', wall)); });
  // The page below hangs the bar and the cable run from the same geometry.
  var api = window.Manfath = { cables: CABLES, jacks: JACKS, seated: function (port) { return cab[port].f === LAST; }, onchange: null };
  function frame(c, f) {
    var was = c.f === LAST;
    c.f = f;
    if (was !== (f === LAST) && api.onchange) api.onchange();
    var on = f >= 0;
    c.sh.classList.toggle('on', on); c.cord.classList.toggle('on', on);
    if (!on) return;
    if (!c.sh.style.backgroundImage) {
      c.sh.style.backgroundImage = 'url("' + IMG + 'shadow' + c.j + '.webp")';
      c.cord.style.backgroundImage = 'url("' + IMG + 'cable.webp")';
    }
    c.cord.style.backgroundPosition = (f / LAST * 100) + '% 0';
    c.sh.style.backgroundPosition = ((f % CABLES.cols) / (CABLES.cols - 1) * 100) + '% ' +
      (CABLES.rows > 1 ? Math.floor(f / CABLES.cols) / (CABLES.rows - 1) * 100 : 0) + '%';
  }
  function play(c, seq, ms, end) {
    clearTimeout(c.timer);
    var i = 0, step = function () {
      if (i >= seq.length) { if (end) end(); return; }
      frame(c, seq[i++]);
      c.timer = setTimeout(step, ms);
    };
    step();
  }
  // Plug a lead into a port's jack; resolves when it has seated.
  function plugIn(port) {
    var c = cab[port], run = ++c.run;
    return cableAssets(c.j).then(function () {
      return new Promise(function (ok) {
        if (run !== c.run) return;
        if (reduce) { frame(c, LAST); return ok(); }
        var seq = []; for (var f = Math.max(0, c.f); f <= LAST; f++) seq.push(f);
        play(c, seq, IN_MS, ok);
      });
    });
  }
  // Pull it out, quicker than it went in.
  function plugOut(port) {
    var c = cab[port]; c.run++;
    clearTimeout(c.timer);
    if (c.f < 0) return;
    if (reduce) return frame(c, -1);
    play(c, OUT_FRAMES.filter(function (f) { return f < c.f; }).concat([-1]), OUT_MS);
  }
  function share(port, quiet) {
    tunnels[port] = 'starting'; render();
    plugIn(port).then(function () {
      setTimeout(function () {
        if (tunnels[port] !== 'starting') return;
        tunnels[port] = 'live'; render();
        if (!quiet) say(t('b.ready'));
      }, reduce ? 0 : 300);
    });
  }

  // ---- actions -----------------------------------------------------------
  function addPort() {
    var p = queue.shift();
    if (!p) return false;
    ports.push(p);
    ports.sort(function (a, b) { return a.port - b.port; });
    render();
    var el = $('.row[data-port="' + p.port + '"]');
    if (el && !reduce) el.classList.add('entering');
    say(t('b.new', { name: p.name, p: p.port }));
    return true;
  }
  function kill(port, el) {
    var p = find(port);
    // The port is gone at once (its LED goes out); the row then slides away.
    ports = ports.filter(function (x) { return x.port !== port; });
    delete tunnels[port]; plugOut(port);
    if (expanded === port) expanded = null;
    if (hovered === port) hovered = null;
    queue.push(p);
    plate();
    var done = function () { render(); say(t('b.killed', { pid: p.pid, p: port })); };
    if (reduce) return done();
    el.style.maxHeight = el.offsetHeight + 'px';
    el.classList.add('leaving');
    el.addEventListener('animationend', done, { once: true });
  }

  list.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var rowEl = btn.closest('.row'), port = +rowEl.dataset.port, p = find(port), act = btn.dataset.act;
    if (act === 'inspect') {
      expanded = expanded === port ? null : port;
      render();
      var again = $('.row[data-port="' + port + '"] .row-info');
      if (again) again.focus({ preventScroll: true });
    } else if (act === 'open') {
      say(t('b.opens', { p: port }));
    } else if (act === 'tun') {
      if (tunnels[port]) {
        delete tunnels[port]; plugOut(port); render(); say(t('b.stopped', { p: port }));
      } else {
        share(port);
      }
    } else if (act === 'kill') {
      if (btn.classList.contains('confirm')) return kill(port, rowEl);
      btn.classList.add('confirm');
      btn.querySelector('b').textContent = t('confirm');
      btn.setAttribute('aria-label', t('a.kill2', { pid: p.pid }));
      var reset = function () {
        btn.classList.remove('confirm');
        btn.querySelector('b').textContent = t('kill');
        rowEl.removeEventListener('mouseleave', reset);
      };
      rowEl.addEventListener('mouseleave', reset);
      setTimeout(reset, 4000);
    }
  });

  $('#rescan').addEventListener('click', function () {
    var b = this;
    b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin');
    setTimeout(function () { if (!addPort()) { meta('0.1s'); say(t('b.none')); } }, 450);
  });

  // ---- menu bar ----------------------------------------------------------
  // The opening class only lives for the opening itself, so later re-renders don't replay it.
  var openTimer = 0;
  function opening() {
    clearTimeout(openTimer);
    pop.classList.remove('opening'); void pop.offsetWidth; pop.classList.add('opening');
    openTimer = setTimeout(function () { pop.classList.remove('opening'); }, 840);
  }
  icon.addEventListener('click', function () {
    var open = icon.getAttribute('aria-expanded') === 'true';
    icon.setAttribute('aria-expanded', String(!open));
    if (open) {
      pop.classList.add('closing');
      setTimeout(function () { pop.hidden = true; pop.classList.remove('closing'); }, reduce ? 0 : 140);
    } else {
      pop.hidden = false;
      opening();
      aim();
    }
  });
  $('#appearance').addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  });

  function tick() {
    var d = new Date(), narrow = innerWidth < 560;
    var loc = MF.lang === 'ar' ? 'ar-u-nu-latn' : 'en-US';
    var day = d.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' }).replace(/[,،]/g, '');
    var time = d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' });
    var c = $('#clock');
    c.textContent = narrow ? time : day + '  ' + time;
    c.dateTime = d.toISOString();
  }
  tick(); setInterval(tick, 15000);

  // ---- the arrow always points at the menu bar icon -----------------------
  function aim() {
    var a = icon.getBoundingClientRect(), b = pop.getBoundingClientRect();
    if (!b.width) return;
    var x = Math.max(22, Math.min(b.width - 22, a.left + a.width / 2 - b.left));
    pop.style.setProperty('--ax', x + 'px');
  }
  addEventListener('resize', function () { aim(); tick(); });
  if (window.ResizeObserver) new ResizeObserver(aim).observe(pop);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(aim);

  // ---- brew copy ---------------------------------------------------------
  [].forEach.call(document.querySelectorAll('.copybrew'), function (b) {
    b.addEventListener('click', function () {
      var cmd = 'brew install --cask Dnymte/tap/manfath';
      var ok = function () {
        b.textContent = t('copied');
        setTimeout(function () { b.textContent = t('copy'); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(cmd).then(ok, ok);
      else ok();
    });
  });

  render(); aim();
  opening();
  addEventListener('manfath:lang', function () { render(); tick(); aim(); });

  // The load moment: the popover opens, then a lead is plugged into 5173 and its tunnel goes live.
  // Cable frames are fetched after the first paint; the other jacks' shadows follow.
  var started = Date.now();
  function firstCable() {
    cableAssets(cab[FIRST_CABLE].j).then(function () {
      setTimeout(function () {
        if (find(FIRST_CABLE) && !tunnels[FIRST_CABLE]) share(FIRST_CABLE, true);
        JACKS.forEach(function (port) { cableAssets(cab[port].j); });
      }, reduce ? 0 : Math.max(0, 860 - (Date.now() - started)));
    });
  }
  if (document.readyState === 'complete') firstCable(); else addEventListener('load', firstCable);
})();
