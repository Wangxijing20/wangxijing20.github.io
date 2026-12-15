'use strict';
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
const media=key=>'media/'+key+'.webp';
function picture(id,key,alt){const img=$(id);img.src=media(key);img.alt=alt}
for(const im of all('img[data-key]'))im.src=media(im.dataset.key);
function options(id,render,initial=0){
 const group=all('#'+id+' button');
 function change(i){group.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));render(i,group)}
 group.forEach((b,i)=>{b.onclick=()=>change(i);b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();let j=(i+group.length+(e.key==='ArrowRight'?1:-1))%group.length;group[j].focus();change(j)}});
 change(initial);return change;
}
const pins=all('[data-pin]');
options('base',i=>{
 const [img,cap]=[['site','The river, teaching spaces and village seen along the main axis.'],['map','Select either circle to explore the square or the museum.'],['layers','Exploded view of the landscape, paths and building groups.']][i];
 $('sitePic').classList.toggle('plan',i===1);$('sitePic').classList.toggle('layers',i===2);pins.forEach(p=>p.hidden=i!==1);picture('siteImg',img,['Aerial view of the riverbank','Site plan of the school and village','Site layers'][i]);$('siteCap').textContent=cap;
});
options('connections',i=>{
 const data=[['34','Read from right to left, the diagram traces four stages of the route, from a winding approach to a circular platform in the trees.'],['35','A raised walkway leads from the square across the site to a public space on the village side. The two routes meet at the center of the square.'],['31','The workshops face a second route along the water. Short paths lead from the teaching spaces down to the river.']][i];
 picture('strategy',data[0],data[1]);$('explain').textContent=data[1];
});
const stamp=t=>[Math.floor(t/60),Math.floor(t%60)].map(v=>String(v).padStart(2,'0')).join(':');
function shortcut(id,t,word){const b=$(id);b.hidden=t==null;if(!b.hidden){b.innerHTML=word+' <small>'+stamp(t)+'</small>';b.onclick=()=>watch(t)}}
const selectNode=options('nodes',i=>{
 const [title,copy,img,alt,t]=[
 ['A threshold you walk through','A covered passage extends the gate into the village. The film follows the line of columns past hanging cloth and tables to a drum at the far end.','gate','Village Gate, south elevation',130],
 ['A gathering in the round','The approach opens onto a circle. Timber frames face inward, leaving the center clear for gatherings. From above, the footbridge and the main path form a cross.','top','Temoqe Square, overhead view of the radial paths and pavilions',12],
 ['A bridge into the trees','The last stretch of the path narrows to a bridge. It reaches a circular platform surrounded by forest, with a single triangular pavilion on the line of approach.','forest','Amo Yaobai Museum in the forest',147]][i];
 $('nodeTitle').textContent=title;$('nodeCopy').textContent=copy;picture('nodeImg',img,alt);shortcut('nodePlay',t,'View in film');pins.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pin===i))
},1);
pins.forEach(b=>b.onclick=()=>{selectNode(+b.dataset.pin);$('nodes').scrollIntoView({block:'start'});$('nodes').querySelector('[aria-pressed=true]').focus({preventScroll:true})});
options('cuts',i=>{
 const [z,x,description]=[[1,0,'A continuous section through the square, with the public route above and a second level below.'],[2.55,0,'The footbridge meets the elevated floor of the first timber pavilion.'],[2.55,0.5,'A stair descends beneath the central platform between the two banks of timber frames.'],[2.55,1,'At the edge of the section, smaller shelters sit below the main walkway.']][i];
 $('cut').style.width=z*100+'%';$('cut').style.marginLeft=(1-z)*x*100+'%';$('sectionText').textContent=description
});
const works=[
 ['Rubber','A long passage connects two wings. The central bay opens toward the trees, leaving a broad gap between the rooms on either side.',null],
 ['Amomum','Three groups of rooms share a corridor. Upstairs, a circular arrangement of seats forms a gathering place between the work areas.',53],
 ['Qike Bugu','Two staggered buildings face a shared yard. Their offset ends create smaller outdoor spaces along the edges.',null],
 ['Blacksmithing','The rooms turn around a planted court. In the film, the view moves from a workbench to the fire at the center of the workshop.',35],
 ['Sun drum making','Repeated bays line a central passage. Large round work surfaces and smaller groups of tables give each bay a different layout.',null],
 ['Kandao cloth','The long floor plan pairs an open column grid with enclosed rooms. The film follows the transition from the sheltered work area to the dyeing yard.',71]
];
let current=5;
const floor=options('levels',(i,bs)=>{
 bs[0].textContent='Level 1';bs[1].textContent=current===5?'Alternate plan':'Level 2';
 picture('workImg',current===5?51-i:40+2*current+i,works[current][0]+' · '+bs[i].textContent)
});
options('workshops',i=>{
 current=i;const [name,copy,t]=works[i];$('workTitle').textContent=name;$('workCopy').textContent=copy;$('kind').textContent=i<3?'Production workshop':'Craft workshop';shortcut('workPlay',t,'View in film');floor(0)
},5);
const movie=$('movie'),shots=[[0,'Site and main axis'],[10,'Temoqe Square'],[30,'Gallery walkway'],[35,'Blacksmithing'],[53,'Amomum'],[71,'Weaving and dyeing'],[96,'Timber bays'],[106,'The riverbank'],[130,'Village Gate'],[147,'Amo Yaobai Museum']];
movie.poster=media(8);
function watch(t){$('film').scrollIntoView({block:'start'});movie.currentTime=t;movie.play().catch(()=>{})}
shots.forEach(([t,name])=>{const b=document.createElement('button');b.innerHTML='<time>'+stamp(t)+'</time>'+name;b.onclick=()=>watch(t);$('shots').append(b)});
function highlight(){const i=shots.findLastIndex(([t])=>movie.currentTime>=t);Array.from($('shots').children).forEach((b,j)=>b.setAttribute('aria-current',i===j))}movie.ontimeupdate=highlight;highlight();
all('button[data-time]').forEach(b=>b.onclick=()=>watch(+b.dataset.time));
let started=false;movie.onplay=()=>started=true;
new IntersectionObserver(entries=>{const r=entries[0].intersectionRatio;if(r>.48&&!started&&!matchMedia('(prefers-reduced-motion: reduce)').matches)movie.play().catch(()=>{});if(!r&&!movie.paused)movie.pause()},{threshold:[0,.5]}).observe(movie);
const dialog=$('viewer'),stage=$('stage'),full=$('full'),points=new Map();let z=1,x=0,y=0,base=1;
function paint(){const w=stage.clientWidth,h=stage.clientHeight,W=full.naturalWidth*z*base,H=full.naturalHeight*z*base;x=W<=w?(w-W)/2:Math.min(0,Math.max(w-W,x));y=H<=h?(h-H)/2:Math.min(0,Math.max(h-H,y));full.style.transform='translate('+x+'px,'+y+'px) scale('+z*base+')';$('scale').value=Math.round(z*100)+'%';$('minus').disabled=z<=1;$('plus').disabled=z>=12}
function fit(){if(!full.naturalWidth||!dialog.open)return;base=Math.min(stage.clientWidth/full.naturalWidth,stage.clientHeight/full.naturalHeight);z=1;paint()}
function zoom(f,a=stage.clientWidth/2,b=stage.clientHeight/2){let old=z;z=Math.max(1,Math.min(12,z*f));x=a-(a-x)*z/old;y=b-(b-y)*z/old;paint()}
all('.enlarge').forEach(btn=>{btn.setAttribute('aria-haspopup','dialog');btn.onclick=()=>{const img=btn.querySelector('img');$('imageTitle').textContent=full.alt=img.alt;dialog.showModal();full.onload=fit;full.src=img.src;if(full.complete)fit();$('exit').focus()}});
$('exit').onclick=()=>dialog.close();$('fit').onclick=fit;$('minus').onclick=()=>zoom(1/1.6);$('plus').onclick=()=>zoom(1.6);
window.addEventListener('resize',fit);dialog.onclose=()=>points.clear();dialog.onkeydown=e=>{if(['+','='].includes(e.key))zoom(1.6);if(e.key==='-')zoom(1/1.6)};
stage.onwheel=e=>{e.preventDefault();const r=stage.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.002),e.clientX-r.x,e.clientY-r.y)};
stage.ondblclick=e=>z>1?fit():zoom(2.5,e.offsetX,e.offsetY);
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY])};
stage.onpointermove=e=>{const v=points.get(e.pointerId);if(!v)return;let a=e.clientX,b=e.clientY;if(points.size===1){x+=a-v[0];y+=b-v[1];paint()}else{const q=[...points.values()].find(p=>p!==v),r=stage.getBoundingClientRect();zoom(Math.hypot(a-q[0],b-q[1])/Math.max(1,Math.hypot(v[0]-q[0],v[1]-q[1])),(a+q[0])/2-r.x,(b+q[1])/2-r.y)}points.set(e.pointerId,[a,b])};
stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>points.delete(e.pointerId);
