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
