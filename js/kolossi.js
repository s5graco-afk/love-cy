/* Замок Колосси: процедурная 3D-модель (three.js r128).
   Размеры по данным Департамента древностей Кипра (visitcyprus.com): донжон 16×16 м снаружи,
   13,5 м внутри, высота 21 м, три этажа, 19 бойниц-зубцов на крыше. Детали упрощены.
   Оси: x на восток, z на юг, y вверх, метры. */
(function(){
const TXT={
 ru:{title:'Замок Колосси в 3D',kicker:'Достопримечательности · Колосси, Лимасол',
  lede:'Донжон рыцарей-госпитальеров 1454 года, восстановленный как модель по опубликованным размерам. Вращайте замок, включите разрез и загляните на каждый этаж.',
  cut:'Разрез: ',on:'вкл',off:'выкл',spin:'Вращение: ',reset:'Исходный вид',
  hint:'Тяните пальцем или мышью, чтобы повернуть; щипок или колесо меняют масштаб.',
  L:{keep:'Донжон, 21 м',gate:'Вход и подъёмный мост',mach:'Машикули над воротами',arms:'Герб Лузиньянов и де Маньяка',
   court:'Двор',sugar:'Сахарный завод, XIV в.',mill:'Руины мельницы',aq:'Акведук от реки Курис',
   f1:'1 этаж: склады и цистерны',f2:'2 этаж: кухня и зал с фреской',f3:'3 этаж: покои командора',roof:'Крыша: 19 зубцов',N:'С ↑'},
  facts:[['21 м','высота донжона'],['16 × 16 м','снаружи, 13,5 м внутри'],['3 этажа','и плоская крыша с зубцами'],['1454','год постройки нынешнего замка']],
  h2:'О замке',
  about:['Колосси был главной командорией ордена госпитальеров на Кипре. Первый замок построили франки в начале XIII века. После набегов мамлюков 1420-х годов его разобрали, и в 1454 году командор Луи де Маньяк поставил нынешний квадратный донжон из известняка.',
   'Внутрь попадали на второй этаж: по каменной лестнице и подъёмному мосту, под защитой машикулей с отверстиями, откуда на нападавших лили кипяток. На первом этаже три сводчатых зала с люками к подземным цистернам. На втором кухня с огромным камином и зал с фреской «Распятие», где в углу виден лилейный знак де Маньяка. На третьем этаже, куда ведёт винтовая лестница, жили командоры: два зала с каминами, восемь окон со встроенными сиденьями. Ещё одна винтовая лестница выводит на крышу.',
   'На восточной стене вставлена мраморная плита в форме креста с гербом Лузиньянов и гербами великих магистров. Рядом, к востоку, стоит сахарный завод XIV века: здесь варили сахар из местного тростника, а воду подавал акведук от реки Курис. Сладкое вино этих мест называли «вином командории», отсюда коммандария.'],
  note:'Модель приблизительная: внешние размеры, число этажей, вход и постройки вокруг взяты из описаний, а окна, лестницы и расположение завода и акведука показаны условно.',
  src:'Источники'},
 en:{title:'Kolossi Castle in 3D',kicker:'Sights · Kolossi, Limassol',
  lede:'The 1454 keep of the Knights Hospitaller, rebuilt as a model from published dimensions. Rotate the castle, turn on the cutaway and look inside each floor.',
  cut:'Cutaway: ',on:'on',off:'off',spin:'Rotation: ',reset:'Reset view',
  hint:'Drag with a finger or the mouse to rotate; pinch or scroll to zoom.',
  L:{keep:'Keep, 21 m',gate:'Entrance and drawbridge',mach:'Machicolation over the gate',arms:'Lusignan and de Magnac arms',
   court:'Courtyard',sugar:'Sugar factory, 14th c.',mill:'Mill ruins',aq:'Aqueduct from the Kouris river',
   f1:'Floor 1: stores and cisterns',f2:'Floor 2: kitchen and fresco hall',f3:'Floor 3: commander’s rooms',roof:'Roof: 19 crenels',N:'N ↑'},
  facts:[['21 m','height of the keep'],['16 × 16 m','outside, 13.5 m inside'],['3 floors','and a flat crenellated roof'],['1454','the present castle was built']],
  h2:'About the castle',
  about:['Kolossi was the main commandery of the Knights Hospitaller in Cyprus. The first castle was built by the Franks in the early 13th century. After the Mameluke raids of the 1420s it was pulled down, and in 1454 commander Louis de Magnac raised the present square limestone keep.',
   'You entered on the second floor, by a stone stairway and a drawbridge, covered by a machicolation with openings for pouring boiling water on attackers. The ground floor has three vaulted halls with hatches to underground cisterns. The second floor holds a kitchen with a huge fireplace and a hall with a Crucifixion fresco bearing de Magnac’s fleur-de-lis. On the third floor, reached by a spiral stair, the commanders lived: two halls with fireplaces and eight windows with built-in seats. Another spiral stair leads to the roof.',
   'A cross-shaped marble slab on the east wall carries the Lusignan arms and those of the Grand Masters. To the east stands the 14th-century sugar factory, where local cane was boiled into sugar, with water brought by an aqueduct from the Kouris river. The sweet wine of the estate was called the wine of the Commandery, hence Commandaria.'],
  note:'The model is approximate: outer dimensions, floors, the entrance and the surrounding buildings follow published descriptions, while windows, stairs and the exact layout of the factory and aqueduct are shown schematically.',
  src:'Sources'},
 el:{title:'Το Κάστρο του Κολοσσίου σε 3D',kicker:'Αξιοθέατα · Κολόσσι, Λεμεσός',
  lede:'Ο πύργος των Ιωαννιτών Ιπποτών του 1454, ανακατασκευασμένος ως μακέτα από δημοσιευμένες διαστάσεις. Περιστρέψτε το κάστρο, ενεργοποιήστε την τομή και δείτε κάθε όροφο.',
  cut:'Τομή: ',on:'ναι',off:'όχι',spin:'Περιστροφή: ',reset:'Αρχική προβολή',
  hint:'Σύρετε με το δάχτυλο ή το ποντίκι για περιστροφή· τσίμπημα ή ροδέλα για ζουμ.',
  L:{keep:'Πύργος, 21 μ',gate:'Είσοδος και κινητή γέφυρα',mach:'Ζεματίστρα πάνω από την πύλη',arms:'Οικόσημα Λουζινιανών και ντε Μανιάκ',
   court:'Αυλή',sugar:'Ζαχαρουργείο, 14ος αι.',mill:'Ερείπια μύλου',aq:'Υδραγωγείο από τον Κούρη',
   f1:'Ισόγειο: αποθήκες και δεξαμενές',f2:'1ος όροφος: κουζίνα και αίθουσα με τοιχογραφία',f3:'2ος όροφος: διαμερίσματα του διοικητή',roof:'Δώμα: 19 επάλξεις',N:'Β ↑'},
  facts:[['21 μ','ύψος του πύργου'],['16 × 16 μ','εξωτερικά, 13,5 μ εσωτερικά'],['3 επίπεδα','και επίπεδο δώμα με επάλξεις'],['1454','χτίστηκε το σημερινό κάστρο']],
  h2:'Για το κάστρο',
  about:['Το Κολόσσι ήταν η κύρια κουμανδαρία των Ιωαννιτών Ιπποτών στην Κύπρο. Το πρώτο κάστρο χτίστηκε από τους Φράγκους στις αρχές του 13ου αιώνα. Μετά τις επιδρομές των Μαμελούκων τη δεκαετία του 1420 κατεδαφίστηκε και το 1454 ο διοικητής Λουί ντε Μανιάκ ύψωσε τον σημερινό τετράγωνο πύργο από ασβεστόλιθο.',
   'Η είσοδος ήταν στον πρώτο όροφο, με πέτρινη σκάλα και κινητή γέφυρα, κάτω από ζεματίστρα με ανοίγματα για να ρίχνουν καυτό νερό στους επιτιθέμενους. Στο ισόγειο υπάρχουν τρεις θολωτές αίθουσες με ανοίγματα προς υπόγειες δεξαμενές. Στον πρώτο όροφο βρίσκονται η κουζίνα με τεράστιο τζάκι και αίθουσα με την τοιχογραφία της Σταύρωσης, όπου φαίνεται το κρίνο του ντε Μανιάκ. Στον δεύτερο όροφο, με ελικοειδή σκάλα, ζούσαν οι διοικητές: δύο αίθουσες με τζάκια και οκτώ παράθυρα με καθίσματα. Άλλη ελικοειδής σκάλα οδηγεί στο δώμα.',
   'Στον ανατολικό τοίχο υπάρχει μαρμάρινη πλάκα σε σχήμα σταυρού με το οικόσημο των Λουζινιανών και των Μεγάλων Μαγίστρων. Ανατολικά βρίσκεται το ζαχαρουργείο του 14ου αιώνα, όπου έβραζαν τοπικό ζαχαροκάλαμο, με νερό από υδραγωγείο του ποταμού Κούρη. Το γλυκό κρασί του κτήματος ονομάστηκε κρασί της Κουμανδαρίας.'],
  note:'Η μακέτα είναι κατά προσέγγιση: οι εξωτερικές διαστάσεις, οι όροφοι, η είσοδος και τα γύρω κτίρια βασίζονται σε δημοσιευμένες περιγραφές, ενώ τα παράθυρα, οι σκάλες και η ακριβής διάταξη του ζαχαρουργείου και του υδραγωγείου είναι σχηματικά.',
  src:'Πηγές'}};
const SRC=[['Department of Antiquities: Kolossi Castle (visitcyprus.com, PDF)','https://visitcyprus.com/wp-content/uploads/2016/03/Kolossi_Castle_afigisi_en.pdf'],['Wikipedia: Kolossi Castle','https://en.wikipedia.org/wiki/Kolossi_Castle']];

function stoneTex(base,seed){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 g.fillStyle=base;g.fillRect(0,0,256,256);let s=seed||7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let r=0;r<8;r++){const y=r*32,off=(r%2)*24;for(let x=-48+off;x<256;x+=48+((rnd()*10)|0)){const l=rnd()*26-13;g.fillStyle=`rgba(${l>0?255:0},${l>0?245:0},${l>0?220:0},${Math.abs(l)/120})`;g.fillRect(x+1,y+1,46,30);g.fillStyle='rgba(60,45,30,.35)';g.fillRect(x,y,1.5,32)}g.fillStyle='rgba(60,45,30,.4)';g.fillRect(0,y,256,1.5)}
 for(let i=0;i<1800;i++){g.fillStyle=`rgba(0,0,0,${rnd()*0.07})`;g.fillRect(rnd()*256,rnd()*256,1.5,1.5)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;
}

function page(hero,view){
 const T=TXT[LANG]||TXT.ru;
 document.title=T.title+' — Love Cyprus';
 hero.innerHTML=`<div class="band" style="padding-top:22px"><div class="wrap">
  <div class="crumbs"><a class="crumb" href="#sights">← ${tr('Достопримечательности')}</a><span></span></div>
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
 const destroy=()=>{cancelAnimationFrame(raf);cleanup.forEach(f=>f());if(R)R.dispose()};
 let R=null;
 if(!window.THREE){load.textContent=tr('Не удалось загрузить three.js');return destroy}
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){load.textContent=tr('Браузер не поддерживает WebGL');return destroy}
 R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;if(THREE.sRGBEncoding)R.outputEncoding=THREE.sRGBEncoding;
 const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,1,2000);
 S.background=new THREE.Color(0xc4dbe0);S.fog=new THREE.Fog(0xc4dbe0,170,460);
 S.add(new THREE.HemisphereLight(0xe8f4ff,0x6b5a3c,0.55));
 const sun=new THREE.DirectionalLight(0xfff0d6,0.9);sun.position.set(-60,90,40);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:1,far:300});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0004;S.add(sun);

 const lime=stoneTex('#d9c7a0',11),lime2=stoneTex('#cbb48a',29);
 const mat=(t,rx,ry)=>{const m=t.clone();m.needsUpdate=true;m.repeat.set(rx,ry);return new THREE.MeshLambertMaterial({map:m})};
 const dark=new THREE.MeshLambertMaterial({color:0x2b2118}),wood=new THREE.MeshLambertMaterial({color:0x7a5230}),marble=new THREE.MeshLambertMaterial({color:0xf3efe6});
 const G=new THREE.Group();S.add(G);
 const box=(w,h,d,x,y,z,m,parent)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||mat(lime,Math.max(w,d)/4,h/4));b.position.set(x,y+h/2,z);b.castShadow=b.receiveShadow=true;(parent||G).add(b);return b};

 /* земля, виноградники, деревья */
 const gT=document.createElement('canvas');gT.width=gT.height=512;{const g=gT.getContext('2d');g.fillStyle='#b9a874';g.fillRect(0,0,512,512);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${80+Math.random()*60|0},${80+Math.random()*50|0},40,${Math.random()*0.18})`;g.fillRect(Math.random()*512,Math.random()*512,3,3)}}
 const gtex=new THREE.CanvasTexture(gT);gtex.wrapS=gtex.wrapT=THREE.RepeatWrapping;gtex.repeat.set(8,8);
 const ground=new THREE.Mesh(new THREE.CircleGeometry(700,64),new THREE.MeshLambertMaterial({map:gtex}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;G.add(ground);
 const vine=new THREE.MeshLambertMaterial({color:0x5f7a34});
 [[-120,-60,70,50],[-110,40,60,60],[70,60,70,45]].forEach(([x0,z0,w,d])=>{for(let k=0;k<d;k+=3.2)box(w,1.1,0.9,x0+w/2,0,z0+k,vine)});
 const leaf=new THREE.MeshLambertMaterial({color:0x4d6b2e}),trunk=new THREE.MeshLambertMaterial({color:0x5a4330});
 const tree=(x,z,s,cyp)=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(.25*s,.35*s,2*s,6),trunk);t.position.set(x,s,z);G.add(t);
  const c=cyp?new THREE.Mesh(new THREE.ConeGeometry(1.3*s,7*s,8),leaf):new THREE.Mesh(new THREE.SphereGeometry(2.6*s,10,8),leaf);c.position.set(x,cyp?5*s:3.6*s,z);c.castShadow=true;G.add(c)};
 [[-30,-14,1,1],[-34,-4,1,1],[-30,10,1.1,0],[26,30,1.2,0],[-20,36,1,1],[-44,22,1.3,0],[18,-30,1.4,0],[58,-20,1.1,0],[-60,-30,1,1]].forEach(a=>tree(...a));

 /* донжон 16×16, стены 1,25 м, высота до верха зубцов 21 м */
 const A=16,t=1.25,H=19.4,keep=new THREE.Group();G.add(keep);
 const wallM=mat(lime,4,H/4);
 const walls={
  N:box(A,H,t,0,0,-A/2+t/2,wallM,keep),S:box(A,H,t,0,0,A/2-t/2,wallM,keep),
  W:box(t,H,A-2*t,-A/2+t/2,0,0,wallM,keep),E:box(t,H,A-2*t,A/2-t/2,0,0,wallM,keep)};
 /* перекрытия и крыша */
 const fl=[0,6.4,12.6,19.0];
 const slabs=fl.slice(1).map(y=>box(A-2*t,0.5,A-2*t,0,y-0.5,0,mat(lime2,3,0.3),keep));
 /* перегородки: 1 этаж три зала, 2 и 3 по два */
 const part=new THREE.Group();keep.add(part);
 box(0.8,fl[1]-0.5,A-2*t,-2.25,0,0,mat(lime2,3,1.5),part);box(0.8,fl[1]-0.5,A-2*t,2.25,0,0,mat(lime2,3,1.5),part);
 box(0.8,fl[2]-fl[1]-0.5,A-2*t,0,fl[1],0,mat(lime2,3,1.5),part);box(0.8,fl[3]-fl[2]-0.5,A-2*t,0,fl[2],0,mat(lime2,3,1.5),part);
 /* камины: кухня на западе 2 этажа, два камина на 3 этаже */
 const fire=(x,y,z,rot,w)=>{const f=new THREE.Group();f.position.set(x,y,z);f.rotation.y=rot;keep.add(f);
  box(w,0.4,1.1,0,2.6,0,mat(lime2,1,0.2),f);box(0.4,2.6,1.1,-w/2+0.2,0,0,mat(lime2,0.3,0.6),f);box(0.4,2.6,1.1,w/2-0.2,0,0,mat(lime2,0.3,0.6),f);box(w-0.8,2.2,0.3,0,0,-0.4,dark,f);return f};
 fire(-A/2+t+0.55,fl[1],0,Math.PI/2,3.4);fire(-4,fl[2],-A/2+t+0.55,0,2.4);fire(4,fl[2],-A/2+t+0.55,0,2.4);
 /* фреска «Распятие» на южной стене восточного зала 2 этажа */
 const fresco=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.2),new THREE.MeshLambertMaterial({color:0x8a5a3c}));fresco.position.set(3.8,fl[1]+2.4,A/2-t-0.02);fresco.rotation.y=Math.PI;keep.add(fresco);
 const fx=new THREE.Mesh(new THREE.PlaneGeometry(0.25,1.6),new THREE.MeshLambertMaterial({color:0x3a2a20}));fx.position.set(3.8,fl[1]+2.4,A/2-t-0.03);fx.rotation.y=Math.PI;keep.add(fx);
 const fy=new THREE.Mesh(new THREE.PlaneGeometry(1.1,0.22),fx.material);fy.position.set(3.8,fl[1]+2.8,A/2-t-0.03);fy.rotation.y=Math.PI;keep.add(fy);
 /* винтовая лестница в северо-восточном углу */
 const stair=new THREE.Group();keep.add(stair);
 for(let i=0;i<54;i++){const s=box(1.7,0.18,0.5,0.85,0,0,mat(lime2,0.5,0.1),stair);const a=i*0.42,y=fl[1]+i*(fl[3]-fl[1])/54;s.position.set(0,y,0);s.geometry.translate(0,0,0);const p=new THREE.Group();p.position.set(A/2-t-1.9,0,-A/2+t+1.9);p.rotation.y=a;p.add(s);stair.add(p)}
 box(0.5,fl[3]-fl[1],0.5,A/2-t-1.9,fl[1],-A/2+t+1.9,mat(lime2,0.3,3),stair);
 /* люки к цистернам */
 [[-5.2,2],[0,-2],[5.2,3]].forEach(([x,z])=>{const c=new THREE.Mesh(new THREE.CircleGeometry(0.6,16),dark);c.rotation.x=-Math.PI/2;c.position.set(x,0.03,z);keep.add(c)});
 /* окна: тёмные проёмы на гранях */
 const win=(face,u,y,w,h)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(face=='N'||face=='S'?w:0.3,h,face=='N'||face=='S'?0.3:w),dark);
  const o=A/2+0.02;m.position.set(face=='E'?o-0.1:face=='W'?-o+0.1:u,y,face=='S'?o-0.1:face=='N'?-o+0.1:u);keep.add(m)};
 ['N','S','E','W'].forEach(f=>{[-3.6,3.6].forEach(u=>{if(!(f=='E'&&u>0))win(f,u,fl[2]+2.6,1.1,1.9)});[-4.5,4.5].forEach(u=>win(f,u,fl[1]+3,0.35,1.4));win(f,0,2.8,0.25,1.1)});
 /* зубцы: 19 проёмов по периметру */
 const mer=[];const per=4*A,n=19,seg=per/n;
 for(let i=0;i<n;i++){const d=i*seg+seg*0.25,side=Math.floor(d/A),u=d%A-A/2+seg*0.25;const w=seg*0.5;
  let x,z,sx,sz;if(side==0){x=u;z=-A/2+0.45;sx=w;sz=0.9}else if(side==1){x=A/2-0.45;z=u;sx=0.9;sz=w}else if(side==2){x=-u;z=A/2-0.45;sx=w;sz=0.9}else{x=-A/2+0.45;z=-u;sx=0.9;sz=w}
  mer.push(box(sx,1.6,sz,x,H,z,mat(lime,0.4,0.4),keep))}
 /* машикули над входом (восток) */
 const gateZ=3.6,mach=new THREE.Group();keep.add(mach);
 box(1.4,1.6,3.4,A/2+0.7,H-0.2,gateZ,mat(lime,0.8,0.4),mach);for(let k=-1;k<=1;k++)box(1.2,1.1,0.45,A/2+0.6,H-1.3,gateZ+k*1.3,mat(lime2,0.3,0.3),mach);
 /* вход на 2 этаже, мост и каменная лестница */
 const door=new THREE.Mesh(new THREE.BoxGeometry(0.3,2.8,1.6),dark);door.position.set(A/2+0.05,fl[1]+1.4,gateZ);keep.add(door);
 const archT=new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.8,0.3,16,1,false,0,Math.PI),dark);archT.rotation.set(0,0,Math.PI/2);archT.rotation.order='ZYX';archT.position.set(A/2+0.05,fl[1]+2.8,gateZ);keep.add(archT);
 const bridge=box(3.6,0.25,1.7,A/2+1.8,fl[1]-0.25,gateZ,wood);
 const pier=box(2.2,fl[1]-0.25,2.6,A/2+4.7,0,gateZ,mat(lime2,0.6,1.5));
 for(let i=0;i<12;i++)box(1.6,(i+1)*(fl[1]-0.25)/12,1,A/2+4.7,0,gateZ+1.3+0.5+i*0.9,mat(lime2,0.4,0.4));
 /* мраморная плита-крест с гербами на восточной стене */
 const arms=new THREE.Group();arms.position.set(A/2+0.06,fl[2]+0.2,-2.6);keep.add(arms);
 [[0,1.4,0.9,2.8],[0,1.6,2.4,0.8]].forEach(([y0,yc,w,h])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(0.12,h,w),marble);p.position.set(0,yc,0);arms.add(p)});
 [[0,1.9],[-0.75,1.6],[0.75,1.6],[0,0.7]].forEach(([u,y])=>{const e=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.5,0.4),new THREE.MeshLambertMaterial({color:0xb84a3a}));e.position.set(0.02,y,u);arms.add(e)});
 /* двор к югу, ~30 × 25 м, и руины старого замка */
 const cw=mat(lime2,6,0.8);
 box(30,3.2,0.9,0,0,A/2+24,cw);box(0.9,3.2,24,-15,0,A/2+12,cw);box(0.9,3.2,24,15,0,A/2+12,cw);box(7,3.2,0.9,-11.5,0,A/2,cw);box(7,3.2,0.9,11.5,0,A/2,cw);
 box(10,2.2,6,-9,0,A/2+19,mat(lime2,2,0.5));
 [[22,-6,6,1.6,0.9],[24,4,0.9,1.2,7],[-22,6,0.9,1.4,8],[-20,-8,5,1,0.9]].forEach(([x,z,w,h,d])=>box(w,h,d,x,0,z,mat(lime2,1,0.3)));
 const well=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.9,16,1,true),mat(lime2,1,0.3));well.position.set(19,0.45,14);G.add(well);
 /* сахарный завод к востоку: вытянутый сводчатый зал ~150 м² с арками */
 const sug=new THREE.Group();sug.position.set(48,0,6);G.add(sug);
 const SL=25,SW=6;box(SL,4.2,0.8,0,0,-SW/2,mat(lime2,6,1),sug);box(SL,4.2,0.8,0,0,SW/2,mat(lime2,6,1),sug);box(0.8,4.2,SW,-SL/2,0,0,mat(lime2,1.5,1),sug);
 const vault=new THREE.Mesh(new THREE.CylinderGeometry(SW/2+0.4,SW/2+0.4,SL,20,1,false,0,Math.PI),mat(lime2,6,2));vault.rotation.set(0,0,Math.PI/2);vault.rotation.order='ZYX';vault.position.set(0,4.2,0);vault.castShadow=true;sug.add(vault);
 for(let k=-2;k<=2;k++){const a=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.8,0.9),dark);a.position.set(k*4.6,1.4,SW/2+0.02);sug.add(a)}
 /* руины мельницы к северу и акведук */
 [[40,-16,7,1.6,0.9],[44,-12,0.9,2.2,8],[36,-12,0.9,1.2,6]].forEach(([x,z,w,h,d])=>box(w,h,d,x,0,z,mat(lime2,1.5,0.4)));
 const mw=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,0.5,20),mat(lime2,1,0.2));mw.position.set(40,1.9,-12);mw.rotation.z=Math.PI/2;mw.castShadow=true;G.add(mw);
 const aq=new THREE.Group();G.add(aq);
 for(let i=0;i<16;i++){const x=40+i*0.3,z=-22-i*5;box(1.2,5,2.2,x,0,z,mat(lime2,0.4,1.2),aq);if(i<15)box(1.2,1.1,3.4,x+0.15,5,z-2.5,mat(lime2,0.8,0.3),aq)}
 box(1.2,0.6,78,42.3,6.1,-59,new THREE.MeshLambertMaterial({color:0xb7a27a}),aq);
 const water=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.08,78),new THREE.MeshLambertMaterial({color:0x5ec4e6}));water.position.set(42.3,6.45,-59);aq.add(water);

 /* разрез: убираем южную и восточную стены и южные зубцы */
 const cutObjs=[walls.S,walls.E,...mer.filter(m=>m.position.z>A/2-1||m.position.x>A/2-1),mach,door,archT,arms];
 let cut=false;const cutB=$('cut');
 const setCut=v=>{cut=v;cutObjs.forEach(o=>o.visible=!v);cutB.textContent=T.cut+(v?T.on:T.off);cutB.setAttribute('aria-pressed',v);floorL.forEach(l=>l.el.hidden=!v);extL.forEach(l=>l.el.hidden=v)};

 /* подписи */
 const mk=(t,cl)=>{const d=document.createElement('div');d.className='lbl '+cl;d.textContent=t;stage.appendChild(d);return d};
 const L=T.L;
 const extL=[[L.keep,[0,22.5,0]],[L.gate,[A/2+3.5,fl[1]+1,gateZ+2]],[L.mach,[A/2+1.2,H+2,gateZ]],[L.arms,[A/2,fl[2]+3.4,-2.6]],[L.court,[0,4,A/2+14]],[L.sugar,[48,8,6]],[L.mill,[40,4.5,-13]],[L.aq,[42,8.5,-70]]].map(([t,p],i)=>({el:mk(t,i==2||i==3?'pin minor':'pin'),p}));
 const floorL=[[L.f1,[0,2.5,4]],[L.f2,[-3,fl[1]+2.5,4]],[L.f3,[0,fl[2]+2.5,4]],[L.roof,[0,fl[3]+1.2,3]]].map(([t,p])=>({el:mk(t,'pin'),p}));
 const nL={el:mk(L.N,'cmp'),p:[-80,1,-90]};
 const allL=[...extL,...floorL,nL];

 /* камера */
 const home={th:0.95,ph:1.12,r:95},st={...home},tgt=new THREE.Vector3(6,7,-2);
 let spin=true,drag=null,pinch=null;
 const place=()=>{cam.position.set(tgt.x+st.r*Math.sin(st.ph)*Math.sin(st.th),tgt.y+st.r*Math.cos(st.ph),tgt.z+st.r*Math.sin(st.ph)*Math.cos(st.th));cam.lookAt(tgt)};
 const ptrs=new Map();
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);drag=[e.clientX,e.clientY];if(ptrs.size==2){const a=[...ptrs.values()];pinch=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}setSpin(false)});
 cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptrs.size==2&&pinch){const a=[...ptrs.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);st.r=Math.max(25,Math.min(260,st.r*pinch/d));pinch=d;return}
  if(drag){st.th-=(e.clientX-drag[0])*0.006;st.ph=Math.max(0.25,Math.min(1.5,st.ph-(e.clientY-drag[1])*0.005));drag=[e.clientX,e.clientY]}});
 const up=e=>{ptrs.delete(e.pointerId);pinch=null;drag=ptrs.size?[...ptrs.values()][0]:null};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();st.r=Math.max(25,Math.min(260,st.r*Math.exp(e.deltaY*0.001)))},{passive:false});
 const spinB=$('spin');
 function setSpin(v){spin=v;spinB.textContent=T.spin+(v?T.on:T.off);spinB.setAttribute('aria-pressed',v)}
 spinB.onclick=()=>setSpin(!spin);
 $('reset').onclick=()=>Object.assign(st,home);
 cutB.onclick=()=>{setCut(!cut);if(cut){st.r=Math.min(st.r,60);tgt.set(0,9,0)}else tgt.set(6,7,-2)};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)setSpin(false);
 setCut(false);

 function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(w<600&&st.r===home.r){st.r=home.r=150}}
 const roS=new ResizeObserver(size);roS.observe(stage);size();cleanup.push(()=>roS.disconnect(),()=>allL.forEach(l=>l.el.remove()));
 load.remove();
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
