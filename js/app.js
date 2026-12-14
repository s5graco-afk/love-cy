{
const ISLE='M31.1,350.3L30.7,328.7L35.4,325.7L62.6,350.3L70.4,353.5L87.3,352.7L102.0,344.8L114.1,332.8L123.3,319.7L133.7,295.8L144.5,285.3L153.0,289.0L183.8,280.3L222.6,285.3L256.5,300.0L271.5,295.8L282.7,286.8L291.7,274.0L297.7,257.9L300.4,206.2L294.0,175.7L303.8,177.3L320.6,187.3L355.0,195.2L383.7,193.5L501.0,210.1L596.0,194.9L646.3,166.3L667.2,169.6L749.2,139.0L765.8,127.6L788.2,119.1L808.8,97.7L865.2,81.7L882.2,70.7L976.5,29.0L971.0,35.7L968.5,53.1L956.0,56.3L914.9,83.0L878.5,114.4L790.9,167.1L769.6,189.6L758.7,212.5L752.6,216.9L742.8,217.3L723.0,213.9L715.0,218.8L703.5,235.2L696.9,253.0L693.9,292.1L715.8,313.0L726.0,330.5L755.5,357.7L764.7,380.1L775.2,391.5L748.8,387.9L739.4,380.3L717.3,383.2L698.0,389.1L683.5,403.5L678.5,405.1L654.8,387.8L636.9,384.3L619.3,385.3L604.2,391.0L590.5,408.1L585.6,425.2L584.7,447.8L578.4,451.4L573.7,463.1L548.7,466.4L536.0,481.2L505.6,492.5L496.0,494.7L490.0,487.6L489.5,501.2L477.9,508.4L447.6,514.8L432.7,523.6L397.4,521.3L361.8,526.4L337.1,548.1L330.6,561.3L330.3,575.0L338.9,589.4L302.4,589.4L303.9,576.8L292.2,554.1L291.1,545.4L258.9,538.3L224.2,548.9L207.1,551.1L190.1,547.7L145.6,524.2L112.6,517.2L89.4,499.9L73.1,449.5L56.2,435.8L50.4,424.8L50.1,418.4L53.6,411.9L45.8,399.0L43.2,373.5L31.1,350.3Z';
const K=Math.cos(35.1*Math.PI/180),SC=1000/(2.45*K);
const proj=(lat,lon)=>[(lon-32.2)*K*SC,(35.75-lat)*SC];
const pct=([x,y])=>`left:${((x+10)/1020*100).toFixed(2)}%;top:${((y+10)/634*100).toFixed(2)}%`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>LANG=='en'?String(n):String(n).replace('.',',');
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
  c.bindTooltip(esc(t.status=='ready'?t.name:t.name+' · '+tr('в планах')),{direction:'top',offset:[0,-8]});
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
 const tags=o.towns?TOWNS.map(t=>{const p=proj(t[1],t[2]);return`<span class="mtag" style="${pct(p)};transform:translate(${t[3]});color:#3f5156">${tr(t[0])}</span>`}).join('')
  +`<span class="mtag" style="${pct([tx,ty-44])};color:#5d6a3a;font-weight:600">${tr('Троодос')}</span><span class="mtag big" style="${pct(proj(34.58,33.62))}">${tr('Средиземное море')}</span>`:'';
 const boxes=[];
 const ps=pins.map(t=>{const p=proj(t.lat,t.lon);let up='';if(t.status=='ready'&&o.labels!==false){const w=((t.short||t.name).length*8.5+24)*1.16,hit=y0=>boxes.some(q=>p[0]-w/2<q[2]&&p[0]+w/2>q[0]&&y0<q[3]&&y0+34>q[1]);
   const c=[['',p[0]-w/2,p[1]+12],[' up',p[0]-w/2,p[1]-46],[' rt',p[0]+14,p[1]-17],[' lt',p[0]-14-w,p[1]-17]].find(([,x,y])=>!boxes.some(q=>x<q[2]&&x+w>q[0]&&y<q[3]&&y+34>q[1]));
   if(c){up=c[0];boxes.push([c[1],c[2],c[1]+w,c[2]+34])}else up=' hide'}
  return `<button class="mpin ${t.status}${up}" data-pin="${esc(t.id)}" style="${pct(proj(t.lat,t.lon))}" aria-label="${esc(t.name)}${t.status=='ready'?'':', '+tr('в планах')}"><i></i>${o.labels===false?'':`<span>${esc(t.status=='ready'?t.short||t.name:t.name)}</span>`}</button>`}).join('');
 return `<div class="mapbox">${svg}${tags}${ps}</div>`;
}



