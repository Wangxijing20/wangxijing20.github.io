
'use strict'
const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s)),pad=i=>String(i).padStart(2,'0'),title={},seq=(prefix,n)=>Array.from({length:n},(_,i)=>prefix+pad(i+1))
const B=seq('B',6),G=seq('G',26),R=['R11',...seq('R',10)],N=seq('N',8),U=seq('U',10),P=[380,381,382,401,405,411,413,417,422,427,428,433,460].map(i=>'P'+i)
N[2]='D03'
const name=(ids,s)=>s.split('|').forEach((t,i)=>title[ids[i]]=t)
name(B,'Regional setting and ecological sensitivity|Natural and cultural landscapes|Existing recreation network|Visitor research|Proposed routes and research sites|Field interpretation and digital guide')
name(G,'Study area|Four geographic boundaries|GIS workflow|Elevation|Aspect|Land use|Vegetation · NDVI|Soil erodibility|River buffers|Slope|Ice extent in the geological study|Vegetation by elevation|Vegetation belts|Blue sheep distribution|Blue sheep observations|Fungi distribution|Landscape history|Recreation resources|Travel between clusters|Four visitor sites|Driving time from Yinchuan|Geology research sites|Biology research sites|Field station location|Visitor profiles|ArcGIS raster calculation')
name(P,'Tags per review|Common tag combinations|Visitor types|Forest park ratings|Forest park terms|Rock art ratings|Rock art terms|Temple ratings|Temple terms|Gunzhongkou ratings|Gunzhongkou terms|Ratings across four sites|Recreation program')
name(R,'Combined plan|Nature|Mountain hiking|Historic sites|Religious heritage|Rock art|Folk traditions|Blue sheep|Skiing & camping|Ningxia highlights|Inner Mongolia highlights')
name(N,'Western Xia tombs|Foothill winery|Blue sheep|Wild mushrooms|Pine Ridge|Red Rock Canyon|The ovoo|Yuehai Wetland')
name(U,'Visitor profile|Daily itinerary|Itinerary map|Hiking challenge|Photo journal|Destination|Cultural sites|Wildlife guide|Soil & geology|Climate')
title.workflow='Review analysis workflow'
const groups={'Boards':B,'Spatial studies':G,'Visitor research':['workflow',...P.slice(0,-1),'G20','G21','G25'],'Routes':[...R,'P460'],'Field sites':N,'Screen studies':U}
const dimensions={"B01":[3507,4966],"B02":[4965,7029],"B03":[1695,2400],"B04":[1978,2800],"B05":[1695,2400],"B06":[1977,2800],"D03":[830,504],"G01":[631,843],"G02":[1267,433],"G03":[1704,979],"G04":[966,1304],"G05":[811,1146],"G06":[812,1146],"G07":[1009,1432],"G08":[977,1376],"G09":[975,1377],"G10":[973,1377],"G11":[636,886],"G12":[2404,3000],"G13":[619,780],"G14":[649,904],"G15":[1266,333],"G16":[636,886],"G17":[1268,348],"G18":[1951,2759],"G19":[1123,299],"G20":[1130,1609],"G21":[1556,889],"G22":[1158,1613],"G23":[1158,1613],"G24":[591,838],"G25":[994,875],"G26":[1335,534],"N01":[1692,1032],"N02":[1694,1034],"N04":[1692,1034],"N05":[1694,1034],"N06":[1694,1034],"N07":[1694,1034],"N08":[1694,1034],"P380":[679,803],"P381":[1046,803],"P382":[1512,820],"P401":[1751,669],"P405":[1854,639],"P411":[1877,668],"P413":[1833,607],"P417":[2007,708],"P422":[1815,586],"P427":[2060,665],"P428":[1856,547],"P433":[1892,677],"P460":[1205,2018],"R01":[606,642],"R02":[601,636],"R03":[595,630],"R04":[595,630],"R05":[587,621],"R06":[585,618],"R07":[583,617],"R08":[579,612],"R09":[578,611],"R10":[580,614],"R11":[1269,1581],"U01":[549,1176],"U02":[549,1176],"U03":[549,1176],"U04":[549,1176],"U05":[549,1176],"U06":[549,1176],"U07":[549,1176],"U08":[549,1176],"U09":[549,1176],"U10":[549,1176],"hero":[1658,1172],"ridge":[1695,620],"tB01":[254,360],"tB02":[254,360],"tB03":[254,360],"tB04":[254,360],"tB05":[254,360],"tB06":[254,360],"tD03":[400,243],"tG01":[269,360],"tG02":[400,137],"tG03":[400,230],"tG04":[267,360],"tG05":[255,360],"tG06":[255,360],"tG07":[254,360],"tG08":[256,360],"tG09":[255,360],"tG10":[254,360],"tG11":[258,360],"tG12":[288,360],"tG13":[286,360],"tG14":[258,360],"tG15":[400,105],"tG16":[258,360],"tG17":[400,110],"tG18":[255,360],"tG19":[400,107],"tG20":[253,360],"tG21":[400,229],"tG22":[258,360],"tG23":[258,360],"tG24":[254,360],"tG25":[400,352],"tG26":[400,160],"tN01":[400,244],"tN02":[400,244],"tN04":[400,244],"tN05":[400,244],"tN06":[400,244],"tN07":[400,244],"tN08":[400,244],"tP380":[304,360],"tP381":[390,299],"tP382":[390,212],"tP401":[390,149],"tP405":[390,134],"tP411":[390,139],"tP413":[390,129],"tP417":[390,138],"tP422":[390,126],"tP427":[390,126],"tP428":[390,115],"tP433":[390,140],"tP460":[215,360],"tR01":[340,360],"tR02":[340,360],"tR03":[340,360],"tR04":[340,360],"tR05":[340,360],"tR06":[341,360],"tR07":[340,360],"tR08":[341,360],"tR09":[341,360],"tR10":[340,360],"tR11":[289,360],"workflow":[1918,465]}
const file=id=>'i/'+id+'.webp'+(id.startsWith('V')?'?v=23':''),img=(id,t=false)=>`<img width="${dimensions[id][0]}" height="${dimensions[id][1]}" src="${file((t&&!id.startsWith('U')&&id!=='workflow'?'t':'')+id)}" alt="${title[id]}" loading="lazy" decoding="async">`,art=id=>`<button class="art" data-view="${id}" aria-label="Enlarge ${title[id]}">${img(id)}</button>`,link=(id,label=title[id])=>`<button data-view="${id}">${label}</button>`,links=(el,ids)=>$(el).innerHTML=ids.map(i=>link(i)).join('')
const mark=(el,j)=>Array.from($(el).children).forEach((b,i)=>b.setAttribute('aria-pressed',i===j))
function buttons(el,labels,fn){$(el).innerHTML=labels.map(s=>`<button>${s}</button>`).join('');Array.from($(el).children).forEach((b,i)=>b.onclick=()=>{fn(i);if($(el).scrollWidth>$(el).clientWidth)$(el).scrollLeft=b.offsetLeft-$(el).children[0].offsetLeft-20})}
$('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',$('menu').getAttribute('aria-expanded')!=='true')}
const chapters=all('.chapters a')
function update(){const a=chapters.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<=120).pop()||chapters[0];if(!a.classList.contains('current')){chapters.forEach(b=>b.classList.toggle('current',b===a));a.parentElement.scrollLeft=a.offsetLeft-chapters[0].offsetLeft-26}}
addEventListener('scroll',update,{passive:true});update()
const notes={
B01:'The regional map locates the range against the monsoon boundary and the 200 mm precipitation line. Seven smaller maps show the model inputs.',
B02:'The two slopes support different plant communities. The central section pairs elevation with vegetation, while the side maps locate wildlife and fungi.',
B03:'Existing clusters, internal paths and transport links are drawn at different scales. The lower collage places cultural landmarks in the mountain landscape.',
B04:'The team coded reviews from 2013 to 2023. The four panels compare the forest park, rock art, Guangzong Temple and Gunzhongkou.',
B05:'Ten itineraries flank the combined route. The plan places one research station in a developed area and leaves the other 17 sites unbuilt.',
B06:'The upper two rows show eight field activities. The screens below explore trip planning, cultural sites and natural history.',
G01:'The study focuses on the central Helan Mountains along the boundary between Ningxia and Inner Mongolia.',
G02:'Water systems, climate, monsoon influence and annual precipitation each trace a different boundary along the range.',
G03:'Terrain, land use and environmental layers were scored from 1 to 5. The team used pairwise comparisons to weight each layer before combining them.',
G11:'The study used mapped ice extent to investigate traces of glaciation in the mountain landscape.',
G12:'Read the elevation axis in metres. The shaded slope is on the left and the sunlit slope is on the right.',
G13:'Colors distinguish the vegetation belts that follow the mountain contours.',
G14:'The study places the main blue sheep habitat between 1,800 and 2,000 m. Seasonal movements change where herds appear.',
G15:'The charts show herd size, elevation and feeding activity by hour. The highest share of observations falls in the 1,800–2,000 m band.',
G16:'The survey maps macrofungi across the range. The field study translates this distribution into a rotating identification guide.',
G17:'The upper timeline follows the region’s political history. The lower timeline follows scientific exploration and conservation.',
G18:'The inventory organizes visitor resources by cluster, administrative area and type.',
G19:'Each row pairs two clusters with an existing road, a travel mode and the travel time reported during the study.',
G20:'The four groups of reviews cover the rock art site, the national forest park, Guangzong Temple and Gunzhongkou.',
G21:'Driving times in the study from Yinchuan City Hall were 38 min to Gunzhongkou, 45 to the forest park, 49 to the rock art site and 79 to Guangzong Temple.',
G22:'Geological formations and traces of glaciation inform the proposed field sites.',
G23:'The plan locates biological research near areas of interest for plant, wildlife and fungi surveys.',
G24:'The team located the main research station within a built area to reduce new construction around field sites.',
G25:'The team grouped reviews into sightseeing, exploration, experience, practical concerns and mixed interests.',
G26:'The ArcGIS expression adds seven weighted scores. The largest weights are vegetation cover (21.8%) and land use (21.5%).',
workflow:'Python collection, word counts, manual screening and 11 topic labels informed the comparison of ratings and visitor interests.',
P380:'Of the tagged reviews, 47% carried one label, 31% carried two and 22% carried three or more.',
P381:'The chart ranks combinations of the 11 review labels by frequency.',
P382:'The five main profiles capture sightseeing, exploration, experience, practical concerns and mixed interests.',
P433:'The charts compare Gunzhongkou, Guangzong Temple, the rock art site and the national forest park, from left to right.',
P460:'The team proposed 70 activities in 12 categories, organized by local resources and intended visitors.'
},bands=[
'At lower elevations the proposal allows hiking, photography and small stargazing camps.',
'In the middle belt the plan favors small walking groups. Large outings would put pressure on forest and grassland.',
'Between 2,500 and 3,000 m the proposal shifts interpretation online, so people can explore fragile highland habitats without new construction.']
$('sectionArt').innerHTML=art('G12')+'<div class="band"></div>'
function slope(i){if($('elev'))showBand(i);mark('slope',i);$('slopeText').textContent=bands[i];$('sectionArt').style.setProperty('--band',[61.2,45.2,29.3][i]+'%')}
buttons('slope',['1,500–2,000 m','2,000–2,500 m','2,500–3,000 m'],slope);slope(1)
links('context',['G01','G02','B02'])
const factors=['G04','G10','G05','G06','G07','G09','G08'],weights=[19.2,6.3,2.4,21.5,21.8,13.2,15.6]
const defs=['Height above sea level, derived from the terrain model.','Steepness of the terrain, measured in degrees.','The direction each slope faces, grouped by compass orientation.','Land cover classes include built areas, cropland, grassland, forest and water.','The study used red and near-infrared satellite bands to estimate vegetation cover.','Distance to rivers, classified into five bands.','A measure of how readily soil can erode.']
let left=0,right=4
function maps(side,j){const ready=!!$("compare").children.length;
if(side===0){if(right===j)right=left;left=j}else{if(left===j)left=right;right=j}
mark('factors',left)
$('compare').innerHTML=[left,right].map((i,k)=>`<div><div class="maplabel"><select aria-label="${k?'Second':'First'} factor">${factors.map((id,n)=>`<option value="${n}" ${n===i?'selected':''}>${title[id]}</option>`).join('')}</select> ${weights[i]}%</div>${art(factors[i])}<small>${defs[i]}</small></div>`).join('')
if(ready){magnify();reveal($('compare').children[side])}
all('#compare select').forEach((s,k)=>s.onchange=()=>{maps(k,+s.value);all('#compare select')[k].focus({preventScroll:true})})
}
buttons('factors',factors.map((id,i)=>`<span class="row"><span>${title[id]}</span><span>${weights[i]}%</span></span><span class="track"><i style="width:${weights[i]/.218}%"></i></span>`),j=>maps(0,j))
all('#factors button').forEach(b=>b.className='factor');maps(0,0)
links('process',['G03','G26','B01'])
const tiles=ids=>ids.map(id=>`<button data-view="${id}">${img(id,true)}${title[id]}</button>`).join('')
$('habitat').innerHTML=tiles(['G13','G14','G15','G16','G22','G23','G24'])
const reviews=[
['Helan rock art',4414,98,'Wildlife sightings and the history of the carvings drew praise. Visitors also described weathered surfaces that were difficult to read without a guide.','Pair the rock art route with explanations of the carvings.','P411','P413','R05'],
['National Forest Park',1494,94,'Visitors valued the forest, the climb and the cable car. Others described difficult transfers, high costs and little to do beyond the walk.','Use stops along Pine Ridge to teach people how to read the forest.','P401','P405','N05'],
['Guangzong Temple',293,90,'Visitors valued the architecture and Buddhist traditions. Ticket prices, closed areas and gaps in wayfinding featured in critical reviews.','Show the temple in relation to the other religious sites along the range.','P417','P422','R04'],
['Gunzhongkou',214,96,'Walkers praised the scenery and the mix of religious traditions. Some found it hard to follow a continuous path between attractions.','Make connections between sites visible before a trip.','P427','P428','R11']]
reviews.forEach(([t,c,r,d,a,s,f])=>{notes[s]=t+' · Ratings on Dianping, Ctrip and both platforms combined, from left to right.';notes[f]=t+' · Recurring terms in reviews rated 0–2 and 3–5. '+d})
function review(j){mark('reviews',j);let [t,c,r,d,a,s,f,id]=reviews[j]
$('insight').innerHTML=`<h3>${t}</h3><p>${d}</p><p><strong>Planning response</strong> · ${a}</p><div class="links">${link(s,'Platform ratings')}${link(f,'Word frequencies')}${link(id,'Related proposal')}</div>`
if($('visitorMap').querySelector('.vmark'))visitorPins(j)}
buttons('reviews',reviews.map(([t,c,r])=>`<span class="row"><span>${t}</span><span>${c.toLocaleString('en-US')} reviews</span></span><span class="track"><i style="width:${r}%"></i></span><span class="row hint"><span>${r}%</span><span>${100-r}%</span></span>`),review)
all('#reviews button').forEach(b=>b.className='review');review(0)
links('visitorLinks',['workflow','G25','P433','G21'])
$('profiles').innerHTML=tiles(['P380','P381','P382'])
const routes=['The central field station occupies an existing developed area. The plan connects 17 satellite research sites by route, leaving those sites free of new buildings.','Read the proposed nature itinerary alongside the mountain’s vegetation belts and fungi survey.','Follow the hiking proposal across the range. The study describes long climbs between Guangzong Temple and Gunzhongkou.','The historic route brings archaeological sites into a shared itinerary. The Western Xia tombs offer a closer look at scripts and sculpture.','The route connects religious landscapes across the regional boundary, including temples and mountain shrines.','A dedicated itinerary gives visitors time to study the rock carvings that attracted the largest share of reviews.','The plan brings pastoral landscapes and local traditions into the same journey.','A possible field route for researchers and conservation staff, based on mapped blue sheep observations.','The Ningxia proposal pairs winter recreation with places to camp.','The eastern itinerary groups attractions on the Ningxia side of the range.','The western itinerary gives visitors a route through the grasslands and cultural sites of Inner Mongolia.']
const desc=['Visitors compare the outline of a tomb with a handheld drawing, then look for traces of Western Xia writing and sculpture.','A visit follows grapes from the foothills into the cellar. The interpretation connects growing conditions with fermentation and tasting.','A pair of illustrated panels invites visitors to compare horns and coats with the animals they can see from a distance.','Visitors turn a wheel to match fungi with their habitats. The mechanism makes identification a shared activity.','Listening stops punctuate the trail. Walkers pause to hear the forest while a guide explains local plants, geology and mountain safety.','A guided walk uses the texture and layers of red sandstone to explain how the canyon formed.','A climb to a stone cairn introduces the role of the ovoo in Mongolian traditions. A guide interprets the site and its history.','Visitors watch waterbirds at the wetland and learn how seasonal migration depends on places to feed and rest.']
N.forEach((n,i)=>notes[n]=desc[i]);R.forEach((n,i)=>notes[n]=routes[i])
const stops=[[61,86,0,'Western Xia tombs'],[68,63,1,'Winery district'],[52,42,4,'National Forest Park'],[38,52,5,'Guangzong Temple']]
let routeIndex=0
function stopAt(k){let j=stops[k][2];mark('stops',k);all('.pin').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));$('stop').innerHTML=art(N[j])+`<button class="textlink">Explore ${title[N[j]]}</button>`;if($('handset').children.length)routePins(k);$('stop').lastElementChild.onclick=()=>{scene(j);$('field').scrollIntoView()}}
function route(i){if($("handset").children.length){reveal($("routeMain"));reveal($("routeInfo"))}routeIndex=i;mark('routeMenu',i);let id=R[i];$('routeCount').textContent=(i+1)+' / 11'
$('routeMap').innerHTML=art(id)+(i?'':stops.map(([x,y,j,t])=>`<button class="pin" title="${t}" aria-label="${t}" style="left:${x}%;top:${y}%"></button>`).join(''))
$('routeInfo').innerHTML=`<div class="eyebrow">${i===7?'Research access':'Proposed route'}</div><h3>${title[id]}</h3><p>${routes[i]}</p>`+(i?'':'<div class="stopList" id="stops"></div>')
if(!i){buttons('stops',stops.map(a=>a[3]),stopAt);all('.pin').forEach((b,j)=>b.onclick=()=>stopAt(j));stopAt(0)}
else{let alt=['','G13','N05','N01','N07','G20','N07','G14','B05','B03','N06'][i];$('stop').innerHTML=art(alt)+`<small>Related study · ${title[alt]}</small>`}
}
buttons('routeMenu',R.map(id=>title[id]),route);route(0)
function shiftRoute(d){route((routeIndex+d+11)%11);$('routeMenu').scrollLeft=$('routeMenu').children[routeIndex].offsetLeft-$('routeMenu').children[0].offsetLeft}
$('prevRoute').onclick=()=>shiftRoute(-1);$('nextRoute').onclick=()=>shiftRoute(1)
links('transport',['B03','G18','G19','B05','P460'])
let currentScene=0
function scene(i){if($('handset').children.length)reveal($('scenes'));currentScene=i;mark('sceneList',i);$('scenes').innerHTML=art(N[i])+`<div aria-live="polite"><div class="eyebrow">Field study &nbsp; ${pad(i+1)} / 08</div><h3>${title[N[i]]}</h3><p>${desc[i]}</p><div class="links"><button id="pScene">Previous</button><button id="nScene">Next</button>${link(['G17','B03','G15','G16','G12','G22','R06','B06'][i],'Related drawing')}</div></div>`
$('pScene').onclick=()=>scene((i+7)%8);$('nScene').onclick=()=>scene((i+1)%8)}
buttons('sceneList',N.map(id=>img(id,true)+title[id]),scene);scene(4)

