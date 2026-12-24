/* Замок Колосси: модель из Blender (models/kolossi.glb, для телефона models/kolossi-m.glb), three.js r128.
   Свет и тени просчитаны заранее и лежат в текстурах, поэтому источников света в сцене нет.
   Размеры по данным Департамента древностей Кипра (visitcyprus.com): донжон 16×16 м снаружи,
   13,5 м внутри, высота 21 м, три этажа, 19 проёмов между зубцами. Проёмы и зубцы по фото четырёх фасадов, участок по плану Департамента древностей.
   Оси: x на восток, z на юг, y вверх, метры. */
(function(){
const TXT={
 ru:{title:'Замок Колосси в 3D',kicker:'Достопримечательности · Колосси, Лимасол',
  lede:'Донжон рыцарей-госпитальеров 1454 года, восстановленный как модель по опубликованным размерам. Вращайте замок, включите разрез и загляните на каждый этаж.',
  cut:'Разрез: ',on:'вкл',off:'выкл',spin:'Вращение: ',reset:'Исходный вид',
  hint:'Тяните пальцем или мышью, чтобы повернуть; щипок или колесо меняют масштаб.',
  L:{keep:'Донжон, 21 м',gate:'Вход и мостик',mach:'Машикули над воротами',arms:'Герб Лузиньянов и де Маньяка',
   court:'Двор',sugar:'Сахарный завод, XIV в.',mill:'Руины мельницы',aq:'Акведук от реки Курис',
   f1:'1 этаж: склады и цистерны',f2:'2 этаж: кухня и зал с фреской',f3:'3 этаж: покои командора',roof:'Крыша: 19 зубцов',N:'С ↑'},
  facts:[['21 м','высота донжона'],['16 × 16 м','снаружи, 13,5 м внутри'],['3 этажа','и плоская крыша с зубцами'],['1454','год постройки нынешнего замка']],
  h2:'О замке',
  about:['Колосси был главной командорией ордена госпитальеров на Кипре. Первый замок построили франки в начале XIII века. После набегов мамлюков 1420-х годов его разобрали, и в 1454 году командор Луи де Маньяк поставил нынешний квадратный донжон из известняка.',
   'Внутрь попадали на второй этаж: по каменной лестнице и подъёмному мосту, под защитой машикулей с отверстиями, откуда на нападавших лили кипяток. На первом этаже три сводчатых зала с люками к подземным цистернам. На втором кухня с огромным камином и зал с фреской «Распятие», где в углу виден лилейный знак де Маньяка. На третьем этаже, куда ведёт винтовая лестница, жили командоры: два зала с каминами, восемь окон со встроенными сиденьями. Ещё одна винтовая лестница выводит на крышу.',
   'На восточной стене вставлена мраморная плита в форме креста с гербом Лузиньянов и гербами великих магистров. Рядом, к востоку, стоит сахарный завод XIV века: здесь варили сахар из местного тростника, а воду подавал акведук от реки Курис. Сладкое вино этих мест называли «вином командории», отсюда коммандария.'],
  note:'Модель показывает замок таким, какой он сейчас, и приблизительна: размеры взяты из описаний, окна, зубцы и вход сняты с фотографий фасадов, двор, завод и акведук расставлены по плану участка. Внутренняя планировка, лестница и место фрески показаны условно.',
  src:'Источники'},
 en:{title:'Kolossi Castle in 3D',kicker:'Sights · Kolossi, Limassol',
  lede:'The 1454 keep of the Knights Hospitaller, rebuilt as a model from published dimensions. Rotate the castle, turn on the cutaway and look inside each floor.',
  cut:'Cutaway: ',on:'on',off:'off',spin:'Rotation: ',reset:'Reset view',
  hint:'Drag with a finger or the mouse to rotate; pinch or scroll to zoom.',
  L:{keep:'Keep, 21 m',gate:'Entrance and bridge',mach:'Machicolation over the gate',arms:'Lusignan and de Magnac arms',
   court:'Courtyard',sugar:'Sugar factory, 14th c.',mill:'Mill ruins',aq:'Aqueduct from the Kouris river',
   f1:'Floor 1: stores and cisterns',f2:'Floor 2: kitchen and fresco hall',f3:'Floor 3: commander’s rooms',roof:'Roof: 19 crenels',N:'N ↑'},
  facts:[['21 m','height of the keep'],['16 × 16 m','outside, 13.5 m inside'],['3 floors','and a flat crenellated roof'],['1454','the present castle was built']],
  h2:'About the castle',
  about:['Kolossi was the main commandery of the Knights Hospitaller in Cyprus. The first castle was built by the Franks in the early 13th century. After the Mameluke raids of the 1420s it was pulled down, and in 1454 commander Louis de Magnac raised the present square limestone keep.',
   'You entered on the second floor, by a stone stairway and a drawbridge, covered by a machicolation with openings for pouring boiling water on attackers. The ground floor has three vaulted halls with hatches to underground cisterns. The second floor holds a kitchen with a huge fireplace and a hall with a Crucifixion fresco bearing de Magnac’s fleur-de-lis. On the third floor, reached by a spiral stair, the commanders lived: two halls with fireplaces and eight windows with built-in seats. Another spiral stair leads to the roof.',
   'A cross-shaped marble slab on the east wall carries the Lusignan arms and those of the Grand Masters. To the east stands the 14th-century sugar factory, where local cane was boiled into sugar, with water brought by an aqueduct from the Kouris river. The sweet wine of the estate was called the wine of the Commandery, hence Commandaria.'],
  note:'The model shows the castle as it stands today and is approximate: dimensions follow published descriptions, windows, battlements and the entrance follow photographs of the facades, and the courtyard, factory and aqueduct follow the site plan. The interior layout, the stair and the position of the fresco are schematic.',
  src:'Sources'},
 el:{title:'Το Κάστρο του Κολοσσίου σε 3D',kicker:'Αξιοθέατα · Κολόσσι, Λεμεσός',
  lede:'Ο πύργος των Ιωαννιτών Ιπποτών του 1454, ανακατασκευασμένος ως μακέτα από δημοσιευμένες διαστάσεις. Περιστρέψτε το κάστρο, ενεργοποιήστε την τομή και δείτε κάθε όροφο.',
  cut:'Τομή: ',on:'ναι',off:'όχι',spin:'Περιστροφή: ',reset:'Αρχική προβολή',
  hint:'Σύρετε με το δάχτυλο ή το ποντίκι για περιστροφή· τσίμπημα ή ροδέλα για ζουμ.',
  L:{keep:'Πύργος, 21 μ',gate:'Είσοδος και γέφυρα',mach:'Ζεματίστρα πάνω από την πύλη',arms:'Οικόσημα Λουζινιανών και ντε Μανιάκ',
   court:'Αυλή',sugar:'Ζαχαρουργείο, 14ος αι.',mill:'Ερείπια μύλου',aq:'Υδραγωγείο από τον Κούρη',
   f1:'Ισόγειο: αποθήκες και δεξαμενές',f2:'1ος όροφος: κουζίνα και αίθουσα με τοιχογραφία',f3:'2ος όροφος: διαμερίσματα του διοικητή',roof:'Δώμα: 19 επάλξεις',N:'Β ↑'},
  facts:[['21 μ','ύψος του πύργου'],['16 × 16 μ','εξωτερικά, 13,5 μ εσωτερικά'],['3 επίπεδα','και επίπεδο δώμα με επάλξεις'],['1454','χτίστηκε το σημερινό κάστρο']],
  h2:'Για το κάστρο',
  about:['Το Κολόσσι ήταν η κύρια κουμανδαρία των Ιωαννιτών Ιπποτών στην Κύπρο. Το πρώτο κάστρο χτίστηκε από τους Φράγκους στις αρχές του 13ου αιώνα. Μετά τις επιδρομές των Μαμελούκων τη δεκαετία του 1420 κατεδαφίστηκε και το 1454 ο διοικητής Λουί ντε Μανιάκ ύψωσε τον σημερινό τετράγωνο πύργο από ασβεστόλιθο.',
   'Η είσοδος ήταν στον πρώτο όροφο, με πέτρινη σκάλα και κινητή γέφυρα, κάτω από ζεματίστρα με ανοίγματα για να ρίχνουν καυτό νερό στους επιτιθέμενους. Στο ισόγειο υπάρχουν τρεις θολωτές αίθουσες με ανοίγματα προς υπόγειες δεξαμενές. Στον πρώτο όροφο βρίσκονται η κουζίνα με τεράστιο τζάκι και αίθουσα με την τοιχογραφία της Σταύρωσης, όπου φαίνεται το κρίνο του ντε Μανιάκ. Στον δεύτερο όροφο, με ελικοειδή σκάλα, ζούσαν οι διοικητές: δύο αίθουσες με τζάκια και οκτώ παράθυρα με καθίσματα. Άλλη ελικοειδής σκάλα οδηγεί στο δώμα.',
   'Στον ανατολικό τοίχο υπάρχει μαρμάρινη πλάκα σε σχήμα σταυρού με το οικόσημο των Λουζινιανών και των Μεγάλων Μαγίστρων. Ανατολικά βρίσκεται το ζαχαρουργείο του 14ου αιώνα, όπου έβραζαν τοπικό ζαχαροκάλαμο, με νερό από υδραγωγείο του ποταμού Κούρη. Το γλυκό κρασί του κτήματος ονομάστηκε κρασί της Κουμανδαρίας.'],
  note:'Η μακέτα δείχνει το κάστρο όπως είναι σήμερα και είναι κατά προσέγγιση: οι διαστάσεις βασίζονται σε δημοσιευμένες περιγραφές, τα παράθυρα, οι επάλξεις και η είσοδος σε φωτογραφίες των όψεων, ενώ η αυλή, το ζαχαρουργείο και το υδραγωγείο στο σχέδιο του χώρου. Η εσωτερική διάταξη, η σκάλα και η θέση της τοιχογραφίας είναι σχηματικές.',
  src:'Πηγές'}};
const FAR=0xcab98b;
const SRC=[['Department of Antiquities: Kolossi Castle (visitcyprus.com, PDF)','https://visitcyprus.com/wp-content/uploads/2016/03/Kolossi_Castle_afigisi_en.pdf'],['Wikipedia: Kolossi Castle','https://en.wikipedia.org/wiki/Kolossi_Castle'],['Wikimedia Commons: Kolossi Castle','https://commons.wikimedia.org/wiki/Category:Kolossi_Castle'],['© OpenStreetMap contributors','https://www.openstreetmap.org/copyright']];

const CDN='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/';
const script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(new Error(u))};document.head.appendChild(e)});
let libs=null;
const loadLibs=()=>libs||(libs=Promise.all([window.THREE&&THREE.GLTFLoader?0:script(CDN+'loaders/GLTFLoader.js'),window.MeshoptDecoder?0:script(CDN+'libs/meshopt_decoder.js')]).then(()=>MeshoptDecoder.ready).catch(e=>{libs=null;throw e}));