function card(t){
 if(t.status!='ready')return `<div class="card" id="c-${esc(t.id)}"><div class="thumb wait">${tr('Ждёт GPX-трек')}</div><div class="cbody"><h3>${esc(t.name)}</h3><p class="where">${esc(t.place)} · ${esc(tr(t.region))}</p><div class="nums" style="color:var(--mute)">${tr('Макет появится, когда будет трек')}</div></div></div>`;
 return `<a class="card" id="c-${esc(t.id)}" href="#${esc(t.id)}"><div class="thumb" data-thumb="${esc(t.id)}"><span class="badge">${tr('3D-макет')}</span></div><div class="cbody"><h3>${esc(t.name)}</h3><p class="where">${esc(t.place)} · ${esc(tr(t.region))} · ${esc(tr(t.route))}</p>
  ${(t.tags||[]).length?`<p class="tags">${t.tags.slice(0,3).map(g=>`<span>${esc(tr(g))}</span>`).join('')}</p>`:''}
  <div class="nums"><b>${num(t.km)} ${tr('км')}</b><b>↑${esc(t.up)} ${tr('м')}</b><b>${esc(ftime(t.time))}</b><span style="color:var(--mute)">${esc(tr(t.level))}</span></div><span class="go">${tr('Открыть макет →')}</span></div></a>`;
}
function fillThumbs(root){
 root.querySelectorAll('[data-thumb]').forEach(el=>{const t=TR.find(x=>x.id==el.dataset.thumb);if(!t)return;
  getData(t).then(D=>{if(el.querySelector('canvas'))return;const c=Terrain.texture(Terrain.field(D),D,560,'bold');c.setAttribute('aria-hidden','true');el.prepend(c)}).catch(()=>{})});
}

