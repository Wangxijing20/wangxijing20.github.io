(() => {
  const root = document.querySelector('.cad');
  const get = id => root.querySelector('#'+id);
  const {entities, edges, layers} = JSON.parse(get('cad-data').textContent);
  const draw = get('draw'), graph = get('graph');
  const views = get('views'), filter = get('layers'), trace = get('trace');
  const byId = new Map(entities.map(e => [e.id,e]));
  const adjacent = new Map(entities.map(e => [e.id,new Set()]));
  for (const [a,b] of edges) {
    adjacent.get(a).add(b);
    adjacent.get(b).add(a);
  }
  const initial = entities.find(e => adjacent.get(e.id).size > 1).id;
  let selected = initial, zoom = 1;
  const viewNames = {4458:'Front', '447A':'Top', '4490':'Right', '4814':'Isometric'};
  for (const id of ['4458','447A','4490','4814']) views.add(new Option(viewNames[id], id));

  function highlight(id) {
    const neighbors = adjacent.get(id);
    const tracing = trace.getAttribute('aria-pressed') === 'true';
    for (const item of root.querySelectorAll('[data-id]')) {
      const key = item.dataset.id;
      item.classList.toggle('selected', key === id);
      item.classList.toggle('neighbor', neighbors.has(key));
      item.classList.toggle('dim', tracing && key !== id && !neighbors.has(key));
    }
    for (const line of graph.querySelectorAll('.edge')) {
      const incident = line.dataset.a === id || line.dataset.b === id;
      line.classList.toggle('dim', tracing && !incident);
      line.classList.toggle('neighbor', tracing && incident);
    }
    const e = byId.get(id);
    get('inspect').replaceChildren(...[`Insert / entity ${id}`,e.type,`Layer: ${e.layer}`,
      `Sampled path length: ${e.length} model units`,`Adjacent: ${neighbors.size}`].map((value,i)=>{
        const el = document.createElement(i ? 'span' : 'strong');
        el.textContent = value;
        return el;
      }));
  }

  function svg(parent,tag,attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    parent.append(node);
    return node;
  }
  function bind(node,e) {
    node.setAttribute('role','button');
    node.setAttribute('tabindex','0');
    node.setAttribute('aria-label',e.type+' '+e.id);
    node.onpointerenter = () => highlight(e.id);
    node.onpointerleave = () => highlight(selected);
    node.onclick = () => { selected = e.id; highlight(selected); };
    node.onkeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        node.onclick();
      }
    };
  }

  function render() {
    const block = entities.filter(e => views.value === 'all' || e.insert === views.value);
    const shown = block.filter(e => filter.value === 'all' || e.layer === filter.value);
    const ids = new Set(shown.map(e => e.id));
    if (!ids.has(selected)) selected = shown[0].id;
    const visibleEdges = edges.filter(([a,b]) => ids.has(a) && ids.has(b));
    // One transform per block keeps the two views registered when filtering layers.
    const pts = block.flatMap(e => e.pts);
    const [x,y] = [0,1].map(i => pts.map(p => p[i]));
    const left = Math.min(...x), right = Math.max(...x);
    const bottom = Math.min(...y), top = Math.max(...y);
    const scale = zoom * Math.min(510/(right-left),390/(top-bottom));
    // Keep the selected geometry in view at higher magnification.
    const center = (low, high, anchor, extent) => {
      const radius = extent / (2*scale);
      if (high-low <= 2*radius) return (low+high)/2;
      return Math.max(low+radius,Math.min(high-radius,anchor));
    };
    const [mx,my] = byId.get(selected).mid;
    const cx0 = center(left,right,mx,510), cy0 = center(bottom,top,my,390);
    const point = ([u,v]) => [280+(u-cx0)*scale,215-(v-cy0)*scale];
    draw.replaceChildren();
    graph.replaceChildren();
    for (const [a,b] of visibleEdges) {
      const [x1,y1] = point(byId.get(a).mid);
      const [x2,y2] = point(byId.get(b).mid);
      svg(graph,'line',{x1,y1,x2,y2,class:'edge','data-a':a,'data-b':b});
    }
    for (const e of shown) {
      const d = 'M'+e.pts.map(point).join('L');
      svg(draw,'path',{d,class:'primitive','data-id':e.id});
      bind(svg(draw,'path',{d,class:'hit'}),e);
      const [cx,cy] = point(e.mid);
      bind(svg(graph,'circle',{cx,cy,r:3.4,class:'node','data-id':e.id}),e);
    }
    get('counts').textContent = `${shown.length} entities · ${visibleEdges.length} edges`;
    highlight(selected);
  }
  views.onchange = () => {
    filter.options.length = 1;
    for (const layer of layers) {
      if (entities.some(e => e.layer === layer && (views.value === 'all' || e.insert === views.value)))
        filter.add(new Option(layer,layer));
    }
    filter.value = 'all';
    zoom = 1;
    render();
  };
  filter.onchange = render;
  get('zoomIn').onclick = () => { zoom = Math.min(4,zoom*1.25); render(); };
  get('zoomOut').onclick = () => { zoom = Math.max(.5,zoom/1.25); render(); };
  get('reset').onclick = () => {
    selected = initial;
    views.value = 'all';
    trace.setAttribute('aria-pressed','false');
    views.onchange();
  };
  trace.onclick = () => {
    trace.setAttribute('aria-pressed',trace.getAttribute('aria-pressed') !== 'true');
    highlight(selected);
  };
  views.onchange();

  for (const button of root.querySelectorAll('[data-metric]')) {
    button.onclick = () => {
      for (const other of root.querySelectorAll('[data-metric]'))
        other.setAttribute('aria-pressed',other === button);
      for (const plot of root.querySelectorAll('[data-plot]'))
        plot.hidden = plot.dataset.plot !== button.dataset.metric;
    };
  }
})();

