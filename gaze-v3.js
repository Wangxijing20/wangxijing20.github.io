const $=id=>document.getElementById(id);
const C={global:'#A5B9D1',random:'#B4A0CE',gaze:'#62AAA2',harm:'#D99591',ink:'#26374A',grid:'#E8EDF3'};
const edge=col=>({[C.global]:'#53779E',[C.random]:'#8064A5',[C.gaze]:'#2D7D77',[C.harm]:'#A85757'}[col]||col);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=v=>(v>0?'+':'')+v.toFixed(5);
const line=(x1,y1,x2,y2,stroke=C.ink,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const txt=(x,y,s,anchor='start',size=13,extra='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" ${extra}>${esc(s)}</text>`;
const rect=(x,y,w,h,color,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" stroke="${stroke}" stroke-width=".75"/>`;
function point(x,y,col,shape){
 if(shape==='square') return rect(x-4.5,y-4.5,9,9,col,edge(col));
 if(shape==='diamond')return `<path d="M${x},${y-5.5} L${x+5.5},${y} L${x},${y+5.5} L${x-5.5},${y}Z" fill="${col}" stroke="${edge(col)}" stroke-width="1.1"/>`;
 return `<circle cx="${x}" cy="${y}" r="4.7" fill="${col}" stroke="${edge(col)}" stroke-width="1.1"/>`;
}
const mark=(i,desc,body)=>`<g class="plot-mark" data-point="${i}" tabindex="0" role="button" aria-label="${esc(desc)}"><title>${esc(desc)}</title>${body}</g>`;
function plot(id,det,body,desc,items,initial=0,def=''){
 let root=$(id);root.innerHTML=`<svg viewBox="0 0 500 252" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="${esc(desc)}" style="font-family:Arial,Helvetica,sans-serif;fill:${C.ink};background:white">${body}</svg>`;
 const show=i=>{$(det).textContent=items[i];root.querySelectorAll('.plot-mark').forEach((n,j)=>n.classList.toggle('is-selected',j===i));};
 root.querySelectorAll('[data-point]').forEach(g=>{let i=Number(g.dataset.point);g.addEventListener('mouseenter',()=>show(i));g.addEventListener('focus',()=>show(i));g.addEventListener('click',()=>show(i));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i)}})});
 root.querySelector('svg').addEventListener('touchend', event => {
  const touch = event.changedTouches[0];
  const mark = document.elementFromPoint(touch.clientX, touch.clientY)?.closest('[data-point]');
  if (!mark || !root.contains(mark)) return;
  event.preventDefault();
  show(Number(mark.dataset.point));
 }, {passive:false});
 if(def)$(det).textContent=def;else show(initial);
}
function toggle(id,fn){$(id).querySelectorAll('button').forEach(b=>b.onclick=()=>{$(id).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fn(b.dataset.value)})}
function columns(id,det,rows,max,ticks,axis,format,select){
 let x0=68,y0=18,y1=193,w=410,scale=v=>y1-(v/max)*(y1-y0),s='';
 ticks.forEach(t=>{let y=scale(t);s+=line(x0,y,478,y,C.grid)+line(x0-4,y,x0,y)+txt(x0-9,y+4,format(t),'end',12)});
 s+=line(x0,y0,x0,y1)+line(x0,y1,478,y1)+`<text x="16" y="108" text-anchor="middle" font-size="13" transform="rotate(-90 16 108)">${esc(axis)}</text>`;
 rows.forEach((r,i)=>{let x=x0+w*(i+.5)/rows.length,y=scale(r.v),bw=64;
 let b=rect(x-bw/2,y,bw,y1-y,r.color,edge(r.color))+txt(x,y-8,r.label,'middle',14,'font-weight="600"')+txt(x,211,r.name[0],'middle',12)+txt(x,227,r.name[1],'middle',12);
 s+=mark(i,r.note,b);
 });
 plot(id,det,s,axis,rows.map(r=>r.note),select);
}
function rank(mode){let m=mode==='mrr',v=m?[.32009,.27319,.28780]:[.20524,.16826,.17592],r=[{name:['Global only','(A)'],color:C.global,note:'Global only (A): scene-wide features only.'},{name:['Matched random','(B)'],color:C.random,note:'Matched random (B): mean across 16 separately trained matched-local random arms.'},{name:['Gaze local','(C)'],color:C.gaze,note:'Gaze local (C): scene + gaze-aligned local features.'}];
 r.forEach((a,i)=>{a.v=v[i];a.label=m?v[i].toFixed(3):(v[i]*100).toFixed(2)+'%';a.note+=' '+(m?'MRR '+v[i].toFixed(5):'Top-1 '+(v[i]*100).toFixed(3)+'%')+'.'});
 columns('rank-bars','rank-detail',r,m?.4:.25,m?[0,.1,.2,.3,.4]:[0,.05,.10,.15,.20,.25],m?'Mean reciprocal rank':'Top-1 accuracy',v=>m?v.toFixed(1):(v*100).toFixed(0)+'%',2)
}
function forest(id,det,items){let x0=165,x1=475,y0=26,y1=193,loc=v=>x0+(v+.06)/.12*(x1-x0),s='';
 [-.06,-.04,-.02,0,.02,.04,.06].forEach(t=>{let x=loc(t);s+=line(x,y0,x,y1,t===0?C.ink:C.grid,t===0?'5 4':'')+line(x,y1,x,y1+5)+txt(x,y1+19,t===0?'0':t.toFixed(2).replace('-','−'),'middle',11)});
 s+=line(x0,y1,x1,y1)+txt((x0+x1)/2,240,'ΔMRR (95% confidence interval)','middle',13);
 items.forEach(([name,v,l,h,note,col,shape],i)=>{let y=y0+(i+.5)*(y1-y0)/items.length,desc=name+': '+fmt(v)+' · 95% CI ['+fmt(l)+', '+fmt(h)+']. '+note;
 let b=txt(x0-10,y+4,name,'end',13)+`<line x1="${loc(l)}" y1="${y}" x2="${loc(h)}" y2="${y}" stroke="${edge(col)}" stroke-width="1.8"/>`+line(loc(l),y-6,loc(l),y+6,edge(col))+line(loc(h),y-6,loc(h),y+6,edge(col))+point(loc(v),y,col,shape)+txt(loc(v),y-13,fmt(v),'middle',11,'font-weight="600"');
 s+=mark(i,desc,b);
 });plot(id,det,s,'Paired bootstrap confidence intervals',items.map(([n,v,l,h,note])=>n+': '+fmt(v)+' · 95% CI ['+fmt(l)+', '+fmt(h)+']. '+note),0)
}
function effects(mode){forest('forest','forest-detail',mode==='venue'?[['Gaze − global',-.03765,-.05487,-.02158,'Gaze addition relative to scene-only.',C.global,'square'],['Gaze − random',.01179,-.00675,.02933,'Primary venue-balanced gaze-versus-random contrast.',C.random,'circle']]:[['Gaze − global',-.03229,-.04873,-.01749,'Exploratory case-pooled contrast.',C.global,'square'],['Gaze − random',.01462,.00105,.02760,'Exploratory case-pooled contrast.',C.random,'circle']])}
function revisions(){
 let rows=[[544,295,72,44],[777,99,37,42]],names=['Unchanged','Neutral switch','Harm','Rescue'],colors=[C.global,C.random,C.harm,C.gaze],ex=['Same predicted exhibit.','Different prediction, same correctness.','Correct prediction becomes incorrect.','Incorrect prediction becomes correct.'],labs=['Visual only','History fusion'],x0=114,x1=478,w=x1-x0,s='',notes=[];
 [0,.25,.5,.75,1].forEach(t=>{let x=x0+w*t;s+=line(x,36,x,162,C.grid)+line(x,162,x,167)+txt(x,181,(t*100).toFixed(0)+'%','middle',11)});
 s+=line(x0,162,x1,162)+txt((x0+x1)/2,201,'Share of 955 matched cases','middle',13);
 rows.forEach((vs,j)=>{let y=48+j*65,x=x0;s+=txt(x0-9,y+19,labs[j],'end',12);vs.forEach((v,i)=>{let ww=w*v/955,d=labs[j]+' · '+names[i]+': '+v+' / 955 ('+(v/955*100).toFixed(1)+'%). '+ex[i];notes.push(d);let z=rect(x,y,ww,29,colors[i],'#FFFFFF');if(ww>32)z+=txt(x+ww/2,y+19,v,'middle',12,'fill="'+C.ink+'" font-weight="600"');s+=mark(notes.length-1,d,z);x+=ww;})});
 const legendX=[12,148,282,382];names.forEach((name,i)=>{s+=rect(legendX[i],226,10,10,colors[i],edge(colors[i]))+txt(legendX[i]+15,235,name,'start',11)});
 plot('rev-stack','rev-detail',s,'Decision revisions: visual-only versus history fusion',notes,0,'Visual only: 44 rescues, 72 harms (−28 net). History fusion: 42 rescues, 37 harms (+5 net).')
}
function robot(mode){let hit=mode==='hit',v=hit?[.201,.195,.55]:[2.688,2.688,.871];let rows=[{name:['Candidate','first'],color:C.global,note:'Selects the first listed candidate.'},{name:['Repeat','last'],color:C.random,note:'Repeats the most recent exhibit when possible.'},{name:['Gaze2Guide',''],color:C.gaze,note:hit?'55.0% Hit@1 and 98.4% Hit@3 over 318 aligned cases.':'Mean deviation 0.871 graph steps; 155 of 318 cases have computable graph distance. Lower is better.'}];rows.forEach((r,i)=>{r.v=v[i];r.label=hit?(v[i]*100).toFixed(1)+'%':v[i].toFixed(3);r.note+=' '+r.label;});columns('robot-bars','robot-detail',rows,hit?1:3,hit?[0,.25,.5,.75,1]:[0,1,2,3],hit?'Hit@1':'Mean graph-step deviation',v=>hit?(v*100).toFixed(0)+'%':v.toFixed(0),2)}
document.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{let i=b.querySelector('img');$('zoom-img').src=i.currentSrc || i.src;$('zoom-img').alt=i.alt;$('zoom').showModal()}));$('close').onclick=()=>$('zoom').close();$('zoom').addEventListener('click',e=>{if(e.target===$('zoom'))$('zoom').close()});
rank('mrr');effects('venue');revisions();robot('hit');forest('fixed-forest','fixed-detail',[['Intact − random',.01869,.00396,.03306,'Gaze-selected locations versus matched-random inputs.',C.random,'circle'],['Intact − reassigned',-.00480,-.02246,.01145,'Within-case gaze-coordinate reassignment.',C.global,'square'],['Reassigned − random',.02349,.00995,.04044,'Reassigned gaze versus matched-random inputs.',C.gaze,'diamond']]);
toggle('rank-switch',rank);toggle('forest-switch',effects);toggle('robot-switch',robot);
document.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-panel]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const target=$('diagnostic-img');target.src=b.dataset.src;target.alt=b.dataset.alt;$('diagnostic-note').textContent=b.dataset.note;}));

