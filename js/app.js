{
const ISLE='M31.1,350.3L30.7,328.7L35.4,325.7L62.6,350.3L70.4,353.5L87.3,352.7L102.0,344.8L114.1,332.8L123.3,319.7L133.7,295.8L144.5,285.3L153.0,289.0L183.8,280.3L222.6,285.3L256.5,300.0L271.5,295.8L282.7,286.8L291.7,274.0L297.7,257.9L300.4,206.2L294.0,175.7L303.8,177.3L320.6,187.3L355.0,195.2L383.7,193.5L501.0,210.1L596.0,194.9L646.3,166.3L667.2,169.6L749.2,139.0L765.8,127.6L788.2,119.1L808.8,97.7L865.2,81.7L882.2,70.7L976.5,29.0L971.0,35.7L968.5,53.1L956.0,56.3L914.9,83.0L878.5,114.4L790.9,167.1L769.6,189.6L758.7,212.5L752.6,216.9L742.8,217.3L723.0,213.9L715.0,218.8L703.5,235.2L696.9,253.0L693.9,292.1L715.8,313.0L726.0,330.5L755.5,357.7L764.7,380.1L775.2,391.5L748.8,387.9L739.4,380.3L717.3,383.2L698.0,389.1L683.5,403.5L678.5,405.1L654.8,387.8L636.9,384.3L619.3,385.3L604.2,391.0L590.5,408.1L585.6,425.2L584.7,447.8L578.4,451.4L573.7,463.1L548.7,466.4L536.0,481.2L505.6,492.5L496.0,494.7L490.0,487.6L489.5,501.2L477.9,508.4L447.6,514.8L432.7,523.6L397.4,521.3L361.8,526.4L337.1,548.1L330.6,561.3L330.3,575.0L338.9,589.4L302.4,589.4L303.9,576.8L292.2,554.1L291.1,545.4L258.9,538.3L224.2,548.9L207.1,551.1L190.1,547.7L145.6,524.2L112.6,517.2L89.4,499.9L73.1,449.5L56.2,435.8L50.4,424.8L50.1,418.4L53.6,411.9L45.8,399.0L43.2,373.5L31.1,350.3Z';
const K=Math.cos(35.1*Math.PI/180),SC=1000/(2.45*K);
const proj=(lat,lon)=>[(lon-32.2)*K*SC,(35.75-lat)*SC];
const pct=([x,y])=>`left:${((x+10)/1020*100).toFixed(2)}%;top:${((y+10)/634*100).toFixed(2)}%`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>String(n).replace('.',',');
const WPC={'Памятник':'#ffd166','Видовая точка':'#ffffff','Растения':'#7bc96f','Вода':'#5ec4e6','Фото':'#9fd3ff'};
const TOWNS=[['Никосия',35.17,33.36,'8px,-50%'],['Лимасол',34.68,33.04,'-50%,-150%'],['Пафос',34.77,32.42,'8px,-50%'],['Ларнака',34.92,33.63,'-30%,50%']];
const LEVELS={'лёгкая':1,'средняя':2,'сложная':3};
const hero=document.getElementById('heroSlot'),view=document.getElementById('view');
let TR=[],destroy=null,mapN=0,maps=[];
const cache={};
const getData=t=>cache[t.id]||(cache[t.id]=fetch(t.data).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}));
const plural=(n,a,b,c)=>{const m=n%10,h=n%100;return m==1&&h!=11?a:m>=2&&m<=4&&(h<10||h>=20)?b:c};
const dist=(a,b)=>{const R=6371,la=(a.lat+b.lat)/2*Math.PI/180;return Math.hypot((b.lon-a.lon)*Math.cos(la),b.lat-a.lat)*Math.PI/180*R};
const ready=()=>TR.filter(t=>t.status=='ready');
const live=()=>window.MAPBOX_TOKEN&&window.L;

/* трек в широты и долготы */
function latlngs(D){const my=Math.PI/180*6371000,mx=my*Math.cos(D.lat0*Math.PI/180);return D.trk.map(p=>[D.lat0-p[1]/my,D.lon0+p[0]/mx])}

