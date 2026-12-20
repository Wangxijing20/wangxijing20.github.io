'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),pad=n=>String(n).padStart(2,'0'),file=(id,thumb=false)=>(thumb?'thumb/':'img/')+id+'.webp'
const dimensions={"V17": [1683, 2380], "F26": [1418, 1418], "A11": [1990, 2450], "G15": [805, 2450], "U2": [3673, 5200], "C02": [3100, 932], "B07": [1927, 2450], "E07": [2450, 1947], "D05": [2450, 2133], "F11": [2560, 1476], "F28": [1644, 1633], "V12": [1683, 2380], "V6": [1683, 2380], "V10": [1683, 2380], "B05": [1927, 2450], "V13": [1683, 2380], "E11": [2450, 1921], "F13": [2450, 2010], "C03": [1927, 2450], "F23": [1541, 1537], "U5": [3673, 5200], "B06": [1927, 2450], "F02": [2560, 1247], "F18": [1427, 1422], "U6": [3673, 5200], "G04": [4300, 1116], "E10": [2450, 1921], "V24": [1683, 2380], "A12": [2010, 2450], "B17": [2850, 874], "G01": [2635, 3100], "F10": [2560, 1476], "B16": [2850, 873], "F06": [2560, 1365], "B03": [1927, 2450], "V18": [1683, 2380], "E06": [2450, 1947], "E03": [2450, 1967], "A03": [1927, 2450], "F07": [2560, 1473], "B08": [1927, 2450], "U4": [3673, 5200], "E01": [2450, 1967], "F09": [2560, 1372], "V5": [1683, 2380], "B10": [2850, 796], "F15": [825, 825], "A15": [2450, 1505], "B01": [1927, 2450], "A13": [1990, 2450], "F12": [2450, 1606], "F04": [1686, 2000], "B02": [1927, 2450], "F27": [1644, 1634], "F08": [2560, 1474], "C10": [2850, 2246], "E04": [2450, 1947], "G12": [2450, 1425], "F01": [2560, 1365], "V19": [1683, 2380], "B14": [2850, 796], "C06": [291, 2450], "G02": [3100, 912], "V15": [1683, 2380], "C07": [555, 2450], "C01": [1842, 3100], "G09": [2450, 1705], "A04": [1927, 2450], "F19": [1796, 1800], "G08": [2067, 2450], "D04": [2450, 1457], "F20": [1800, 1729], "B15": [2850, 798], "C04": [1927, 2450], "F17": [1696, 1453], "F25": [1636, 1625], "A14": [2000, 2450], "G06": [4300, 1123], "V20": [1683, 2380], "F16": [1108, 1108], "B11": [2850, 798], "V21": [1683, 2380], "B12": [2850, 873], "A02": [1927, 2450], "E13": [2450, 811], "C12": [904, 2450], "U7": [3763, 5200], "C08": [2301, 1133], "B13": [2850, 874], "A07": [1927, 2450], "A09": [4300, 670], "E12": [2450, 1921], "G07": [4300, 1002], "D01": [3100, 2078], "V9": [1683, 2380], "V16": [1683, 2380], "F24": [1634, 1624], "V1": [1683, 2380], "A10": [2450, 1505], "D02": [4044, 4300], "C05": [1149, 2450], "F21": [1800, 1759], "G10": [2450, 1452], "F22": [1536, 1531], "V8": [1683, 2380], "D03": [2909, 3100], "G14": [2450, 548], "E09": [2450, 1947], "G11": [2450, 1425], "V23": [1683, 2380], "U8": [3673, 5200], "V2": [1683, 2380], "V3": [1683, 2380], "V14": [1683, 2380], "A01": [1927, 2450], "U3": [3673, 5200], "U1": [5200, 3681], "E05": [2450, 1947], "C11": [2450, 747], "B04": [1927, 2450], "A06": [1927, 2450], "U9": [3763, 5200], "F14": [2000, 1353], "E02": [2450, 1967], "F29": [1418, 1418], "A05": [1927, 2450], "F05": [2120, 1637], "V4": [1683, 2380], "B09": [1927, 2450], "G13": [2450, 1417], "V7": [1683, 2380], "G05": [4300, 1100], "C09": [2377, 2850], "E08": [2450, 1947], "A08": [1927, 2450], "G03": [3100, 1166], "V11": [1683, 2380], "V22": [1683, 2380], "F03": [2560, 1370]}
const titles={
A:'Two cities, three circles|Cross-border industry|One-hour rail network|Cross-border commuters|Trade and culture|Four regional zones|Industrial flows|Passenger transit|Regional studies|Commuting and consumption|Industrial pathways|Northern Metropolis|Production networks|Population and transport|Biopharmaceutical trade',
B:'Biopharmaceutical clusters|Freight bottlenecks|Population distribution|Ecology and brownfields|Water and pollution|Road and rail barriers|Four connections|Drone logistics|Age and daily life|Site 3 · Existing|Site 3 · April|Site 3 · May|Site 3 · June|Site 4 · Existing|Site 4 · April|Site 4 · May|Site 4 · June',
C:'Three scales of parlor|Everyday scenarios|Product pathways|Exhibition model|Services and costs|Ring and street interfaces|Design parameters|Logistics and fabrication|Intermediate and local spaces|District connections|Infrastructure conversions|Underground spaces',
D:'Sheung Shui from above|Masterplan · 1∶2500|Base drawing|Eight street sections|Sheung Shui Wai',
E:'Spatial structure|Road network|Freight and drones|Land use|Public transport|Plot ratio|Redevelopment|Running routes|Building height|Population|Walking and cycling|Water and landscape|Public space network',
F:'GeneExpo from above|Drone factory|BioForge Hub|The shared loop|View from Sheung Shui Wai|PharmaEco Valley|Central plaza|Riverbank park|BioMotion Park|Public spaces|Waterside walk|The old village|Education, labs and community|Courtyard|Human–machine race|Treatment basin playground|Riverbank stage|Fermentation rooms|Street corner|Workshop interior|Public plaza|Central square|Collaboration space|River walk|Incubator|Park lawn|Pool|Running track|Community hall',
G:'GeneExpo · Construction axonometric|BioBrew Wine Hub|GenePlay Expo playground|GeneExpo · Section A–A|BioForge Hub · Section|PharmaEco Valley · Section C–C|BioMotion Park · Section D–D|BioForge Hub · Exploded view|Bridge section|Pharmaceutical incubator|Terraced community|BioMotion typologies|Park typologies|Expo Bridge · Six connections|Man Kam To Road',
U:'District overview|Parlor design rules|Masterplan and Site 3|Urban systems and Site 4|BioForge Hub|GeneExpo|New Innovation Field|PharmaEco Valley|BioMotion Park',
V:'Studio brief|XL · Region|Two cities|Cross-border industry|Rail|Commuting|Trade|L · Territory|Northern Metropolis|Industrial flows|Passenger transit|M · Industry|Site selection|Product pathways|Freight|Population|Ecology|Water|S · Site|Exhibition model|Road and rail|Site structure|Drone network|Daily life'}
const title={},sets={}
for(const [k,v] of Object.entries(titles))sets[k]=v.split('|').map((t,i)=>{let id=k+('UV'.includes(k)?i+1:pad(i+1));title[id]=t;return id})
const districts=['BioForge Hub','New Innovation Field','GeneExpo','PharmaEco Valley','BioMotion Park'],boards=['U5','U7','U6','U8','U9']
const work=['F03 F04 F05 G08 G09 G05 F19 F20 F21','F12 F13 F14 D04 D05 E13 G15 C12','F01 F02 G01 C11 G14 G04 G02 G03 F15 F16 F17 F18','F06 F07 F08 G10 G11 G06 F22 F23 F24 F25','F09 F10 F11 G12 G13 G07 F26 F27 F28 F29'].map(s=>s.split(' '))
function art(el,id,seq){if(typeof el==='string')el=$(el);let img=el.querySelector('img');if(!img){img=new Image();img.loading='lazy';el.append(img)}if(img.getAttribute('src')!==file(id))img.src=file(id);img.width=dimensions[id][0];img.height=dimensions[id][1];img.dataset.id=id;img.alt=title[id];el.setAttribute('aria-label','Enlarge '+title[id]);el.onclick=()=>openView(id,seq)}
function sel(q,i){all(q+' button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
function buttons(q,names,fn,first=0){let box=$(q);box.replaceChildren();names.forEach((name,i)=>{let b=document.createElement('button');b.innerHTML=name;b.onclick=()=>{sel(q,i);fn(i)};box.append(b)});if(first>=0){sel(q,first);fn(first)}}
function linked(){all('[data-open]').forEach(b=>b.onclick=()=>openView(b.dataset.open))}
$('#menu').onclick=()=>{let open=$('#links').classList.toggle('open');$('#menu').textContent=open?'Close':'Menu';$('#menu').setAttribute('aria-expanded',open)}
all('[data-art]').forEach(b=>art(b,b.dataset.art))
const covers=['F02','F01','D01']
buttons('#covers',['Factory','GeneExpo','District'],i=>{art('#cover',covers[i],covers)})
const joints=['Tower','Jump platform','Assembly line','Cargo line','Racing track','Spiral exhibition']
const jtext=['The walkway meets a vertical frame. Visitors can change levels here and look back across the route.','A suspended platform projects from the tower, giving visitors a place to pause above the plant.','The path folds back on itself beside a production line, bringing successive stages of assembly into view.','The crossing separates a straight cargo route from a public path that turns beneath it.','Two parallel stretches and a tight return turn the bridge into a course for racing.','The path winds around a cylinder. The tank sets the radius of an exhibition that unfolds as visitors climb.']
// The six frames have different widths on the original 2450 × 548 sheet.
const bridgeFrames=[[18,358],[378,718],[734,1150],[1162,1580],[1586,2001],[2004,2419]]
buttons('#jointList',joints,i=>{
 const [left,right]=bridgeFrames[i],top=98,bottom=528
 const frame=$('#detail'),drawing=$('#detail img')
 const width=right-left,height=bottom-top
 frame.style.aspectRatio=width+'/'+height
 frame.style.width='min(100%, '+(320*width/height)+'px)'
 drawing.style.width=(2450*100/width)+'%'
 drawing.style.height=(548*100/height)+'%'
 drawing.style.left=(-100*left/width)+'%'
 drawing.style.top=(-100*top/height)+'%'
 drawing.alt='Expo Bridge · '+joints[i]
 $('#jointCopy').textContent=jtext[i]
})
$('#detail').onclick=()=>openView('G14')
const scenes=[
['Drone track','Human–machine race','A maintenance route becomes a race course. A person and a machine follow the same bends while spectators watch from the elevated walk.','F02','View the drone factory'],
['Treatment basins','A playground in the pools','I kept the outline of the basins and set a play deck across them. The section shows how visitors move between the water, the raised path and the rooms above.','G03','Open the playground section'],
['Service corridor','A stage on the river','Suspended platforms extend the service corridor toward the water. A route once used for maintenance becomes a place to stop for a performance.','G01','See the riverbank connection'],
['Methane tanks','A fermentation workshop','The tanks give the workshop its cylindrical rooms. An exhibition route wraps around them so visitors can follow the process of fermentation.','G02','Open the BioBrew section']]
const sceneIds=['F15','F16','F17','F18']
function note(i){sel('#marks',i);sel('#notes',i);art('#sceneImg',sceneIds[i],sceneIds);let [name,head,copy,id,t]=scenes[i];$('#sceneText').innerHTML='<div class="kicker">'+name+'</div><h3>'+head+'</h3><p>'+copy+'</p><button class="link">'+t+' ↗</button>';$('#sceneText button').onclick=()=>openView(id)}
buttons('#marks',['1','2','3','4'],note,-1)
all('#marks button').forEach((b,i)=>{b.style.left=[8,43,58,79][i]+'%';b.style.top=[29,44,26,37][i]+'%';b.setAttribute('aria-label',scenes[i][1])})
buttons('#notes',scenes.map((v,i)=>(i+1)+' · '+v[0]),note,1)
buttons('#cuts',['Playground','BioBrew Wine Hub'],i=>art('#cut',['G03','G02'][i],['G03','G02']))
const research=[
['Hong Kong and Shenzhen','The regional study follows workers, goods and investment across the border. I traced how manufacturing in Shenzhen connects to exhibition and trade in Hong Kong.','A02 A01 A03 A04 A05'],
['A cross-border network','The team mapped transit hubs and economic zones. My study follows the movement of people, capital and technology between them.','A07 A06 A08'],
['From research to market','I mapped where biopharmaceutical companies cluster and how products move from research to market. The group then compared possible connections with freight routes, brownfields and waterways.','B01 C03 B02 B03 B04 B05'],
['A place to exhibit','I explored how an exhibition could spread across streets and workshops. The site diagrams show where highways, railway tracks and water interrupt those connections.','C04 B06 B07 B08 B09']]
buttons('#scale',['XL · Region','L · Territory','M · Industry','S · Site'],i=>{let [name,t,ids]=research[i];let a=ids.split(' ');$('#scaleText').innerHTML='<h3>'+name+'</h3><p>'+t+'</p>';buttons('#researchList',a.map(id=>title[id]),j=>art('#study',a[j],a))})
const models=[['C04','Exhibiting along a street','My early study asks how a company could show its work outside a convention hall. Exhibits take different forms, from a single display to a room that opens directly onto a public route.'],['C08','Large anchors','A logistics hub and a fabrication workshop share a route with visitors. These larger parlors anchor the district loop.'],['C09','Smaller encounters','Intermediate spaces host workshops and demonstrations. At the smallest scale, a display or observation point fits into the daily walk between buildings.'],['C10','Linking the districts','Local paths connect the smaller encounters to a common ring. The five districts give each stretch of the route a different use.']]
buttons('#modelTabs',['Exhibition study','L · Anchors','M / S · Local spaces','The inner loop'],i=>{let [id,h,t]=models[i];art('#model',id,models.map(a=>a[0]));$('#modelText').innerHTML='<h3>'+h+'</h3><p>'+t+'</p>'},1)
const coords=[[577,1264],[485,1076],[550,1138],[436,1282],[319,1154],[641,840],[745,796],[840,747],[826,842],[826,904],[795,1027],[667,986],[889,1044],[836,1086],[417,1030],[226,781],[396,586],[118,622],[129,823],[988,528],[933,227],[902,129],[1344,261],[1277,311],[1073,332],[1219,1234],[1304,966],[1546,943],[1133,908],[1500,671]].map(([x,y])=>[(x+300)/2300,(y+385)/2445.6])
const destinations='Bio + Incubator|Community Innovation Nexus|Unicorn R&D Headquarters|BioSmart Factory|Healthcare & Healing Center|Banyan Tree Square|Ancestral Temple Theater|Alley Market|Memory Stage as Child|Parent Child Workshop|Sensory Experiment Lane|CoLearning House|AI Diagnosis Station|Healing Interactive Field|Bio-BrewDine Hub|GenePlay EXPO Playground|Bio-Beauty Lab|BioAroma × Drone Warehouse|Bird Watch Nest|Central Plaza|Floating Lab|Logistics Podium|Collaboration Circle|Medical Platform|Riverbank Linearpark|BioMotion Field|BioMotion Clusters|BioMotion Park|Youth BioLab & Makerspace|Bionic Wetland'.split('|')
const perspectives=[['F04','F05','F20'],['F13','F14','D04'],['F02','F16','F18'],['F07','F08','F23'],['F10','F11','F28']]
function district(d){
 const lo=[0,5,14,19,25,30],start=lo[d],names=destinations.slice(start,lo[d+1]),ids=work[d]
 const primary=$('#districtPic'),select=$('#pointSelect')
 let active=0, chosen=0
 function show(i){
  active=(i+ids.length)%ids.length
  sel('#thumbnails',active)
  art(primary,ids[active],ids)
  $('#picTitle').textContent=title[ids[active]]
  $('#shotNum').textContent=pad(active+1)+' / '+pad(ids.length)
 }
 $('#shotBack').onclick=()=>show(active-1)
 $('#shotNext').onclick=()=>show(active+1)
 $('#board').onclick=()=>openView(boards[d],boards)
 buttons('#thumbnails',ids.map(id=>'<img data-id="'+id+'" alt="'+title[id]+'" src="'+file(id,true)+'">'),show)
 select.innerHTML=names.map((name,i)=>'<option value="'+i+'">'+pad(start+i+1)+' · '+name+'</option>').join('')
 function pick(i){
   chosen=i;select.value=i;sel('#pins',i)
   $('#locate').setAttribute('aria-label','Zoom to '+destinations[start+i])
 }
 select.onchange=()=>pick(+select.value)
 $('#locate').onclick=()=>openView('D02',['D02'],coords[start+chosen],pad(start+chosen+1)+' · '+names[chosen])
 buttons('#pins',names.map((n,i)=>pad(start+i+1)),pick,-1)
 all('#pins button').forEach((b,i)=>{
  let [x,y]=coords[start+i]
  b.style.left=x*100+'%';b.style.top=(y*2445.6/2300*1.15-.125)*100+'%'
  b.setAttribute('aria-label',names[i]);b.title=names[i]
 })
 pick(d===2?1:0)
 const panel=$('#highlights');panel.replaceChildren()
 for(let id of perspectives[d]){
  let fig=document.createElement('figure')
  fig.innerHTML='<button class="art"></button><figcaption>'+title[id]+'</figcaption>'
  art(fig.querySelector('button'),id,ids);panel.append(fig)
 }
}
buttons('#districts',districts,district,2)
all('#districts button').forEach((b,d)=>{
 const label=document.createElement('span');label.textContent=b.textContent;b.replaceChildren(label)
 const im=new Image();im.src=file(work[d][0],true);im.alt='';im.dataset.id=work[d][0];b.prepend(im)
 b.addEventListener('click',()=>{
  const box=$('#loopExplorer').getBoundingClientRect()
  if(box.top < -10 || box.top > window.innerHeight*.28)$('#loopExplorer').scrollIntoView({block:'start',behavior:'instant'})
 })
})
let primary=0
const maps=sets.E.slice(0,12)
$('#second').innerHTML=maps.map((id,i)=>'<option value="'+i+'">'+title[id]+'</option>').join('')
$('#second').value=11
function compare(){let i=+$('#second').value;if(i===primary)i=(i+1)%12;$('#second').value=i;art('#leftMap',maps[primary],maps);art('#rightMap',maps[i],maps)}
buttons('#maps',maps.map(id=>title[id]),i=>{primary=i;art('#system',maps[i],maps);$('#mapCap').textContent=title[maps[i]]+' · Studio proposal';if(!$('#paired').hidden)compare()},2)
$('#second').onchange=compare
$('#compare').onclick=()=>{let paired=$('#paired');paired.hidden=!paired.hidden;$('#compare').textContent=paired.hidden?'Compare two maps':'Close comparison';if(!paired.hidden){compare();paired.scrollIntoView({block:'nearest'})}}
let site=0,phase=2
function dash(){const ids=sets.B.slice(9+4*site,13+4*site);art('#baseline',ids[0],ids);art('#iteration',ids[phase+1],ids)}
buttons('#sites',['Site 3','Site 4'],i=>{site=i;dash()});buttons('#phases',['26 Apr','9 May','14 Jun'],i=>{phase=i;dash()},2)
const keys='UVABCDEFG'
buttons('#groups',['Final boards','Research booklet','Regional studies','Site analysis','Strategies','Plans','Systems','Perspectives','Drawings'],i=>{
 let k=keys[i],ids=sets[k];$('#shelf').replaceChildren()
 ids.forEach((id,j)=>{let b=document.createElement('button');b.innerHTML='<img alt="" loading="lazy" data-id="'+id+'" src="'+file(id,true)+'">'+('UV'.includes(k)?pad(j+1)+' · ':'')+title[id];b.onclick=()=>openView(id,ids);$('#shelf').append(b)})
})
linked()
const dlg=$('#viewer'),stage=$('#stage'),large=$('#large'),pointers=new Map()
let current,sequence,origin,x,y,s,min,w,h,ticket=0
function openView(id,ids=[id],point=null,extra=''){
 if(!dlg.open){origin=document.activeElement;dlg.showModal();$('#close').focus()}
 sequence=ids;current=id;const tick=++ticket
 $('#caption').textContent=(extra?extra+' · ':'')+title[id]
 $('#prev').hidden=$('#next').hidden=ids.length<2
 $('#status').textContent='Loading drawing…';large.hidden=true;large.alt=title[id];large.dataset.id=id
 large.onload=()=>{if(tick!==ticket)return;w=large.naturalWidth;h=large.naturalHeight;large.style.width=w+'px';large.hidden=false;$('#status').textContent='';fit()
 if(point){s=Math.max(min*3,1);x=stage.clientWidth/2-point[0]*w*s;y=stage.clientHeight/2-point[1]*h*s;paint()}}
 large.onerror=()=>$('#status').textContent='Drawing unavailable. Close and reopen to retry.'
 large.src=file(id)
}
function shift(d){openView(sequence[(sequence.indexOf(current)+d+sequence.length)%sequence.length],sequence)}
function fit(){min=Math.min((stage.clientWidth-18)/w,(stage.clientHeight-18)/h,1);s=min;x=y=0;paint()}
const clamp=(a,b,c)=>Math.max(b,Math.min(a,c))
function paint(){let X=stage.clientWidth-w*s,Y=stage.clientHeight-h*s;x=X>=0?X/2:clamp(x,X,0);y=Y>=0?Y/2:clamp(y,Y,0);large.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';$('#minus').disabled=s<=min+.00001;$('#plus').disabled=s>=4}
function zoom(k,u=stage.clientWidth/2,v=stage.clientHeight/2){if(large.hidden)return;let z=clamp(s*k,min,4);x=u-(u-x)*z/s;y=v-(v-y)*z/s;s=z;paint()}
$('#close').onclick=()=>dlg.close();dlg.onclose=()=>{pointers.clear();ticket++;origin?.focus({preventScroll:true})}
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);$('#minus').onclick=()=>zoom(1/1.6);$('#plus').onclick=()=>zoom(1.6);$('#fit').onclick=fit
dlg.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')shift(e.key==='ArrowLeft'?-1:1);else if(['+','='].includes(e.key))zoom(1.6);else if(e.key==='-')zoom(.625);else if(e.key==='0')fit();else return;e.preventDefault()}
function xy(e){let r=stage.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
stage.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.002),...xy(e))}
stage.ondblclick=e=>s>min*1.1?fit():zoom(2.8,...xy(e))
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,xy(e))}
function gesture(){let [a,b]=pointers.values();return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:[...a,0]}
stage.onpointermove=e=>{if(!pointers.has(e.pointerId)||large.hidden)return;let [u,v,d]=gesture();pointers.set(e.pointerId,xy(e));let [a,b,l]=gesture();x+=a-u;y+=b-v;if(d)zoom(l/d,a,b);else paint()}
stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>pointers.delete(e.pointerId)
window.addEventListener('resize',()=>{if(dlg.open&&!large.hidden)fit()})