// Muted, viewport-aware autoplay for the five Gaze2Guide demonstrations.
(() => {
  const videos = [...document.querySelectorAll('.gaze-v3 video[data-gaze-autoplay]')];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pausedByUser = new WeakSet();
  const visible = new WeakSet();
  const automaticPauses = new WeakSet();
  const pause = video => {
    if (!video.paused) {
      automaticPauses.add(video);
      video.pause();
    }
  };
  const play = video => {
    if (motion.matches || document.hidden || pausedByUser.has(video)) return;
    video.muted = true;
    video.play().catch(() => {});
  };
  for (const video of videos) {
    video.muted = true;
    video.defaultMuted = true;
    // IntersectionObserver controls playback; preserve manual play/pause.
    video.removeAttribute('autoplay');
    video.addEventListener('pause', () => {
      if (automaticPauses.has(video)) { automaticPauses.delete(video); return; }
      if (visible.has(video) && !document.hidden && !motion.matches) pausedByUser.add(video);
    });
    video.addEventListener('play', () => { pausedByUser.delete(video); });
    if (motion.matches) pause(video);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          visible.add(video);
          play(video);
        } else {
          visible.delete(video);
          pause(video);
        }
      }
    }, { threshold: [0, 0.2] });
    videos.forEach(video => observer.observe(video));
  } else {
    videos.forEach(video => { visible.add(video); play(video); });
  }
  document.addEventListener('visibilitychange', () => {
    for (const video of videos) {
      if (document.hidden) pause(video);
      else if (visible.has(video)) play(video);
    }
  });
  motion.addEventListener('change', () => {
    for (const video of videos) {
      if (motion.matches) pause(video);
      else if (visible.has(video)) play(video);
    }
  });
})();
