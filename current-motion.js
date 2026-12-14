const cover = document.querySelector('.current-motion');
const toggle = document.querySelector('.motion-toggle');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let enabled = !preference.matches;
let visible = false;

function label() {
  toggle.textContent = enabled ? 'Pause' : 'Play';
  toggle.setAttribute('aria-label', toggle.textContent + ' research video');
}

function update() {
  label();
  if (!visible || !enabled || document.hidden) {
    cover.pause();
    return;
  }
  if (!cover.hasAttribute('src')) cover.src = cover.dataset.src;
  cover.play().catch(error => {
    if (error.name === 'NotAllowedError') {
      enabled = false;
      label();
    }
  });
}

cover.addEventListener('error', () => {
  cover.hidden = true;
  toggle.hidden = true;
});
toggle.hidden = false;
toggle.onclick = () => { enabled = !enabled; update(); };
preference.onchange = () => { enabled = !preference.matches; update(); };
document.addEventListener('visibilitychange', update);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  update();
}).observe(cover);
update();