/* живая карта (Leaflet + Mapbox), если есть токен */
function liveMap(box,pins,o={}){
 const el=document.createElement('div');el.className='lmap';box.append(el);
 const m=L.map(el,{scrollWheelZoom:false,zoomSnap:0.25,attributionControl:true});
 L.tileLayer('https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/tiles/512/{z}/{x}/{y}@2x?access_token='+encodeURIComponent(window.MAPBOX_TOKEN),
  {tileSize:512,zoomOffset:-1,maxZoom:17,attribution:'© <a href="https://www.mapbox.com/about/maps/">Mapbox</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
 if(o.fit)m.fitBounds(o.fit,{padding:[16,16]});else m.fitBounds([[34.56,32.27],[35.70,34.59]]);
 pins.forEach(t=>{
  const c=L.circleMarker([t.lat,t.lon],t.status=='ready'?{radius:8,color:'#fff',weight:3,fillColor:'#ff6a4d',fillOpacity:1}:{radius:6,color:'#0b3a46',weight:2,fillColor:'#fff',fillOpacity:.9}).addTo(m);
  c.bindTooltip(esc(t.status=='ready'?t.name:t.name+' · в планах'),{direction:'top',offset:[0,-8]});
  if(!o.static)c.on('click',()=>{if(t.status=='ready')location.hash=t.id;else o.onPlanned&&o.onPlanned(t)});
  if(t.status=='ready'&&t.data)getData(t).then(D=>{if(D.lat0==null)return;const pl=L.polyline(latlngs(D),{color:'#ff6a4d',weight:o.fit?4:3,opacity:.9}).addTo(m);if(!o.static)pl.on('click',()=>location.hash=t.id);if(o.fit)m.fitBounds(pl.getBounds(),{padding:[24,24]})}).catch(()=>{});
 });
 maps.push(m);return m;
}
function dropMaps(){maps.forEach(m=>m.remove());maps=[]}

function islandMap(pins,o={}){
 const id='m'+(++mapN),[tx,ty]=proj(35.0,32.86);
 let grat='';for(let lo=32.5;lo<34.6;lo+=0.5){const x=proj(35,lo)[0];grat+=`<line x1="${x}" x2="${x}" y1="-10" y2="624"/>`}
 for(let la=34.5;la<35.8;la+=0.5){const y=proj(la,33)[1];grat+=`<line x1="-10" x2="1010" y1="${y}" y2="${y}"/>`}
 const svg=`<svg viewBox="-10 -10 1020 634" aria-hidden="true"><defs>
  <clipPath id="${id}c"><path d="${ISLE}"/></clipPath>
  <radialGradient id="${id}t"><stop offset="0" stop-color="#7f8f52"/><stop offset=".55" stop-color="#a7ac74" stop-opacity=".7"/><stop offset="1" stop-color="#d9cfae" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f0e0"/><stop offset="1" stop-color="#e3d6b5"/></linearGradient></defs>
  <g stroke="#ffffff" stroke-opacity=".07">${grat}</g>
  <path d="${ISLE}" fill="#06262f" transform="translate(6,10)" opacity=".55"/>
  <path d="${ISLE}" fill="url(#${id}l)"/>
  <g clip-path="url(#${id}c)"><ellipse cx="${tx}" cy="${ty+30}" rx="190" ry="95" fill="url(#${id}t)"/><ellipse cx="530" cy="218" rx="230" ry="26" fill="url(#${id}t)" transform="rotate(-2 530 218)"/></g>
  <path d="${ISLE}" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="2"/>
  ${o.towns?TOWNS.map(t=>{const[x,y]=proj(t[1],t[2]);return`<circle cx="${x}" cy="${y}" r="4" fill="#3f5156"/>`}).join(''):''}
 </svg>`;
 const tags=o.towns?TOWNS.map(t=>{const p=proj(t[1],t[2]);return`<span class="mtag" style="${pct(p)};transform:translate(${t[3]});color:#3f5156">${t[0]}</span>`}).join('')
  +`<span class="mtag" style="${pct([tx,ty-44])};color:#5d6a3a;font-weight:600">Троодос</span><span class="mtag big" style="${pct(proj(34.58,33.62))}">Средиземное море</span>`:'';
 const boxes=[];
 const ps=pins.map(t=>{const p=proj(t.lat,t.lon);let up='';if(t.status=='ready'&&o.labels!==false){const w=((t.short||t.name).length*8.5+24)*1.16,hit=y0=>boxes.some(q=>p[0]-w/2<q[2]&&p[0]+w/2>q[0]&&y0<q[3]&&y0+34>q[1]);
   const c=[['',p[0]-w/2,p[1]+12],[' up',p[0]-w/2,p[1]-46],[' rt',p[0]+14,p[1]-17],[' lt',p[0]-14-w,p[1]-17]].find(([,x,y])=>!boxes.some(q=>x<q[2]&&x+w>q[0]&&y<q[3]&&y+34>q[1]));
   if(c){up=c[0];boxes.push([c[1],c[2],c[1]+w,c[2]+34])}else up=' hide'}
  return `<button class="mpin ${t.status}${up}" data-pin="${esc(t.id)}" style="${pct(proj(t.lat,t.lon))}" aria-label="${esc(t.name)}${t.status=='ready'?'':', в планах'}"><i></i>${o.labels===false?'':`<span>${esc(t.status=='ready'?t.short||t.name:t.name)}</span>`}</button>`}).join('');
 return `<div class="mapbox">${svg}${tags}${ps}</div>`;
}



function card(t){
 if(t.status!='ready')return `<div class="card" id="c-${esc(t.id)}"><div class="thumb wait">Ждёт GPX-трек</div><div class="cbody"><h3>${esc(t.name)}</h3><p class="where">${esc(t.place)} · ${esc(t.region)}</p><div class="nums" style="color:var(--mute)">Макет появится, когда будет трек</div></div></div>`;
 return `<a class="card" id="c-${esc(t.id)}" href="#${esc(t.id)}"><div class="thumb" data-thumb="${esc(t.id)}"><span class="badge">3D-макет</span></div><div class="cbody"><h3>${esc(t.name)}</h3><p class="where">${esc(t.place)} · ${esc(t.region)} · ${esc(t.route)}</p>
  ${(t.tags||[]).length?`<p class="tags">${t.tags.slice(0,3).map(g=>`<span>${esc(g)}</span>`).join('')}</p>`:''}
  <div class="nums"><b>${num(t.km)} км</b><b>↑${esc(t.up)} м</b><b>${esc(t.time)}</b><span style="color:var(--mute)">${esc(t.level)}</span></div><span class="go">Открыть макет →</span></div></a>`;
}
function fillThumbs(root){
 root.querySelectorAll('[data-thumb]').forEach(el=>{const t=TR.find(x=>x.id==el.dataset.thumb);if(!t)return;
  getData(t).then(D=>{if(el.querySelector('canvas'))return;const c=Terrain.texture(Terrain.field(D),D,560,'bold');c.setAttribute('aria-hidden','true');el.prepend(c)}).catch(()=>{})});
}

/* ---------- главная ---------- */
const F={st:'all',rg:'all',tg:'all',q:'',so:'def'};
function home(){
 document.title='Тропы Кипра в 3D';
 const nr=ready().length,plan=TR.length-nr;
 hero.innerHTML=`<div class="band" style="padding-top:22px"><div class="wrap">
  <div class="intro"><p class="kicker">Пешие маршруты острова</p><h1>Тропы Кипра в 3D</h1>
  <p class="lede">Каждая тропа здесь — вырезанный кусок рельефа с маршрутом, который можно вращать, приближать и пройти точкой от старта до финиша. Выберите тропу на карте или в каталоге ниже.</p></div>
  <div class="homemap${live()?' live':''}">${live()?'<div class="mapbox"></div>':islandMap(TR,{towns:true})}</div>
  <p class="mapnote"><span><i style="background:var(--route);border-color:#fff"></i>${nr} ${plural(nr,'тропа','тропы','троп')} с 3D-макетом</span><span><i></i>${plan} в планах, ждут GPX-трек</span></p>
 </div></div>`;
 const regs=[...new Set(TR.map(t=>t.region))].sort();
 const tc={};ready().forEach(t=>(t.tags||[]).forEach(g=>tc[g]=(tc[g]||0)+1));
 const tags=Object.keys(tc).sort((a,b)=>tc[b]-tc[a]);
 view.innerHTML=`<section class="band cat" id="catalog"><div class="wrap">
  <h2>Каталог троп</h2>
  <div class="bar" role="group" aria-label="Подборки">
   <button class="chip" data-tg="all">Все темы</button>${tags.map(g=>`<button class="chip" data-tg="${esc(g)}">${esc(g)}<small>${tc[g]}</small></button>`).join('')}
  </div>
  <div class="bar" role="group" aria-label="Фильтры">
   ${[['all','Все',TR.length],['ready','С макетом',nr],['planned','В планах',plan]].map(s=>`<button class="chip" data-st="${s[0]}">${s[1]}<small>${s[2]}</small></button>`).join('')}
   <label class="sel">Район <select id="rg"><option value="all">весь остров</option>${regs.map(r=>`<option>${esc(r)}</option>`).join('')}</select></label>
   <label class="sel">Порядок <select id="so"><option value="def">как в каталоге</option><option value="km">сначала короткие</option><option value="kmd">сначала длинные</option><option value="up">меньше подъёма</option><option value="lv">сначала лёгкие</option></select></label>
   <input class="search" id="q" type="search" placeholder="Поиск по названию или месту" aria-label="Поиск троп">
  </div>
  <div class="grid" id="grid"></div><p class="empty" id="empty" hidden>Под эти фильтры троп нет. <button class="chip" id="clear">Сбросить фильтры</button></p>
 </div></section>`;
 const q=document.getElementById('q'),rg=document.getElementById('rg'),so=document.getElementById('so');q.value=F.q;rg.value=F.rg;so.value=F.so;
 const sync=()=>{view.querySelectorAll('[data-st]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.st==F.st));view.querySelectorAll('[data-tg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tg==F.tg));
  const s=F.q.trim().toLowerCase();
  let list=TR.filter(t=>(F.st=='all'||t.status==F.st)&&(F.rg=='all'||t.region==F.rg)&&(F.tg=='all'||(t.tags||[]).includes(F.tg))&&(!s||(t.name+' '+t.place+' '+t.region+' '+(t.tags||[]).join(' ')).toLowerCase().includes(s)));
  const key={km:t=>t.km,kmd:t=>-t.km,up:t=>t.up,lv:t=>LEVELS[t.level]*100+t.km}[F.so];
  if(key)list=list.filter(t=>t.status=='ready').sort((a,b)=>key(a)-key(b)).concat(list.filter(t=>t.status!='ready'));
  const g=document.getElementById('grid');g.innerHTML=list.map(card).join('');document.getElementById('empty').hidden=list.length>0;fillThumbs(g)};
 view.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{F.st=b.dataset.st;sync()});
 view.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{F.tg=b.dataset.tg;if(F.tg!='all')F.st='all';sync()});
 rg.onchange=()=>{F.rg=rg.value;sync()};so.onchange=()=>{F.so=so.value;sync()};
 q.oninput=()=>{F.q=q.value;sync()};
 document.getElementById('clear').onclick=()=>{Object.assign(F,{st:'all',rg:'all',tg:'all',q:''});q.value='';rg.value='all';sync()};
 sync();
 const showPlanned=t=>{Object.assign(F,{st:'all',rg:'all',tg:'all',q:''});q.value='';rg.value='all';sync();const c=document.getElementById('c-'+t.id);c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.add('flash');setTimeout(()=>c.classList.remove('flash'),1800)};
 if(live())liveMap(hero.querySelector('.mapbox'),TR,{onPlanned:showPlanned});
 else hero.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>{const t=TR.find(x=>x.id==b.dataset.pin);if(t.status=='ready')location.hash=t.id;else showPlanned(t)});
}

