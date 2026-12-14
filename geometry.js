const root = document.querySelector('.geometry');
const buttons = root.querySelectorAll('.sample-nav button');
const runs = root.querySelectorAll('.run');
buttons.forEach((button, i) => button.onclick = () => {
  buttons.forEach((b,j) => b.setAttribute('aria-pressed',i===j));
  runs.forEach((run,j) => run.hidden = i!==j);
});
for (const button of root.querySelectorAll('.expand')) {
  button.onclick = () => {
    const open = button.previousElementSibling.classList.toggle('expanded');
    button.setAttribute('aria-expanded',open);
    button.textContent = open ? 'Collapse code' : 'Expand code';
  };
}

const canvas = root.querySelector('canvas');
const ctx = canvas.getContext?.('2d');
if (ctx) {
  root.querySelector('.cloud-description').hidden = true;
  root.querySelector('.cloud-tools').hidden = canvas.hidden = false;
  const clouds = JSON.parse(document.getElementById('cloud-data').textContent);
  const samples = root.querySelectorAll('.cloud-samples button');
  let selected = 0;
  let yaw, pitch, scale;
  function draw() {
    const w = canvas.width, h = canvas.height;
    const points = clouds[selected];
    const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch);
    const size = Math.min(w,h)*scale*.39;
    const pixel = Math.max(1,h/380);
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle = '#275f64';
    for (let i=0;i<points.length;i+=3) {
      const x=points[i], y=points[i+1], z=points[i+2];
      const depth = z*a-x*b;
      ctx.globalAlpha = .52+.29*(y*d+depth*c);
      ctx.fillRect(w/2+(x*a+z*b)*size,h/2-(y*c-depth*d)*size,pixel,pixel);
    }
  }
  function reset() { yaw=-.55; pitch=.32; scale=1; draw(); }
  function zoom(factor) { scale=Math.max(.35, Math.min(5,scale*factor)); draw(); }
  const [minus,plus,home] = root.querySelectorAll('.cloud-tools > button');
  minus.onclick=()=>zoom(.8);
  plus.onclick=()=>zoom(1.25);
  home.onclick=reset;
  samples.forEach((button,index)=>{
    button.onclick=()=>{
      samples[selected].setAttribute('aria-pressed','false');
      selected=index;
      button.setAttribute('aria-pressed','true');
      reset();
    };
  });
  // A touch drag can suppress Chrome's next compatibility click.
  home.onpointerup=e=>{ if (e.pointerType==='touch') reset(); };
  let lastX, lastY;
  canvas.onpointerdown=e=>{
    if (!e.isPrimary) return;
    lastX=e.clientX;
    lastY=e.clientY;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if (!e.isPrimary || !canvas.hasPointerCapture(e.pointerId)) return;
    yaw+=(e.clientX-lastX)*.012;
    pitch+=(e.clientY-lastY)*.012;
    lastX=e.clientX;
    lastY=e.clientY;
    draw();
  };
  canvas.onkeydown=e=>{
    if (e.key==='Home') { e.preventDefault(); reset(); return; }
    if (e.key==='+' || e.key==='-') return zoom(e.key==='+'?1.25:.8);
    if (!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    yaw+=(e.key==='ArrowRight')*.15-(e.key==='ArrowLeft')*.15;
    pitch+=(e.key==='ArrowDown')*.15-(e.key==='ArrowUp')*.15;
    draw();
  };
  reset();
  new ResizeObserver(()=>{
    const ratio=Math.min(devicePixelRatio,2);
    canvas.width=canvas.clientWidth*ratio;
    canvas.height=canvas.clientHeight*ratio;
    draw();
  }).observe(canvas);
}
