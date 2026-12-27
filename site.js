// Plays only the demo on screen. The reel cuts every 6s, so its demo restarts with each cut.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const go = (v, on) => on ? v.play().catch(() => {}) : v.pause();
// Sound. Off until someone turns it on. Effects are made here with Web Audio; the music is two files.
const sound = (() => {
  const AC = window.AudioContext || window.webkitAudioContext, on = () => root.dataset.sound === 'on', root = document.documentElement, subs = [];
  if (!AC) return { on: () => false, play() {}, watch() {}, set() {}, ready: false };
  try { root.dataset.sound = localStorage.sound === 'on' ? 'on' : 'off'; } catch { root.dataset.sound = 'off'; }
  let ac, fx, hiss, last = 0;
  // iPhones mute Web Audio when the ring switch is on silent, unless the page says it plays media
  const media = v => { try { if (navigator.audioSession) navigator.audioSession.type = v ? 'playback' : 'auto'; } catch {} };
  const wake = () => {
    media(true);
    if (!ac) {
      ac = new AC(); fx = ac.createGain(); fx.gain.value = .5; fx.connect(ac.destination);
      hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state !== 'running') ac.resume().then(() => subs.forEach(f => f())).catch(() => {});
    return ac;
  };
  const env = (t, peak, len, rise = .004) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + rise); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(fx); return g; };
  const tone = (from, to, len, peak, type = 'sine', wait = 0, rise) => { const t = ac.currentTime + wait, o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len); o.connect(env(t, peak, len, rise)); o.start(t); o.stop(t + len + .02); };
  const air = (from, to, len, peak, rise) => { const t = ac.currentTime, n = ac.createBufferSource(), b = ac.createBiquadFilter(); n.buffer = hiss; n.loop = true; b.type = 'bandpass'; b.Q.value = 1.1; b.frequency.setValueAtTime(from, t); b.frequency.exponentialRampToValueAtTime(to, t + len); n.connect(b).connect(env(t, peak, len, rise)); n.start(t); n.stop(t + len + .02); };
  const kit = {
    tick: () => tone(1500, 1150, .045, .07, 'triangle'),
    pop: () => { tone(300, 640, .09, .3); tone(1200, 1700, .05, .06, 'triangle', .03); },
    chime: () => [659, 988, 1319].forEach((f, i) => tone(f, f, .5, .14, 'triangle', i * .075)),
    swish: () => air(500, 2600, .42, .16, .2),
    rise: () => { air(260, 5200, 1.1, .2, .8); tone(150, 760, 1.05, .09, 'sine', 0, .7); },
    bloom: () => { [392, 494, 587, 784, 988].forEach((f, i) => tone(f, f, 1.7, .1, 'triangle', i * .06)); tone(110, 55, .7, .4); },
  };
  return {
    ready: true, on, wake, watch: f => subs.push(f),
    set(v) { root.dataset.sound = v ? 'on' : 'off'; try { localStorage.sound = v ? 'on' : 'off'; } catch {} if (v) wake(); subs.forEach(f => f()); if (v) kit.chime(); else media(false); },
    play(name) { if (!on() || !ac || ac.state !== 'running' || document.hidden) return; const n = performance.now(); if (name === 'tick' && n - last < 60) return; last = n; kit[name](); },
  };
})();
if (sound.ready) {
  const b = document.createElement('button'), tell = () => { const v = sound.on(); b.setAttribute('aria-pressed', v); b.title = v ? 'Turn sound off' : 'Turn sound on'; };
  b.type = 'button'; b.className = 'sound'; b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><g class="waves"><path d="M15.500 9.200a4 4 0 0 1 0 5.600"/><path d="M18.300 6.500a8 8 0 0 1 0 11"/></g><path class="off" d="m16 9.500 5 5m0-5-5 5"/></svg><span>Sound</span>';
  b.onclick = () => sound.set(!sound.on());
  sound.watch(tell); tell(); document.querySelector('.bar nav').append(b);
  // browsers only allow sound after a click, a key press or, on phones, a finger lifting off
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(k => addEventListener(k, () => sound.on() && sound.wake()));
  const hit = 'a,button';
  if (matchMedia('(hover:hover)').matches) document.addEventListener('pointerover', e => { const a = e.target.closest?.(hit); if (a && !a.contains(e.relatedTarget)) sound.play('tick'); });
  document.addEventListener('pointerdown', e => { const a = e.target.closest?.(hit); if (a && !a.matches('.sound,.music')) sound.play('pop'); });
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.boundingClientRect.top > 80) sound.play('swish'); }), { threshold: .9 }); document.querySelectorAll('main h2').forEach(h => h.closest('.finale') || io.observe(h)); }
}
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
  if (sound.ready) {
    // music for the demos: a 40 second loop at 120 beats a minute, so every 6 second cut lands on the beat
    const b = document.createElement('button'); let quiet = false, tune, load, src, vol;
    const stop = () => { if (!src) return; const t = sound.wake().currentTime, s = src; vol.gain.cancelScheduledValues(t); vol.gain.setValueAtTime(vol.gain.value, t); vol.gain.linearRampToValueAtTime(0, t + .5); s.stop(t + .55); src = null; };
    const music = async () => {
      const want = () => seen && !held && !quiet && sound.on() && !document.hidden && !document.querySelector('.showreel.sounding');
      const v = sound.on() && !quiet; b.textContent = v ? 'Mute music' : 'Play music'; b.setAttribute('aria-pressed', v);
      if (!want()) return stop();
      const ac = sound.wake(); if (src || ac.state !== 'running') return;
      try { load ??= fetch('/audio/demos.m4a').then(r => r.arrayBuffer()).then(d => ac.decodeAudioData(d)); tune = await load; } catch { load = null; return; }
      if (src || !want()) return;
      const cut = figs[0].getAnimations().find(a => a.animationName === 'cut'), t = ac.currentTime;
      src = ac.createBufferSource(); vol = ac.createGain(); src.buffer = tune; src.loop = true; src.loopStart = .1; src.loopEnd = 40.1;
      vol.gain.setValueAtTime(0, t); vol.gain.linearRampToValueAtTime(.55, t + .6); src.connect(vol).connect(ac.destination);
      src.start(t, .1 + ((cut?.currentTime || 0) / 1000) % 40);
    };
    b.type = 'button'; b.className = 'music'; b.onclick = () => { if (sound.on()) quiet = !quiet; else { quiet = false; sound.set(true); } music(); };
    reel.before(b); sound.watch(music); document.addEventListener('visibilitychange', music); setInterval(music, 250); music();
  }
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
  v.src = a.href; v.poster = a.querySelector('img').currentSrc; v.controls = v.playsInline = true; v.volume = .8;
  v.setAttribute('aria-label', 'Reel of nine products');
  // pressing play is a clear yes to sound; the button on the video mutes it again
  const box = document.createElement('div'), b = document.createElement('button'), home = a.closest('.showreel');
  const tell = () => { b.textContent = v.muted ? 'Turn music on' : 'Mute music'; b.setAttribute('aria-pressed', !v.muted); home.classList.toggle('sounding', !v.paused && !v.muted); };
  box.className = 'player'; b.type = 'button'; b.className = 'music'; b.onclick = () => { v.muted = !v.muted; };
  ['volumechange', 'play', 'pause', 'ended'].forEach(k => v.addEventListener(k, tell));
  a.replaceWith(box); box.append(v, b); tell(); v.focus(); v.play().catch(() => { v.muted = true; go(v, true); });
}));
// Closing section: copy the address, and show what time it is where I am.
document.querySelectorAll('[data-copy]').forEach(b => {
  if (!navigator.clipboard) return;
  const label = b.firstElementChild, was = label.textContent; let t;
  b.hidden = false;
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); label.textContent = 'Copied'; } catch { label.textContent = 'Copy failed'; }
    clearTimeout(t); t = setTimeout(() => { label.textContent = was; }, 2000);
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
    if (was >= 0) [[.02, 'swish'], [.44, 'rise'], [.64, 'bloom']].forEach(([p, n]) => was < p && shown >= p && sound.play(n));
    if (shown !== was || sparks.length || (shown > .3 && shown < .86)) draw(shown, dt);
    requestAnimationFrame(tick);
  };
  page.addEventListener('focusin', () => { if (shown < .9) document.getElementById('contact').scrollIntoView({ behavior: 'instant' }); });
  size(); draw(0, 0); addEventListener('resize', size); document.fonts?.ready.then(size);
  new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(tick); } on = v; }).observe(scene);
}
