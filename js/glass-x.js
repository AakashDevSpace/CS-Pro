/* glass-x.js — Experimental glass (Akash, 18 Dec 2026). Active only with html.lgx (Settings → Comfort → Experimental).
   Builds the mesh/caustic ground and the grain layer, and runs the motion: pointer and scroll parallax, the phone's tilt
   as a light source, the liquid sidebar selection, cards melting into pages, magnetic buttons.
   Motion stops with prefers-reduced-motion or Settings → Motion off. Styling lives in css/glass-x.css. */
(function () {
  const D = document.documentElement;
  const on = () => D.classList.contains('lgx');
  const still = () => D.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s);

  /* ---------- caustics: a tileable texture of bright, wandering lines (light through water) ---------- */
  function caustic() {
    const N = 256, c = document.createElement('canvas'); c.width = c.height = N;
    const x = c.getContext('2d'), img = x.createImageData(N, N), d = img.data, T = 2 * Math.PI / N;
    const W = [[3, 2, .3], [-2, 4, 1.7], [5, -1, 2.9], [1, 5, 4.1]];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const u = i + 9 * Math.sin(T * 2 * j + .5), v = j + 9 * Math.sin(T * 3 * i + 1.2);   // warp keeps it organic and tileable
      let s = 0; for (const [a, b, p] of W) s += Math.sin(T * (a * u + b * v) + p);
      const k = (j * N + i) * 4, val = Math.pow(Math.max(0, 1 - Math.abs(s) / 1.5), 6);
      d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(val * 255);
    }
    x.putImageData(img, 0, 0); return c.toDataURL();
  }

  /* ---------- the layers ---------- */
  function build() {
    if ($('#lgx-bg')) return;
    const bg = document.createElement('div'); bg.id = 'lgx-bg'; bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = '<i class="b b1"></i><i class="b b2"></i><i class="b b3"></i><i class="b b4"></i><i class="b b5"></i><i class="c"></i>';
    document.body.prepend(bg);
    const fx = document.createElement('div'); fx.id = 'lgx-fx'; fx.setAttribute('aria-hidden', 'true'); document.body.appendChild(fx);
    D.style.setProperty('--x-caustic', `url("${caustic()}")`);
    // metal strokes for SVG rings
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true'); svg.style.position = 'absolute';
    const grad = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
    svg.innerHTML = '<defs>' + grad('x-platinum', ['#8d939c', '#f4f6f9', '#b9bec6', '#ffffff', '#9aa0a8']) + grad('x-rose', ['#8a4f45', '#f5c6b3', '#c98472', '#ffe3d8', '#a9604f']) + '</defs>';
    document.body.appendChild(svg);
  }

  /* ---------- parallax and light: pointer, scroll, tilt ---------- */
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  function tick() {
    raf = 0;
    cx += (tx - cx) * .08; cy += (ty - cy) * .08;
    D.style.setProperty('--ppx', cx.toFixed(3)); D.style.setProperty('--ppy', cy.toFixed(3));
    if (Math.abs(tx - cx) + Math.abs(ty - cy) > .002) raf = requestAnimationFrame(tick);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('pointermove', e => {
    if (!on() || still() || e.pointerType !== 'mouse') return;
    tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; kick();
    magnet(e.clientX, e.clientY);
  }, { passive: true });
  let sraf = 0;
  addEventListener('scroll', () => {
    if (!on() || still() || sraf) return;
    sraf = requestAnimationFrame(() => { sraf = 0; D.style.setProperty('--sy', (scrollY * .08).toFixed(1)); });
  }, { passive: true });
  // the phone's tilt moves the light and the planes (iOS asks once, on the first tap)
  function tilt(e) {
    if (!on() || still() || e.gamma == null) return;
    const gx = Math.max(-1, Math.min(1, e.gamma / 30)), gy = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    tx = gx; ty = gy; kick();
    window.Glass && Glass.lightAt((gx + 1) / 2 * innerWidth, (gy + 1) / 2 * innerHeight * .6);
  }
  if (window.DeviceOrientationEvent && matchMedia('(pointer: coarse)').matches) {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      addEventListener('touchend', function ask() {
        if (!on()) return; removeEventListener('touchend', ask);
        DeviceOrientationEvent.requestPermission().then(r => { if (r === 'granted') addEventListener('deviceorientation', tilt); }).catch(() => {});
      });
    } else addEventListener('deviceorientation', tilt);
  }

  /* ---------- magnetic buttons: the nearest one leans toward the cursor ---------- */
  let mag = null, mraf = 0, mx = 0, my = 0;
  function magnet(x, y) { mx = x; my = y; if (!mraf) mraf = requestAnimationFrame(pull); }
  function pull() {
    mraf = 0;
    let best = null, bd = 64;
    document.querySelectorAll('.btn:not(:disabled), .chip, .iconbtn').forEach(el => {
      const r = el.getBoundingClientRect(); if (!r.width) return;
      const dx = Math.max(r.left - mx, 0, mx - r.right), dy = Math.max(r.top - my, 0, my - r.bottom), dd = Math.hypot(dx, dy);
      if (dd < bd) { bd = dd; best = el; }
    });
    if (mag && mag !== best) { mag.style.removeProperty('translate'); const m = mag; setTimeout(() => m.classList.remove('x-mag'), 400); }
    mag = best;
    if (best) {
      const r = best.getBoundingClientRect(), k = .16 * (1 - bd / 64);
      const dx = Math.max(-6, Math.min(6, (mx - (r.left + r.width / 2)) * k)), dy = Math.max(-4, Math.min(4, (my - (r.top + r.height / 2)) * k));
      best.classList.add('x-mag'); best.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
    }
  }

  /* ---------- the sidebar selection flows like liquid: it stretches across both items, then settles ---------- */
  let selAt = null;
  function liquidSel() {
    const list = $('.side .navlist'), cur = list && list.querySelector('.navbtn[aria-current]');
    if (!list || !cur) return;
    let s = list.querySelector('.lgx-sel');
    if (!s) { s = document.createElement('span'); s.className = 'lgx-sel'; s.setAttribute('aria-hidden', 'true'); list.prepend(s); }
    const to = { t: cur.offsetTop, h: cur.offsetHeight }, from = selAt;
    const put = (p, tr) => { s.style.transition = tr ? '' : 'none'; s.style.top = p.t + 'px'; s.style.height = p.h + 'px'; };
    selAt = to;
    if (!from || still() || (from.t === to.t && from.h === to.h)) return put(to, false);
    put(from, false); void s.offsetWidth;
    const top = Math.min(from.t, to.t), bot = Math.max(from.t + from.h, to.t + to.h);
    s.classList.remove('settle'); put({ t: top, h: bot - top }, true);
    setTimeout(() => { if (!s.isConnected) return; s.classList.add('settle'); put(to, true); }, 190);
  }

  /* ---------- cards melt into pages (View Transitions) ---------- */
  addEventListener('click', e => {
    if (!on() || still() || !document.startViewTransition || e.defaultPrevented) return;
    const g = e.target.closest('[data-go]'); if (!g || g.closest('.side, .tabbar, .mtop, .modal')) return;
    const card = g.closest('.card, .st-card, .trow, .chp, .st-class, .rvc, button.course'); if (!card) return;
    e.stopPropagation(); e.preventDefault();
    card.style.viewTransitionName = 'x-morph';
    const vt = document.startViewTransition(() => { card.style.viewTransitionName = ''; App.go(g.dataset.go, g.dataset.arg); const m = $('#main'); if (m) m.style.viewTransitionName = 'x-morph'; });
    vt.finished.finally(() => { const m = $('#main'); if (m) m.style.viewTransitionName = ''; });
  }, true);

  /* ---------- wiring ---------- */
  function after() { if (on()) { build(); liquidSel(); } }
  const prev = window.App && App.afterRender;
  if (window.App) App.afterRender = function () { prev && prev.apply(this, arguments); after(); };
  function apply() {
    if (on()) { build(); liquidSel(); return; }
    ['--ppx', '--ppy', '--sy'].forEach(k => D.style.removeProperty(k));
    if (mag) { mag.style.removeProperty('translate'); mag.classList.remove('x-mag'); mag = null; }
    window.Glass && Glass.lightReset && Glass.lightReset();
  }
  window.GlassX = { apply };
  if (on()) document.readyState === 'loading' ? addEventListener('DOMContentLoaded', apply) : apply();
})();
