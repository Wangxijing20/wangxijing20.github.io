'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), file=i=>i===1?'img/night.png':'img/'+i+'.webp'
const icons={prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',play:'<path fill="currentColor" stroke="none" d="M5.8 3 21 12 5.8 21Z"/>',expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',moon:'<path d="M20.7 14a9 9 0 0 1-10.6-11A9.2 9.2 0 1 0 20.7 14Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2 6.3 6.3m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'
$$('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i))
$('#menu').onclick=()=>{const v=$('#links').classList.toggle('open');$('#menu').setAttribute('aria-expanded',v);$('#menu').textContent=v?'Close':'Menu'}
function nav(target,fn,label){
 const n=$(target);n.innerHTML='<button aria-label="Previous '+label+'">'+icon('prev')+'</button><button aria-label="Next '+label+'">'+icon('next')+'</button>'
 n.firstChild.onclick=()=>fn(-1);n.lastChild.onclick=()=>fn(1)
}
function selected(parent,index){$$(parent+' button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))}
function buttons(sel,labels,cb){const el=$(sel);labels.forEach((label,i)=>{let b=document.createElement('button');b.innerHTML=label;b.onclick=()=>cb(i);el.append(b)})}
const captions={0:'The south campus boiler house in daylight',1:'The south campus boiler house at night',9:'Industrial conversions',10:'Gabled volumes, inserted rooms, a courtyard and bridges',12:'Exploded axonometry · Original floor annotations',82:'Renewal and addition strategies',83:'A maker’s day · Annotated axonometry and sections',50:'A maker’s day, original design scenario',80:'Campus context',81:'The new workshop on the south yard'}
function art(el,id,cap){
 captions[id]=cap;el.dataset.img=id;el.setAttribute('aria-label','Enlarge · '+cap)
 let img=el.querySelector('img')
 if(!img){
  img=new Image()
  img.loading='lazy'
  el.innerHTML='<span class="full">'+icon('expand')+'</span>'
  el.prepend(img)
 }
 img.alt=cap
 img.src=file(id)
 el.onclick=()=>inspect(id,cap)
}
$$('.art[data-img]').forEach(b=>art(b,+b.dataset.img,b.dataset.cap))
$$('[data-open]').forEach(b=>b.onclick=()=>inspect(+b.dataset.open))
let light=1
const daytime=$('#day')
daytime.src=file(0)
$$('[data-light]').forEach(b=>b.onclick=()=>{
 light=Number(b.dataset.light==='night')
 $('#hero').classList.toggle('light',!light)
 selected('.switch',light)
 $('.heroView').setAttribute('aria-label','Enlarge · '+captions[light])
})
$('.heroView').onclick=$('.hero>.full').onclick=()=>inspect(light)
const changes=[
 ['Chimney','Reinforce the shaft and cut a vertical opening for a lift. A lookout at the top gives visitors a view over the campus.'],
 ['Coal conveyor ramp','Remove the conveyor roof and keep the incline. The route that once carried coal becomes an outdoor walk above the yard.'],
 ['Desulfurization chamber','Replace the brick enclosure with a glass curtain wall. The chamber opens visually to the space around it.'],
 ['Coal-fired boilers','Fit a café inside the boiler shells. An exhibition walk wraps around them, giving diners and gallery visitors different views of the same machinery.'],
 ['Desulfurization pipes','Cut openings into the cylindrical walls for doors and counters. The remaining curved surfaces define the edges of the bar.'],
 ['Rear hall','Use curved partitions to divide the hall into market stalls where makers can display and sell their work.']
]
changes.forEach(([name,txt],i)=>{
 const el=document.createElement('div');el.className='option'
 el.innerHTML='<button aria-controls="change'+i+'" aria-expanded="false">'+name+'</button><p hidden id="change'+i+'">'+txt+'</p>'
 el.firstChild.onclick=()=>convertPart(i);$('#choices').append(el)
})
function convertPart(i){
 const id=3+i;const name=changes[i][0]
 $$('.option').forEach((el,j)=>{el.firstChild.setAttribute('aria-expanded',i===j);el.lastChild.hidden=i!==j})
 const a=$('#component')
 a.innerHTML='<button class="diagram" aria-label="Open '+name+' conversion drawing"><img alt="'+name+' highlighted on the site" src="'+file(id)+'" style="transform:translateY(-'+[21,20.5,20.4,14.8,14.8,14.8][i]+'%);clip-path:inset(0 0 '+[39.5,41,41,50.2,49,49][i]+'% 0)"></button><button class="textlink">See conversion steps</button>'
 a.querySelectorAll('button').forEach(b=>b.onclick=()=>inspect(id,name+' · '+changes[i][1]))
 const add=document.createElement('button')
 const pairing=[[1,'Night view'],[66,'Walkway film'],[2,'Courtyard view'],[54,'Café interior'],[49,'Counter detail'],[60,'Shop interior']][i]
 add.textContent=pairing[1];add.className='textlink related'
 add.onclick=()=>{
   if(i===1){chooseFilm(4);$('#player').scrollIntoView({block:'center'});startFilm()}
   else inspect(pairing[0],pairing[1])
 }
 a.append(add)
}
convertPart(0)
let level=0
const centers=[.5,.122,.286,.448,.612,.783]
// The original board is shown intact in Full drawing. Keep its right-hand
// panel as the coordinate frame in the floor navigator and detail viewer.
const panel={x:508/1448,y:16/2048,w:922/1448,h:1732/2048}
const ranges=[[0,1],[.002,.193],[.183,.387],[.331,.506],[.491,.658],[.64,.929]]
const axImage=$('#axView img')
function panelBox(img){
 return {w:img.naturalWidth*panel.w,h:img.naturalHeight*panel.h,x:img.naturalWidth*panel.x,y:img.naturalHeight*panel.y}
}
function locate(i){
 level=i;selected('#levels',i)
 $('#pairPlan').textContent=['Compare with sections','Compare with sections','Open fourth-floor plan','Open third-floor plan','Open second-floor plan','Open ground-floor plan'][i]
 const w=$('#axView').clientWidth,h=$('#axView').clientHeight
 const box=axImage.naturalWidth?panelBox(axImage):{w:922,h:1732}
 const iw=i?w:Math.min(w,h*box.w/box.h),ih=iw*box.h/box.w
 const x=(w-iw)/2,y=i?Math.max(h-ih,Math.min(0,h/2-ih*centers[i])):(h-ih)/2
 Object.assign(axImage.style,{width:iw/panel.w+'px',left:x-iw*panel.x/panel.w+'px',top:y-ih*panel.y/panel.h+'px',clipPath:'inset('+[panel.y,1-panel.x-panel.w,1-panel.h-panel.y,panel.x].map(v=>(100*v)+'%').join(' ')+')'})
 const band=$('#axView .band');band.hidden=!i
 const [start,end]=ranges[i]
 Object.assign(band.style,{top:(y+start*ih)+'px',height:((end-start)*ih)+'px'})
}
axImage.addEventListener('load',()=>locate(level))
buttons('#levels',['All','Roof','4F','3F','2F','1F'],locate)
new ResizeObserver(()=>locate(level)).observe($('#axView'))
$('#pairPlan').onclick=()=>{const idx=[5,5,4,3,2,1][level];plan(idx);$('#drawings').scrollIntoView()}
$('#axView button').onclick=()=>inspect(12,captions[12],level)
const views=['The spiral stair at the chimney','Bridges crossing the central atrium','Stair and pipework in the boiler hall','Glazed maker rooms above the court','The brick hall and exhibition gallery','Workstations beside the shared stair','A meeting pod off the bridge','Looking down through the atrium','Daylight in the sunken hall','A counter at the base of the chimney']
let view=1
function scene(i){
 view=(i+views.length)%views.length
 art($('#scene'),40+view,views[view]);$('#sceneCap').textContent=views[view];selected('#thumbs',view)
}
buttons('#thumbs',views.map((t,i)=>'<img loading="lazy" src="'+file('t'+(40+i))+'" alt="'+t+'">'),scene)
nav('#galleryNav',d=>scene(view+d),'interior');scene(view)
const days=[
 ['07:30','Coffee','At the chimney base','At the foot of the chimney, a maker takes a seat at a counter set into the curved wall. The hall comes into view over morning coffee.',49,51],
 ['09:50','Pitch','A public pitch','The steps of the sunken hall double as seats. People arriving from the courtyard can stop to hear a team present its work.',48,52],
 ['11:30','Lunch','The boiler café','Lunch takes place inside a converted boiler. Outside the café, a gallery walk follows the equipment’s perimeter.',54,53],
 ['14:30','Studio','Work at a shared bench','On the third floor, the team returns to the open studio. Desks face a glazed room across the circulation route.',45,55],
 ['16:20','Exercise','A break on the second floor','Exercise equipment lines the open edge of the gym, overlooking the spaces below.',57,56],
 ['18:30','Walk','Out into the courtyard','After dinner, the route outside passes the preserved industrial walls. A roof garden offers another place to pause.',2,58],
 ['20:30','Shop','The maker shop','The shop brings finished work into the public part of the building. Visitors can browse the objects made upstairs.',60,59],
 ['Close','Discussion','A room for the team','The day ends in a glazed meeting pod. A short bridge separates the room from the shared work floor while keeping the hall in view.',46,61]]
let stage=0
function day(i){
 stage=(i+days.length)%days.length
 const [time,,title,desc,id,sketch]=days[stage]
 selected('#timeline',stage);art($('#activity'),id,title)
 $('#dayCopy').innerHTML='<span class="when">'+(stage===7?'End of day':time)+'</span><h3>'+title+'</h3><p>'+desc+'</p>'
 $('#card').onclick=()=>inspect(sketch,title+' · Original scenario')
}
buttons('#timeline',days.map((d,i)=>'<b>'+(i===7?'Wrap-up':d[0])+'</b>'+d[1]),day);nav('#dayNav',d=>day(stage+d),'activity');day(0)
const drawings=[
 [31,'Site plan','The two halls and the former conveyor ramp within the campus.'],
 [32,'Ground','Entrances, public services and the market occupy the ground floor.'],
 [33,'2F','The gym and maker studios face the boiler café across the courtyard.'],
 [34,'3F','Open work areas, meeting rooms and the boiler gallery.'],
 [35,'4F','Workrooms and bridges on the uppermost floor.'],
 [36,'Sections','Sections A–A and B–B through the halls and central chimney.'],
 [39,'Façade','The support frame and external screen in detail.'],
 [80,'Context','Six studies of buildings around the south campus site.'],
 [81,'South yard','The glazed entrance and new workshop seen from the south.']]
function plan(i){
 const [id,name,cap]=drawings[i];selected('#plans',i)
 art($('#plan'),id,name+' · '+cap);$('#planCap').textContent=cap
 $('#zoomPlan').onclick=()=>$('#plan').click()
}
buttons('#plans',drawings.map(d=>d[1]),plan);plan(1)
let library
function loadHls(){
 if(!library)library=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='hls.light.min.js'
  script.onload=resolve
  script.onerror=()=>{library=null;reject(new Error('HLS unavailable'))}
  document.head.append(script)
 })
 return library
}
function release(){fullVideo?.destroy();fullVideo=null}
function retry(){
 release()
 statusText.hidden=false;statusText.textContent='Film unavailable. Select a scene or retry.'
 playButton.hidden=false;statusText.style.top='78%'
}
const player=$('#movie'),statusText=$('#filmStatus'),playButton=$('#playFilm')
const films=[['Full walkthrough','01:41',0],['Night to day','00:10',63],['Day to night','00:10',64],['Glass façade','00:06',65],['Raised walkway','00:10',66],['Rear courtyard','00:06',67]]
let film=0,revision=0,fullVideo
function chooseFilm(i){
 revision++;film=i;player.pause();release();player.controls=false
 statusText.style.top='50%';player.removeAttribute('src');player.poster=file(films[i][2]);player.load()
 player.setAttribute('aria-label',films[i][0]+' · architectural film')
 $('#filmTime').textContent=films[i][0]+' · '+films[i][1]
 playButton.hidden=false;statusText.hidden=true;selected('#cuts',i)
}
async function startFilm(){
 const request=++revision
 playButton.hidden=true;statusText.hidden=false;statusText.textContent='Loading film…'
 try{
  let src=film?'clip'+film+'.mp4':'film/full.m3u8'
  if(request!==revision)return
  player.controls=true
  if(film||player.canPlayType('application/vnd.apple.mpegurl')){
   player.src=src
  }else{
   await loadHls()
   if(request!==revision)return
   if(!Hls.isSupported())throw new Error('MediaSource unavailable')
   const h=fullVideo=new Hls({maxBufferLength:15,maxMaxBufferLength:25})
   h.on(Hls.Events.ERROR,(_,e)=>{if(e.fatal&&request===revision)retry()})
   h.loadSource(src);h.attachMedia(player)
  }
  statusText.hidden=true
  await player.play()
 }catch(e){
  if(request!==revision)return
  if(e.name==='NotAllowedError'){player.controls=true;statusText.hidden=true;return}
  retry()
 }
}
buttons('#cuts',films.map(([name,len,img])=>'<img loading="lazy" alt="" src="'+file(img)+'"><span>'+name+'</span><small>'+len+'</small>'),i=>{chooseFilm(i);startFilm()})
chooseFilm(0);playButton.onclick=startFilm
$('#watch').onclick=()=>{chooseFilm(0);$('#player').scrollIntoView({block:'center'});startFilm()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause()})
// Pan, two-finger pinch and keyboard navigation in source-image coordinates.
const dlg=$('#lightbox'),vp=$('#viewport'),layer=$('#layer')
let iw=1,ih=1,scale=1,left=0,topY=0,min=1,max=16,current,session=0,focusBefore
const pointers=new Map(),clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
function inspect(id,caption=captions[id],floor=0){
 focusBefore=document.activeElement
 player.pause()
 current=id;const ticket=++session
 $('#caption').textContent=caption;layer.replaceChildren()
 dlg.showModal();$('#close').focus({preventScroll:true})
 let img=new Image();img.alt=caption
 img.onload=()=>{
  if(session!==ticket)return
  iw=img.naturalWidth
  ih=img.naturalHeight
  layer.style.width=iw+'px';layer.style.height=ih+'px'
  layer.replaceChildren(img)
  if(id===12){
    const box=panelBox(img);iw=box.w;ih=box.h
    Object.assign(layer.style,{overflow:'hidden',width:iw+'px',height:ih+'px'})
    Object.assign(img.style,{width:img.naturalWidth+'px',height:img.naturalHeight+'px',left:-box.x+'px',top:-box.y+'px'})
  }else if(id===35){
    layer.style.overflow='hidden'
    ih=img.naturalHeight-149;layer.style.height=ih+'px';img.style.height=img.naturalHeight+'px';img.style.top='-149px'
  }else layer.style.overflow='visible'
  fit()
  if(floor){scale=clamp(Math.min(vp.clientWidth/iw,vp.clientHeight/(ih*.33)),min,max);left=(vp.clientWidth-iw*scale)/2;topY=vp.clientHeight/2-ih*scale*centers[floor];paint()}
 }
 img.src=({0:'img/day.webp',12:'img/board.jpg',83:'img/board.jpg'})[id]||file(id)
}
function fit(){
 min=Math.min((vp.clientWidth-16)/iw,(vp.clientHeight-16)/ih,1)
 max=Math.max(2.5,min*6)
 scale=min;left=(vp.clientWidth-iw*scale)/2;topY=(vp.clientHeight-ih*scale)/2;paint()
}
function paint(){
 const w=vp.clientWidth,h=vp.clientHeight,sw=iw*scale,sh=ih*scale
 left=sw<=w?(w-sw)/2:clamp(left,w-sw,0)
 topY=sh<=h?(h-sh)/2:clamp(topY,h-sh,0)
 layer.style.transform='translate('+left+'px,'+topY+'px) scale('+scale+')'
 $('#minus').disabled=scale<=min+.0001;$('#plus').disabled=scale>=max-.0001

}
function zoom(k,x=vp.clientWidth/2,y=vp.clientHeight/2){
 const s=clamp(scale*k,min,max),factor=s/scale
 left=x-(x-left)*factor;topY=y-(y-topY)*factor;scale=s;paint()
}
$('#close').onclick=()=>dlg.close();$('#fit').onclick=fit
$('#plus').onclick=()=>zoom(1.65);$('#minus').onclick=()=>zoom(1/1.65)
dlg.onclose=()=>{session++;pointers.clear();layer.replaceChildren();focusBefore?.focus({preventScroll:true})}
vp.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.002),e.clientX,e.clientY-vp.getBoundingClientRect().top)}
vp.ondblclick=e=>zoom(scale>min*1.2?min/scale:2.7,e.clientX,e.clientY-vp.getBoundingClientRect().top)
function gesture(){
 let [a,b]=pointers.values();if(!b)return [...a,0]
 return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]
}
vp.onpointerdown=e=>{vp.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY])}
vp.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 let [x,y,d]=gesture();pointers.set(e.pointerId,[e.clientX,e.clientY])
 let [a,b,l]=gesture();left+=a-x;topY+=b-y
 if(d>0)zoom(l/d,a,b-vp.getBoundingClientRect().top);else paint()
}
vp.onpointerup=vp.onpointercancel=vp.onlostpointercapture=e=>pointers.delete(e.pointerId)
dlg.onkeydown=e=>{
 const key=e.key
 if(['+','='].includes(key))zoom(1.55)
 else if(key==='-')zoom(1/1.55)
 else if(key==='0')fit()
 else if(key.startsWith('Arrow')){left+=key==='ArrowLeft'?65:key==='ArrowRight'?-65:0;topY+=key==='ArrowUp'?65:key==='ArrowDown'?-65:0;paint()}
 else return
 e.preventDefault()
}
window.addEventListener('resize',()=>{if(dlg.open)fit()})
