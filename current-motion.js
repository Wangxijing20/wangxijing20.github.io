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

// PalXRobot homepage hero: independent from the BackForge research cover.
(()=>{
 const video=document.querySelector(".palx-cover-motion"),button=document.querySelector(".palx-motion-toggle");
 if(!video||!button)return;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");let enabled=!reduced.matches,visible=false;
 function update(){
  button.textContent=enabled?"Pause":"Play";button.setAttribute("aria-label",button.textContent+" PalXRobot cover video");
  if(!visible||!enabled||document.hidden){video.pause();return}
  if(!video.hasAttribute("src"))video.src=video.dataset.src;
  video.play().catch(error=>{if(error.name==="NotAllowedError"){enabled=false;update()}});
 }
 button.hidden=false;button.onclick=()=>{enabled=!enabled;update()};
 video.addEventListener("error",()=>{video.hidden=true;button.hidden=true});
 const onPreference=()=>{enabled=!reduced.matches;update()};
 if(reduced.addEventListener)reduced.addEventListener("change",onPreference);else reduced.addListener(onPreference);
 document.addEventListener("visibilitychange",update);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting&&entry.intersectionRatio>=.25;update()},{threshold:.25}).observe(video);
 update();
})();
