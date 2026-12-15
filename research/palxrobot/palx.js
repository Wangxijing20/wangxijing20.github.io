if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(...nodes){this.textContent="";this.append(...nodes)};
if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(n){return this[n<0?this.length+n:n]}});
(()=>{"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), NS="http://www.w3.org/2000/svg";
const make=(tag,attrs={})=>{const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const assets=window.PALX_ASSETS||{};const u=p=>assets[p]||p;
const motion=matchMedia("(prefers-reduced-motion: reduce)");
const auto=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting})=>{if(isIntersecting&&!motion.matches&&!v.dataset.userPaused){v.play().catch(()=>{});}else if(!isIntersecting&&!v.paused){v.dataset.autoPause="1";v.pause();}}),{threshold:.25});
$$("video[data-auto]").forEach(v=>{v.muted=true;v.defaultMuted=true;v.addEventListener("pause",()=>{if(v.dataset.autoPause)delete v.dataset.autoPause;else v.dataset.userPaused="1"});v.addEventListener("play",()=>delete v.dataset.userPaused);auto.observe(v)});
if(motion.matches)$$("video").forEach(v=>{v.removeAttribute("autoplay");v.pause()});
const dialog=$("#zoom-dialog"), zoomImage=$("#zoom-image");
document.addEventListener("click",e=>{const b=e.target.closest("[data-zoom]");if(!b)return;const im=b.querySelector("img");zoomImage.src=u(b.dataset.zoom);zoomImage.alt=im?.alt||"Research figure";$("#zoom-caption").textContent=(im?.alt||"Research figure")+" · click image to switch zoom";zoomImage.classList.remove("native-zoom");dialog.showModal()});
$("#zoom-close").onclick=()=>dialog.close();dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});zoomImage.onclick=()=>zoomImage.classList.toggle("native-zoom");
const parts={
shell:{index:"01",type:"Mechanical interface",title:"Removable shell",image:"assets/shell.png",desc:"A 3D-printed enclosure separates the common motion core from the scene-specific attachment.",spec:[["Design","Modular enclosure"],["Function","Attach / detach"]]},
controller:{index:"02",type:"Onboard electronics",title:"ESP32-C3 and power",image:"assets/controller.png",desc:"The controller receives addressed motion instructions and drives the DC motor interface. The compact assembly connects the battery, electronics and chassis.",spec:[["MCU","ESP32-C3"],["Communication","TCP / Wi-Fi"]]},
drive:{index:"03",type:"Actuation",title:"Differential-drive motor pair",image:"assets/drive.png",desc:"The pair of N20 geared motors independently drives the left and right wheels. The DRV8833 driver provides the motor interface for forward and turning actions.",spec:[["Motors","2 × N20"],["Driver","DRV8833"]]},
base:{index:"04",type:"Chassis structure",title:"Chassis and passive support",image:"assets/caster.png",desc:"The printed base holds the drivetrain and auxiliary caster supports, creating a reusable footprint for the interchangeable upper modules.",spec:[["Structure","Printed chassis"],["Support","Auxiliary casters"]]}
};
function selectPart(key){const p=parts[key];$$("[data-part]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.part===key)));$("#part-index").textContent=p.index+" / 04";$("#part-type").textContent=p.type;$("#part-title").textContent=p.title;$("#part-desc").textContent=p.desc;$("#part-image").src=u(p.image);$("#part-image").alt=p.title+" — physical component";$("#part-zoom").dataset.zoom=p.image;$("#part-spec").innerHTML=p.spec.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join("")}
$$("[data-part]").forEach(b=>b.addEventListener("click",()=>selectPart(b.dataset.part)));
const coords=(svg,e)=>{let p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const result=p.matrixTransform(svg.getScreenCTM().inverse());return[result.x,result.y]};
// Gaussian elimination with partial pivoting. Solves the planar projective transform
// and the regularized cubic B-spline least-squares systems.
function solve(A){A=A.map(r=>r.slice());const n=A.length,m=A[0].length;for(let i=0;i<n;i++){let k=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[k][i]))k=j;[A[i],A[k]]=[A[k],A[i]];const v=A[i][i];if(Math.abs(v)<1e-11)throw Error("Singular system");for(let t=i;t<m;t++)A[i][t]/=v;for(let j=0;j<n;j++)if(j!==i){const d=A[j][i];if(Math.abs(d)>1e-14)for(let t=i;t<m;t++)A[j][t]-=d*A[i][t]}}
return A.map(r=>r.slice(n))}
// Browser fit: clamped cubic B-spline, chord-length parameterization,
// least-squares residual target n*0.5 mm². Similar objective and sampling
// to scipy.interpolate.splprep, not a direct FITPACK port.
function basis(t,n,K){if(t>=1){return Array.from({length:n},(_,i)=>i===n-1?1:0)}let B=Array.from({length:n+3},(_,i)=>t>=K[i]&&t<K[i+1]?1:0);for(let p=1;p<=3;p++){B=Array.from({length:n+3-p},(_,i)=>{const a=K[i+p]-K[i],b=K[i+p+1]-K[i+1];return(a?(t-K[i])*B[i]/a:0)+(b?(K[i+p+1]-t)*B[i+1]/b:0)})}return B}
function plan(raw){
 const clean=raw.length?[raw[0]]:[];for(let i=1;i<raw.length;i++)if(distance(raw[i],clean.at(-1))>10)clean.push(raw[i]);
 if(clean.length<4)return {smooth:clean,commands:[],segments:[],duration:0,length:0};
 let points=clean.length>65?Array.from({length:65},(_,i)=>clean[Math.round(i*(clean.length-1)/64)]):clean;
 let cumulative=[0];for(let i=1;i<points.length;i++)cumulative.push(cumulative.at(-1)+distance(points[i],points[i-1]));
 const len=cumulative.at(-1);const n=points.length;const ts=cumulative.map(v=>v/len);const K=[0,0,0,0];for(let j=1;j<=n-4;j++)K.push((ts[j]+ts[j+1]+ts[j+2])/3);K.push(1,1,1,1);const Bs=ts.map(t=>basis(t,n,K));
 const mat=Array.from({length:n},()=>Array(n+2).fill(0));Bs.forEach((b,i)=>{const weight=i===0||i===n-1?10000:1;for(let j=0;j<n;j++){if(!b[j])continue;for(let k=0;k<n;k++)mat[j][k]+=weight*b[j]*b[k];mat[j][n]+=weight*b[j]*points[i][0];mat[j][n+1]+=weight*b[j]*points[i][1]}});
 let ctrl;function fit(lambda){const a=mat.map(r=>r.slice());for(let j=0;j<n;j++)a[j][j]+=1e-9;for(let i=0;i<n-2;i++){[-1,2,-1].forEach((x,j)=>[-1,2,-1].forEach((y,k)=>a[i+j][i+k]+=lambda*x*y))}let c=solve(a);let err=0;for(let i=0;i<n;i++){const b=Bs[i],x=b.reduce((s,v,j)=>s+v*c[j][0],0),y=b.reduce((s,v,j)=>s+v*c[j][1],0);err+=(x-points[i][0])**2+(y-points[i][1])**2}return[c,err]}
 let smooth;try{let lo=-10,hi=3;ctrl=fit(1e-10)[0];for(let i=0;i<14;i++){let mid=(lo+hi)/2;const [c,err]=fit(10**mid);if(err<=n*.5){ctrl=c;lo=mid}else hi=mid}
 const samples=Math.max(5,Math.floor(len/30));smooth=Array.from({length:samples},(_,i)=>{let b=basis(i/(samples-1),n,K);return[clamp(b.reduce((s,v,j)=>s+v*ctrl[j][0],0),0,1000),clamp(b.reduce((s,v,j)=>s+v*ctrl[j][1],0),0,600)]})}catch{smooth=clean}
 const commands=[],segments=[];let duration=0,length=0;
 let heading=Math.atan2(smooth[1][1]-smooth[0][1],smooth[1][0]-smooth[0][0])*180/Math.PI;
 const add=(action,speed,ms,a,b,ha,hb)=>{commands.push({action,speed,duration:ms});segments.push({start:duration,end:duration+ms,action,a,b,ha,hb});duration+=ms}
 for(let i=0;i<smooth.length-1;i++){const a=smooth[i],b=smooth[i+1],d=distance(a,b)/10;if(d<1)continue;length+=d;let theta=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;let delta=((theta-heading+540)%360)-180;if(Math.abs(delta)>10){add(delta>0?"turn_right":"turn_left",20,Math.max(100,Math.floor(Math.abs(delta)/128*1000)),a,a,heading,heading+delta);heading=theta}add("move",20,Math.max(150,Math.floor(d/20*1000)),a,b,theta,theta)}
 return {smooth,commands,segments,duration,length};
}
const svg=$("#workspace"),rawLayer=$("#raw-layer"),smoothLayer=$("#smooth-layer"),robotLayer=$("#robot-layer");
const colors=["#00a5af","#555b5d","#8b9192","#383e40","#7b8081"];
const initial=[[110,120],[800,470],[150,480],[820,100],[500,300]];
const robots=colors.map((color,i)=>({color,raw:[],plan:plan([]),home:initial[i]}));
let active=0,drawing=false,playing=false,t=0,maxTime=0,last=0,raf=0;
const worldToSvg=p=>[30+.66*p[0],20+.66*p[1]],svgToWorld=p=>[clamp((p[0]-30)/.66,0,1000),clamp((p[1]-20)/.66,0,600)];
const lines=pts=>pts.map((p,i)=>(i?"L":"M")+worldToSvg(p).map(v=>v.toFixed(1)).join(" ")).join(" ");
function pose(r,time){const p=r.plan,s=p.segments;if(!s.length)return {pos:p.smooth[0]||r.raw[0]||r.home,angle:0};const a=s.find(x=>time<x.end)||s.at(-1),f=clamp((time-a.start)/(a.end-a.start),0,1);return {pos:[a.a[0]+(a.b[0]-a.a[0])*f,a.a[1]+(a.b[1]-a.a[1])*f],angle:a.ha+(a.hb-a.ha)*f}}
function renderPaths(){rawLayer.replaceChildren();smoothLayer.replaceChildren();robots.forEach((r,i)=>{if(r.raw.length>1)rawLayer.append(make("path",{d:lines(r.raw),stroke:i===active?"#00a5af":"#757a7b","stroke-opacity":.45,"stroke-width":1.7,"stroke-dasharray":"4 4",fill:"none","stroke-linecap":"round"}));if(r.plan.smooth.length>1){smoothLayer.append(make("path",{d:lines(r.plan.smooth),stroke:i===active?"#00a5af":"#575d5f","stroke-dasharray":i===active?"none":i%2===0?"7 4":"3 3","stroke-width":i===active?2.7:2,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"}));r.plan.smooth.forEach(p=>{const [x,y]=worldToSvg(p);smoothLayer.append(make("circle",{cx:x,cy:y,r:i===active?2.2:1.6,fill:"#fff",stroke:i===active?"#00a5af":"#575d5f","stroke-width":1.2}))})}});renderPoses()}
function renderPoses(){robotLayer.replaceChildren();robots.forEach((r,i)=>{if(!r.raw.length&&i!==active)return;const p=pose(r,t),[x,y]=worldToSvg(p.pos);const group=make("g",{transform:"translate("+x+" "+y+")"});const body=make("g",{transform:"rotate("+p.angle+")"});body.append(make("rect",{x:-9,y:-8,width:18,height:16,rx:3,fill:i===active?"#00a5af":"#626969",stroke:"#fff","stroke-width":1.8}));body.append(make("rect",{x:-5,y:-10,width:10,height:3,rx:1,fill:"#344652"}),make("rect",{x:-5,y:7,width:10,height:3,rx:1,fill:"#344652"}),make("path",{d:"M3 -3L8 0L3 3Z",fill:"#fff"}));group.append(body);const txt=make("text",{x:0,y:-15,"font-size":10,"font-weight":650,fill:i===active?"#008d98":"#343a3b","text-anchor":"middle",stroke:"white","stroke-width":2,"paint-order":"stroke"});txt.textContent="R"+(i+1);group.append(txt);robotLayer.append(group)})}
function renderCommands(){const r=robots[active],p=r.plan;$("#command-heading").textContent="Robot "+(active+1);$("#length-stat").textContent=p.length.toFixed(1)+" cm";$("#count-stat").textContent=p.commands.length;$("#duration-stat").textContent=(p.duration/1000).toFixed(1)+" s";$("#command-rows").innerHTML=p.commands.length?p.commands.map((c,i)=>'<tr data-index="'+i+'"><td>'+c.action.toUpperCase()+'</td><td>'+c.speed+'</td><td>'+c.duration+'</td></tr>').join(""):'<tr><td colspan="3">Draw a path to generate commands.</td></tr>';$("#draw-tip").textContent="Drag to sketch a new path for Robot "+(active+1)}
function renderTimeline(){maxTime=Math.max(0,...robots.map(r=>r.plan.duration));$("#timeline-total").textContent=(maxTime/1000).toFixed(1)+" s";$("#lanes").replaceChildren();robots.forEach((r,i)=>{const lane=document.createElement("div");lane.className="lane";const label=document.createElement("div");label.className="lane-label";label.innerHTML='<i style="background:'+r.color+'"></i>R'+(i+1);const track=document.createElement("div");track.className="lane-track";r.plan.segments.forEach(s=>{const b=document.createElement("span");b.style.left=(100*s.start/(maxTime||1))+"%";b.style.width=(100*(s.end-s.start)/(maxTime||1))+"%";b.style.background=s.action==="move"?(i===active?"#00a5af":"#8f9595"):"#555b5d";b.title=s.action+" · "+(s.end-s.start)+" ms";track.append(b)});const cursor=document.createElement("span");cursor.className="cursor";track.append(cursor);lane.append(label,track);$("#lanes").append(lane)});$("#play").disabled=!maxTime;$("#time").disabled=!maxTime;updateTime()}
function updateTime(){t=clamp(t,0,maxTime);$("#time").value=maxTime?t/maxTime*1000:0;$("#clock").textContent=(t/1000).toFixed(1)+" / "+(maxTime/1000).toFixed(1)+" s";$$(".lane-track .cursor").forEach(c=>c.style.left=(maxTime?100*t/maxTime:0)+"%");let idx=robots[active].plan.segments.findIndex(s=>t>=s.start&&t<s.end);$$("#command-rows tr").forEach(row=>row.classList.toggle("current",row.dataset.index===String(idx)));renderPoses()}
function pause(){playing=false;cancelAnimationFrame(raf);$("#play").textContent="▶ Replay"}
function selectRobot(i){active=i;pause();$$("[data-robot]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.robot===i)));renderPaths();renderCommands();renderTimeline();updateTime()}
robots.forEach((r,i)=>{let b=document.createElement("button");b.dataset.robot=i;b.setAttribute("aria-pressed",String(i===active));b.setAttribute("aria-label","Select Robot "+(i+1));b.innerHTML='<i style="background:'+r.color+'"></i>R'+(i+1);b.onclick=()=>selectRobot(i);$("#robots").append(b)});
function refresh(){renderPaths();renderCommands();renderTimeline();updateTime()}
function setExample(){pause();t=0;robots.forEach(r=>{r.raw=[];r.plan=plan([])});const sample=pts=>{let out=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],n=Math.max(2,Math.ceil(distance(a,b)/18));for(let j=0;j<n;j++)out.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}out.push(pts.at(-1));return out};
 robots[0].raw=sample([[95,125],[190,125],[265,60],[350,80],[420,145],[525,145],[585,90]]);
 robots[1].raw=sample([[835,480],[730,480],[665,420],[665,310],[755,250],[885,250]]);
 robots.forEach(r=>r.plan=plan(r.raw));selectRobot(0);refresh()
}
$("#preset").onclick=setExample;$("#clear").onclick=()=>{pause();robots[active].raw=[];robots[active].plan=plan([]);t=0;refresh()};
svg.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse")return;e.preventDefault();pause();t=0;drawing=true;svg.setPointerCapture(e.pointerId);const r=robots[active];r.raw=[svgToWorld(coords(svg,e))];r.plan=plan([]);renderPaths()});
svg.addEventListener("pointermove",e=>{if(!drawing)return;e.preventDefault();const r=robots[active],p=svgToWorld(coords(svg,e));if(distance(p,r.raw.at(-1))>4){r.raw.push(p);renderPaths()}});
function endDraw(e){if(!drawing)return;drawing=false;const r=robots[active];if(e&&e.type!=="pointercancel"){let p=svgToWorld(coords(svg,e));if(distance(p,r.raw.at(-1))>1)r.raw.push(p)}r.plan=plan(r.raw);refresh()}
svg.addEventListener("pointerup",endDraw);svg.addEventListener("pointercancel",endDraw);
function tick(now){if(!playing)return;if(!last)last=now;t+=Math.min(100,now-last);last=now;updateTime();if(t>=maxTime){pause();return}raf=requestAnimationFrame(tick)}
$("#play").onclick=()=>{if(playing){pause();return}if(!maxTime)return;if(t>=maxTime)t=0;playing=true;last=0;$("#play").textContent="Ⅱ Pause";raf=requestAnimationFrame(tick)};
$("#reset-time").onclick=()=>{pause();t=0;updateTime()};$("#time").oninput=e=>{pause();t=+e.target.value/1000*maxTime;updateTime()};
$("#export").onclick=()=>{const out={workspace_mm:[1000,600],model:"browser cubic B-spline command preview",robots:robots.map((r,i)=>({robot:i+1,commands:r.plan.commands}))};const a=document.createElement("a");const url=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:"application/json"}));a.href=url;a.download="PalXRobot-command-preview.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
setExample();
// Original PDF page viewer, chapter navigation and accessible keyboard control.
let page=1;const single=matchMedia("(max-width:650px)");function bookName(n){return"assets/book-"+String(n).padStart(2,"0")+".webp"}
function renderBook(){const next=page+1;const left=$("#book-left"),right=$("#book-right");left.src=u(bookName(page));left.alt="PalXRobot booklet page "+page;$("#book-left-button").dataset.zoom=bookName(page);const showRight=!single.matches&&next<=11;$("#book-right-button").hidden=!showRight;if(showRight){right.src=u(bookName(next));right.alt="PalXRobot booklet page "+next;$("#book-right-button").dataset.zoom=bookName(next)}$("#book-page-counter").textContent=page+(showRight?"–"+next:"")+" / 11";$("#prev-page").disabled=page===1;$("#next-page").disabled=showRight?next===11:page===11;const chapters=$$("[data-page]");const current=chapters.filter(b=>+b.dataset.page<=page).at(-1);chapters.forEach(b=>{if(b===current)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")})}
$$("[data-page]").forEach(b=>b.onclick=()=>{page=+b.dataset.page;renderBook()});$("#prev-page").onclick=()=>{page=Math.max(1,page-(single.matches?1:2));renderBook()};$("#next-page").onclick=()=>{page=Math.min(11,page+(single.matches?1:2));renderBook()};if(single.addEventListener)single.addEventListener("change",renderBook);else single.addListener(renderBook);$("#book-spread").addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();$("#next-page").click()}else if(e.key==="ArrowLeft"){e.preventDefault();$("#prev-page").click()}});renderBook();

const gd=$("#video-dialog"), gp=$("#video-player");
const debugClips=$$("video[data-debug-auto]"), debugButton=$("#debug-play-all");
let debugManual=false,debugBlocked=false,debugFrame=0;
function debugInView(v){
 const r=v.getBoundingClientRect();
 return r.width>0&&r.height>0&&r.bottom>0&&r.top<window.innerHeight&&r.right>0&&r.left<window.innerWidth;
}
function syncDebug(){
 const blockedByPreference=motion.matches&&!debugManual;
 const blocked=debugBlocked||blockedByPreference;
 debugButton.hidden=!blocked;
 debugClips.forEach(v=>{
  const allowed=!blocked&&!v.closest("[hidden]")&&!gd.open&&!document.hidden&&debugInView(v);
  if(!allowed){v.autoplay=false;if(!v.paused)v.pause();return}
  v.defaultMuted=true;v.muted=true;v.playsInline=true;v.autoplay=true;
  if(!v.hasAttribute("src"))v.src=u(v.dataset.src);
  if(v.paused)v.play().catch(error=>{
   if(error.name==="NotAllowedError"){debugBlocked=true;debugButton.hidden=false}
  });
 });
}
function queueDebug(){if(debugFrame)return;debugFrame=requestAnimationFrame(()=>{debugFrame=0;syncDebug()})}
const debugObserver=new IntersectionObserver(queueDebug,{threshold:[0,.1,.25]});
debugClips.forEach(v=>debugObserver.observe(v));
window.addEventListener("scroll",queueDebug,{passive:true});window.addEventListener("resize",queueDebug);
window.addEventListener("pageshow",queueDebug);
document.addEventListener("visibilitychange",syncDebug);
if(motion.addEventListener)motion.addEventListener("change",syncDebug);else motion.addListener(syncDebug);
debugButton.onclick=()=>{debugManual=true;debugBlocked=false;syncDebug()};
queueDebug();
$$("[data-gallery]").forEach(b=>b.addEventListener("click",()=>{
 $$("[data-gallery]").forEach(x=>{x.setAttribute("aria-selected",String(x===b));$("#"+x.dataset.gallery).hidden=x!==b;});
 syncDebug();
}));
$$("[data-clip]").forEach(b=>b.addEventListener("click",()=>{
 $("#video-title").textContent=b.closest("figure").querySelector("figcaption").textContent;
 gp.src=u("assets/v"+b.dataset.clip+".mp4");gp.muted=true;gd.showModal();syncDebug();gp.play().catch(()=>{});
}));
$("#video-close").onclick=()=>gd.close();
gd.addEventListener("click",e=>{if(e.target===gd)gd.close()});
gd.addEventListener("close",()=>{gp.pause();gp.removeAttribute("src");gp.load();syncDebug();});
const nav=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)$$(".section-nav a").forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))})},{rootMargin:"-15% 0px -65% 0px"});$$(".section[id]").forEach(s=>nav.observe(s));
})();
