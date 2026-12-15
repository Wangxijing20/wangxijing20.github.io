const $=s=>document.getElementById(s),all=s=>Array.from(document.querySelectorAll(s))
const asset=n=>'./assets/'+n
const clock=t=>isFinite(t)?('0'+Math.floor(t/60)).slice(-2)+':'+('0'+Math.floor(t%60)).slice(-2):'00:00'
const svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const run=v=>{v.muted=true;v.play().catch(()=>{})}
const shown=v=>{const r=v.getBoundingClientRect();return !document.hidden&&r.bottom>0&&r.top<innerHeight}
function sync(v){if(!shown(v)||v.hold)v.pause();else if(v.src)run(v)}
const watcher=new IntersectionObserver(items=>items.forEach(e=>sync(e.target)))
function controls(v){
 const bar=document.createElement('div');bar.className='tape'
 bar.innerHTML='<button></button><span></span><input type="range" min="0" max="1" step=".01" value="0" aria-label="Seek through '+v.getAttribute('aria-label')+'"><span></span><button aria-label="Full screen">'+svg('M3 3h7v2H5v5H3zm18 0v7h-2V5h-5V3zM3 21v-7h2v5h5v2zm18 0h-7v-2h5v-5h2z')+'</button>'
 v.after(bar)
 let [play,time,range,end,full]=bar.children
 function state(){play.innerHTML=v.paused?svg('M5 2v20l16-10z'):svg('M5 3h5v18H5zm9 0h5v18h-5z');play.setAttribute('aria-label',(v.paused?'Play ':'Pause ')+v.getAttribute('aria-label'))}
 function tick(){time.textContent=clock(v.currentTime);range.value=v.currentTime}
 function duration(){range.max=v.duration||1;end.textContent=clock(v.duration);if($(v.id+'Time'))$(v.id+'Time').textContent=v.duration?v.duration.toFixed(1)+' s':''}
 v.addEventListener('loadedmetadata',duration);v.addEventListener('timeupdate',tick);v.addEventListener('pause',state);v.addEventListener('play',()=>{state();if(v.hold||!shown(v))v.pause()})
 v.addEventListener('canplay',()=>sync(v));play.onclick=v.onclick=()=>{v.hold=!v.paused;if(v.dataset.film&&!v.getAttribute('src'))place(v,asset(v.dataset.film));sync(v)}
 full.onclick=()=>{if(v.requestFullscreen)v.requestFullscreen().catch(()=>{});else v.webkitEnterFullscreen?.()}
 range.oninput=()=>{if(v.readyState)v.currentTime=Number(range.value)}
 state();tick();duration();watcher.observe(v)
}
all('video').forEach(controls)
document.addEventListener('visibilitychange',()=>all('video').forEach(sync))
function place(v,u,start=0){v.hold=false;v.onloadedmetadata=()=>{if(start)v.currentTime=start;sync(v)};v.src=u;v.load()}
const film=$('film')
sync(film)
const switches=(s,n)=>all('#'+s+' button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))

function ensureVideo(v){if(!v.getAttribute('src'))place(v,asset(v.dataset.film))}
const preloadObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){ensureVideo(e.target);preloadObserver.unobserve(e.target)}
}),{rootMargin:'480px 0px'})
all('[data-film]').forEach(v=>preloadObserver.observe(v))
all('[data-plate]').forEach(b=>b.onclick=()=>{plate(+b.dataset.plate,+b.dataset.area);$('drawings').scrollIntoView()})
all('[data-target]').forEach(b=>b.onclick=()=>{
 const v=$(b.dataset.target),t=+b.dataset.at
 ensureVideo(v);v.hold=false
 if(v.readyState)v.currentTime=t
 else v.onloadedmetadata=()=>{v.currentTime=t;sync(v)}
 const r=v.getBoundingClientRect()
 if(r.top<60||r.bottom>innerHeight)v.scrollIntoView({block:'center'})
 sync(v)
})
const boards=[
 ['technical-analysis-board.png','8000 × 4500','The phone uses a printed image as a reference for placing the model. The project drawing shows the building models, the character rig and the Unity scene used to bring them onto the screen.',
 [['Full drawing',1,.5,.5,'Unity, Vuforia image targets and the mobile interface.'],['Building models',1.98,.35,.55,'The mushroom house, a group of buildings, an earthen house and a section through a dwelling.'],['Character rig',1.97,.35,.80,'The joint rig connects the animated figure to a sequence of ritual gestures.'],['Unity scene',2.55,.613,.224,'The phone preview in Unity shows the roof assembly above the floor plates.'],['Phone views',2.32,.88,.27,'The printed target and the model as seen through the phone.']]],
 ['interaction-flow-board.png','9933 × 5593','The interface drawing follows two kinds of image targets. An architectural drawing leads to a section or an exploded view. A printed motif leads to a moving figure.',
 [['Full drawing',1,.5,.5,'The original wireframe maps the camera, village map and card gallery.'],['Section',1.8,.618,.233,'Follow the upper branch from building recognition to a section and a structural detail card.'],['Exploded view',2.07,.66,.337,'The second branch pairs the exploded model with an annotated axonometric drawing.'],['Cultural motifs',2.22,.53,.50,'The two pattern branches lead to different sequences of movement.'],['Gallery',1.72,.62,.84,'The gallery groups cards by building type.']]]
]
let active=0,k=1,x=.5,y=.5,drag=null
const atlas=$('atlas'),img=$('sheet')
function render(){
 const d=.5/k
 x=Math.min(1-d,Math.max(d,x));y=Math.min(1-d,Math.max(d,y))
 img.style.transform='translate('+((.5-x*k)*100)+'%,'+((.5-y*k)*100)+'%) scale('+k+')'
 atlas.classList.toggle('magnified',k>1);$('level').textContent=Number(k.toFixed(1))+'×'
}
function region(i){
 const r=boards[active][3][i];[k,x,y]=r.slice(1,4)
 $('insight').textContent=r[4];all('#regions button').forEach((b,j)=>{b.classList.toggle('chosen',j===i);b.setAttribute('aria-pressed',i===j)});render()
}
function plate(n,i=0){
 active=n;switches('plates',n);const [file,dims,intro,items]=boards[n]
 if(img.getAttribute('src')!==asset(file))img.src=asset(file);img.alt=intro;$('res').textContent=dims;$('boardIntro').textContent=intro
 $('regions').replaceChildren();items.forEach(([title],j)=>{let b=document.createElement('button');b.textContent=title;b.onclick=()=>region(j);$('regions').append(b)})
 region(i)
}
all('#plates button').forEach((b,i)=>b.onclick=()=>plate(i))
function zoom(f,u=.5,v=.5){const next=Math.max(1,Math.min(8,k*f));x+=(u-.5)*(1/k-1/next);y+=(v-.5)*(1/k-1/next);k=next;if(k===1)region(0);else render()}
$('minus').onclick=()=>zoom(1/1.55);$('plus').onclick=()=>zoom(1.55)
$('expand').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if($('viewer').requestFullscreen)$('viewer').requestFullscreen().catch(()=>window.open(img.src,'_blank','noopener'));else window.open(img.src,'_blank','noopener')}
atlas.onpointerdown=e=>{if(!e.isPrimary)return;atlas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,x,y]}
atlas.onpointermove=e=>{if(!drag||!e.isPrimary)return;x=drag[2]-(e.clientX-drag[0])/atlas.clientWidth/k;y=drag[3]-(e.clientY-drag[1])/atlas.clientHeight/k;render()}
atlas.onpointerup=e=>{if(!drag)return;if(Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5){let r=atlas.getBoundingClientRect();zoom(k>=7.9?.125:2,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}drag=null}
atlas.onpointercancel=()=>drag=null
atlas.onkeydown=e=>{if(['+','=','Enter'].includes(e.key))zoom(1.55);else if(e.key==='-')zoom(1/1.55);else if(e.key==='0')region(0);else if(e.key.startsWith('Arrow')){x+=.15/k*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));y+=.15/k*((e.key==='ArrowDown')-(e.key==='ArrowUp'));render()}else return;e.preventDefault()}

const dialog=$('zoomDialog')
all('[data-zoom]').forEach(b=>b.onclick=()=>{$('zoomImage').src=asset(b.dataset.zoom);dialog.showModal()})
$('closeZoom').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function activeLink(){let which=0;const links=all('.toc a');links.forEach((l,i)=>{if(document.querySelector(l.hash).getBoundingClientRect().top<innerHeight*.36)which=i});if(scrollY+innerHeight>=document.documentElement.scrollHeight-5)which=links.length-1;links.forEach((l,i)=>{if(i===which)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')})}
window.addEventListener('scroll',activeLink,{passive:true})
plate(0);activeLink()
