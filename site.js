// Plays only the demo you are looking at, and gives every demo a pause button.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const film = document.querySelector('.film'), worlds = film ? [...film.querySelectorAll('.world')] : [];
const pinned = film && !still && CSS.supports('animation-timeline: view()');
const vids = [...document.querySelectorAll('video')].map(v => {
  const b = document.createElement('button');
  b.className = 'toggle'; b.type = 'button';
  const o = { v, stopped: still, seen: false };
  o.sync = () => { o.seen && !o.stopped ? v.play().catch(() => {}) : v.pause(); b.textContent = o.stopped ? 'Play demo' : 'Pause demo'; };
  b.onclick = () => { o.stopped = !o.stopped; o.sync(); };
  v.after(b); o.sync();
  return o;
});
const set = (o, seen) => { if (o.seen !== seen) { o.seen = seen; o.sync(); } };
if (pinned) {
  const tick = () => {
    const p = scrollY / (film.offsetHeight - innerHeight) * 100, on = p > 101.5 ? -1 : Math.min(3, Math.floor((p - 29) / 19));
    worlds.forEach((w, i) => { const o = vids.find(o => w.contains(o.v)); o && set(o, i === on); });
  };
  // keyboard focus brings its scene on screen
  const key = (el, y) => el.addEventListener('focusin', e => e.target.matches(':focus-visible') && scrollTo(0, y()));
  worlds.forEach((w, i) => key(w, () => (film.offsetHeight - innerHeight) * (.4 + i * .19)));
  key(document.querySelector('.flood'), () => document.documentElement.scrollHeight);
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
} else {
  const io = new IntersectionObserver(es => es.forEach(e => set(vids.find(o => o.v === e.target), e.isIntersecting)), { threshold: .35 });
  vids.forEach(o => io.observe(o.v));
}
