const preference = matchMedia('(prefers-reduced-motion: reduce)');
const players = new Map();

function manage(video) {
  let visible = false;
  let enabled = !preference.matches;
  let automaticPauses = 0;

  function update() {
    video.autoplay = enabled && visible && !document.hidden;
    if (video.autoplay) {
      video.play().catch(error => {
        if (!['AbortError', 'NotAllowedError'].includes(error.name)) console.error(error);
      });
    } else if (!video.paused) {
      automaticPauses++;
      video.pause();
    }
  }

  video.onpause = () => {
    if (automaticPauses) automaticPauses--;
    else if (video.paused) enabled = false;
  };
  video.onplay = () => { if (!video.paused) enabled = true; };
  preference.addEventListener('change', () => {
    if (preference.matches) { enabled = false; update(); }
  });
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(video);
  return (play, restart) => {
    enabled = play;
    if (restart) video.currentTime = 0;
    update();
  };
}

for (const video of document.querySelectorAll('.bf video')) players.set(video, manage(video));
const demos = [...document.querySelectorAll('.bf-films video')].map(video => players.get(video));
const [play, pause, replay] = document.querySelectorAll('.bf-controls button');
play.onclick = () => demos.forEach(set => set(true));
pause.onclick = () => demos.forEach(set => set(false));
replay.onclick = () => demos.forEach(set => set(true, true));