/* ---------- главная ---------- */
const F={st:'all',rg:'all',tg:'all',q:'',so:'def'};
function home(){
 document.title=tr('Тропы Кипра в 3D')+' — Love Cyprus';
 const nr=ready().length,plan=TR.length-nr;
 hero.innerHTML=`<div class="band" style="padding-top:22px"><div class="wrap">
  <div class="intro"><p class="kicker">${tr('Пешие маршруты острова')}</p><h1>${tr('Тропы Кипра в 3D')}</h1>
  <p class="lede">${tr('Каждая тропа здесь — вырезанный кусок рельефа с маршрутом, который можно вращать, приближать и пройти точкой от старта до финиша. Выберите тропу на карте или в каталоге ниже.')}</p></div>
  <div class="homemap${live()?' live':''}">${live()?'<div class="mapbox"></div>':islandMap(TR,{towns:true})}</div>
  <p class="mapnote"><span><i style="background:var(--route);border-color:#fff"></i>${tr('{0} с 3D-макетом',trails(nr))}</span><span><i></i>${tr('{0} в планах, ждут GPX-трек',plan)}</span></p>
 </div></div>`;
 const regs=[...new Set(TR.map(t=>t.region))].sort();
 const tc={};ready().forEach(t=>(t.tags||[]).forEach(g=>tc[g]=(tc[g]||0)+1));
 const tags=Object.keys(tc).sort((a,b)=>tc[b]-tc[a]);
 view.innerHTML=`<section class="band cat" id="catalog"><div class="wrap">
  <h2>${tr('Каталог троп')}</h2>
  <div class="bar" role="group" aria-label="${tr('Подборки')}">
   <button class="chip" data-tg="all">${tr('Все темы')}</button>${tags.map(g=>`<button class="chip" data-tg="${esc(g)}">${esc(tr(g))}<small>${tc[g]}</small></button>`).join('')}
  </div>
  <div class="bar" role="group" aria-label="${tr('Фильтры')}">
   ${[['all',tr('Все'),TR.length],['ready',tr('С макетом'),nr],['planned',tr('В планах'),plan]].map(s=>`<button class="chip" data-st="${s[0]}">${s[1]}<small>${s[2]}</small></button>`).join('')}
   <label class="sel">${tr('Район')} <select id="rg"><option value="all">${tr('весь остров')}</option>${regs.map(r=>`<option value="${esc(r)}">${esc(tr(r))}</option>`).join('')}</select></label>
   <label class="sel">${tr('Порядок')} <select id="so"><option value="def">${tr('как в каталоге')}</option><option value="km">${tr('сначала короткие')}</option><option value="kmd">${tr('сначала длинные')}</option><option value="up">${tr('меньше подъёма')}</option><option value="lv">${tr('сначала лёгкие')}</option></select></label>
   <input class="search" id="q" type="search" placeholder="${tr('Поиск по названию или месту')}" aria-label="${tr('Поиск троп')}">
  </div>
  <div class="grid" id="grid"></div><p class="empty" id="empty" hidden>${tr('Под эти фильтры троп нет.')} <button class="chip" id="clear">${tr('Сбросить фильтры')}</button></p>
 </div></section>`;
 const q=document.getElementById('q'),rg=document.getElementById('rg'),so=document.getElementById('so');q.value=F.q;rg.value=F.rg;so.value=F.so;
 const sync=()=>{view.querySelectorAll('[data-st]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.st==F.st));view.querySelectorAll('[data-tg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tg==F.tg));
  const s=F.q.trim().toLowerCase();
  let list=TR.filter(t=>(F.st=='all'||t.status==F.st)&&(F.rg=='all'||t.region==F.rg)&&(F.tg=='all'||(t.tags||[]).includes(F.tg))&&(!s||(t.name+' '+t.place+' '+t.region+' '+tr(t.region)+' '+(t.tags||[]).map(tr).join(' ')).toLowerCase().includes(s)));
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
 document.title=t.short+' — '+tr('Тропы Кипра');
 const R=ready(),i=R.indexOf(t),prev=R[(i-1+R.length)%R.length],next=R[(i+1)%R.length];
 const gm=`https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lon}`;
 hero.innerHTML=`<div class="band" style="padding-top:8px;padding-bottom:20px"><div class="wrap" data-root>
  <div class="crumbs"><a class="crumb" href="#catalog">${tr('← Все тропы')}</a><span><a class="crumb" href="#${esc(prev.id)}">‹ ${esc(prev.short)}</a><a class="crumb" href="#${esc(next.id)}">${esc(next.short)} ›</a></span></div>
  <p class="kicker">${tr('Кипр')} · ${esc(t.place)} · ${esc(tr(t.route+' маршрут'))}</p>
  <h1>${esc(t.name)}</h1>
  ${(t.tags||[]).length?`<p class="tags dark">${t.tags.map(g=>`<span>${esc(tr(g))}</span>`).join('')}</p>`:''}
  <p class="lede">${esc(t.lede)}</p>
  <div class="stage" data-k="stage"><canvas data-k="gl" aria-label="${tr('3D-модель рельефа с маршрутом')}"></canvas><div class="loading" data-k="load">${tr('Строю рельеф…')}</div><p class="attr" data-k="attr" hidden>© <a href="https://www.mapbox.com/about/maps/">Mapbox</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © Maxar</p></div>
  <div class="ctrl"><button class="btn main" data-k="play">${tr('▶ Пройти маршрут')}</button><button class="btn" data-k="spin" aria-pressed="true">${tr('Вращение: ')+tr('вкл')}</button><button class="btn" data-k="reset">${tr('Исходный вид')}</button><button class="btn" data-k="sat" aria-pressed="false" hidden>${tr('Вид: рельеф')}</button>
   <label class="ex">${tr('Высота')} ×<span data-k="exv">1.6</span><input data-k="ex" type="range" min="1" max="3" step="0.1" value="1.6"></label></div>
  <p class="hint">${tr('Тяните пальцем или мышью, чтобы повернуть; щипок или колесо меняют масштаб.')}</p>
 </div></div>`;
 const near=R.filter(x=>x!=t).map(x=>[x,dist(t,x)]).sort((a,b)=>a[1]-b[1]).slice(0,3);
 view.innerHTML=`<section class="band" style="padding-bottom:0"><div class="wrap stats">${[[num(t.km)+' '+tr('км'),tr('длина, ')+tr(t.route)],['↑'+t.up+' ↓'+(t.down??t.up)+' '+tr('м'),tr('набор и сброс высоты')],[t.emin+'–'+t.emax+' '+tr('м'),tr('высоты на тропе')],[ftime(t.time),tr(t.timeNote)]].map(s=>`<div class="stat"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div></section>
 <section class="band prof"><div class="wrap" data-prof>
  <h2>${esc(t.profileTitle)}</h2><p>${tr('Профиль высот по треку. Проведите по графику пальцем, и точка на макете переместится в это место тропы.')}</p>
  <div class="fig"><svg data-k="pf" role="img" aria-label="${tr('Профиль высот маршрута')}"></svg></div><div class="readout" data-k="ro">&nbsp;</div>
 </div></section>
 <section class="band about"><div class="wrap">
  <h2>${tr('О тропе')}</h2>
  <div class="two"><div>
   <p>${esc(t.about)}</p>
   <div class="links"><a class="lbtn main" href="${esc(gm)}">${tr('Маршрут до старта в Google Maps')}</a>${t.source.track?`<a class="lbtn" href="${esc(t.source.track)}">${tr('Трек на Wikiloc')}</a>`:''}</div>
   <dl><dt>${tr('Где')}</dt><dd>${esc(t.place)}, ${tr('район')} ${esc(tr(t.region))}</dd><dt>${tr('Старт')}</dt><dd>${t.lat.toFixed(5)}, ${t.lon.toFixed(5)}</dd><dt>${tr('Сложность')}</dt><dd>${esc(tr(t.level))}</dd><dt>${tr('Трек')}</dt><dd>«${esc(t.source.title)}», ${esc(t.source.site)}, ${tr('автор')} <a href="${esc(t.source.url)}">${esc(t.source.author)}</a></dd></dl>
   <div class="legend" data-legend><span><i style="background:var(--route)"></i>${tr('Маршрут')}</span></div>
  </div><div class="loc">${live()?'<div class="mapbox"></div>':islandMap([t],{labels:false})}</div></div>
 </div></section>
 <section class="band more" style="border-top:1px solid var(--line)"><div class="wrap"><h2>${tr('Ближайшие тропы')}</h2><div class="grid">${near.map(([x,d])=>card(x).replace('<span class="go">',`<span class="away">${d<0.5?tr("старт там же"):tr("{0} км отсюда",num(d.toFixed(1)))}</span><span class="go">`)).join('')}</div></div></section>`;
 fillThumbs(view);
 if(live())liveMap(view.querySelector('.loc .mapbox'),[t],{fit:[[t.lat-.01,t.lon-.01],[t.lat+.01,t.lon+.01]],static:true});
 const root=document.body;
 getData(t).then(D=>{if(location.hash.slice(1)!==t.id)return;const lg=view.querySelector('[data-legend]');[...new Set((D.wp||[]).map(w=>w.t))].forEach(k=>{const sp=document.createElement('span');sp.innerHTML=`<i style="background:${WPC[k]||'#fff'};border:1px solid #999"></i>`;sp.append(tr(k));lg.append(sp)});destroy=Terrain.mount(root,t,D)})
  .catch(()=>{const l=root.querySelector('[data-k="load"]');if(l)l.textContent=tr('Не удалось загрузить данные тропы')});
}

/* ---------- заставка, главная и разделы ---------- */
const HEART='<svg class="hrt" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21.4 10.3 19.9C4.2 14.4 0 10.6 0 6 0 2.6 2.6 0 6 0c1.9 0 3.8.9 5 2.3l1 1.1 1-1.1C14.2.9 16.1 0 18 0c3.4 0 6 2.6 6 6 0 4.6-4.2 8.4-10.3 13.9Z" fill="currentColor"/></svg>';
const SEC=[
 ['history',tr('История'),tr('От неолита до Евросоюза: 11 000 лет на перекрёстке культур'),'#7a4b2a'],
 ['culture',tr('Культура'),tr('Расписные церкви, кружево Лефкары, халлуми и коммандария'),'#6b3b5e'],
 ['sights',tr('Достопримечательности'),tr('Античные мозаики, замки, монастыри и бухты на карте'),'#1f5f6b'],
 ['castles',tr('Замки в 3D'),tr('Крепости и замки острова в 3D: от гаваней до горных вершин'),'#6b5530'],
 ['trails',tr('Тропы'),null,'#2f5d3a'],
 ['food',tr('Рестораны'),tr('Раздел готовится. Пока: что обязательно попробовать'),'#a2452f']];
let CD=null;const castlesData=()=>CD||(CD=fetch(LANG=='ru'?'data/castles.json':`data/castles.${LANG}.json`).then(r=>r.json()));
let SD=null;const sections=()=>SD||(SD=fetch(LANG=='ru'?'data/sections.json':`data/sections.${LANG}.json`).then(r=>r.json()));
const BB=[32.05,34.4,34.78,35.86];/* рамка снимка: только остров, без берега Турции */
function satURL(w,h){
 const asp=(BB[2]-BB[0])/((Math.log(Math.tan(Math.PI/4+BB[3]*Math.PI/360))-Math.log(Math.tan(Math.PI/4+BB[1]*Math.PI/360)))*180/Math.PI);
 let W=Math.min(1280,Math.round(w)),H=Math.round(W/asp);if(H>1280){H=1280;W=Math.round(H*asp)}
 return `https://api.mapbox.com/styles/v1/mapbox/satellite-v9/static/[${BB.join(',')}]/${W}x${H}@2x?padding=0&attribution=false&logo=false&access_token=${encodeURIComponent(window.MAPBOX_TOKEN)}`;
}
const ENTER={en:'Enter',ru:'Войти',el:'Είσοδος'};
function splash(){
 document.title='I love Cyprus';
 view.innerHTML='';
 hero.innerHTML=`<div class="splash">
  <svg class="isle" viewBox="-10 -10 1020 634" aria-hidden="true"><path d="${ISLE}" fill="#efe7d3" opacity=".9"/></svg>
  <img class="bg" alt="" aria-hidden="true"><div class="shade"></div>
  <a class="love" href="#main" aria-label="I love Cyprus"><span>I</span>${HEART}<span>Cyprus</span></a>
  <div class="enter" role="group" aria-label="Language">${LANGS.map(([l,n])=>`<a href="#main" data-lang="${l}" lang="${l}" aria-label="${n}"><span class="flag">${FLAGS[l]}</span>${ENTER[l]}</a>`).join('')}</div></div>`;
 hero.querySelector('.splash').onclick=e=>{if(!e.target.closest('a'))location.hash='main'};
 hero.querySelectorAll('[data-lang]').forEach(a=>a.onclick=e=>{const l=a.dataset.lang;if(l!=LANG){e.preventDefault();setLang(l);location.hash='main';location.reload()}});
 if(window.MAPBOX_TOKEN){const bg=hero.querySelector('.bg');bg.onload=()=>{bg.classList.add('on');hero.querySelector('.splash').classList.add('sat')};bg.src=satURL(innerWidth*1.1,innerHeight)}
}
function mainPage(){
 document.title='Love Cyprus — '+tr('история, культура, места, тропы');
 const nr=ready().length;
 hero.innerHTML=`<div class="band" style="padding-top:22px"><div class="wrap intro">
  <p class="kicker">${tr('Остров Афродиты')}</p><h1>${tr('Кипр, который хочется узнать')}</h1>
  <p class="lede">${tr('История и культура острова, главные места на карте, пешие тропы в 3D и, скоро, рестораны. Выберите раздел.')}</p>
  <p class="disc"><b>α</b>${tr('Данный сайт находится в разработке. Это альфа-версия. Сайт развивается силами людей, которые любят Кипр и считают его своим домом. Наша цель — популяризировать Кипр во всём мире, вдохновить людей учить греческий язык, приезжать на этот удивительный остров и рассказывать о нём.')}</p></div></div>`;
 view.innerHTML=`<section class="band"><div class="wrap"><div class="tiles">${SEC.map(([id,n,d,c])=>`<a class="tile" href="#${id}" style="--c:${c}">
  <span class="n">${id=='trails'?trails(nr):id=='food'?tr('скоро'):id=='castles'?'3D':''}</span>
  <h3>${n}</h3><p>${d||tr('Пешие маршруты с 3D-макетами рельефа: вращайте горы и проходите тропу от старта до финиша')}</p><span class="go">${tr('Открыть →')}</span></a>`).join('')}</div></div></section>`;
}
function pageHead(S,id){
 const i=SEC.findIndex(x=>x[0]==id),prev=SEC[(i+SEC.length-1)%SEC.length],next=SEC[(i+1)%SEC.length];
 hero.innerHTML=`<div class="band" style="padding-top:22px"><div class="wrap">
  <div class="crumbs"><a class="crumb" href="#main">${tr('← Все разделы')}</a><span><a class="crumb" href="#${prev[0]}">‹ ${prev[1]}</a><a class="crumb" href="#${next[0]}">${next[1]} ›</a></span></div>
  <div class="intro"><p class="kicker">${esc(S.kicker)}</p><h1>${esc(S.title)}</h1><p class="lede">${esc(S.lede)}</p></div>
  ${id=='sights'||id=='castles'?`<div class="homemap${live()?' live':''}" id="smap"></div>`:''}</div></div>`;
}
function section(id){
 const S0=SEC.find(x=>x[0]==id);document.title=S0[1]+' — Love Cyprus';
 hero.innerHTML='';view.innerHTML=`<p class="band" style="color:var(--mute)">${tr('Загружаю…')}</p>`;
 sections().then(A=>{if(location.hash.slice(1)!==id)return;const S=A[id];pageHead(S,id);
  let h='';
  if(id=='history')h=`<ol class="tl">${S.items.map(([y,t,d])=>`<li><span class="y">${esc(y)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>`;
  if(id=='culture')h=`<div class="facts">${S.items.map(([t,k,d])=>`<article class="fact"><span class="k">${esc(k)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div>`;
  if(id=='food')h=`<h2 class="sub">${tr('Что попробовать')}</h2><div class="facts">${S.items.map(([t,d])=>`<article class="fact"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div>`;
  if(id=='sights')h=`<div class="facts">${S.items.map((s,i)=>`<article class="fact" id="s${i}"><span class="k">${esc(tr(s.k))} · ${esc(s.p)}</span><h3>${esc(s.n)}</h3><p>${esc(s.d)}</p>
   ${SL[i]?`<a class="lbtn" href="#${SL[i]}">${tr(SL[i]=='amathus'?'3D-реконструкция города':'3D-модель замка')} →</a> `:''}<a class="lbtn lite" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}" target="_blank" rel="noopener">${tr('Маршрут в Google Maps')}</a></article>`).join('')}</div>`;
  view.innerHTML=`<section class="band"><div class="wrap">${h}</div></section>`;
  if(id=='sights')sightsMap(document.getElementById('smap'),S.items);
 });
}
const SL={21:'amathus',0:'castle-paphos',4:'kolossi',16:'castle-kyrenia',17:'castle-st-hilarion',20:'castle-othello'};
function castlesPage(){
 document.title=tr('Замки в 3D')+' — Love Cyprus';
 hero.innerHTML='';view.innerHTML=`<p class="band" style="color:var(--mute)">${tr('Загружаю…')}</p>`;
 castlesData().then(A=>{if(location.hash.slice(1)!=='castles')return;
  pageHead({kicker:tr('Достопримечательности'),title:tr('Замки в 3D'),lede:tr('Византийские крепости, замки крестоносцев, венецианские бастионы и сторожевые башни. Каждый замок можно повернуть и рассмотреть со всех сторон.')},'castles');
  A=A.filter(c=>!c.hide);
  view.innerHTML=`<section class="band"><div class="wrap"><div class="facts">${A.map((c,i)=>`<article class="fact" id="s${i}"><span class="k">${esc(c.place)} · ${esc(c.era)}</span><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p>
   <a class="lbtn" href="#${c.link||'castle-'+c.id}">${tr('Открыть 3D-модель')} →</a></article>`).join('')}</div></div></section>`;
  sightsMap(document.getElementById('smap'),A.map(c=>({n:c.n,lat:c.lat,lon:c.lon,k:'Средневековье'})),true);
 });
}
function castle(id){
 document.title=tr('Замки в 3D')+' — Love Cyprus';
 hero.innerHTML='';view.innerHTML=`<p class="band" style="color:var(--mute)">${tr('Загружаю…')}</p>`;
 castlesData().then(A=>{if(location.hash.slice(1)!=='castle-'+id&&location.hash.slice(1)!==id)return;const T=A.find(c=>c.id==id);
  if(!T||!window.Castles||!Castles.has(id)){location.hash='castles';return}
  if(destroy)destroy();destroy=Castles.page(T,hero,view)});
}
const SK={'Античность':'#ffd166','Средневековье':'#ff6a4d','Монастырь':'#c58cff','Природа':'#5ec4e6','Деревня':'#7bc96f'};
function sightsMap(box,list,noLegend){
 const go=i=>{const c=document.getElementById('s'+i);if(!c)return;c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.add('flash');setTimeout(()=>c.classList.remove('flash'),1600)};
 if(live()){
  const el=document.createElement('div');el.className='lmap';box.innerHTML='<div class="mapbox"></div>';box.firstChild.append(el);
  const m=L.map(el,{scrollWheelZoom:false,zoomSnap:0.25});
  L.tileLayer('https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/tiles/512/{z}/{x}/{y}@2x?access_token='+encodeURIComponent(window.MAPBOX_TOKEN),
   {tileSize:512,zoomOffset:-1,maxZoom:17,attribution:'© <a href="https://www.mapbox.com/about/maps/">Mapbox</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
  m.fitBounds([[34.56,32.27],[35.70,34.59]]);
  list.forEach((s,i)=>L.circleMarker([s.lat,s.lon],{radius:8,color:'#fff',weight:3,fillColor:SK[s.k]||'#fff',fillOpacity:1}).addTo(m).bindTooltip(esc(s.n),{direction:'top',offset:[0,-8]}).on('click',()=>go(i)));
  maps.push(m);
 }else{
  box.innerHTML=islandMap(list.map((s,i)=>({id:'s'+i,lat:s.lat,lon:s.lon,name:s.n,short:s.n,status:'ready'})),{towns:true,labels:false});
  box.querySelectorAll('[data-pin]').forEach(b=>{const i=+b.dataset.pin.slice(1);b.onclick=()=>go(i);b.querySelector('i').style.background=SK[list[i].k]||'#fff'});
 }
 if(!noLegend)box.insertAdjacentHTML('afterend',`<p class="mapnote">${Object.entries(SK).map(([k,c])=>`<span><i style="background:${c};border-color:#fff"></i>${tr(k)}</span>`).join('')}</p>`);
}

function route(){
 if(destroy){destroy();destroy=null}
 dropMaps();
 const h=decodeURIComponent(location.hash.slice(1)),t=TR.find(x=>x.id==h&&x.status=='ready');
 const sec=SEC.some(x=>x[0]==h)&&h!='trails';
 document.body.dataset.page=h==''?'splash':h=='main'?'main':(sec||h=='kolossi'||h=='amathus'||h.startsWith('castle-'))?'section':'trails';
 if(h=='castles'){castlesPage();scrollTo(0,0);return}
 if(h.startsWith('castle-')){castle(h.slice(7));scrollTo(0,0);return}
 if(h=='amathus'){castle('amathus');scrollTo(0,0);return}
 if(h=='kolossi'&&window.Kolossi){destroy=Kolossi.page(hero,view);scrollTo(0,0);return}
 if(h==''){splash();scrollTo(0,0);return}
 if(h=='main'){mainPage();scrollTo(0,0);return}
 if(sec){section(h);scrollTo(0,0);return}
 if(t){trail(t);scrollTo(0,0);return}
 home();
 const el=h&&document.getElementById(h);
 if(el)requestAnimationFrame(()=>el.scrollIntoView());else scrollTo(0,0);
}
document.getElementById('langs').innerHTML=LANGS.map(([l,n])=>`<a href="#" data-setlang="${l}" lang="${l}" aria-label="${n}" aria-current="${l==LANG}"><span class="flag">${FLAGS[l]}</span>${l=='el'?'ΕΛ':l.toUpperCase()}</a>`).join('');
document.querySelectorAll('[data-setlang]').forEach(a=>a.onclick=e=>{e.preventDefault();if(a.dataset.setlang!=LANG){setLang(a.dataset.setlang);location.reload()}});
Promise.all([fetch('data/trails.json').then(r=>r.json()),LANG=='ru'?{}:fetch(`data/trails.${LANG}.json`).then(r=>r.ok?r.json():{}).catch(()=>({}))]).then(([list,X])=>{TR=list.map(t=>Object.assign(t,X[t.id]||{}));route();addEventListener('hashchange',route)})
 .catch(()=>{view.innerHTML=`<p class="band">${tr('Не удалось загрузить каталог троп.')}</p>`});
}