function page(hero,view){
 const T=TXT[LANG]||TXT.ru;
 document.title=T.title+' — Love Cyprus';
 hero.innerHTML=`<div class="band" style="padding-top:22px"><div class="wrap">
  <div class="crumbs"><a class="crumb" href="#castles">← ${tr('Замки в 3D')}</a><span></span></div>
  <p class="kicker">${T.kicker}</p><h1>${T.title}</h1><p class="lede">${T.lede}</p>
  <div class="stage castle" data-k="stage"><canvas data-k="gl" aria-label="${T.title}"></canvas><div class="loading" data-k="load">${tr('Загружаю…')}</div></div>
  <div class="ctrl"><button class="btn main" data-k="cut" aria-pressed="false">${T.cut}${T.off}</button><button class="btn" data-k="spin" aria-pressed="true">${T.spin}${T.on}</button><button class="btn" data-k="reset">${T.reset}</button></div>
  <p class="hint">${T.hint}</p></div></div>`;
 view.innerHTML=`<section class="band" style="padding-bottom:0"><div class="wrap stats">${T.facts.map(f=>`<div class="stat"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div></section>
 <section class="band about"><div class="wrap"><h2>${T.h2}</h2><div class="two"><div>${T.about.map(p=>`<p>${p}</p>`).join('')}
  <div class="links"><a class="lbtn main" href="https://www.google.com/maps/dir/?api=1&destination=34.6654,32.9336" target="_blank" rel="noopener">${tr('Маршрут в Google Maps')}</a></div></div>
  <div><p class="hint" style="margin-top:0">${T.note}</p><h3 style="font-size:17px;margin:16px 0 6px">${T.src}</h3><ul class="srcs">${SRC.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul></div></div></div></section>`;
 return mount(hero.querySelector('[data-k="stage"]'),hero,T);
}

function mount(stage,root,T){
 const $=k=>root.querySelector(`[data-k="${k}"]`),cv=$('gl'),load=$('load');let raf=0;const cleanup=[];
 const destroy=()=>{cancelAnimationFrame(raf);cleanup.forEach(f=>f());cleanup.length=0;if(R)R.dispose()};
 let R=null,dead=false;cleanup.push(()=>{dead=true});
 if(!window.THREE){load.textContent=tr('Не удалось загрузить three.js');return destroy}
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){load.textContent=tr('Браузер не поддерживает WebGL');return destroy}
 R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputEncoding=THREE.sRGBEncoding;
 const SKY=0xc4dbe0,S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,1,1500);
 const lin=h=>new THREE.Color(h).convertSRGBToLinear();S.background=new THREE.Color(SKY);S.fog=new THREE.Fog(SKY,120,320);

 /* дальняя земля под моделью: цвет совпадает с краем просчитанной текстуры */
 const far=new THREE.Mesh(new THREE.CircleGeometry(700,48),new THREE.MeshBasicMaterial({color:lin(FAR)}));far.rotation.x=-Math.PI/2;far.position.y=-0.25;S.add(far);
 const fade=()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,84,128,128,127);r.addColorStop(0,'#fff');r.addColorStop(1,'#000');g.fillStyle=r;g.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)};

 /* модель: узел shell (южная и восточная стены, лестничная башенка) скрывается в разрезе */
 const F=[5.2,11.3,18.4];let shell=null;
 const small=Math.min(screen.width,screen.height)<700,url=small?'models/kolossi-m.glb':'models/kolossi.glb';
 loadLibs().then(()=>new Promise((ok,no)=>{const l=new THREE.GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);
  l.load(window.KOLOSSI_BASE?window.KOLOSSI_BASE+url:url,ok,e=>{if(!dead&&e.total)load.textContent=tr('Загружаю…')+' '+Math.min(99,Math.round(e.loaded/e.total*100))+'%'},no)})).then(g=>{
   const free=()=>g.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material.map)o.material.map.dispose();o.material.dispose()}});
   if(dead){free();return}
   cleanup.push(free);
   const an=R.capabilities.getMaxAnisotropy();
   g.scene.traverse(o=>{if(!o.isMesh)return;if(o.material.map)o.material.map.anisotropy=Math.min(8,an);
    if(o.name==='ground'){o.material.alphaMap=fade();o.material.transparent=true;o.material.depthWrite=false;o.renderOrder=-1}});
   shell=g.scene.getObjectByName('shell');if(shell)shell.visible=!cut;
   S.add(g.scene);load.remove();
  }).catch(()=>{if(!dead)load.textContent=tr('Не удалось загрузить модель')});

 /* разрез */
 let cut=false;const cutB=$('cut');
 const setCut=v=>{cut=v;if(shell)shell.visible=!v;cutB.textContent=T.cut+(v?T.on:T.off);cutB.setAttribute('aria-pressed',v);floorL.forEach(l=>l.el.hidden=!v);extL.forEach(l=>l.el.hidden=v)};

 /* подписи */
 const mk=(t,cl)=>{const d=document.createElement('div');d.className='lbl '+cl;d.textContent=t;stage.appendChild(d);return d};
 const L=T.L;
 const extL=[[L.keep,[0,23.6,0]],[L.gate,[1.35,F[0]+.8,11]],[L.mach,[1.1,20.0,9.2]],[L.arms,[8.2,10,.2]],[L.court,[-10,4.2,20]],[L.sugar,[51,8,19]],[L.mill,[45.6,3.4,-7]],[L.aq,[31,5.6,-41]]].map(([t,p],i)=>({el:mk(t,i==2||i==3?'pin minor':'pin'),p}));
 const floorL=[[L.f1,[2,2.6,5]],[L.f2,[-2,F[0]+3,5]],[L.f3,[2,F[1]+3,5]],[L.roof,[0,F[2]+3.4,0]]].map(([t,p])=>({el:mk(t,'pin'),p}));
 const nL={el:mk(L.N,'cmp'),p:[-60,1,-80]};
 const allL=[...extL,...floorL,nL];

 /* камера */
 const home={th:0.72,ph:1.36,r:84},st={...home},tgt=new THREE.Vector3(6,7,2);
 let spin=true,drag=null,pinch=null;
 const place=()=>{cam.position.set(tgt.x+st.r*Math.sin(st.ph)*Math.sin(st.th),tgt.y+st.r*Math.cos(st.ph),tgt.z+st.r*Math.sin(st.ph)*Math.cos(st.th));cam.lookAt(tgt)};
 const ptrs=new Map();
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);drag=[e.clientX,e.clientY];if(ptrs.size==2){const a=[...ptrs.values()];pinch=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}setSpin(false)});
 cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptrs.size==2&&pinch){const a=[...ptrs.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);st.r=Math.max(25,Math.min(260,st.r*pinch/d));pinch=d;return}
  if(drag){st.th-=(e.clientX-drag[0])*0.006;st.ph=Math.max(0.25,Math.min(1.53,st.ph-(e.clientY-drag[1])*0.005));drag=[e.clientX,e.clientY]}});
 const up=e=>{ptrs.delete(e.pointerId);pinch=null;drag=ptrs.size?[...ptrs.values()][0]:null};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();st.r=Math.max(25,Math.min(260,st.r*Math.exp(e.deltaY*0.001)))},{passive:false});
 const spinB=$('spin');
 function setSpin(v){spin=v;spinB.textContent=T.spin+(v?T.on:T.off);spinB.setAttribute('aria-pressed',v)}
 spinB.onclick=()=>setSpin(!spin);
 $('reset').onclick=()=>Object.assign(st,home);
 cutB.onclick=()=>{setCut(!cut);if(cut){st.r=Math.min(st.r,60);tgt.set(0,9,0)}else tgt.set(6,7,2)};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)setSpin(false);
 setCut(false);

 function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(w<600&&st.r===home.r){st.r=home.r=150}}
 const roS=new ResizeObserver(size);roS.observe(stage);size();cleanup.push(()=>roS.disconnect(),()=>allL.forEach(l=>l.el.remove()));
 const v3=new THREE.Vector3();let last=performance.now();
 function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(50,now-last);last=now;
  if(spin)st.th+=dt*0.00008;place();R.render(S,cam);
  const w=stage.clientWidth,h=stage.clientHeight;
  allL.forEach(l=>{if(l.el.hidden)return;v3.set(...l.p).project(cam);l.el.style.left=((v3.x+1)/2*w)+'px';l.el.style.top=((1-v3.y)/2*h)+'px';l.el.style.opacity=v3.z<1?1:0});
 }
 raf=requestAnimationFrame(frame);
 return destroy;
}
window.Kolossi={page};
})();
