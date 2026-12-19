'use strict';
const $=id=>document.getElementById(id);
const path=id=>'media/'+id+'.webp';
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fig=(id,caption,cls='')=>`<figure class="${cls}"><button class="zoom-trigger" data-image="${id}" data-caption="${safe(caption)}" aria-label="Enlarge ${safe(caption)}"><img src="${path(id)}" alt="${safe(caption)}" loading="lazy" decoding="async"><span class="zoom-icon" aria-hidden="true">↗</span></button><figcaption>${safe(caption)}</figcaption></figure>`;
const render=(id,html)=>$(id).innerHTML=html;
const note=(title,description)=>`<div class="panel-note"><strong>${safe(title)}</strong><span>${safe(description)}</span></div>`;
function tabs(id,items,onSelect,initial=0){
 const el=$(id);el.setAttribute('role','group');el.setAttribute('aria-label','Choose view');
 let selected=initial;
 items.forEach((item,i)=>{let btn=document.createElement('button');btn.type='button';btn.textContent=item.label||item[0];btn.setAttribute('aria-pressed',String(i===selected));btn.addEventListener('click',()=>choose(i));btn.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%items.length;if(e.key==='ArrowLeft')n=(i+items.length-1)%items.length;if(e.key==='Home')n=0;if(e.key==='End')n=items.length-1;if(n!==undefined){e.preventDefault();choose(n);el.children[n].focus()}});el.append(btn)});
 function choose(i){selected=i;Array.from(el.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));onSelect(items[i],i)}
 choose(initial);
}
const map=[['Route masterplan','M019','The proposed Ham Route and its connections through the existing village.'],['Village axonometric','M001','An overview of the village and the proposed interventions.']];
tabs('map-tabs',map,(x)=>render('map-view',fig(x[1],x[2])));
render('nodes',[
 ['M072','Spanish ham & incense','A shared passage connects existing buildings and cultural programmes.'],
 ['M037','Temporary exhibition market','A flexible space for village events and cultural exchange.'],
 ['M134','Jinhua ham courtyard','A courtyard-based proposal focused on the local food tradition.']
].map(([id,t,d])=>`<article>${fig(id,t)}<p>${d}</p></article>`).join(''));
render('analysis-gallery',[['M006','Existing village fabric'],['M074','Existing buildings at the Spanish ham node'],['M011','Audience and activity analysis'],['M016','Cultural relationships']].map(x=>fig(...x)).join(''));
render('feature-pair',fig('M119','The two proposed shopfronts and the shared outdoor interface')+fig('M083','Arched connecting passage and cultural exchange'));
const strategies=[
 ['Site diagnosis','', 'Five existing conditions','The site analysis identifies five constraints on renewal.'],
 ['Connect','S45-en','A shared ring','A connecting passage brings the originally separate buildings into a continuous route from incense to food.'],
 ['Link the volumes','S47-en','Continuity across the buildings','The design reorganizes connections between the volumes, making a walk through the two buildings possible.'],
 ['Open the envelope','S48-en','Opening selected areas','Selected changes to the existing envelope address the closed character of the buildings.'],
 ['Façade','S49-en','Selected wall removal','Proposed openings in sections of existing brick walls open views and strengthen the relationship between interior and street.'],
 ['Move the stair','S50-en','Reorganize vertical circulation','Relocating the south stair to the west is intended to free southern daylight and provide a buffer against western sun.'],
 ['Extend outdoor space','S51-en','Courtyard and terrace','The proposal extends the spaces available for outdoor leisure and gathering.']
];
const diagnosis=[
 ['problem-1','Blocked spatial relationships'],
 ['problem-2','Fragmented public space'],
 ['problem-3','Disconnected businesses'],
 ['problem-4','Poor street edges'],
 ['problem-5','Hidden distinctive spaces']
];
tabs('strategy-tabs',strategies,x=>{
 if(x[0]==='Site diagnosis'){
  render('strategy-view',`<div class="diagnosis-grid">${diagnosis.map(([id,label])=>fig(id,label)).join('')}</div>`+note(x[2],x[3]));
 }else{
  render('strategy-view',`<div class="strategy-image">${fig(x[1],x[2])}</div>`+note(x[2],x[3]));
 }
},1);
const experiences=[
 {label:'Incense pavilion',desc:'A room for smelling and exploring incense; the tactile and olfactory experience is integral to the designed interior.',images:[['M120','Incense interaction space'],['M091','Incense pavilion interior'],['M110','Window-side seating'],['M087','Guqin and resting area']]},
 {label:'Tea & courtyard',desc:'Places to pause connect the interior to planted courtyards and quieter shared seating.',images:[['M111','Rear courtyard tea seating'],['M088','Courtyard seating'],['M110','Window-side seating'],['M087','Guqin resting area']]},
 {label:'Shared passage',desc:'The arch language and shared outdoor interface mark the transition between the two cultural programmes.',images:[['M083','Arched cultural exchange passage'],['M119','Outdoor interface between the shops'],['M090','Village street façade']]},
 {label:'Dining',desc:'Booth and open seating create different ways to share a meal or observe food preparation.',images:[['M089','Booth dining'],['M118','Dining and arched food display']]}
];
function gallery(container,x){let active=0;
 function show(i){active=i;const [id,c]=x.images[i];render(container,`<div class="experience-main"><div class="main-figure">${fig(id,c)}</div><div class="thumbs" aria-label="Scene thumbnails">${x.images.map(([img,title],j)=>`<button class="thumb" type="button" data-idx="${j}" aria-pressed="${j===i}"><img src="${path(img)}" alt="" loading="lazy"><span>${safe(title)}</span></button>`).join('')}</div></div>`+note(x.label,x.desc));$(container).querySelectorAll('.thumb').forEach(b=>b.addEventListener('click',()=>{let idx=Number(b.dataset.idx);show(idx);$(container).querySelectorAll('.thumb')[idx].focus({preventScroll:true})}));}
 show(active);
}
tabs('experience-tabs',experiences,x=>gallery('experience-view',x));
render('ham-shop-gallery',fig('M112','Ham display interior','ham-shop-wide')+`<div class="ham-shop-portraits">${fig('M105','Arched storage and display')}${fig('M103','Ham slicing demonstration')}</div>`);
const plans=[
 ['Level 1','plan-1','Ground-floor plan · the incense entrance, display, passage and food service.'],
 ['Level 2','plan-2','Second-floor plan · study, gathering, dining and terrace spaces.'],
 ['Level 3','plan-3','Third-floor plan · living quarters and shared roof leisure.'],
 ['Level 4','plan-4','Fourth-floor plan · living quarters and rooftop garden.'],
 ['Level 5','plan-5','Fifth-floor plan · upper ham-shop dining and viewing areas.'],
 ['Site','site-plan','Detailed site plan · two shops and the public realm.']
];
tabs('plan-tabs',plans,x=>render('plan-view',fig(x[1],x[2])));
render('axon',fig('X01','Exploded axonometric · floor-by-floor relationships'));
render('section-gallery',fig('section-b','B–B building section · original architectural drawing')+fig('X06','Elevations and building section · original drawing'));
render('sheet-gallery',fig('X02','Full original sheet · first to fourth floors and site plan')+fig('X03','Full original sheet · fifth floor and B–B section'));
const constructionPairs=[
 ['construction-tea','Tea-earth brick partition and arched dining bay','The material study combines tea leaves and earth in brickwork, relating the partition texture to local material language.','M089','Arched dining area'],
 ['construction-storage','Ham-storage arch','The arch profile organizes the storage and display space in the proposed shop.','M105','Arched storage and display'],
 ['construction-component','Arched components and connections','The technical study illustrates dimensions, material junctions and the form of the arched components.','M103','Ham slicing demonstration']
];
render('detail-view',constructionPairs.map(([drawing,title,desc,image,caption])=>`<article class="construction-pair"><div class="construction-panel">${fig(drawing,title)}</div><div class="construction-context"><h3>${safe(title)}</h3><p>${safe(desc)}</p>${fig(image,caption)}</div></article>`).join(''));
render('full-construction-sheet',fig('construction-analysis-full','Complete original construction analysis'));
render('detail-sheet',fig('X04','Four spatial construction details · full drawing'));
render('market-leading',fig('M037','Temporary exhibition area · village-scale bird’s-eye perspective','big-image'));
const modules=[
 ['Event configurations','S22-view','Food, textiles, crafts and daily use','The original design diagrams show square, circular and diamond unit configurations for different events, with the components stored between uses.'],
 ['Six unit types','S23-view','Configurations from repeated parts','Straight tubes, curved tubes and fabric surfaces are combined into six proposed unit types.'],
 ['Component assembly','M042','Combination and assembly','The original component diagram shows how repeated elements form a modular system.'],
 ['Connection details','S24-view','Multi-direction connections','The proposal details connectors and their position within the modular pavilion assembly.'],
 ['Joint study','M047','Multi-direction connector','The original connection study shows alternative junctions.']
];
tabs('module-tabs',modules,x=>render('module-view',`<div class="strategy-image">${fig(x[1],x[2])}</div>`+note(x[2],x[3])));
render('market-views',fig('M044','Temporary market stall perspective')+fig('M055','Evening event space'));
const jinhua={label:'Jinhua ham courtyard',desc:'A proposed courtyard-based node connects the local Jinhua ham tradition with spaces for food preparation and gathering.',images:[['M134','Jinhua ham node · aerial perspective'],['M140','Ham drying courtyard'],['M145','Jinhua ham node · sectional perspective']]};
gallery('beyond-view',jinhua);
render('popup-gallery',fig('M056','Village pop-up street perspective','big-image')+fig('M057','Pop-up locations and layout','popup-plan'));
const viewer=$('viewer'),viewerImg=$('viewer-img'),stage=$('stage');let scale=1,tx=0,ty=0,drag=null,lastFocus=null;
function transform(){viewerImg.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`}
function fit(){scale=1;tx=0;ty=0;transform()}
function zoom(factor){scale=Math.max(1,Math.min(8,scale*factor));if(scale===1){tx=ty=0}transform()}
function openZoom(btn){lastFocus=btn;const name=btn.dataset.image;const cap=btn.dataset.caption;viewerImg.src=path(name);viewerImg.alt=cap;$('viewer-title').textContent=cap;fit();viewer.showModal();document.body.classList.add('modal-open');$('close').focus()}
document.addEventListener('click',e=>{const btn=e.target.closest('.zoom-trigger');if(btn)openZoom(btn)});
$('close').addEventListener('click',()=>viewer.close());viewer.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(lastFocus)lastFocus.focus({preventScroll:true})});
$('plus').onclick=()=>zoom(1.35);$('minus').onclick=()=>zoom(1/1.35);$('fit').onclick=fit;
stage.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.12:1/1.12)},{passive:false});
stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,tx,ty};stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{if(!drag)return;tx=drag.tx+e.clientX-drag.x;ty=drag.ty+e.clientY-drag.y;transform()});
stage.addEventListener('pointerup',()=>drag=null);stage.addEventListener('pointercancel',()=>drag=null);
viewer.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='=')zoom(1.35);if(e.key==='-')zoom(1/1.35);if(e.key==='0')fit()});
