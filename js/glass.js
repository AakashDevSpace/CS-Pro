/* glass.js — Liquid Glass lensing and light (Akash, 17 Dec 2026; rebuilt on Apple's HIG Materials page).
   Only the navigation layer is Liquid Glass (bars, sheets, menus); cards are a standard material and are never lensed.
   Light: only in Experimental (html.lgx) does the specular rim and sheen (--lx/--ly) follow the pointer or the phone's tilt
   (Akash, 18 Dec 2026: no hover effects otherwise); eased so it glides; off with reduced motion, Motion off, or in Blur mode.
   Each glass surface gets a displacement map: neutral in the middle, bending the background along the
   rounded edge like the rim of a lens. Maps are built at half size and cached per surface size.
   Glass mode: full strength (with a faint colour fringe on the navigation layer); Frosted: gentle; Blur: none.
   Applied through backdrop-filter: url(), which only Chromium supports; elsewhere the CSS blur stays. */
(function () {
  const OK = window.CSS && CSS.supports('backdrop-filter', 'url(#x)');
  const NAV = '#lg-window, .side, .tabbar, .mtop, .side-open, .pull-bubble, .fx-menu, #modal-body';
  const PANES = '#lg-window, .side';   // big panes warp across their whole surface, like the sample's glass
  const SEL = NAV;
  const STRENGTH = { glass: 1, frosted: .4 };
  let defs = null, cache = {}, lensed = new Set(), ro = null, queued = new Set(), raf = 0;

  function holder() {
    if (defs) return defs;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute';
    defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs'); svg.appendChild(defs); document.body.appendChild(svg);
    return defs;
  }
  // signed distance to a rounded rectangle → push samples along the edge normal inside the bezel
  function lensMap(W, H, R, bezel, warp) {
    const w = Math.max(2, Math.round(W / 2)), h = Math.max(2, Math.round(H / 2)), r0 = R / 2, bz = bezel / 2;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'), img = x.createImageData(w, h), d = img.data;
    const hw = w / 2, hh = h / 2, r = Math.min(r0, hw, hh);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const px = i + .5 - hw, py = j + .5 - hh, qx = Math.abs(px) - (hw - r), qy = Math.abs(py) - (hh - r);
      const sdf = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r, dist = -sdf;
      const k = (j * w + i) * 4; d[k + 2] = 128; d[k + 3] = 255;
      // a slow, uneven ripple across the pane (cast glass is never perfectly flat)
      const wx = warp ? warp * (Math.sin(i * .031 + 1.3) * Math.cos(j * .027 + .4) + .5 * Math.sin((i * .7 + j * .5) * .045 + 2.1)) : 0;
      const wy = warp ? warp * (Math.cos(i * .029 + .7) * Math.sin(j * .033 + 1.9) + .5 * Math.cos((i * .4 - j * .8) * .041 + .3)) : 0;
      if (dist >= bz) { d[k] = 128 + wx; d[k + 1] = 128 + wy; continue; }
      let nx = 0, ny = 0;
      if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; nx = qx / l * Math.sign(px); ny = qy / l * Math.sign(py); }
      else if (qx > qy) nx = Math.sign(px); else ny = Math.sign(py);
      const t = Math.max(0, 1 - dist / bz), m = t * t * (3 - 2 * t);
      d[k] = 128 - nx * m * 127 + wx * (1 - m); d[k + 1] = 128 - ny * m * 127 + wy * (1 - m);
    }
    x.putImageData(img, 0, 0); return c.toDataURL();
  }
  function filterFor(w, h, r, scale, fringe, warp) {
    const key = [w, h, r, scale, fringe, warp].join('_');
    if (cache[key]) return cache[key];
    const id = 'lgl' + Object.keys(cache).length, map = lensMap(w, h, r, Math.min(warp ? 40 : 28, Math.min(w, h) / 3), warp);
    const disp = (s, ch, res) => `<feDisplacementMap in="SourceGraphic" in2="map" scale="${s}" xChannelSelector="R" yChannelSelector="G" result="d${res}"/>` +
      `<feColorMatrix in="d${res}" type="matrix" values="${ch}" result="${res}"/>`;
    const body = fringe
      ? disp(scale + 6, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', 'r') + disp(scale, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', 'g') +
        disp(scale - 6, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0', 'b') + '<feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/>'
      : `<feDisplacementMap in="SourceGraphic" in2="map" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>`;
    holder().insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
      `<feImage href="${map}" x="0" y="0" width="${w}" height="${h}" result="map" preserveAspectRatio="none"/>${body}</filter>`);
    return (cache[key] = id);
  }
  function clear(el) { el.style.removeProperty('backdrop-filter'); el.style.removeProperty('-webkit-backdrop-filter'); lensed.delete(el); ro && ro.unobserve(el); }
  function lens(el, mode) {
    if (el.parentElement && el.parentElement.closest('.card, .st-card')) return clear(el);   // no glass on glass
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (!w || !h || w * h > 3e6) return clear(el);
    const cs = getComputedStyle(el), fx = cs.getPropertyValue('--lg-fx').trim();
    if (!fx) return clear(el);
    const r = parseFloat(cs.borderTopLeftRadius) || 0, pane = el.matches(PANES);
    const id = filterFor(w, h, Math.round(r), Math.round((pane ? 70 : 56) * STRENGTH[mode]), mode === 'glass' && !document.documentElement.classList.contains('lgx'), pane ? 34 : 0);   // Experimental draws its fringe at the rim only (css/glass-x.css)
    const v = mode === 'frosted' ? fx.replace(/(blur\([^)]*\))/, `$1 url(#${id})`) : `url(#${id}) ${fx}`;
    el.style.setProperty('backdrop-filter', v); el.style.setProperty('-webkit-backdrop-filter', v);
    if (!lensed.has(el)) { lensed.add(el); ro && ro.observe(el); }
  }
  function windowPane() {   // the big glass window behind the content (css/glass.css shows it only in glass modes)
    if (document.getElementById('lg-window')) return;
    const d = document.createElement('div'); d.id = 'lg-window'; d.setAttribute('aria-hidden', 'true');
    document.body.prepend(d);
    ['t', 'b'].forEach(k => { const e = document.createElement('div'); e.className = 'lg-edge ' + k; e.setAttribute('aria-hidden', 'true'); document.body.appendChild(e); });
  }
  function apply() {
    windowPane();
    if (!OK) return;
    const mode = document.documentElement.dataset.glass;
    lensed.forEach(el => { if (!el.isConnected || !STRENGTH[mode]) clear(el); });
    if (!STRENGTH[mode]) return;
    if (!ro && window.ResizeObserver) ro = new ResizeObserver(es => { es.forEach(e => queued.add(e.target)); cancelAnimationFrame(raf); raf = requestAnimationFrame(flush); });
    document.querySelectorAll(SEL).forEach(el => lens(el, mode));
  }
  function flush() { const mode = document.documentElement.dataset.glass; queued.forEach(el => el.isConnected && STRENGTH[mode] ? lens(el, mode) : clear(el)); queued.clear(); }
  /* light: one pointer, eased, written to each glass surface as a position relative to it */
  const still = () => document.documentElement.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  let px = -1, py = -1, lx = -1, ly = -1, lraf = 0;
  function light() {
    lraf = 0;
    if (lx < 0) { lx = px; ly = py; } else { lx += (px - lx) * .22; ly += (py - ly) * .22; }
    document.querySelectorAll(SEL).forEach(el => {
      if (!el.isConnected || !el.offsetWidth) return;
      const b = el.getBoundingClientRect();
      el.style.setProperty('--lx', ((lx - b.left) / b.width * 100).toFixed(1) + '%');
      el.style.setProperty('--ly', ((ly - b.top) / b.height * 100).toFixed(1) + '%');
    });
    if (Math.abs(px - lx) + Math.abs(py - ly) > .5) lraf = requestAnimationFrame(light);
  }
  addEventListener('pointermove', e => {
    const mode = document.documentElement.dataset.glass;
    if (e.pointerType !== 'mouse' || !STRENGTH[mode] || still() || !document.documentElement.classList.contains('lgx')) return;
    px = e.clientX; py = e.clientY; if (!lraf) lraf = requestAnimationFrame(light);
  }, { passive: true });
  function lightAt(x, y) { if (still()) return; px = x; py = y; if (!lraf) lraf = requestAnimationFrame(light); }
  function lightReset() { document.querySelectorAll(SEL).forEach(el => { el.style.removeProperty('--lx'); el.style.removeProperty('--ly'); }); lx = ly = -1; }
  let t = 0;
  window.Glass = { apply: () => { clearTimeout(t); t = setTimeout(apply, 30); }, lightAt, lightReset };
})();
