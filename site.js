// Plays only the demo on screen. The reel cuts every 4s, so its demo restarts with each cut.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const go = (v, on) => on ? v.play().catch(() => {}) : v.pause();
const reel = document.getElementById('reel');
if (reel) {
  const frame = reel.parentNode, figs = [...frame.querySelectorAll('figure')];
  let seen = false, held = false, last;
  const sync = () => {
    const on = figs.filter(f => getComputedStyle(f).opacity === '1').pop();
    figs.forEach(f => { const v = [...f.querySelectorAll('video')].find(v => v.offsetParent); // the one this screen size shows
      f.querySelectorAll('video').forEach(o => o !== v && o.pause()); if (f === on && f !== last) v.currentTime = 0; go(v, f === on && seen && !held && !still); });
    last = on;
  };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; sync(); }).observe(frame);
  frame.addEventListener('animationstart', sync);
  setInterval(() => seen && !held && sync(), 200);
  reel.onclick = () => { held = frame.classList.toggle('paused'); reel.textContent = held ? 'Play' : 'Pause'; reel.setAttribute('aria-pressed', held); sync(); };
}
document.querySelectorAll('.feature video').forEach(v => {
  const b = document.createElement('button'); let held = still, seen = false;
  const sync = () => { go(v, seen && !held); b.textContent = held ? 'Play demo' : 'Pause demo'; };
  b.type = 'button'; b.className = 'pause'; b.onclick = () => { held = !held; sync(); };
  v.closest('.feature').append(b); sync();
  new IntersectionObserver(e => { seen = e[0].isIntersecting; sync(); }).observe(v);
});
// Walkthroughs: swap the poster for the Loom player on click. Without scripts the link opens Loom.
document.querySelectorAll('[data-loom]').forEach(a => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const f = document.createElement('iframe');
  f.src = `https://www.loom.com/embed/${a.dataset.loom}?autoplay=1&hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true`;
  f.title = `${a.dataset.name} walkthrough`; f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true;
  a.replaceWith(f); f.focus();
}));
// Video reel: swap the poster for the player on click. Without scripts the link opens the file.
document.querySelectorAll('[data-video]').forEach(a => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const v = document.createElement('video');
  v.src = a.href; v.poster = a.querySelector('img').currentSrc; v.controls = v.muted = v.playsInline = true;
  v.setAttribute('aria-label', 'Reel of nine products');
  a.replaceWith(v); v.focus(); go(v, true);
}));
// Closing section: copy the address, and show what time it is where I am.
document.querySelectorAll('[data-copy]').forEach(b => {
  if (!navigator.clipboard) return;
  const label = b.firstElementChild; let t;
  b.hidden = false;
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); label.textContent = 'Copied'; } catch { label.textContent = 'Copy failed'; }
    clearTimeout(t); t = setTimeout(() => { label.textContent = 'Copy email'; }, 2000);
  };
});
const clock = document.querySelector('[data-clock]');
if (clock) {
  const tell = () => { clock.textContent = `It's ${new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kathmandu', hour: 'numeric', minute: '2-digit' })} here in Kathmandu`; };
  tell(); setInterval(tell, 15000);
}
// Closing scene, played by the scroll: letters are built over Kathmandu at night, a light rises from the
// stupa through them, and its trail opens into the yellow page. Skipped when motion is reduced.
const scene = document.querySelector('.finale');
if (scene && !still) {
  scene.classList.add('live');
  if (location.hash === '#contact') requestAnimationFrame(() => document.getElementById('contact').scrollIntoView({ behavior: 'instant' }));
  const pin = scene.querySelector('.pin'), photo = pin.querySelector('.sky img'), cv = pin.querySelector('canvas'), cx = cv.getContext('2d');
  const page = pin.querySelector('.flood'), tail = [pin.querySelector('.write'), pin.querySelector('.where')], ls = [...pin.querySelectorAll('.sky .big i')];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), part = (p, a, b) => clamp((p - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t), out = t => 1 - (1 - t) ** 3, rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  // each letter starts somewhere of its own
  const from = ls.map((_, i) => ({ x: (rnd(i) - .5) * 1.1, y: (rnd(i + 50) - .35) * .9, r: (rnd(i + 90) - .5) * 220, s: mix(.35, 1.9, rnd(i + 130)), d: rnd(i + 170) }));
  let W, H, D, spire, at = [], shown = -1, on = false, sparks = [], headWas = null, then = 0;
  const size = () => {
    W = pin.clientWidth; H = pin.clientHeight; D = Math.min(devicePixelRatio || 1, W < 820 ? 1.5 : 2);
    cv.width = W * D; cv.height = H * D;
    spire = Math.max(.603 * W, .84 * H) * .17;
    ls.forEach(l => { l.style.transform = ''; });
    const o = pin.getBoundingClientRect();
    at = ls.map(l => { const r = l.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; });
    shown = -1;
  };
  const draw = (p, dt) => {
    const rise = part(p, .42, .66), wide = part(p, .6, .86), pan = smooth(part(p, .36, .72)) * H * .16;
    const zoom = 1.12 - .12 * smooth(part(p, 0, .4));
    photo.style.transform = `translateY(${pan}px) scale(${zoom})`; photo.style.transformOrigin = '50% 83%';
    const x = W / 2, base = H - spire + pan, lit = smooth(part(p, .3, .44)), up = rise * rise * (2 - rise), head = mix(base, -H * .25, up);

    // the opening: once the light has passed, its trail widens into the yellow page, from below first
    const w = wide ** 2.6 * W * .95, foot = mix(base, H * 1.15, smooth(part(wide, 0, .5))), L = [], R = [], n = 26;
    for (let k = 0; k <= n; k++) {
      const t = k / n, y = mix(foot, -H * .25, t), h = w * (1 + .9 * (1 - t) ** 2);
      L.push(`${(x - h).toFixed(1)}px ${y.toFixed(1)}px`); R.unshift(`${(x + h).toFixed(1)}px ${y.toFixed(1)}px`);
    }
    page.style.clipPath = wide >= 1 ? 'none' : wide > 0 ? `polygon(${L.join()},${R.join()})` : 'inset(100%)';
    page.style.pointerEvents = wide > .9 ? 'auto' : 'none';
    tail.forEach((e, i) => { const q = out(part(p, .8 + i * .03, .93 + i * .03)); e.style.opacity = q; e.style.translate = `0 ${(1 - q) * 90}px`; });

    // letters: scattered wireframes, assembled, filled, then warmed as the light goes by
    ls.forEach((l, i) => {
      const f = from[i], q = out(part(p, .02 + f.d * .1, .17 + f.d * .1)), k = 1 - q;
      l.style.transform = k ? `translate(${(f.x * W * k).toFixed(1)}px,${(f.y * H * k).toFixed(1)}px) rotate(${(f.r * k).toFixed(1)}deg) scale(${mix(1, f.s, k).toFixed(3)})` : '';
      const fill = smooth(part(p, .27 + i / ls.length * .07, .33 + i / ls.length * .07));
      const near = rise > 0 ? clamp(1 - Math.hypot(at[i][0] - x, Math.max(0, head - at[i][1]) * 1.6) / (W * .42 + 120)) * clamp(up * 5) : 0;
      const c = [234, 240, 244].map((v, m) => Math.round(mix(v, [246, 215, 127][m], near))).join();
      l.style.color = `rgba(${c},${fill})`; l.style.webkitTextStrokeColor = `rgba(${c},${mix(.35, 1, q)})`;
    });

    // light on the city, glow round the head, sparks falling off the trail
    cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
    const glow = (gx, gy, r, a) => { if (a <= 0 || r <= 0) return; const g = cx.createRadialGradient(gx, gy, 0, gx, gy, r); g.addColorStop(0, `rgba(255,236,178,${a})`); g.addColorStop(.18, `rgba(246,215,127,${a * .5})`); g.addColorStop(1, 'rgba(246,190,90,0)'); cx.fillStyle = g; cx.fillRect(gx - r, gy - r, r * 2, r * 2); };
    const m = Math.min(W, H), beat = 1 + .06 * Math.sin(then / 260);
    glow(x, base, m * (.05 + .4 * lit) * beat, lit * (1 - .55 * up));
    glow(x, base, m * .035, lit * (1 - up));
    if (rise > 0 && head > -H * .24) { glow(x, head, m * .42 * beat, .75); glow(x, head, m * .07, 1); }
    if (rise > 0) {
      // the trail: a soft haze, then a thin bright line that sharpens towards the head
      const gone = 1 - part(wide, .25, .6), mid = (head + base) / 2, long = (base - head) / 2, haze = cx.createRadialGradient(0, 0, 0, 0, 0, 1);
      haze.addColorStop(0, `rgba(246,215,127,${.34 * gone})`); haze.addColorStop(1, 'rgba(246,190,90,0)');
      cx.save(); cx.translate(x, mid); cx.scale(m * .17, long * 1.12 + 1); cx.fillStyle = haze; cx.fillRect(-1, -1, 2, 2); cx.restore();
      const ray = cx.createLinearGradient(0, base, 0, head); ray.addColorStop(0, 'rgba(246,190,90,.12)'); ray.addColorStop(.6, 'rgba(246,215,127,.7)'); ray.addColorStop(1, 'rgba(255,248,225,1)');
      cx.fillStyle = ray; const b = Math.max(2, m * .0042);
      cx.beginPath(); cx.moveTo(x - .4, base); cx.quadraticCurveTo(x - b * .5, mid, x - b, head + b); cx.arc(x, head + b, b, Math.PI, 0); cx.quadraticCurveTo(x + b * .5, mid, x + .4, base); cx.fill();
      if (w > 0) { // light spilling from the edges of the opening
        const s = m * .2, g = cx.createLinearGradient(x - w * 1.5 - s, 0, x + w * 1.5 + s, 0), e = s / (w * 3 + 2 * s) + .0001; g.addColorStop(0, 'rgba(246,200,100,0)'); g.addColorStop(Math.min(.5, e), 'rgba(246,215,127,.32)'); g.addColorStop(Math.max(.5, 1 - e), 'rgba(246,215,127,.32)'); g.addColorStop(1, 'rgba(246,200,100,0)');
        cx.globalAlpha = clamp(wide * 5) * (1 - part(wide, .45, .75)); cx.fillStyle = g; cx.fillRect(0, 0, W, H); cx.globalAlpha = 1;
      }
    }
    if (headWas !== null && rise > 0 && rise < 1 && head < headWas) for (let k = Math.min(9, (headWas - head) / 5); k > 0; k--) sparks.push({ x: x + (Math.random() - .5) * 10, y: mix(head, headWas, Math.random()), vx: (Math.random() - .5) * 170, vy: Math.random() * 90 - 30, a: 1, r: .7 + Math.random() * 1.7 });
    headWas = head;
    sparks = sparks.filter(s => s.a > 0).slice(-260);
    sparks.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 260 * dt; s.vx *= .985; s.a -= dt * .75; cx.fillStyle = `rgba(255,222,140,${clamp(s.a)})`; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); });
  };
  const tick = now => {
    if (!on) return;
    const dt = Math.min(.05, (now - then) / 1000 || 0); then = now;
    const goal = clamp(-scene.getBoundingClientRect().top / (scene.offsetHeight - H));
    const was = shown; shown = shown < 0 ? goal : Math.abs(goal - shown) < .0004 ? goal : mix(shown, goal, 1 - .0009 ** dt);
    if (shown !== was || sparks.length || (shown > .3 && shown < .86)) draw(shown, dt);
    requestAnimationFrame(tick);
  };
  page.addEventListener('focusin', () => { if (shown < .9) document.getElementById('contact').scrollIntoView({ behavior: 'instant' }); });
  size(); draw(0, 0); addEventListener('resize', size); document.fonts?.ready.then(size);
  new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(tick); } on = v; }).observe(scene);
}