const descriptions=['Saved activities bring the field guide and the hiking group into one place. Open the blue sheep entry or inspect Pine Ridge on the itinerary.','The schedule gives each activity a day and a place. Select Pine Ridge to see the challenge map.','The map study pairs an itinerary with sample ticket layouts. Return to the schedule to review the activities.','On the Pine Ridge challenge, the map places group progress and check-ins beside a countdown.','A photography journal collects views of the mountains. Open the landscape photograph to explore a destination.','A destination page connects a view of the mountains with the species, geology and traditions visitors might encounter. Choose Animals, Geology or Culture.','A calendar groups cultural projects by date, with a separate card for each encounter.','The wildlife guide groups species by animal family. Open the blue sheep entry to compare it with the field observations.','A soil profile and a geological map offer two ways to examine the ground beneath the trail.','Three climate diagrams let visitors compare seasonal patterns across the range and nearby places.']

const actions=[
[[7,67,86,9,7,'Open wildlife'],[7,86,86,9,1,'Plan a walk']],
[[18,47,71,19,3,'Try Pine Ridge'],[35,83,28,10,2,'View the map']],
[[8,30,81,10,1,'See today’s plans']],
[[13,85,75,9,0,'View group profile']],
[[12,44,64,39,5,'Open this photo']],
[[14,75,16,9,'G13','Tap Plants'],[33,75,16,9,7,'Tap Animals'],[51,75,16,9,8,'Tap Geology'],[69,75,16,9,6,'Tap Culture']],
[[9,46,82,23,'G17','Explore history'],[6,5,12,6,5,'Go back']],
[[36,17,53,20,'G15','Tap Blue Sheep'],[7,5,12,6,5,'Go back']],
[[11,49,78,45,'G22','See geology sites'],[6,5,12,6,5,'Go back']],
[[6,5,12,6,8,'Go back']]
]
const contextual=['N05','N05','R11','R02','N08',null,'N01','D03','N06','G02']
const menuLabels=['Visitor profile','Daily itinerary','Itinerary map','Hiking challenge','Photo journal','Destination','Cultural sites','Wildlife guide','Soil & geology','Climate']
const phoneOrder=[5,7,8,6,9,0,1,2,3,4]
let trail=[],hints=true,screenIndex=5
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function reveal(el){if(el&&!reduce.matches)el.animate([{opacity:.48,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:250,easing:'ease-out'})}
function hintChange(k){
let [x,y,w,h,t,label]=actions[screenIndex][k]
let above=y>=28, center=x+w/2,at=Math.max(31,Math.min(69,center))
let bubble=$('tip')
bubble.textContent=label
bubble.style.cssText=`left:${at}%;top:${above?y:y+h}%;--delta:${(center-at)*$('handset').offsetWidth/100}px;`
bubble.className=above?'above':'below'
bubble.onclick=()=>pick(k)
all('.hot').forEach((b,j)=>b.classList.toggle('target',j===k))
all('.destination').forEach((b,j)=>b.classList.toggle('target',j===k))
}
function pick(k){const t=actions[screenIndex][k][4];if(typeof t==='number')phone(t);else openArt(t)}
function phone(i,push=true){
 screenIndex=i
 if(push&&trail.at(-1)!==i)trail.push(i)
 mark('phones',phoneOrder.indexOf(i))
 const steps=actions[i]
 $('handset').innerHTML=img(U[i]).replace('loading="lazy"','loading="eager"')+steps.map(([x,y,w,h,t],j)=>`<button class="hot" aria-label="Open ${title[U[t]||t]}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${j+1}</span></button>`).join('')+'<button id="tip" tabindex="-1"></button>'
 $('description').innerHTML=`<div class="eyebrow">Screen ${pad(phoneOrder.indexOf(i)+1)} of 10</div><h3>${title[U[i]]}</h3><p>${i===5?'Choose a gallery tile to follow a trail of local wildlife, geology, culture or plant life.':descriptions[i]}</p><div id="targets">${steps.map(([x,y,w,h,t],j)=>`<button class="destination"><b>${j+1}</b><span>${title[U[t]||t]}</span><small>${typeof t==='number'?'Screen':'Drawing'}</small></button>`).join('')}</div><div class="links">${i===8?'<button id="climate">Explore climate</button>':''}${contextual[i]?link(contextual[i],'Related study · '+title[contextual[i]]):''}</div>`
 for(let sel of ['.hot','.destination'])all(sel).forEach((b,k)=>{
  b.onclick=()=>{let key=b.matches(':focus-visible');pick(k);if(key&&!document.querySelector('dialog').open)$(sel==='.hot'?'handset':'targets').querySelector('button').focus({preventScroll:true})}
  b.onfocus=()=>hintChange(k);b.onpointerenter=e=>{if(e.pointerType==='mouse')hintChange(k)}
 })
 if($('climate'))$('climate').onclick=()=>phone(9)
 $('undo').disabled=trail.length<2
 $('enlargeGuide').dataset.view=U[i]
 hintChange(i===5?1:0);reveal($('handset').querySelector('img'));reveal($('description'))
 const active=$('phones').children[phoneOrder.indexOf(i)]
 $('phones').scrollLeft=active.offsetLeft-$('phones').children[0].offsetLeft-12
}
buttons('phones',phoneOrder.map(i=>menuLabels[i]),j=>phone(phoneOrder[j]))
$('undo').onclick=()=>{if(trail.length>1){trail.pop();phone(trail.at(-1),false)}}
$('restart').onclick=()=>{trail=[];toggleHints(true);phone(5)}
function toggleHints(v){hints=v;$('handset').classList.toggle('bare',!v);$('hintToggle').textContent=v?'Hide hints':'Show hints';$('hintToggle').setAttribute('aria-pressed',v)}
$('hintToggle').onclick=()=>toggleHints(!hints)
phone(5)
addEventListener('resize',()=>hintChange(screenIndex===5?1:0))
function swipe(el,fn){
 let start=null,block=false
 el.addEventListener('pointerdown',e=>{block=false;if(e.pointerType==='mouse'||!e.isPrimary){start=null;return}start=[e.clientX,e.clientY]})
 el.addEventListener('pointercancel',()=>start=null)
 el.addEventListener('pointerup',e=>{if(!start)return;let dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.abs(dx)>44&&Math.abs(dx)>1.6*Math.abs(dy)){block=true;fn(dx<0?1:-1)}})
 el.addEventListener('click',e=>{if(block&&e.detail){block=false;e.preventDefault();e.stopImmediatePropagation()}},true)
}
swipe($('handset'),d=>phone(phoneOrder[(phoneOrder.indexOf(screenIndex)+d+10)%10]))
swipe($('scenes'),d=>scene((currentScene+d+8)%8))
swipe($('routeMap'),shiftRoute)
function enableKeys(id,handler){$(id).addEventListener('keydown',e=>{
 const d=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0
 if(!d)return
 e.preventDefault();let children=Array.from($(id).children),n=children.length,j=(children.indexOf(e.target)+d+n)%n
 handler(j);$(id).children[j].focus({preventScroll:true});if($(id).scrollWidth>$(id).clientWidth)$(id).scrollLeft=children[j].offsetLeft-children[0].offsetLeft-12
})}
enableKeys('phones',k=>phone(phoneOrder[k]));enableKeys('sceneList',scene);enableKeys('routeMenu',route);enableKeys('reviews',review);enableKeys('factors',k=>maps(0,k));enableKeys('slope',slope)

