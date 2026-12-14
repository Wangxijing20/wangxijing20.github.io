const viewer = document.querySelector('dialog');
const area = viewer.querySelector('.zoom-area');
const [minus, plus, close] = viewer.querySelectorAll('button');
let scale;
function zoom(factor) {
  scale = Math.max(1, Math.min(10, scale * factor));
  area.firstChild.style.width = scale * 100 + '%';
  minus.disabled = scale === 1;
  plus.disabled = scale === 10;
}
for (const trigger of document.querySelectorAll('.zoom-figure')) {
  trigger.onclick = () => {
    const image = trigger.querySelector('img').cloneNode();
    area.replaceChildren(image);
    viewer.showModal();
    scale = 1;
    zoom(1);
    area.scrollTo(0,0);
    close.focus();
  };
}
minus.onclick = () => zoom(1/1.5);
plus.onclick = () => zoom(1.5);
close.onclick = () => viewer.close();
for (const type of ['contextmenu','dragstart']) {
  document.addEventListener(type, event => {
    if (event.target.closest('img,video,.zoom-figure,.current-frame .media,.zoom-area')) event.preventDefault();
  });
}
