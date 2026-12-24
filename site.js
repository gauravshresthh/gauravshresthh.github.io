// Plays only the demo on screen. The reel cuts every 4s, so its demo restarts with each cut.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const go = (v, on) => on ? v.play().catch(() => {}) : v.pause();
const reel = document.getElementById('reel');
if (reel) {
  const frame = reel.parentNode, figs = [...frame.querySelectorAll('figure')];
  let seen = false, held = false, last;
  const sync = () => {
    const on = figs.filter(f => getComputedStyle(f).opacity === '1').pop();
    figs.forEach(f => { const v = f.querySelector('video'); if (f === on && f !== last) v.currentTime = 0; go(v, f === on && seen && !held && !still); });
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
