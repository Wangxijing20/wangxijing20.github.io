const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const menu=$('#menu'),nav=$('#portfolio');
function openMenu(flag){nav.classList.toggle('open',flag);menu.setAttribute('aria-expanded',flag);menu.textContent=flag?'Close':'Menu'}
menu.onclick=()=>openMenu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('header'))openMenu(false)});
const sections=all('main section'),links=all('.chapters a');
function updateChapter(){
 const current=sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.36).pop()||sections[0];
 links.forEach(a=>{const active=a.hash==='#'+current.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',updateChapter,{passive:true});addEventListener('load',updateChapter);
addEventListener('pageshow',()=>requestAnimationFrame(updateChapter));
addEventListener('hashchange',updateChapter);
addEventListener('resize',updateChapter);
const chapterObserver=new IntersectionObserver(updateChapter,{threshold:0,rootMargin:'0px 0px -50px 0px'});
sections.forEach(el=>chapterObserver.observe(el));
updateChapter();
function place(el,[x,y,w,h],W,H){
 Object.assign(el.style,{left:x*100/W+'%',top:y*100/H+'%',width:w*100/W+'%',height:h*100/H+'%'})
}
function group(sel,rows,action,initial=0){
 const root=$(sel);
 const buttons=rows.map(([label],i)=>{
  const b=document.createElement('button');b.innerHTML=label;b.onclick=()=>select(i);
  root.append(b);return b
 });
 function select(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));action(rows[i],i)}
 root.addEventListener('keydown',e=>{
  const key=e.key,n=buttons.length;
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(key))return;
  e.preventDefault();let i=(buttons.indexOf(e.target)+(key==='ArrowLeft'||key==='ArrowUp'?-1:1)+n)%n;
  i=key==='Home'?0:key==='End'?n-1:i;select(i);buttons[i].focus({preventScroll:true})
 });select(initial);return select
}
const modules={
 A:['Bookshop',60,52,187,130],B:['Restaurant',290,51,224,132],
 C:['Aquaculture centre',60,182,187,122],D:['Greenhouse',60,305,187,131],
 E:['Processing plant',60,438,187,143],F:['Handicraft pavilion',60,584,187,145],
 G:['Study room',285,184,235,128],H:['Second-hand market',283,312,237,194],I:['Outdoor theatre',282,510,238,216]
};
const combos=[["A+B",15,62,220,102.5],["G+D",15,164.5,220,102.5],["B+B",15,267,220,102.5],["B+C",15,369.5,220,102.5],["D+E",15,472,220,102.5],["E+F",15,574.5,220,102.5],["A+B+C",245,62,325,153.75],["D+G+I",245,215.75,325,153.75],["H+A+B",245,369.5,325,153.75],["D+B+B",245,523.25,325,153.75],["C+B+E+D",580,62,400,205],["G+A+B+C",580,267,400,205],["G+A+B+C+B+B+D",580,472,400,205]];
const srcFor=id=>/^(site[0-4]|state[0-5]|idea[0-2]|join[0-9]+|[A-I]|key|sheet|pairs|stack[0-5]|transfer|lift[0-3])$/.test(id)?'drawings/'+id+'.svg':'media/'+id+'.webp';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const routeStops=[
 ['Approach',255,751,'site0','Street entrance','Three paths meet on the outer ring. Trees mark the edge where the street gives way to the market.'],
 ['Platform',565,606,'site1','The main disc','A circular path runs between the stalls and the theatre. Steps around the rim double as seating.'],
 ['Lift',771,516,'site2','Lift landing','A smaller platform links the decks. People and goods travel on separate carriers around a shared shaft.'],
 ['Rings',893,322,'site3','Concentric rings','Each ring turns around the same centre. Where the red and blue sectors meet, two rooms can share a passage.'],
 ['Garden',1175,321,'site4','The greenhouse','Paths through the planting beds converge on a greenhouse at the centre of the garden.']
];
const ctx=$('#path').getContext('2d');
let stop=0,routeTimer,routeFrame,progress=0;
function drawPath(dist){
 const points=routeStops.map(s=>s.slice(1,3));
 const bends=[[346,647],[677,603],[884,464],[1081,253]];
 ctx.setTransform(ctx.canvas.width/1565,0,0,ctx.canvas.height/895,0,0);ctx.clearRect(0,0,1565,895);
 function line(n,stroke,width,dash=[]){
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(let i=0;i<n;i++){const a=points[i],b=points[i+1],f=Math.min(n-i,1);const p=bends[i];for(let step=1;step<=30;step++){const t=Math.min(f,step/30),q=1-t;ctx.lineTo(q*q*a[0]+2*t*q*p[0]+t*t*b[0],q*q*a[1]+2*t*q*p[1]+t*t*b[1]);if(t>=f)break}}
  ctx.setLineDash(dash);ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.lineJoin='round';ctx.stroke()
 }
 line(4,'#302b2777',8);line(4,'#fff',5,[12,10]);line(dist,'#fff',12);line(dist,'#a23b2c',7)
}
function endTour(){clearTimeout(routeTimer);routeTimer=null;$('#playTour').textContent=stop===4?'Replay route':'Play route'}
function queueTour(){clearTimeout(routeTimer);$('#playTour').textContent='Pause route';routeTimer=setTimeout(()=>{if(stop===4){endTour();return}locate(stop+1,true);if(stop===4)endTour();else queueTour()},4400)}
function locate(i,play=false){
 stop=i;if(!play)endTour();
 const [name,x,y,id,title,copy]=routeStops[stop];
 for(let sel of ['#stops','#stopNames'])[...$(sel).children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('#tourTitle').textContent=title;$('#tourText').textContent=copy;
 const b=$('#tourArt');b.dataset.img=id;b.dataset.caption=title;b.setAttribute('aria-label','Enlarge · '+title);
 let art=new Image();art.src=srcFor(id);art.alt=title;b.replaceChildren(art);
 if(!reduced.matches)b.animate([{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:380});
 cancelAnimationFrame(routeFrame);const start=performance.now(),prev=progress;
 function tick(t){let f=reduced.matches?1:clamp01((t-start)/620);progress=prev+(stop-prev)*f*(2-f);drawPath(progress);if(f<1)routeFrame=requestAnimationFrame(tick)}
 routeFrame=requestAnimationFrame(tick)
}
routeStops.forEach(([name,x,y],i)=>{
 for(let sel of ['#stops','#stopNames']){const b=document.createElement('button');b.type='button';b.textContent=sel==='#stops'?String(i+1):name;
 if(sel==='#stops'){b.style.left=x/15.65+'%';b.style.top=y/8.95+'%';b.setAttribute('aria-label','View '+name.toLowerCase()+' study')}
 b.onclick=()=>locate(i);$(sel).append(b)}
});
$('#playTour').onclick=()=>{if(routeTimer)endTour();else{if(stop===4)locate(0);queueTour()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)endTour()});
locate(0);
const scenes=[
 ['Bookshop and restaurant','A short covered passage joins the two entrances. Diners can step into the bookshop without returning to the main path.'],
 ['Study room and greenhouse','The planting beds sit just outside the study room. A class can move out to the greenhouse through the narrow link.'],
 ['Two restaurants','A long passage connects two dining rooms. Each has a separate entrance on the platform.'],
 ['Fish farm and restaurant','The tanks sit beside the dining room. Visitors can see where the fish are raised before they sit down to eat.'],
 ['Greenhouse and processing plant','Growers can take a harvest directly into the adjoining processing room.'],
 ['Workshop and processing plant','Two domed shelters meet at a common entrance, giving the craft workshop access to the processing floor.'],
 ['Bookshop, restaurant and fish farm','The restaurant occupies the middle of the group. One passage leads to the bookshop and the other to the fish tanks.'],
 ['Study room and theatre','The study room sits between a greenhouse and an outdoor theatre. A class can meet inside and then move out to the steps.'],
 ['A market courtyard','The curved wall of the second-hand market encloses a bookshop and a restaurant. Both open onto the same courtyard.'],
 ['Two places to eat','Two restaurants line up along the walkway. A greenhouse closes one end.'],
 ['Restaurant and growing spaces','A passage connects the restaurant to the greenhouse and processing plant. The fish tanks occupy the opposite end of the walkway.'],
 ['Study room and bookshop','A walkway carries readers past the bookshop and restaurant to the fish tanks at the far end.'],
 ['Seven rooms','Three restaurants share the route with a study room, a bookshop and two growing spaces. The greenhouse sits at one end of the chain and the fish tanks at the other.']
];
function detail(id){
 const image=new Image();image.className='crisp';image.src=srcFor(id);image.alt='';image.draggable=false;return image
}
const clamp01=n=>Math.max(0,Math.min(1,n));
const sizes=[2,3,4,7],last=[0,8,11,12];
let anim;
const regions=combos.map(([label,...rect],i)=>{
 const b=document.createElement('button');b.className='region';b.setAttribute('aria-label','Trace '+label);
 b.onclick=()=>{selectCombo(i);$('#workbench').scrollIntoView({block:'start'})};place(b,rect,981,690);$('#pairs').append(b);return b
});
sizes.forEach((count,i)=>{const b=document.createElement('button');b.textContent=['Pairs','Three rooms','Four rooms','Seven rooms'][i];b.onclick=()=>selectCombo(last[i]);$('#sizes').append(b)});
combos.forEach(([code],idx)=>{
 const b=document.createElement('button');b.className='mini';b.setAttribute('aria-label',code);
 const frame=document.createElement('span');frame.append(detail('join'+idx));b.append(frame,document.createTextNode(code));b.onclick=()=>selectCombo(idx);$('#combos').append(b)
});
function rangePosition(n){
 const t=clamp01(n/100),merge=clamp01((t-.4)/.35);
 const slider=$('#join');slider.value=n;slider.style.setProperty('--fill',n+'%');slider.setAttribute('aria-valuetext',n===100?'Joined':n===0?'Separated':n+'% joined');
 $('#merged').style.opacity=merge;$('#merged').style.transform='scale('+(0.74+t*.26)+')';
 $('#parts').style.opacity=1-merge;
 const kids=[...$('#parts').children];
 kids.forEach((piece,i)=>{
  const offset=(kids.length-1)/2-i;
  piece.style.transform='translateX('+(offset*t*88)+'%) scale('+(1-t*.27)+')';
 });
}
function animateTo(target,start=Number($('#join').value),length=780){
 cancelAnimationFrame(anim);const at=performance.now();
 function draw(now){
  const f=reduced.matches?1:clamp01((now-at)/length);
  rangePosition(Math.round(start+(target-start)*(.5-.5*Math.cos(f*Math.PI))));if(f<1)anim=requestAnimationFrame(draw)
 }draw(at)
}
$('#join').oninput=e=>{cancelAnimationFrame(anim);rangePosition(+e.target.value)};
$('#join').onpointerdown=()=>cancelAnimationFrame(anim);
$('#apart').onclick=()=>animateTo(0);$('#together').onclick=()=>animateTo(100);
function selectCombo(idx,animate=true){
 cancelAnimationFrame(anim);
 const code=combos[idx][0],ids=code.split('+'),s=sizes.indexOf(ids.length);last[s]=idx;$('#combos').dataset.size=ids.length;$('#preview').dataset.img='join'+idx;$('#preview').dataset.caption=scenes[idx][0];$('#preview').setAttribute('aria-label','Enlarge · '+scenes[idx][0]);
 all('#sizes button').forEach((b,j)=>b.setAttribute('aria-pressed',s===j));
 all('.mini').forEach((el,j)=>{el.hidden=combos[j][0].split('+').length!==ids.length;el.setAttribute('aria-pressed',j===idx)});
 regions.forEach((el,j)=>el.setAttribute('aria-pressed',j===idx));all('#key .hotspot').forEach(el=>el.remove());
 $('#merged').replaceChildren(detail('join'+idx));
 $('#parts').replaceChildren(...ids.map(id=>{const cell=document.createElement('span');cell.append(detail(id));return cell}));
 $('#comboTitle').textContent=scenes[idx][0];$('#comboStory').textContent=scenes[idx][1];
 $('#route').innerHTML=ids.map(id=>'<strong class="'+('BGHI'.includes(id)?'urban':'rural')+'"><b>'+id+'</b>'+modules[id][0]+'</strong>').join('');
 for(const id of new Set(ids)){const el=document.createElement('i');el.className='hotspot'+('BGHI'.includes(id)?' blue':'');const j='ACDEFBGHI'.indexOf(id);place(el,[14+j%3*245,62+Math.floor(j/3)*205,227,201],748,690);$('#key').append(el)}
 if(animate)animateTo(100,0,1100);else rangePosition(100)
}
selectCombo(8,false);
for(let root of ['#stops','#stopNames','#combos','#sizes'])$(root).addEventListener('keydown',e=>{
 const buttons=all(root+' button:not([hidden])'),i=buttons.indexOf(e.target),n=buttons.length;
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();
 const b=buttons[e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowLeft'?-1:1)+n)%n];b.focus({preventScroll:true});b.click()
});
function switchArt(button,id,caption){
 button.dataset.img=id;button.dataset.caption=caption;button.setAttribute('aria-label','Enlarge · '+caption);
 let img=button.querySelector('img');img.alt=caption;img.src=srcFor(id);
 if(!reduced.matches)img.animate([{opacity:.28,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320})
}
const states=[
 ['Initial state','Individual stalls','Each door faces the open deck. Visitors cross the plaza between the bookshop and the restaurant.','early',null],
 ['Rotation 1','A shared passage','The bookshop and restaurant meet under a trellis. Shoppers can walk between the two counters in the shade.','street',0],
 ['Rotation 2','The fish tanks','A second turn brings the aquaculture centre alongside the restaurant. The covered route now reaches the tanks.','late',6],
 ['Courtyard','The market courtyard','The second-hand stalls curve around the bookshop and restaurant. People can browse the perimeter or cut across the open court.','court',8],
 ['Theatre','An outdoor classroom','The study room sits between the greenhouse and the theatre. A class can visit the planting beds and gather on the steps for a discussion.','theatre',7],
 ['Harvest','The packing room','A short passage links the greenhouse to the packing tables. Growers can move crates under cover without crossing the public plaza.','harvest',4]
];
group('#states',states,([label,title,story,eye,combo],i)=>{
 switchArt($('#model'),'state'+i,label+' · Platform axonometric');
 switchArt($('#eye'),eye,title+' · Eye-level study');
 $('#viewLabel').textContent=['Open plaza','Bookshop and restaurant','Aquaculture centre','Second-hand market','Theatre steps','Greenhouse and packing room'][i];
 $('#stageTitle').textContent=title;$('#stageText').textContent=story;
 if(combo!=null)selectCombo(combo,false)
});
const layers=[
 ['Overview <span>All layers</span>',null,'The three decks sit above the track bed. Select a deck to see its radius and the rooms it carries.'],
 ['Public gatherings <span>R = 12 m</span>',[2,378,461,144],'A theatre and a second-hand market share the largest disc. The open area between them doubles as exhibition space during festivals.'],
 ['Trade and learning <span>R = 6 m</span>',[2,513,460,118],'The six-metre disc has room for classrooms alongside market stalls.'],
 ['Small rooms <span>R ≤ 3 m</span>',[2,625,461,115],'A small disc holds a café or a reading room. Several fit along the rim of a larger platform.'],
 ['Conveyor <span>Between levels</span>',[350,1,400,349],'The two sketches show how passenger platforms and smaller goods carriers fit around a central shaft.',10],
 ['Transport grid <span>Below deck</span>',[1,735,730,317],'The carriage follows a circular track, then turns onto a radial track to reach the lift opening.',11]
];
group('#layers',layers,([label,rect,story,id],i)=>{
 switchArt($('#stackImage button'),'stack'+i,'Platform assembly · '+label.split(' <')[0]);
 $('#layerText').innerHTML='<p>'+story+'</p>';
 if(id){let b=document.createElement('button');b.className='link';b.textContent=id===10?'Enlarge conveyor':'View lifting sequence';b.onclick=()=>id===10?$('.transfer button').click():$('.steps').scrollIntoView({block:'center'});$('#layerText').append(b)}
});
const view=$('#viewer'),port=$('#viewport'),paper=$('#paper'),pic=$('#paper img');
let fitWidth,fitHeight,z=1,x=0,y=0,serial=0;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
function render(){
 const w=port.clientWidth,h=port.clientHeight,dx=Math.max(0,(fitWidth*z-w)/2),dy=Math.max(0,(fitHeight*z-h)/2);
 x=clamp(x,-dx,dx);y=clamp(y,-dy,dy);
 paper.style.transform='translate('+((w-fitWidth*z)/2+x)+'px,'+((h-fitHeight*z)/2+y)+'px) scale('+z+')';
 $('#less').disabled=z<=1;$('#more').disabled=z>=8;
}
function reset(){
 if(!view.open||!pic.naturalWidth)return;
 let ratio=Math.min((port.clientWidth-24)/pic.naturalWidth,(port.clientHeight-24)/pic.naturalHeight,1.65);
 fitWidth=pic.naturalWidth*ratio;fitHeight=pic.naturalHeight*ratio;paper.style.width=fitWidth+'px';z=1;x=y=0;render()
}
function zoom(value,px=0,py=0){
 let nz=clamp(value,1,8);x=px-(px-x)*nz/z;y=py-(py-y)*nz/z;z=nz;render()
}
all('button[data-img]').forEach(el=>{
 let title=el.dataset.caption||el.closest('figure')?.querySelector('figcaption span,figcaption')?.textContent||el.querySelector('img')?.alt;
 if(el.classList.contains('art'))el.setAttribute('aria-label','Enlarge · '+title);
 el.onclick=()=>{
  endTour();const id=el.dataset.img,n=++serial;title=el.dataset.caption||title;
  $('#viewTitle').textContent=title;paper.querySelectorAll('.note,.labelFix').forEach(n=>n.remove());paper.classList.toggle('collage',id==='9'||id==='market');
  if(id==='market')all('.scenes .note').forEach(n=>{let l=n.cloneNode(true);l.classList.remove('selectedNote');paper.append(l)});
  if(id==='9'){let fix=document.createElement('span');fix.className='labelFix';fix.textContent='Traditional festivals';paper.append(fix)}
  paper.style.visibility='hidden';pic.alt=el.querySelector('img')?.alt||title;
  pic.onload=()=>{if(n===serial){reset();paper.style.visibility='visible'}};
  pic.src=srcFor(id);view.showModal();if(pic.complete)pic.onload()
 }
});
$('#fit').onclick=reset;$('#more').onclick=()=>zoom(z*1.5);$('#less').onclick=()=>zoom(z/1.5);$('#closeView').onclick=()=>view.close();
addEventListener('resize',reset);
view.addEventListener('keydown',e=>{
 if(e.key==='+'||e.key==='=')zoom(z*1.5);else if(e.key==='-')zoom(z/1.5);else if(e.key==='0')reset();
 else if(e.key.startsWith('Arrow')){e.preventDefault();x+=(e.key==='ArrowLeft'?60:e.key==='ArrowRight'?-60:0);y+=(e.key==='ArrowUp'?60:e.key==='ArrowDown'?-60:0);render()}
});
const pos=e=>{let r=port.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]};
port.addEventListener('wheel',e=>{e.preventDefault();zoom(z*Math.exp(-e.deltaY*.002),...pos(e))},{passive:false});
port.ondblclick=e=>zoom(z>1?1:2.5,...pos(e));
const pts=new Map();
port.onpointerdown=e=>{port.setPointerCapture(e.pointerId);pts.set(e.pointerId,pos(e))};
port.onpointermove=e=>{
 if(!pts.has(e.pointerId))return;
 let [a,b]=pts.get(e.pointerId),[c,d]=pos(e);pts.set(e.pointerId,[c,d]);
 if(pts.size===1){x+=c-a;y+=d-b;render()}
 else if(pts.size===2){const [u,v]=pts.get([...pts.keys()].find(k=>k!==e.pointerId));zoom(z*Math.hypot(c-u,d-v)/Math.max(1,Math.hypot(a-u,b-v)),(c+u)/2,(d+v)/2)}
};
port.onlostpointercapture=port.onpointercancel=port.onpointerup=e=>pts.delete(e.pointerId);view.onclose=()=>pts.clear();
const storyImage=$('.scenes .collage img');
function markLoaded(){if(storyImage.naturalWidth)storyImage.parentNode.classList.add('loaded')}
storyImage.addEventListener('load',markLoaded);markLoaded();

const dayViews=[["produce","Fresh produce","Produce stalls","Fresh vegetables on sale at a curved counter beside the market aisle",8],["craft","Workshop","Textile workshop","A shared worktable under the curved roof of the textile workshop",7],["festival","Festival","Festival square","An evening performance in the open centre of the market",5]];

const dayPick=all('.dayPick button'),notes=all('.dayBoard .note');
const dayLinks=dayViews.map(([id,name,title,alt,n],i)=>{
 const t=notes[n-1],btn=document.createElement('button');
 btn.style.cssText=t.style.cssText;btn.className='sceneLink';btn.setAttribute('aria-label','Show '+title);btn.onclick=()=>chooseDay(i,true);$('.dayFrame').append(btn);return btn
});
function chooseDay(i,fromMap=false){
 const [id,name,title,alt,n]=dayViews[i];
 switchArt($('#dayArt'),id,title+' · Market day');$('#dayArt img').alt=alt;
 $('#dayCaption').textContent=title;
 dayPick.forEach((b,k)=>{b.setAttribute('aria-pressed',i===k);dayLinks[k].setAttribute('aria-pressed',i===k);notes[dayViews[k][4]-1].classList.toggle('selectedNote',i===k)});
 if(fromMap&&matchMedia('(max-width:760px)').matches)$('#dayArt').scrollIntoView({block:'center'})
}
dayPick.forEach((btn,i)=>btn.onclick=()=>chooseDay(i));
$('.dayPick').addEventListener('keydown',e=>{
 const i=dayPick.indexOf(e.target);
 if(i<0||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();const next=(i+(e.key==='ArrowLeft'?2:1))%3;chooseDay(next);dayPick[next].focus({preventScroll:true})
});
dayLinks[0].setAttribute('aria-pressed','true');notes[7].classList.add('selectedNote');