/* ---------- страница тропы ---------- */
function trail(t){
 document.title=t.short+' — Тропы Кипра';
 const R=ready(),i=R.indexOf(t),prev=R[(i-1+R.length)%R.length],next=R[(i+1)%R.length];
 const gm=`https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lon}`;
 hero.innerHTML=`<div class="band" style="padding-top:8px;padding-bottom:20px"><div class="wrap" data-root>
  <div class="crumbs"><a class="crumb" href="#catalog">← Все тропы</a><span><a class="crumb" href="#${esc(prev.id)}">‹ ${esc(prev.short)}</a><a class="crumb" href="#${esc(next.id)}">${esc(next.short)} ›</a></span></div>
  <p class="kicker">Кипр · ${esc(t.place)} · ${esc(t.route)} маршрут</p>
  <h1>${esc(t.name)}</h1>
  ${(t.tags||[]).length?`<p class="tags dark">${t.tags.map(g=>`<span>${esc(g)}</span>`).join('')}</p>`:''}
  <p class="lede">${esc(t.lede)}</p>
  <div class="stage" data-k="stage"><canvas data-k="gl" aria-label="3D-модель рельефа с маршрутом"></canvas><div class="loading" data-k="load">Строю рельеф…</div><p class="attr" data-k="attr" hidden>© <a href="https://www.mapbox.com/about/maps/">Mapbox</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © Maxar</p></div>
  <div class="ctrl"><button class="btn main" data-k="play">▶ Пройти маршрут</button><button class="btn" data-k="spin" aria-pressed="true">Вращение: вкл</button><button class="btn" data-k="reset">Исходный вид</button><button class="btn" data-k="sat" aria-pressed="false" hidden>Вид: рельеф</button>
   <label class="ex">Высота ×<span data-k="exv">1.6</span><input data-k="ex" type="range" min="1" max="3" step="0.1" value="1.6"></label></div>
  <p class="hint">Тяните пальцем или мышью, чтобы повернуть; щипок или колесо меняют масштаб.</p>
 </div></div>`;
 const near=R.filter(x=>x!=t).map(x=>[x,dist(t,x)]).sort((a,b)=>a[1]-b[1]).slice(0,3);
 view.innerHTML=`<section class="band" style="padding-bottom:0"><div class="wrap stats">${[[num(t.km)+' км','длина, '+t.route],['↑'+t.up+' ↓'+(t.down??t.up)+' м','набор и сброс высоты'],[t.emin+'–'+t.emax+' м','высоты на тропе'],[t.time,t.timeNote]].map(s=>`<div class="stat"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div></section>
 <section class="band prof"><div class="wrap" data-prof>
  <h2>${esc(t.profileTitle)}</h2><p>Профиль высот по треку. Проведите по графику пальцем, и точка на макете переместится в это место тропы.</p>
  <div class="fig"><svg data-k="pf" role="img" aria-label="Профиль высот маршрута"></svg></div><div class="readout" data-k="ro">&nbsp;</div>
 </div></section>
 <section class="band about"><div class="wrap">
  <h2>О тропе</h2>
  <div class="two"><div>
   <p>${esc(t.about)}</p>
   <div class="links"><a class="lbtn main" href="${esc(gm)}">Маршрут до старта в Google Maps</a>${t.source.track?`<a class="lbtn" href="${esc(t.source.track)}">Трек на Wikiloc</a>`:''}</div>
   <dl><dt>Где</dt><dd>${esc(t.place)}, район ${esc(t.region)}</dd><dt>Старт</dt><dd>${t.lat.toFixed(5)}, ${t.lon.toFixed(5)}</dd><dt>Сложность</dt><dd>${esc(t.level)}</dd><dt>Трек</dt><dd>«${esc(t.source.title)}», ${esc(t.source.site)}, автор <a href="${esc(t.source.url)}">${esc(t.source.author)}</a></dd></dl>
   <div class="legend" data-legend><span><i style="background:var(--route)"></i>Маршрут</span></div>
  </div><div class="loc">${live()?'<div class="mapbox"></div>':islandMap([t],{labels:false})}</div></div>
 </div></section>
 <section class="band more" style="border-top:1px solid var(--line)"><div class="wrap"><h2>Ближайшие тропы</h2><div class="grid">${near.map(([x,d])=>card(x).replace('<span class="go">',`<span class="away">${d<0.5?"старт там же":num(d.toFixed(1))+" км отсюда"}</span><span class="go">`)).join('')}</div></div></section>`;
 fillThumbs(view);
 if(live())liveMap(view.querySelector('.loc .mapbox'),[t],{fit:[[t.lat-.01,t.lon-.01],[t.lat+.01,t.lon+.01]],static:true});
 const root=document.body;
 getData(t).then(D=>{if(location.hash.slice(1)!==t.id)return;const lg=view.querySelector('[data-legend]');[...new Set((D.wp||[]).map(w=>w.t))].forEach(k=>{const sp=document.createElement('span');sp.innerHTML=`<i style="background:${WPC[k]||'#fff'};border:1px solid #999"></i>`;sp.append(k);lg.append(sp)});destroy=Terrain.mount(root,t,D)})
  .catch(()=>{const l=root.querySelector('[data-k="load"]');if(l)l.textContent='Не удалось загрузить данные тропы'});
}

function route(){
 if(destroy){destroy();destroy=null}
 dropMaps();
 const h=decodeURIComponent(location.hash.slice(1)),t=TR.find(x=>x.id==h&&x.status=='ready');
 if(t){trail(t);scrollTo(0,0);return}
 home();
 const el=h&&document.getElementById(h);
 if(el)requestAnimationFrame(()=>el.scrollIntoView());else scrollTo(0,0);
}
fetch('data/trails.json').then(r=>r.json()).then(list=>{TR=list;route();addEventListener('hashchange',route)})
 .catch(()=>{view.innerHTML='<p class="band">Не удалось загрузить каталог троп.</p>'});
}
