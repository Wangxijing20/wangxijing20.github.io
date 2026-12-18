'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const media=id=>'media/'+id+'.webp';
function picture(el,id,alt){el.src=media(id);el.alt=alt;el.onload=()=>{el.width=el.naturalWidth;el.height=el.naturalHeight}}
const film=$('#film'),viewer=$('#viewer'),vp=$('#viewport'),full=$('#full');
function start(v){v.play().catch(()=>{v.controls=true})}
function screening(t){
 film.currentTime=t;start(film);
 if(film.getBoundingClientRect().top<0 || film.getBoundingClientRect().bottom>innerHeight) film.scrollIntoView({block:'center'})
}
function bindPlayer(v){
 const play=document.createElement('button');
 play.className='centre';play.setAttribute('aria-label','Play '+v.getAttribute('aria-label'));
 play.onclick=()=>start(v);v.after(play);
 v.addEventListener('play',()=>{
  all('video').forEach(other=>{if(other!==v)other.pause()});play.hidden=true;
 });
 v.addEventListener('pause',()=>play.hidden=false);
 v.addEventListener('ended',()=>play.hidden=false);
}
bindPlayer(film);
const cues=all('.chapters button');
cues.forEach(b=>b.onclick=()=>screening(+b.dataset.time));
film.ontimeupdate=()=>{const cur=cues.filter(b=>+b.dataset.time<=film.currentTime).pop();cues.forEach(b=>b.setAttribute('aria-current',b===cur?'true':'false'))};
cues[0].setAttribute('aria-current','true');
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function toggle(sel,i){all(sel+' button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
function bind(sel,fn){all(sel+' button').forEach((b,i)=>b.onclick=()=>fn(i))}
const spaces=[
 ['I14','The first display sits beneath the landing.',49.07,[['06','South entrance','00:14'],['05','Main entrance','00:13'],['03','Arrival at night','00:30']],['I12','R2'],['The entrance stair beneath the screen','A sculpture seen from the stepped hall']],
 ['I00','The stair becomes a place to sit among the paintings.',58.89,[['07','Gallery walk','00:26'],['10','Stepped display','00:05']],['R3','I04'],['Looking down the exhibition stair','A sculpture framed by a patterned screen']],
 ['I07','The same sculpture comes into view from the upper gallery.',0,[['08','Upper gallery','00:09'],['13','Sculpture study','00:04']],['I06','I04'],['Suspended sculpture viewed between display screens','The lower approach to the sculpture']]
];
const scene=$('#scene'),clips=$('#clips'),pair=all('#walk .pair img');
function showSpace(i){
 toggle('#scenes',i);const [id,desc,t,options,photos,alts]=spaces[i];
 picture(scene,id,desc);$('#desc').textContent=desc;
 all('#clips video').forEach(v=>v.pause());clips.replaceChildren();
 for(const [key,name,len] of options){
  const card=document.createElement('figure'),box=document.createElement('div'),v=document.createElement('video'),caption=document.createElement('figcaption');
  box.className='player';v.controls=true;v.playsInline=true;v.preload='none';
  v.setAttribute('aria-label',name);v.poster='media/V'+key+'.jpg';v.src='media/V'+key+'.mp4';
  box.append(v);bindPlayer(v);
  caption.textContent=name;const duration=document.createElement('span');duration.textContent=len;caption.append(duration);
  card.append(box,caption);clips.append(card);
 }
 $('#other').textContent='Watch in full film';$('#other').onclick=()=>screening(t);
 pair.forEach((el,j)=>picture(el,photos[j],alts[j]))
}
const programs=['The sculpture room and oil painting studios occupy two sides of the courtyard.','The exhibition hall opens onto an outdoor rest area near the oil painting studios.','The lecture hall and Chinese painting studios share a floor with the exhibition space.','A reading area occupies the stair beside the Chinese painting studios and multipurpose room.'];
function level(i){
 toggle('#levels',i);toggle('#markers',i);picture($('#plan'),'L'+(i+1),'Level '+(i+1)+' floor plan');$('#program').textContent=programs[i]
}
all('#markers button').forEach((b,i)=>b.setAttribute('aria-label','Show level '+(i+1)));
function wall(i){toggle('#envelope',i);picture($('#wallview'),['E1','D1','E4'][i],['Studio wall section','East elevation with materials key','Multi-storey façade section'][i])}
let scale=1;
function zoom(to,x=vp.clientWidth/2,y=vp.clientHeight/2){
 if(!full.naturalWidth)return;
 const w=vp.clientWidth,h=vp.clientHeight,rect=full.getBoundingClientRect(),box=vp.getBoundingClientRect();
 const px=(x+box.left-rect.left)/(rect.width||1),py=(y+box.top-rect.top)/(rect.height||1);
 scale=Math.max(1,Math.min(9,to));
 full.style.width=(Math.min(w,h*full.naturalWidth/full.naturalHeight)*scale)+'px';
 full.style.cursor=scale===1?'zoom-in':'grab';
 vp.scrollLeft=px*full.clientWidth-x;vp.scrollTop=py*full.clientHeight-y;
 $('#less').disabled=scale<=1;$('#more').disabled=scale>=9;
}
all('main img').forEach(el=>{
 const b=document.createElement('button');b.className='photo';b.title='Enlarge image';el.before(b);b.append(el);
 b.onclick=()=>{all('video').forEach(v=>v.pause());$('#label').textContent=full.alt=el.alt;full.onload=()=>zoom(1);viewer.showModal();full.src=el.src;if(full.complete)zoom(1)}
});
$('#less').onclick=()=>zoom(scale/1.6);$('#more').onclick=()=>zoom(scale*1.6);$('#fit').onclick=()=>zoom(1);
window.addEventListener('resize',()=>{if(viewer.open)zoom(1)});
full.draggable=false;
let hold;
full.onpointerdown=e=>{if(e.pointerType!=='mouse')return;hold=[e.clientX,e.clientY,vp.scrollLeft,vp.scrollTop];full.setPointerCapture(e.pointerId)};
full.onpointermove=e=>{if(hold){vp.scrollLeft=hold[2]+hold[0]-e.clientX;vp.scrollTop=hold[3]+hold[1]-e.clientY}};
full.onpointercancel=()=>hold=null;
full.onpointerup=e=>{if(!hold)return;let tap=Math.hypot(e.clientX-hold[0],e.clientY-hold[1])<4;hold=null;if(tap)zoom(scale===1?2.5:1,e.clientX-vp.getBoundingClientRect().left,e.clientY-vp.getBoundingClientRect().top)};
bind('#scenes',showSpace);bind('#levels',level);bind('#markers',level);bind('#envelope',wall);showSpace(0);level(0);wall(0);