let archive=B
function shelf(i){mark('groups',i);archive=Object.values(groups)[i];$('shelf').className=i===0?'boards':'';$('shelf').innerHTML=i?tiles(archive):archive.map(id=>`<button data-view="${id}">${img(id)}${title[id]}</button>`).join('')}
buttons('groups',Object.keys(groups),shelf);shelf(0)
const dlg=document.querySelector('dialog'),stage=$('stage'),big=$('large')
let index=0,series=[],z=1,x=0,y=0,scale=1,points=new Map()
function draw(){let maxX=Math.max(0,(big.naturalWidth*scale*z-stage.clientWidth)/2),maxY=Math.max(0,(big.naturalHeight*scale*z-stage.clientHeight)/2);x=Math.max(-maxX,Math.min(x,maxX));y=Math.max(-maxY,Math.min(y,maxY));big.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) scale(${scale*z})`;$('minus').disabled=z<=1;$('plus').disabled=z>=10}
function fit(){if(!big.naturalWidth||!dlg.open)return;scale=Math.min(stage.clientWidth/big.naturalWidth,stage.clientHeight/big.naturalHeight,1);x=y=0;z=1;draw()}
function zoom(amount,cx=0,cy=0){let next=Math.max(1,Math.min(10,z*amount));x=cx-(cx-x)*next/z;y=cy-(cy-y)*next/z;z=next;draw()}
function show(){let id=series[index];$('viewTitle').textContent=title[id];$('footnote').textContent=notes[id]||descriptions[U.indexOf(id)]||defs[factors.indexOf(id)]||'Scroll or pinch to zoom. Drag to pan.';big.alt=title[id];big.onload=fit;big.src=file(id);if(big.complete)fit()}
function openArt(id,list){series=list||[['V05','V04','V01','V08'],B,R,N,U,groups['Visitor research'],G,['P460',...R]].find(a=>a.includes(id))||[id];index=series.indexOf(id);if(!dlg.open)dlg.showModal();show()}
document.addEventListener('click',e=>{let b=e.target.closest('[data-view]');if(b)openArt(b.dataset.view,b.closest('#shelf')?archive:null)})
function flip(d){index=(index+d+series.length)%series.length;show()}
$('before').onclick=()=>flip(-1);$('after').onclick=()=>flip(1);$('plus').onclick=()=>zoom(1.5);$('minus').onclick=()=>zoom(1/1.5);$('fit').onclick=fit;$('close').onclick=()=>dlg.close()
dlg.onclose=()=>{points.clear();big.removeAttribute('src')};dlg.onkeydown=e=>{if(e.key==='ArrowRight')flip(1);if(e.key==='ArrowLeft')flip(-1);if(e.key==='+'||e.key==='=')zoom(1.4);if(e.key==='-')zoom(.7)}
stage.onwheel=e=>{e.preventDefault();let r=stage.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.002),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)}
stage.ondblclick=e=>{let r=stage.getBoundingClientRect();if(z>1)fit();else zoom(2.5,e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)}
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY])}
function dist(){let [a,b]=points.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
stage.onpointermove=e=>{let p=points.get(e.pointerId);if(!p)return;let d=points.size===2?dist():0;points.set(e.pointerId,[e.clientX,e.clientY]);if(d)zoom(dist()/d);else{x+=e.clientX-p[0];y+=e.clientY-p[1];draw()}}
stage.onlostpointercapture=stage.onpointerup=stage.onpointercancel=e=>points.delete(e.pointerId);addEventListener('resize',fit)


const artBox=$('sectionArt')
artBox.insertAdjacentHTML('beforeend','<input type="range" min="0" max="2" step="1" value="1" id="elev" aria-label="Select an elevation band"><output id="elevLabel" for="elev"></output>')
function showBand(i){$('elev').value=i;$('elevLabel').textContent=$('slope').children[i].textContent;$('elev').setAttribute('aria-valuetext',$('elevLabel').textContent)}
$('elev').oninput=e=>slope(+e.target.value);showBand(1)
let drag=false
function dragBand(e){let b=artBox.getBoundingClientRect();slope(Math.max(0,Math.min(2,Math.round((.692-(e.clientY-b.top)/b.height)/.159))))}
const band=artBox.querySelector('.band')
band.onpointerdown=e=>{band.setPointerCapture(e.pointerId);drag=true;dragBand(e)}
band.onpointermove=e=>{if(drag)dragBand(e)}
band.onpointerup=band.onlostpointercapture=()=>drag=false
const mapPanel=$('compare')
let lensMode=false
function magnify(){
 all('#compare .art').forEach(el=>{
 let source=el.querySelector('img'),glass=document.createElement('span')
 glass.className='lens';glass.style.backgroundImage=`url("${source.getAttribute('src')}")`
 el.append(glass)
 function inspect(px,py){
 let r=el.getBoundingClientRect(),ratio=dimensions[el.dataset.view][0]/dimensions[el.dataset.view][1]
 let w=Math.min(r.width,r.height*ratio),h=w/ratio
 let a=Math.max((r.width-w)/2,Math.min(px,r.width-(r.width-w)/2)),b=Math.max((r.height-h)/2,Math.min(py,r.height-(r.height-h)/2))
 let rad=glass.offsetWidth/2
 glass.style.left=Math.max(rad,Math.min(a,r.width-rad))+'px';glass.style.top=Math.max(rad,Math.min(b,r.height-rad))+'px'
 glass.style.backgroundSize=`${w*2.65}px ${h*2.65}px`
 glass.style.backgroundPosition=`${rad-(a-(r.width-w)/2)*2.65}px ${rad-(b-(r.height-h)/2)*2.65}px`
 }
 function move(e){if(lensMode){let r=el.getBoundingClientRect();inspect(e.clientX-r.left,e.clientY-r.top)}}
 el.onpointerdown=e=>{if(lensMode){el.setPointerCapture(e.pointerId);move(e)}}
 el.onpointermove=move
 el.onclick=e=>{if(lensMode&&e.detail)e.stopPropagation()}
 el.resetLens=()=>inspect(el.clientWidth*.5,el.clientHeight*.5)
 if(lensMode)el.resetLens()
 })
}
$('lensControl').onclick=()=>{
 lensMode=!lensMode;mapPanel.classList.toggle('inspecting',lensMode)
 $('lensControl').textContent=lensMode?'Exit magnifier':'Magnify details'
 $('lensControl').setAttribute('aria-pressed',lensMode)
 $('lensNote').textContent=lensMode?'Move or drag over either map.':'Select either map for a full view.'
 all('#compare .art').forEach(el=>el.resetLens())
}
addEventListener('resize',()=>{if(lensMode)all('#compare .art').forEach(el=>el.resetLens())})
magnify()
function visitorPins(j){
 let m=$('visitorMap')
 if(!m.querySelector('.vmark')){
 m.innerHTML=art('G20')+reviews.map(([name],i)=>`<button class="vmark" aria-label="${name}" style="left:${[54.9,47.8,36.1,46.8][i]}%;top:${[43.4,45,53,57.4][i]}%">${i+1}</button>`).join('')+'<span class="placeName"></span>'
 all('.vmark').forEach((b,i)=>b.onclick=()=>review(i))
 }
 all('.vmark').forEach((b,i)=>b.setAttribute('aria-pressed',i===j))
 m.querySelector('.placeName').textContent=reviews[j][0]+' · '+reviews[j][2]+'% rated 3–5'
 reveal($('insight'))
}
function routePins(k){const pin=all('.pin')[k];if(!pin)return;let tag=$('stopTag');if(!tag){tag=document.createElement('span');tag.id='stopTag';$('routeMap').append(tag)}
 tag.textContent=stops[k][3];tag.style.left=pin.style.left;tag.style.top=pin.style.top;reveal($('stop'))}


visitorPins(0);routePins(0)

title.V05='Pine Ridge · Concept view';notes.V05='The trail widens around a spruce. Listening horns face the forest at two points along the curved railing. AI-assisted visualization.'
title.V04='Wild mushrooms · Concept view';notes.V04='Turning the handle brings a new illustration into the circular window. Visitors can compare it with models on the shelf. AI-assisted visualization.'
title.V01='Western Xia tombs · Concept view';notes.V01='An etched screen places a speculative tower outline over the distant mound. A relief model below shows the wider site. AI-assisted visualization.'
title.V08='Yuehai Wetland · Concept view';notes.V08='The boardwalk folds into a timber shelter. Viewing slots at two heights let visitors watch the water seated or standing. AI-assisted visualization.'
