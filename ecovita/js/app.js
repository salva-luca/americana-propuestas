/* Arma la landing a partir de window.LANDING (config.js). No hace falta tocar este archivo para un cliente nuevo. */
(function () {
  const C = window.LANDING;
  if (!C) { document.body.textContent = 'Falta config.js'; return; }
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), C);
  const rootEl = document.documentElement;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Tema y textos ---------- */
  const t = C.theme || {};
  const map = { brand: '--brand', deep: '--deep', accent: '--accent', tint: '--tint', sky: '--sky', ink: '--ink', muted: '--muted', bg: '--bg', headingFont: '--font-head', bodyFont: '--font-body' };
  Object.entries(map).forEach(([k, v]) => { if (t[k]) rootEl.style.setProperty(v, t[k]); });
  if (t.fontsUrl) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = t.fontsUrl; document.head.appendChild(l); }
  if (C.lang) rootEl.lang = C.lang;
  if (C.pageTitle) document.title = C.pageTitle;
  if (C.client && C.client.logo) { const ic = document.createElement('link'); ic.rel = 'icon'; ic.href = C.client.logo; document.head.appendChild(ic); }

  document.querySelectorAll('[data-bind]').forEach((el) => { const v = get(el.dataset.bind); if (v != null) el.textContent = v; else el.remove(); });
  document.querySelectorAll('[data-bind-src]').forEach((el) => { const v = get(el.dataset.bindSrc); if (v) el.src = v; });
  document.querySelectorAll('[data-bind-alt]').forEach((el) => { const v = get(el.dataset.bindAlt); if (v) el.alt = v; });

  const rat = document.getElementById('rationale');
  (C.rationale || []).forEach((html) => { const p = document.createElement('p'); p.innerHTML = html; rat.appendChild(p); });

  const cta = C.closing && C.closing.cta;
  if (cta && cta.href) { const a = document.getElementById('closingCta'); a.textContent = cta.label; a.href = cta.href; a.hidden = false; }

  /* ---------- Anillo de texto alrededor del escudo ---------- */
  const ringWords = (C.hero && C.hero.ring) || [C.client && C.client.name || ''];
  const tp = document.getElementById('ringText');
  let seq = [];
  while (seq.join(' ').length < 46) seq = seq.concat(ringWords);
  seq.forEach((w) => {
    const a = document.createElementNS(SVGNS, 'tspan'); a.textContent = w.toUpperCase(); tp.appendChild(a);
    const d = document.createElementNS(SVGNS, 'tspan'); d.setAttribute('class', 'dot'); d.textContent = '  ●  '; tp.appendChild(d);
  });

  /* ---------- Modo claro (theme.mode: 'light') ---------- */
  const light = t.mode === 'light';
  if (C.hero && C.hero.stacked) document.querySelector('.hero').classList.add('hero--stacked');
  if (light) {
    document.body.classList.add('light');
    const am = document.querySelector('.am-logo'); if (am) am.src = 'assets/logo-americana-color.png';
  }

  /* ---------- Sin palabras solas en la última línea ---------- */
  function noOrphan(el) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    for (let i = nodes.length - 1; i >= 0; i--) {
      const txt = nodes[i].nodeValue.replace(/\s+$/, ''), k = txt.lastIndexOf(' ');
      if (k > 0) { nodes[i].nodeValue = txt.slice(0, k) + '\u00A0' + txt.slice(k + 1) + nodes[i].nodeValue.slice(txt.length); return; }
      if (txt.trim()) return; // la última palabra está pegada a un tag: no se toca
    }
  }
  document.querySelectorAll('.story p, .closing__text, .intro h1, .listen h2, .eyebrow').forEach(noOrphan);

  /* ---------- Ecualizador: puente (default) o burbujas (eq: 'bubbles') ---------- */
  const eqSvg = document.getElementById('bridge');
  const mk = (tag, attrs, parent) => { const e = document.createElementNS(SVGNS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); (parent || eqSvg).appendChild(e); return e; };
  const bars = []; // { v, set(v) }
  let N, spawnBubble = null, tickRising = null;
  if (C.eq === 'bubbles') {
    eqSvg.parentElement.classList.add('eq-bubbles');
    const BASE = 248, rnd = (a, b) => a + Math.random() * (b - a);
    const rising = mk('g', { class: 'rising' }), foam = mk('g', { class: 'foam' });
    N = 26;
    const order = [...Array(N).keys()].sort(() => Math.random() - 0.5); // las grandes y chicas se mezclan
    order.forEach((i) => {
      const x = 28 + (944 * i) / (N - 1) + rnd(-10, 10), r0 = rnd(12, 22), grow = rnd(30, 56);
      const g = mk('g', {}, foam);
      const c = mk('circle', { class: 'bub', cx: x, cy: BASE - r0, r: r0 }, g);
      const hl = mk('circle', { class: 'shine', cx: x, cy: BASE - r0, r: r0 * 0.22 }, g);
      bars[i] = { v: 0, set(v) { const r = r0 + v * grow, cy = BASE - r; c.setAttribute('r', r.toFixed(1)); c.setAttribute('cy', cy.toFixed(1)); hl.setAttribute('cx', (x - r * 0.38).toFixed(1)); hl.setAttribute('cy', (cy - r * 0.38).toFixed(1)); hl.setAttribute('r', (r * 0.2).toFixed(1)); } };
    });
    const flying = [];
    spawnBubble = () => {
      if (flying.length > 36) return;
      const r = rnd(3, 9), x = rnd(40, 960);
      flying.push({ el: mk('circle', { class: 'bub fly', cx: x, cy: BASE - 20, r }, rising), x, y: BASE - 20, r, sp: rnd(45, 110), ph: rnd(0, 6) });
    };
    tickRising = (dt, ts) => {
      for (let i = flying.length - 1; i >= 0; i--) {
        const b = flying[i]; b.y -= b.sp * dt;
        const life = Math.max(0, b.y / (BASE - 20));
        b.el.setAttribute('cy', b.y.toFixed(1)); b.el.setAttribute('cx', (b.x + Math.sin(ts * 2 + b.ph) * 8).toFixed(1));
        b.el.style.opacity = Math.min(1, life * 1.6).toFixed(2);
        if (b.y < -20) { b.el.remove(); flying.splice(i, 1); }
      }
    };
  } else {
    const DECK = 215, X0 = 40, X1 = 960, CY = -155;
    N = 37;
    const archAt = (u) => (1 - u) * (1 - u) * DECK + 2 * u * (1 - u) * CY + u * u * DECK;
    for (let i = 0; i < N; i++) {
      const u = 0.05 + (i / (N - 1)) * 0.9, x = X0 + (X1 - X0) * u, top = archAt(u) + 6;
      mk('line', { class: 'hanger', x1: x, x2: x, y1: DECK, y2: top });
      const lit = mk('line', { class: 'lit', x1: x, x2: x, y1: DECK, y2: DECK });
      bars.push({ v: 0, set(v) { lit.setAttribute('y2', (DECK - v * (DECK - top)).toFixed(1)); } });
    }
    mk('path', { class: 'arch', d: `M${X0} ${DECK} Q500 ${CY} ${X1} ${DECK}` });
    mk('line', { class: 'deck', x1: 0, x2: 1000, y1: DECK, y2: DECK });
    mk('line', { class: 'deck road', x1: 0, x2: 1000, y1: DECK + 17, y2: DECK + 17 });
  }

  /* ---------- Análisis de audio (para que el escudo y el ecualizador bailen) ---------- */
  let actx = null, analyser = null, bins = null;
  const sources = new WeakMap();
  function connect(audio) {
    if (location.protocol === 'file:') return; // abierto con doble clic: sin análisis, la música suena igual
    try {
      if (!actx) {
        actx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = actx.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.78;
        analyser.connect(actx.destination); bins = new Uint8Array(analyser.frequencyBinCount);
      }
      if (actx.state === 'suspended') actx.resume();
      if (!sources.has(audio)) { const s = actx.createMediaElementSource(audio); s.connect(analyser); sources.set(audio, s); }
    } catch (e) { analyser = null; }
  }

  /* ---------- Reproductores ---------- */
  const fmt = (s) => { if (!isFinite(s)) return '--:--'; s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const brandColor = () => getComputedStyle(rootEl).getPropertyValue('--brand').trim();
  const players = [];
  let current = null;

  function decodePeaks(src, n) {
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Ctx || location.protocol === 'file:') return Promise.reject();
    return fetch(src).then((r) => r.arrayBuffer()).then((buf) => new Promise((res, rej) => {
      const ctx = new Ctx(1, 1, 44100); const p = ctx.decodeAudioData(buf, res, rej); if (p && p.then) p.then(res, rej);
    })).then((ab) => {
      const ch = ab.getChannelData(0), step = Math.floor(ch.length / n), out = [];
      for (let i = 0; i < n; i++) { let sum = 0; const s = i * step; for (let j = 0; j < step; j += 16) { const v = ch[s + j]; sum += v * v; } out.push(Math.sqrt(sum / (step / 16))); }
      const max = Math.max(...out) || 1; return out.map((v) => Math.max(0.08, v / max));
    });
  }

  const tpl = document.getElementById('trackTpl');
  const list = document.getElementById('tracks');

  (get('listen.tracks') || []).forEach((tr) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    const q = (s) => node.querySelector(s);
    q('.track__len').textContent = tr.label;
    q('.track__title').textContent = tr.title;
    q('.track__desc').textContent = tr.desc || '';
    const audio = q('audio'); audio.src = tr.src;
    const btn = q('.track__play'), wave = q('.wave'), canvas = q('canvas'), cur = q('.t-cur'), dur = q('.t-dur');
    btn.setAttribute('aria-label', 'Reproducir ' + tr.title);
    list.appendChild(node);
    let peaks = null;

    function draw() {
      const dpr = window.devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w) return;
      if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      const p = audio.duration ? audio.currentTime / audio.duration : 0;
      const n = Math.max(30, Math.min(110, Math.floor(w / 5))), gap = 2, bw = Math.max(1.5, (w - gap * (n - 1)) / n);
      const live = node.classList.contains('is-playing');
      g.fillStyle = live ? '#ffffff' : brandColor();
      for (let i = 0; i < n; i++) {
        const v = peaks ? peaks[Math.floor(i / n * peaks.length)] : 0.3, bh = Math.max(3, v * h), x = i * (bw + gap);
        g.globalAlpha = (i + 0.5) / n <= p ? 1 : (live ? 0.3 : 0.2);
        g.beginPath(); if (g.roundRect) g.roundRect(x, (h - bh) / 2, bw, bh, bw / 2); else g.rect(x, (h - bh) / 2, bw, bh); g.fill();
      }
      g.globalAlpha = 1;
      wave.setAttribute('aria-valuenow', Math.round(p * 100));
      wave.setAttribute('aria-valuetext', fmt(audio.currentTime) + ' de ' + fmt(audio.duration));
    }
    const refresh = () => { draw(); cur.textContent = fmt(audio.currentTime); };

    decodePeaks(tr.src, 220).then((p) => { peaks = p; draw(); }).catch(() => {});
    audio.addEventListener('loadedmetadata', () => { dur.textContent = fmt(audio.duration); draw(); });
    audio.addEventListener('play', () => {
      players.forEach((o) => { if (o.audio !== audio && !o.audio.paused) o.audio.pause(); });
      node.classList.add('is-playing'); btn.setAttribute('aria-label', 'Pausar ' + tr.title);
      current = player; document.body.classList.add('is-live');
    });
    const stop = () => {
      node.classList.remove('is-playing'); btn.setAttribute('aria-label', 'Reproducir ' + tr.title);
      if (current === player) { current = null; document.body.classList.remove('is-live'); }
      refresh();
    };
    audio.addEventListener('pause', stop);
    audio.addEventListener('ended', () => { audio.currentTime = 0; stop(); });

    btn.addEventListener('click', () => { if (audio.paused) { connect(audio); audio.play(); } else audio.pause(); });
    q('.track__skip').addEventListener('click', () => { if (audio.duration) audio.currentTime = Math.min(audio.duration - 0.1, audio.currentTime + 10); refresh(); });

    function seekAt(clientX) {
      const r = wave.getBoundingClientRect(), p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      if (audio.duration) { audio.currentTime = p * audio.duration; refresh(); }
    }
    wave.addEventListener('pointerdown', (e) => {
      wave.setPointerCapture(e.pointerId); seekAt(e.clientX);
      const move = (ev) => seekAt(ev.clientX);
      const up = () => { wave.removeEventListener('pointermove', move); wave.removeEventListener('pointerup', up); };
      wave.addEventListener('pointermove', move); wave.addEventListener('pointerup', up);
    });
    wave.addEventListener('keydown', (e) => {
      if (!audio.duration) return;
      if (e.key === 'ArrowRight') audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
      else if (e.key === 'ArrowLeft') audio.currentTime = Math.max(0, audio.currentTime - 5);
      else if (e.key === ' ' || e.key === 'Enter') { if (audio.paused) { connect(audio); audio.play(); } else audio.pause(); }
      else return;
      e.preventDefault(); refresh();
    });

    const player = { audio, refresh, draw };
    players.push(player);
    window.addEventListener('resize', draw);
    requestAnimationFrame(draw);
  });

  /* ---------- Bucle de animación ---------- */
  const ring = document.getElementById('ring');
  let angle = 0, level = 0, last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const playing = current && !current.audio.paused;
    let target = 0, spectrum = null;
    if (playing) {
      if (analyser) {
        analyser.getByteFrequencyData(bins); spectrum = bins;
        let s = 0; for (let i = 1; i < 24; i++) s += bins[i]; target = Math.min(1, Math.pow(s / (23 * 255), 1.4) * 1.9);
      } else target = 0.45 + 0.25 * Math.sin(now / 180) * Math.sin(now / 470);
    }
    level += (target - level) * (target > level ? 0.45 : 0.12);
    rootEl.style.setProperty('--level', level.toFixed(3));

    if (!reduced) { angle = (angle + dt * (7 + level * 70)) % 360; ring.style.transform = `rotate(${angle}deg)`; }

    const mid = (N - 1) / 2, ts = now / 1000;
    bars.forEach((h, i) => {
      let v;
      if (playing && spectrum) { const b = 2 + Math.round((Math.abs(i - mid) / mid) * 52); v = Math.pow(spectrum[b] / 255, 1.6) * 1.15; }
      else if (playing) v = 0.35 + 0.3 * Math.sin(ts * 7 + i * 0.7) * Math.sin(ts * 2.3 + i * 0.25);
      else v = reduced ? 0.15 : 0.12 + 0.1 * (0.5 + 0.5 * Math.sin(ts * 1.6 - i * 0.32));
      v = Math.max(0.04, Math.min(1, v));
      h.v += (v - h.v) * 0.35;
      h.set(h.v);
    });
    if (spawnBubble && !reduced) {
      if (Math.random() < dt * (playing ? 2 + level * 26 : 0.8)) spawnBubble();
      tickRising(dt, ts);
    }

    if (playing) current.refresh();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
