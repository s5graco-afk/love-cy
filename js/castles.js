/* Замки Кипра: общий 3D-движок и процедурные модели (three.js r128).
   Оси: x на восток, z на юг, y вверх, метры. Модели приблизительные: размеры и устройство
   по описаниям (Википедия, Департамент древностей), детали условны.
   Горные замки стоят на рельефе EU-DEM 25 м (data/castles/<id>.json). */
(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let SEED=1;const rnd=()=>(SEED=(SEED*16807)%2147483647)/2147483647;

function stoneTex(base,seed,rough){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 g.fillStyle=base;g.fillRect(0,0,256,256);let s=seed||7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 const rows=rough?10:8,bh=256/rows;
 for(let k=0;k<rows;k++){const y=k*bh,off=(k%2)*24;for(let x=-48+off;x<256;x+=(rough?30:48)+((r()*12)|0)){const l=r()*30-15;g.fillStyle=`rgba(${l>0?255:0},${l>0?245:0},${l>0?220:0},${Math.abs(l)/(rough?80:120)})`;g.fillRect(x+1,y+1,rough?30:46,bh-2);g.fillStyle='rgba(50,40,30,.35)';g.fillRect(x,y,1.5,bh)}g.fillStyle='rgba(50,40,30,.4)';g.fillRect(0,y,256,1.5)}
 for(let i=0;i<2000;i++){g.fillStyle=`rgba(0,0,0,${r()*0.08})`;g.fillRect(r()*256,r()*256,1.5,1.5)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;
}
function noiseTex(base,spots,n){
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,512,512);
 for(let i=0;i<(n||5000);i++){const s=spots[(Math.random()*spots.length)|0];g.fillStyle=s;g.globalAlpha=Math.random()*0.25;g.fillRect(Math.random()*512,Math.random()*512,3,3)}
 g.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return t;
}

/* ---------- строители ---------- */
const B={};

/* Пафосская крепость: 33×17 м, два этажа, терраса с парапетом, вход с востока через ров */
B.paphos=K=>{
 K.sea();const q=K.mat('lime2');
 K.land([[60,-300],[400,-300],[400,300],[60,300]],1.5);
 K.land([[-30,-14],[60,-14],[60,14],[-30,14]],1.5);/* мол */
 K.land([[-400,-300],[60,-300],[60,-70],[-400,-70]],1.5);/* берег к северу */
 const m=K.mat('lime'),G=K.G;
 K.box(33,9,17,0,1.5,0,m);/* основание, 1 этаж */
 K.box(16,6.5,17,-8.5,10.5,0,m);/* башня над западной частью, 2 этаж */
 K.crenels([[-16.5,-8.5],[0,-8.5],[0,8.5],[-16.5,8.5],[-16.5,-8.5]],17,1.6,0.9,m);
 K.crenels([[0,-8.5],[16.5,-8.5],[16.5,8.5],[0,8.5]],10.5,1.8,0.9,m);
 K.box(16.4,0.3,17,8.3,10.5,0,q);/* терраса */
 [[-12,9.7],[-5,9.7],[4,9.7],[11,9.7]].forEach(([x,y])=>K.win(x,y,8.52,0.4,0.8,'z'));
 [[-12,13.5],[-5,13.5]].forEach(([x,y])=>K.win(x,y,8.52,0.5,1,'z'));
 K.win(16.52,3.2,0,1.8,3.2,'x');/* ворота */
 K.box(1.6,0.6,1.2,16.8,7,0,K.mat('marble'));/* надпись 1592 */
 K.water(19.5,0,5,17,1.55);/* ров */
 K.box(9,0.5,3.4,21,1.4,0,K.wood);
 [[-6,-8.5],[6,-8.5],[13,-8.5],[-6,8.5],[6,8.5],[13,8.5],[16.5,-5],[16.5,5]].forEach(([x,z])=>K.cannon(x,10.8,z));
 /* руины второй башни в море */
 K.ruin(-48,22,9,9,3.5,m,0);
 /* набережная, лодки, пальмы */
 for(let i=0;i<6;i++)K.boat(25+i*16,-36+(i%2)*6,i*0.2);
 for(let x=70;x<200;x+=14)K.palm(x,-6);
 for(let i=0;i<9;i++)K.house(80+i*13,-90-(i%3)*12,10,9,6+(i%3)*3);
 return{home:{th:-0.7,ph:1.1,r:110},tgt:[4,6,0],
  labels:[['fort',[-8,20,0]],['gate',[22,5,0]],['moat',[21,3,-10]],['terrace',[8,13,0]],['ruin',[-48,7,22]],['harbour',[60,4,-36]]]};
};

/* Саранта Колонес: руины концентрического замка, ров, 8 башен внешней стены и ворота */
B['saranta-kolones']=K=>{
 K.groundFlat('#b8a678');SEED=5;
 const m=K.mat('lime'),r=K.mat('lime2'),G=K.G;
 const O=34,I=17.5;
 K.water(0,0,O*2+26,O*2+26,-0.2,0x6f7d4e,true);
 /* ров: тёмное кольцо */
 [[0,-O-8,O*2+26,9],[0,O+8,O*2+26,9],[-O-8,0,9,O*2+8],[O+8,0,9,O*2+8]].forEach(([x,z,w,d])=>K.box(w,0.3,d,x,-0.25,z,K.mat('ditch')));
 /* внешняя стена с проломами */
 const wseg=(x1,z1,x2,z2)=>{const n=8;for(let i=0;i<n;i++){if(rnd()<0.18)continue;const a=i/n,b=(i+1)/n,h=1.5+rnd()*4.5;const cx=x1+(x2-x1)*(a+b)/2,cz=z1+(z2-z1)*(a+b)/2,L=Math.hypot(x2-x1,z2-z1)/n;K.box(x1==x2?2.6:L,h,x1==x2?L:2.6,cx,0,cz,r)}};
 wseg(-O,-O,O,-O);wseg(-O,O,O,O);wseg(-O,-O,-O,O);wseg(O,-O,O,-6);wseg(O,6,O,O);
 [[-O,-O],[O,-O],[-O,O],[O,O]].forEach(([x,z])=>K.box(8,3+rnd()*5,8,x,0,z,m));
 [[0,-O],[0,O],[-O,0]].forEach(([x,z])=>K.box(6.5,2.5+rnd()*4,6.5,x,0,z,m));
 K.rTower(O+3,0,5,5.5,m,{half:'x'});/* подковообразные ворота */
 K.box(12,0.4,4,O+12,0.2,0,K.wood);
 /* внутренний замок 35×35 с угловыми башнями */
 const iseg=(x1,z1,x2,z2)=>{const n=6;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,h=3+rnd()*6;K.box(x1==x2?3:Math.abs(x2-x1)/n,h,x1==x2?Math.abs(z2-z1)/n:3,x1+(x2-x1)*(a+b)/2,0,z1+(z2-z1)*(a+b)/2,m)}};
 iseg(-I,-I,I,-I);iseg(-I,I,I,I);iseg(-I,-I,-I,I);iseg(I,-I,I,I);
 [[-I,-I],[I,-I],[-I,I],[I,I]].forEach(([x,z])=>K.box(9,6+rnd()*5,9,x,0,z,m));
 /* своды и помещения во дворе */
 K.vault(-8,-11,20,6,4,r,0);K.vault(9,4,6,20,3.5,r,Math.PI/2);
 /* гранитные колонны, давшие имя */
 const gr=K.mat('granite');for(let i=0;i<40;i++){const a=rnd()*Math.PI*2,d=10+rnd()*40;K.column(Math.cos(a)*d,Math.sin(a)*d,0.35,3+rnd()*3,gr,rnd()*Math.PI)}
 K.trees([[-60,30,1.2],[-55,-40,1],[60,-50,1.1],[70,45,1],[-70,0,1.3]]);
 return{home:{th:0.6,ph:0.95,r:150},tgt:[0,2,0],
  labels:[['inner',[0,14,0]],['outer',[-O,9,O]],['gate',[O+4,8,0]],['moat',[0,2,-O-8]],['cols',[-28,3,-22]]]};
};

/* Лимасольский замок: прямоугольный форт 1590 года на месте замка Лузиньянов */
B.limassol=K=>{
 K.groundFlat('#c9b98e');K.sea(0,{z:140});
 const m=K.mat('lime');
 K.box(34,11,20,0,0,0,m);
 K.crenels([[-17,-10],[17,-10],[17,10],[-17,10],[-17,-10]],11,1.6,1,m);
 K.box(10,14,10,-12,0,-5,m);K.crenels([[-17,-10],[-7,-10],[-7,0],[-17,0],[-17,-10]],14,1.4,0.9,m);
 [-10,-2,6,13].forEach(x=>{K.win(x,7,10.02,0.5,1.1,'z');K.win(x,7,-10.02,0.5,1.1,'z')});
 K.win(17.02,1.4,3,2,3.2,'x');K.box(2,6,6,18.5,0,3,m);/* вход с востока */
 /* остатки большого замка Лузиньянов к западу */
 K.ruin(-30,-2,8,22,3.2,K.mat('lime2'),0);K.ruin(-26,14,18,3,2.2,K.mat('lime2'),0);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;K.house(Math.cos(a)*(48+(i%3)*8),Math.sin(a)*(40+(i%2)*10),9,8,6+(i%3)*2.5,a)}
 for(let x=-60;x<70;x+=13)K.palm(x,118);
 [[25,20],[30,-18],[-40,25]].forEach(([x,z])=>K.palm(x,z));
 return{home:{th:0.7,ph:1.1,r:120},tgt:[0,5,0],
  labels:[['fort',[0,17,0]],['gate',[20,6,3]],['ruins',[-30,6,8]],['sea',[0,3,150]]]};
};

/* Ларнакский форт: двор с театром, западный корпус, стены с зубцами, море к востоку */
B.larnaca=K=>{
 K.sea();K.land([[-400,-400],[30,-400],[30,400],[-400,400]],1.2);
 const m=K.mat('lime'),G=K.G;const y0=1.2;
 const W=40,D=32;
 [[[-W/2,-D/2],[W/2,-D/2]],[[W/2,-D/2],[W/2,D/2]],[[W/2,D/2],[-W/2,D/2]]].forEach(([a,b])=>K.wallLine([a,b],7,1.6,m,y0));
 K.crenels([[-W/2,-D/2],[W/2,-D/2],[W/2,D/2],[-W/2,D/2]],y0+7,1.4,1,m);
 K.box(10,9.5,D,-W/2+5,y0,0,m);/* западный корпус: три зала */
 K.crenels([[-W/2,-D/2],[-W/2+10,-D/2],[-W/2+10,D/2],[-W/2,D/2],[-W/2,-D/2]],y0+9.5,1.3,0.9,m);
 [-10,0,10].forEach(z=>{K.win(-W/2+10.02,y0+1.2,z,1.6,2.6,'x');K.win(-W/2+10.02,y0+5.4,z,0.9,1.4,'x')});
 K.box(8,10,8,W/2-4,y0,-D/2+4,m);K.crenels([[W/2-8,-D/2],[W/2,-D/2],[W/2,-D/2+8],[W/2-8,-D/2+8],[W/2-8,-D/2]],y0+10,1.3,0.9,m);
 K.win(W/2+0.02,y0+1,6,2,3,'x');
 /* театр под открытым небом */
 for(let i=0;i<6;i++)K.box(2,0.45*(i+1),20,-6+i*2.2,y0,2,K.mat('lime2'));
 K.box(8,0.5,12,10,y0,2,K.wood);
 for(let z=-150;z<160;z+=14)K.palm(16,z);
 for(let i=0;i<10;i++)K.house(-60-(i%2)*14,-120+i*26,11,10,7+(i%3)*3);
 return{home:{th:1.1,ph:1.08,r:115},tgt:[0,5,0],
  labels:[['west',[-15,14,0]],['court',[4,5,2]],['tower',[16,15,-12]],['sea',[70,2,0]]]};
};

/* Кити (Ригена): венецианская сторожевая башня 1563 года */
B.kiti=K=>{
 K.groundFlat('#bda877');K.sea(0,{z:110});
 const m=K.mat('lime');
 K.frustum(10,8.4,4,0,0,0,m);/* скошенный цоколь */
 K.box(8.4,10,8.4,0,4,0,m);
 K.crenels([[-4.2,-4.2],[4.2,-4.2],[4.2,4.2],[-4.2,4.2],[-4.2,-4.2]],14,1.3,0.7,m);
 K.win(4.22,6,0,1.1,2.2,'x');K.box(0.15,1,1.6,4.25,8.8,0,K.mat('marble'));
 K.box(0.18,0.6,0.7,4.3,9,0,K.mat('gold'));
 K.box(1,0.6,2.2,4.9,13.2,0,m);/* машикуль над входом */
 [[0,9,'z'],[-4.22,9,'x']].forEach(([u,y,ax])=>ax=='z'?K.win(u,y,-4.22,0.4,1,'z'):K.win(-4.22,y,0,0.4,1,'x'));
 /* лестница, которую втягивали внутрь */
 for(let i=0;i<8;i++)K.box(0.1,0.1,1.2,6+i*0.32,0.6+i*0.7,0,K.wood);
 K.box(0.15,6,0.15,6.2+1.1,0,0.55,K.wood);K.box(0.15,6,0.15,6.2+1.1,0,-0.55,K.wood);
 K.fields(-120,-120,240,90);
 K.trees([[-30,20,1],[25,-30,1.2],[-40,-25,1.1],[35,30,0.9]]);
 return{home:{th:0.9,ph:1.15,r:60},tgt:[0,6,0],
  labels:[['tower',[0,17,0]],['door',[5,8,0]],['arms',[5,10,2]],['sea',[0,2,120]]]};
};

/* Пила: башня феодального поместья рядом с церковью Архангелов */
B.pyla=K=>{
 K.groundFlat('#c2b085');
 const m=K.mat('lime');
 K.box(7.5,13,7.5,0,0,0,m);
 K.crenels([[-3.75,-3.75],[3.75,-3.75],[3.75,3.75],[-3.75,3.75],[-3.75,-3.75]],13,1.2,0.6,m);
 K.box(1.2,1.4,2.4,0,11.6,4.3,m);[-0.8,0,0.8].forEach(x=>K.box(0.35,1,0.6,x,10.6,4.4,K.mat('lime2')));
 K.win(0,5.6,3.77,1.1,2,'z');K.box(1.4,0.3,3.6,0,5.2,5.6,K.wood);
 for(let i=0;i<9;i++)K.box(1.2,0.15,0.3,0,0.55*(i+1),9.2-i*0.4,K.wood);
 [[3.77,'x',8],[-3.77,'x',3]].forEach(([u,a,y])=>K.win(u,y,0,0.4,0.9,a));
 /* церковь Архангелов */
 K.church(16,-4,14,7,6,K.mat('lime2'),Math.PI/2);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2+0.3;K.house(Math.cos(a)*(36+(i%3)*7),Math.sin(a)*(34+(i%2)*8),9,8,4.5+(i%2)*2.5,a+0.2,true)}
 K.trees([[-10,12,0.9],[8,14,1],[-14,-10,1.1]]);
 return{home:{th:0.5,ph:1.1,r:65},tgt:[4,5,0],
  labels:[['tower',[0,16,0]],['mach',[0,12.5,5]],['door',[0,6,8]],['church',[16,8,-4]]]};
};

/* Киренийский замок: венецианские бастионы 1540 года вокруг замка Лузиньянов, гавань к западу */
B.kyrenia=K=>{
 K.sea();const y0=1.4;
 K.land([[-400,60],[400,60],[400,400],[-400,400]],y0);/* город к югу */
 K.land([[-60,-55],[62,-55],[62,62],[-60,62]],y0);
 K.land([[-170,-40],[-60,-40],[-60,60],[-170,60]],y0);/* западная набережная */
 K.box(70,2,5,-110,0,-40,K.mat('lime2'));K.box(5,2,30,-78,0,-52,K.mat('lime2'));
 const m=K.mat('sand'),G=K.G;const H=16;
 const P=[[-48,-48],[48,-48],[48,48],[-48,48]];
 K.wallLine([[-48,-48],[48,-48]],H,7,m,y0);K.wallLine([[48,-48],[48,48]],H,9,m,y0);K.wallLine([[48,48],[-48,48]],H,9,m,y0);K.wallLine([[-48,48],[-48,-48]],H,7,m,y0);
 K.rTower(-48,48,15,H+1,m,{y:y0});/* круглый бастион ЮЗ */
 K.rTower(48,48,13,H,m,{y:y0,seg:7});/* угловой бастион ЮВ */
 K.box(14,H+3,14,48,y0,-48,m);K.box(14,H+2,14,-48,y0,-48,m);
 K.crenels([[-41,-48],[41,-48]],y0+H,1.3,1.2,m);
 /* ров к югу и западу */
 K.box(140,0.4,14,0,y0-0.3,66,K.mat('ditch'));K.box(14,0.4,120,-66,y0-0.3,6,K.mat('ditch'));
 K.box(5,0.5,18,-62,y0,-30,K.wood);/* мост к северо-западному входу */
 /* постройки во дворе: корпус Лузиньянов вдоль восточной стены */
 K.box(10,9,60,36,y0,0,K.mat('lime'));K.box(46,7,9,4,y0,-36,K.mat('lime'));
 K.crenels([[31,-30],[31,30]],y0+9,1,0.8,K.mat('lime'));
 /* часовня святого Георгия */
 K.church(-30,-30,9,9,5,K.mat('lime2'),0,true);
 /* лодки в гавани и дома */
 for(let i=0;i<9;i++)K.boat(-140+(i%3)*22,-15+((i/3)|0)*14,(i%2)*0.4);
 for(let i=0;i<10;i++)K.house(-150+(i%5)*20,45+((i/5)|0)*16,14,10,7+(i%3)*3);
 for(let i=0;i<8;i++)K.house(-40+i*22,90+(i%2)*14,15,11,7+(i%3)*3);
 return{home:{th:-0.5,ph:1.05,r:240},tgt:[-10,6,0],
  labels:[['round',[-48,21,48]],['sebastion',[48,20,48]],['lusignan',[36,14,0]],['chapel',[-30,10,-30]],['harbour',[-115,4,-5]],['bridge',[-62,5,-30]]]};
};

/* Цитадель Фамагусты (замок Отелло): четыре круглые башни, большой зал, лев святого Марка */
B.othello=K=>{
 K.sea();const y0=1.4;
 K.land([[-400,-400],[30,-400],[30,400],[-400,400]],y0);
 K.land([[-60,-40],[45,-40],[45,40],[-60,40]],y0);
 const m=K.mat('yellow'),H=11;
 const X=27,Z=23;
 K.wallLine([[-X,-Z],[X,-Z]],H,4,m,y0);K.wallLine([[X,-Z],[X,Z]],H,4,m,y0);K.wallLine([[X,Z],[-X,Z]],H,4,m,y0);K.wallLine([[-X,Z],[-X,-Z]],H,4,m,y0);
 [[-X,-Z],[X,-Z],[X,Z],[-X,Z]].forEach(([x,z])=>K.rTower(x,z,7.5,H+1,m,{y:y0}));
 K.crenels([[-X+7,-Z],[X-7,-Z]],y0+H,1.2,1.1,m);K.crenels([[-X+7,Z],[X-7,Z]],y0+H,1.2,1.1,m);
 /* большой зал Лузиньянов вдоль северной стены */
 K.box(34,12,10,0,y0,-Z+7,K.mat('yellow2'));
 [-12,-4,4,12].forEach(x=>K.win(x,y0+5,-Z+12.02,1.2,4.5,'z',true));
 /* ворота с запада и лев */
 K.box(8,H+2,9,-X-2,y0,0,m);K.win(-X-6.02,y0,0,3,4.4,'x',true);K.box(0.2,1.4,2.2,-X-6.1,y0+6,0,K.mat('gold'));
 K.box(14,0.6,4,-X-13,y0,0,K.wood);
 /* ров и городские стены */
 K.box(16,0.4,100,-X-14,y0-0.3,0,K.mat('ditch'));K.box(100,0.4,14,-20,y0-0.3,Z+14,K.mat('ditch'));
 K.wallLine([[-X,Z+6],[-X-6,120]],9,5,m,y0);K.wallLine([[-X-6,-Z],[-X-10,-120]],9,5,m,y0);
 for(let i=0;i<5;i++)K.cannonball(-8+i*1.2,y0,8+(i%2));
 [[-10,6],[-6,10],[-2,6]].forEach(([x,z])=>K.palm(x,z));
 /* собор святого Николая вдалеке */
 K.church(-120,40,40,18,22,K.mat('yellow2'),0,false,true);
 for(let i=0;i<10;i++)K.house(-80-(i%4)*20,-60+((i/4)|0)*30,13,10,6+(i%3)*3);
 return{home:{th:-1.1,ph:1.08,r:140},tgt:[-10,6,0],
  labels:[['tower',[X,15,Z]],['hall',[0,17,-Z+7]],['gate',[-X-7,10,0]],['lion',[-X-6,9,3]],['cathedral',[-120,30,40]],['sea',[70,2,0]]]};
};

/* Святой Иларион: три яруса на скалах Пентадактилоса */
B['st-hilarion']=async K=>{
 await K.dem('st-hilarion');
 const m=K.mat('rough'),r=K.mat('rough2');
 const px=-112,pz=0;
 /* верхний ярус вокруг двух вершин */
 K.wallPath([[px-30,pz-18],[px-10,pz-26],[px+16,pz-16],[px+22,pz+8],[px+6,pz+26],[px-22,pz+22],[px-34,pz+4],[px-30,pz-18]],5,1.4,m);
 K.building(px-26,pz+2,6,25,9,m,0.1,{wins:'x-',queen:true});/* королевские покои */
 K.building(px+10,pz+18,8,6,5,r,0.3);K.rTowerT(px+20,pz+12,4,8,m);
 /* средний ярус: церковь, казармы, цистерна */
 const mx=-50,mz=30;
 K.wallPath([[px+16,pz+16],[mx-10,mz-20],[mx+18,mz-14],[mx+22,mz+12],[mx-4,mz+24],[px+6,pz+28]],4.5,1.3,m);
 K.building(mx,mz-6,14,7,7,r,0.4,{church:true});K.building(mx+10,mz+10,16,6,6,r,0.2);K.building(mx-14,mz+6,10,7,5,r,-0.3);
 /* нижний ярус: конюшни, башня принца Иоанна на утёсе */
 const lx=40,lz=70;
 K.wallPath([[mx+22,mz+12],[lx-30,lz-30],[lx+20,lz-36],[lx+50,lz-10],[lx+44,lz+30],[lx-6,lz+44],[lx-40,lz+20],[mx-4,mz+24]],5,1.6,m,{towers:true});
 K.building(lx,lz,22,8,5.5,r,0.15);K.building(lx+20,lz+16,12,7,5,r,-0.2);
 K.rTowerT(lx+18,lz-42,4.5,10,m);/* башня принца Иоанна */
 K.rTowerT(lx-8,lz+46,4,7,m);/* ворота */
 K.road([[lx-8,lz+48],[lx-30,lz+120],[lx+40,lz+200],[lx+120,lz+260]]);
 return{home:{th:0.55,ph:0.85,r:380},tgt:[-30,K.h(-30,30)-10,40],
  labels:[['upper',[px,K.h(px,pz)+14,pz]],['royal',[px-26,K.h(px-26,pz+2)+12,pz+2]],['middle',[mx,K.h(mx,mz)+12,mz]],['lower',[lx,K.h(lx,lz)+11,lz]],['john',[lx+18,K.h(lx+18,lz-42)+15,lz-42]]]};
};

/* Буффавенто: верхний и нижний ярусы на высоте ~950 м */
B.buffavento=async K=>{
 await K.dem('buffavento');
 const m=K.mat('rough'),r=K.mat('rough2');
 const ux=-12,uz=8;
 K.wallPath([[ux-22,uz-10],[ux,uz-16],[ux+20,uz-8],[ux+18,uz+12],[ux-6,uz+16],[ux-24,uz+6],[ux-22,uz-10]],4,1.3,m);
 K.building(ux-4,uz-2,14,7,6,r,0.2);K.building(ux+10,uz+4,7,6,5,r,-0.2);K.building(ux-30,uz+2,5,5,6,m,0);/* одинокая башня на западе */
 K.cistern(ux+2,uz+8);
 const lx=55,lz=75;
 K.wallPath([[lx-24,lz-14],[lx+4,lz-22],[lx+26,lz-6],[lx+22,lz+16],[lx-6,lz+22],[lx-26,lz+6],[lx-24,lz-14]],4.5,1.4,m);
 K.building(lx-8,lz+12,8,7,10,m,0.1);/* двухэтажная надвратная башня */
 [[lx+6,lz-12],[lx+14,lz-4],[lx+18,lz+6]].forEach(([x,z],i)=>K.building(x,z,9,5,5,r,0.6));
 K.building(lx-12,lz-6,14,6,7,r,-0.2);
 /* лестница между ярусами */
 K.stairs([[lx-10,lz-16],[ux+30,uz+40],[ux+14,uz+16]]);
 K.road([[lx-8,lz+24],[lx-30,lz+80],[lx+20,lz+160],[lx-40,lz+240]]);
 return{home:{th:0.9,ph:0.85,r:250},tgt:[20,K.h(20,40)-8,40],
  labels:[['upper',[ux,K.h(ux,uz)+12,uz]],['lower',[lx,K.h(lx,lz)+12,lz]],['gate',[lx-8,K.h(lx-8,lz+12)+15,lz+12]],['west',[ux-30,K.h(ux-30,uz+2)+11,uz+2]]]};
};

/* Кантара: ограда ~120×70 м, барбакан с двумя башнями, подковообразная башня */
B.kantara=async K=>{
 await K.dem('kantara');
 const m=K.mat('rough'),r=K.mat('rough2');
 const cx=30,cz=0;
 K.wallPath([[cx-60,cz-10],[cx-40,cz-32],[cx,cz-36],[cx+40,cz-30],[cx+62,cz-12],[cx+64,cz+14],[cx+40,cz+34],[cx,cz+36],[cx-40,cz+28],[cx-62,cz+10],[cx-60,cz-10]],6,1.6,m);
 /* барбакан и башни Николя и Фошерр */
 K.rTowerT(cx+74,cz-14,4.5,9,m);K.rTowerT(cx+74,cz+16,4.5,9,m);K.wallPath([[cx+74,cz-14],[cx+80,cz],[cx+74,cz+16]],5,1.6,m);
 K.rTowerT(cx+60,cz-24,6,10,m);/* подковообразная башня */
 K.building(cx+52,cz+18,12,8,8,r,0.2);/* донжон-тюрьма */
 /* казармы вдоль южной стены */
 for(let i=0;i<5;i++)K.building(cx-36+i*14,cz+24,10,7,5.5,r,0.15);
 K.building(cx+5,cz-3,8,7,7,m,0,{ruin:true});/* «Покой королевы» на вершине */
 K.rTowerT(cx-58,cz+16,3.5,7,m);K.rTowerT(cx-62,cz-4,3.5,7,m);/* башни у потайной калитки */
 K.cistern(cx+90,cz+30);
 K.road([[cx+82,cz],[cx+140,cz+40],[cx+200,cz+120],[cx+300,cz+150]]);
 return{home:{th:1.2,ph:0.85,r:250},tgt:[cx+10,K.h(cx,cz)-10,cz],
  labels:[['top',[cx+5,K.h(cx+5,cz-3)+14,cz-3]],['barb',[cx+78,K.h(cx+78,cz)+13,cz]],['horse',[cx+60,K.h(cx+60,cz-24)+14,cz-24]],['barracks',[cx-10,K.h(cx-10,cz+24)+10,cz+24]],['postern',[cx-60,K.h(cx-60,cz+6)+11,cz+6]]]};
};

/* Аматус: город-царство на южном берегу. era 0: VI в. до н. э., era 1: II в. н. э.
   Рельеф EU-DEM 25 м; акрополь ~80 м на западе, нижний город к юго-востоку до моря. */
B.amathus=async(K,era)=>{
 SEED=11+era;const roman=era==1;
 const ang=-0.38;/* направление берега */
 const WALL=[[-420,330],[-385,120],[-320,-120],[-230,-275],[-110,-310],[0,-265],[45,-140],[70,-10],[190,40],[330,115],[372,150]];
 await K.dem('amathus',{ex:1.35,noBush:(x,z)=>x>-330&&x<380&&z>-260&&z<280&&K.inPoly(x,z,WALL)});
 const m=K.mat('lime'),r=K.mat('lime2'),G=K.G;
 /* стены: от моря на западе вокруг акрополя и вниз к морю на востоке */
 K.wallPath(WALL,roman?5:6,3,m,{towers:true});
 /* западные ворота */
 K.rTowerT(-382,140,5,7,m);K.rTowerT(-388,95,5,7,m);
 /* акрополь */
 const ax=-105,az=-140;
 if(roman){
  K.wallPath([[ax-45,az-30],[ax+30,az-34],[ax+42,az+24],[ax-40,az+30],[ax-45,az-30]],2.2,1.2,r);
  K.temple(ax+2,az-4,32,15,9,0,m);/* храм Афродиты, 32×15 м, фасадом на восток */
  K.colonnade(ax-30,az+22,ax+30,az+22,13,4.5,0.35,r);
  K.jar(ax+28,az+12,1);
 }else{
  K.wallPath([[ax-40,az-26],[ax+30,az-30],[ax+36,az+20],[ax-36,az+26],[ax-40,az-26]],2.2,1.2,r);
  K.building(ax-12,az-6,9,7,5,r,0);/* древнее святилище */
  K.building(ax+16,az-2,3,3,1.6,m,0);/* алтарь */
  K.jar(ax+6,az+10,1);K.jar(ax-6,az+12,1);
  /* дворец на склоне к северо-востоку */
  const px=-40,pz=-215;
  K.building(px,pz,46,12,6,r,0.3);K.building(px-14,pz+20,12,26,5,r,0.3);K.building(px+18,pz+24,16,20,6,r,0.3);
  K.building(px+2,pz+40,30,8,4.5,r,0.3);
  for(let i=0;i<10;i++)K.jar(px-14+(i%5)*4.4,pz+12+((i/5)|0)*4.5,0.35);
 }
 /* нижний город */
 const TOWN=[[-300,250],[-330,60],[-260,-90],[-160,-60],[-20,-80],[40,-120],[70,0],[190,50],[330,130],[300,200],[150,215],[0,250]];
 const AG=[115,165];
 let n=0;for(let k=0;k<4000&&n<(roman?330:260);k++){
  const x=-330+rnd()*700,z=-120+rnd()*380;if(!K.inPoly(x,z,TOWN))continue;const g=K.h(x,z);if(g<4||g>58)continue;
  if(Math.hypot(x-ax,z-az)<60)continue;
  if(roman&&Math.hypot(x-AG[0],z-AG[1])<55)continue;if(!roman&&Math.hypot(x+40,z+215)<45)continue;
  const w=6+rnd()*5,d=5+rnd()*5;K.hut(x,z,w,d,roman?4+rnd()*3:3.2+rnd()*2,ang+(rnd()<0.5?0:Math.PI/2),roman&&rnd()<0.7);n++}
 if(roman){
  /* агора ~1200 м², стои, фонтан, термы, круглая баня */
  const c=Math.cos(ang),s=Math.sin(ang),P=(u,v)=>[AG[0]+u*c-v*s,AG[1]+u*s+v*c];
  const pave=K.building(AG[0],AG[1],44,30,0.2,K.mat('marble'),ang);
  const st=(u1,v1,u2,v2,n)=>{const[a,b]=P(u1,v1),[e,f]=P(u2,v2);K.colonnade(a,b,e,f,n,5,0.35,K.mat('marble'))};
  st(-22,-15,22,-15,12);st(-22,-11,22,-11,12);/* двойная стоя на севере */
  st(-22,15,22,15,12);st(-22,-15,-22,15,9);
  {const[a,b]=P(-27,0);K.building(a,b,6,30,5,r,ang)}
  {const[a,b]=P(0,-23);K.building(a,b,14,5,6,m,ang)}/* фонтан */
  {const[a,b]=P(42,0);K.building(a,b,26,20,7,r,ang);K.building(a,b,10,10,10,r,ang)}/* термы */
  {const[a,b]=P(0,32);const g=K.h(a,b);const t=new THREE.Mesh(new THREE.CylinderGeometry(7,7,6,24),K.mat('lime2',3,2));t.position.set(a,g+2,b);t.castShadow=true;G.add(t);const d=new THREE.Mesh(new THREE.SphereGeometry(7,20,8,0,Math.PI*2,0,Math.PI/2),K.mat('lime2',3,2));d.position.set(a,g+5,b);G.add(d)}
  /* дорога-лестница от агоры к акрополю */
  K.road([[AG[0]-30,AG[1]-20],[40,30],[-30,-40],[ax+40,az+10]]);
  /* закрытая гавань: три мола, вход 20 м в северо-восточном углу */
  const hx=205,hz=178,H=(u,v)=>[hx+u*c-v*s,hz+u*s+v*c];
  const mole=(u1,v1,u2,v2)=>{const[a,b]=H(u1,v1),[e,f]=H(u2,v2);const L=Math.hypot(e-a,f-b);const o=K.box(L,2.4,7,(a+e)/2,-1,(b+f)/2,K.mat('lime2'));o.rotation.y=-Math.atan2(f-b,e-a)};
  mole(-65,-8,-65,100);mole(-65,100,65,100);mole(65,100,65,20);
  for(let i=0;i<5;i++){const[a,b]=H(-40+i*20,55+(i%2)*15);K.boat(a,b,ang+0.3*i)}
 }else{
  /* архаика: лодки на берегу, гавань не найдена */
  for(let i=0;i<7;i++){const x=100+i*28,z=200-i*11+(i%2)*4;const g=K.h(x,z);const b=new THREE.Group();G.add(b);K.boat(x,z,ang+1.4)}
 }
 /* некрополи за стенами */
 for(let i=0;i<70;i++){const side=i%2?1:-1;const x=side>0?400+rnd()*120:-470+rnd()*70,z=-200+rnd()*380;const g=K.h(x,z);if(g<3)continue;
  const t=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.4+rnd(),0.4),K.mat('lime2'));t.position.set(x,g+0.8,z);t.rotation.y=rnd()*3;G.add(t)}
 const L=[['acro',[ax,K.h(ax,az)+22,az]],['jars',[ax+(roman?28:0),K.h(ax,az)+6,az+12]],['walls',[-230,K.h(-230,-275)+12,-275]],['lower',[-60,K.h(-60,120)+12,120]],['necro',[450,K.h(450,0)+8,0]],['gate',[-385,K.h(-385,118)+14,118]]];
 if(roman)L.splice(1,0,['agora',[AG[0],K.h(AG[0],AG[1])+12,AG[1]]],['baths',[AG[0]+38,K.h(AG[0]+38,AG[1]-16)+14,AG[1]-16]],['harbour',[215,6,240]]);
 else L.splice(1,0,['palace',[-40,K.h(-40,-215)+12,-215]],['beach',[190,6,175]]);
 return{home:{th:0.45,ph:0.88,r:820},tgt:[10,15,70],labels:L};
};

/* ---------- движок ---------- */
/* Замки, сделанные в Blender: models/<id>.glb (телефон: <id>-m.glb), камера и подписи в models/<id>.json.
   Свет и тени просчитаны заранее и лежат в текстурах. Остальные замки строит процедурный движок ниже. */
const GLB=new Set(['st-hilarion','buffavento','kantara','kyrenia','othello','paphos','limassol','larnaca','kiti','pyla','saranta-kolones']);
const CDN='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/';
const script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(new Error(u))};document.head.appendChild(e)});
let libs=null;
const loadLibs=()=>libs||(libs=Promise.all([THREE.GLTFLoader?0:script(CDN+'loaders/GLTFLoader.js'),window.MeshoptDecoder?0:script(CDN+'libs/meshopt_decoder.js')]).then(()=>MeshoptDecoder.ready).catch(e=>{libs=null;throw e}));
function mountGLB(T,stage,root,era){
 const $=k=>root.querySelector(`[data-k="${k}"]`),cv=$('gl'),load=$('load');let raf=0,R=null,alive=true;const cleanup=[];
 const destroy=()=>{alive=false;cancelAnimationFrame(raf);cleanup.forEach(f=>f());if(R)R.dispose()};
 if(!window.THREE){load.textContent=tr('Не удалось загрузить three.js');return destroy}
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){load.textContent=tr('Браузер не поддерживает WebGL');return destroy}
 R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputEncoding=THREE.sRGBEncoding;
 const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,2,9000),small=Math.min(screen.width,screen.height)<700;
 S.background=new THREE.Color(0xc4dbe0);
 const glb=loadLibs().then(()=>new Promise((ok,no)=>{const l=new THREE.GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);
  l.load(`models/${T.id}${small?'-m':''}.glb`,ok,e=>{if(alive&&e.total)load.textContent=tr('Загружаю…')+' '+Math.min(99,Math.round(e.loaded/e.total*100))+'%'},no)}));
 Promise.all([fetch(`models/${T.id}.json`).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}),glb]).then(([C,g])=>{
  const free=()=>g.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material.map)o.material.map.dispose();o.material.dispose()}});
  if(!alive){free();return}
  cleanup.push(free);S.background=new THREE.Color(C.sky);S.fog=new THREE.Fog(C.sky,C.fog[0],C.fog[1]);
  const an=Math.min(8,R.capabilities.getMaxAnisotropy());g.scene.traverse(o=>{if(o.isMesh&&o.material.map)o.material.map.anisotropy=an});S.add(g.scene);
  const mk=(t,cl)=>{const d=document.createElement('div');d.className='lbl '+cl;d.textContent=t;stage.appendChild(d);return d};
  const labs=C.labels.filter(l=>T.L&&T.L[l[0]]).map(([k,p],i)=>({el:mk(T.L[k],i>3?'pin minor':'pin'),p}));
  if(C.north)labs.push({el:mk(tr('С ↑'),'cmp'),p:C.north});
  const home={...C.home},st={...home},tgt=new THREE.Vector3(...C.tgt);
  let spin=!matchMedia('(prefers-reduced-motion: reduce)').matches,drag=null,pinch=null;
  const place=()=>{cam.position.set(tgt.x+st.r*Math.sin(st.ph)*Math.sin(st.th),tgt.y+st.r*Math.cos(st.ph),tgt.z+st.r*Math.sin(st.ph)*Math.cos(st.th));cam.lookAt(tgt)};
  const zoom=r=>Math.max(C.rmin,Math.min(C.rmax,r)),ptrs=new Map();
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);drag=[e.clientX,e.clientY];if(ptrs.size==2){const a=[...ptrs.values()];pinch=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}setSpin(false)});
  cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
   if(ptrs.size==2&&pinch){const a=[...ptrs.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);st.r=zoom(st.r*pinch/d);pinch=d;return}
   if(drag){st.th-=(e.clientX-drag[0])*0.006;st.ph=Math.max(0.25,Math.min(C.phmax,st.ph-(e.clientY-drag[1])*0.005));drag=[e.clientX,e.clientY]}});
  const up=e=>{ptrs.delete(e.pointerId);pinch=null;drag=ptrs.size?[...ptrs.values()][0]:null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();st.r=zoom(st.r*Math.exp(e.deltaY*0.001))},{passive:false});
  const spinB=$('spin');function setSpin(v){spin=v;spinB.textContent=tr('Вращение: ')+(v?tr('вкл'):tr('выкл'));spinB.setAttribute('aria-pressed',v)}
  spinB.onclick=()=>setSpin(!spin);setSpin(spin);
  $('reset').onclick=()=>Object.assign(st,home);
  function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(w<600&&!home.m){home.m=1;home.r*=C.m||1.5;st.r=home.r}}
  const roS=new ResizeObserver(size);roS.observe(stage);size();cleanup.push(()=>roS.disconnect(),()=>labs.forEach(l=>l.el.remove()));
  load.remove();
  const v3=new THREE.Vector3();let last=performance.now();
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(50,now-last);last=now;
   if(spin)st.th+=dt*0.00008;place();R.render(S,cam);
   const w=stage.clientWidth,h=stage.clientHeight;
   labs.forEach(l=>{v3.set(...l.p).project(cam);l.el.style.left=((v3.x+1)/2*w)+'px';l.el.style.top=((1-v3.y)/2*h)+'px';l.el.style.opacity=v3.z<1?1:0})}
  raf=requestAnimationFrame(frame);
 }).catch(e=>{console.error(e);if(alive)load.textContent=tr('Не удалось загрузить модель')});
 return destroy;
}

function mount(T,stage,root,era){
 if(GLB.has(T.id))return mountGLB(T,stage,root,era);
 const $=k=>root.querySelector(`[data-k="${k}"]`),cv=$('gl'),load=$('load');let raf=0,R=null,alive=true;const cleanup=[];
 const destroy=()=>{alive=false;cancelAnimationFrame(raf);cleanup.forEach(f=>f());if(R)R.dispose()};
 if(!window.THREE){load.textContent=tr('Не удалось загрузить three.js');return destroy}
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){load.textContent=tr('Браузер не поддерживает WebGL');return destroy}
 R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;if(THREE.sRGBEncoding)R.outputEncoding=THREE.sRGBEncoding;
 const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,1,4000);
 S.background=new THREE.Color(0xc4dbe0);
 S.add(new THREE.HemisphereLight(0xe8f4ff,0x6b5a3c,0.55));
 const sun=new THREE.DirectionalLight(0xfff0d6,0.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0005;S.add(sun,sun.target);
 const G=new THREE.Group();S.add(G);
 SEED=7;
 /* материалы */
 const TX={lime:['#d9c7a0',11],lime2:['#cbb48a',29],sand:['#d4b98a',3],yellow:['#d8b77a',17],yellow2:['#cfae72',23],rough:['#b9a88c',41,1],rough2:['#a8977c',13,1]};
 const texC={},matC={};
 const mat=(k,rx,ry)=>{
  if(k=='marble')return matC.marble||(matC.marble=new THREE.MeshLambertMaterial({color:0xf3efe6}));
  if(k=='gold')return matC.gold||(matC.gold=new THREE.MeshLambertMaterial({color:0xc9a23a}));
  if(k=='granite')return matC.granite||(matC.granite=new THREE.MeshLambertMaterial({color:0x8d8a86}));
  if(k=='ditch')return matC.ditch||(matC.ditch=new THREE.MeshLambertMaterial({color:0x8f8460}));
  rx=Math.max(1,Math.round(rx||3));ry=Math.max(1,Math.round(ry||3));const key=k+'|'+rx+'|'+ry;if(matC[key])return matC[key];
  const base=texC[k]||(texC[k]=stoneTex(...TX[k]));const t=base.clone();t.needsUpdate=true;t.repeat.set(rx,ry);
  const mm=new THREE.MeshLambertMaterial({map:t});mm.userData.k=k;return matC[key]=mm;
 };
 const dark=new THREE.MeshLambertMaterial({color:0x2b2118}),wood=new THREE.MeshLambertMaterial({color:0x7a5230}),white=new THREE.MeshLambertMaterial({color:0xf1ece2}),roofM=new THREE.MeshLambertMaterial({color:0xb5643c}),leaf=new THREE.MeshLambertMaterial({color:0x4d6b2e}),trunk=new THREE.MeshLambertMaterial({color:0x5a4330});
 let hf=()=>0,demInfo=null;
 const K={G,wood,
  mat:(k,rx,ry)=>mat(k,rx,ry),
  h:(x,z)=>hf(x,z),
  box(w,h,d,x,y,z,m,parent){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m&&m.userData.k?mat(m.userData.k,Math.max(w,d)/4,h/4):(m||mat('lime',Math.max(w,d)/4,h/4)));
   b.position.set(x,y+h/2,z);b.castShadow=b.receiveShadow=true;(parent||G).add(b);return b},
  win(u,y,v,w,h,ax,arch){/* ax 'z': на грани z=v, u=x; ax 'x': на грани x=u, v=z */
   const m=new THREE.Mesh(new THREE.BoxGeometry(ax=='z'?w:0.3,h,ax=='z'?0.3:w),dark);m.position.set(u,y+h/2,v);G.add(m);
   if(arch){const g=new THREE.CylinderGeometry(w/2,w/2,0.3,14,1,false,0,Math.PI);g.rotateZ(Math.PI/2);const a=new THREE.Mesh(g,dark);if(ax=='z')a.rotation.y=Math.PI/2;a.position.set(u,y+h,v);G.add(a)}return m},
  crenels(pts,y,h,w,m){for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.floor(L/(w*2.2)));const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
   for(let k=0;k<n;k++){const t=(k+0.5)/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;const c=K.box(w*1.1,h,0.8,x,y,z,m);c.rotation.y=-ang}}},
  wallLine(pts,h,t,m,y0){for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);const w=K.box(L+t,h,t,(a[0]+b[0])/2,y0||0,(a[1]+b[1])/2,m);w.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])}},
  /* стена по рельефу: короткие участки, каждый от земли до h над самой высокой точкой */
  wallPath(pts,h,t,m,o={}){for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/5)),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
   for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,x0=a[0]+(b[0]-a[0])*t0,z0=a[1]+(b[1]-a[1])*t0,x1=a[0]+(b[0]-a[0])*t1,z1=a[1]+(b[1]-a[1])*t1;
    const g0=hf(x0,z0),g1=hf(x1,z1),lo=Math.min(g0,g1)-2.5,hi=Math.max(g0,g1)+h;const s=K.box(L/n+t*0.6,hi-lo,t,(x0+x1)/2,lo,(z0+z1)/2,m);s.rotation.y=-ang;
    if(k%2==0){const c=K.box(1.2,1.1,t+0.1,(x0+x1)/2,hi,(z0+z1)/2,m);c.rotation.y=-ang}}
   if(o.towers&&i%2==1)K.rTowerT(a[0],a[1],3.2,h+3,m)}},
  rTower(x,z,r,h,m,o={}){const seg=o.seg||20;const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.06,h,seg,1,false,o.half?-Math.PI/2:0,o.half?Math.PI:Math.PI*2),mat(m.userData.k||'lime',r*6/4,h/4));
   c.position.set(x,(o.y||0)+h/2,z);c.castShadow=c.receiveShadow=true;G.add(c);
   const n=Math.max(6,Math.round(r*2*Math.PI/2.6));for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(o.half&&Math.cos(a)<0)continue;const b=K.box(1.2,1.2,0.8,x+Math.cos(a)*(r-0.4),(o.y||0)+h,z+Math.sin(a)*(r-0.4),m);b.rotation.y=-a+Math.PI/2}return c},
  rTowerT(x,z,r,h,m){const g=hf(x,z);let lo=g;for(let a=0;a<6;a++)lo=Math.min(lo,hf(x+Math.cos(a)*r,z+Math.sin(a)*r));return K.rTower(x,z,r,g-lo+2.5+h,m,{y:lo-2.5})},
  frustum(w0,w1,h,x,y,z,m){const c=new THREE.Mesh(new THREE.CylinderGeometry(w1/Math.SQRT2,w0/Math.SQRT2,h,4,1),m);c.rotation.y=Math.PI/4;c.position.set(x,y+h/2,z);c.castShadow=c.receiveShadow=true;G.add(c);return c},
  building(x,z,w,d,h,m,rot,o={}){let lo=Infinity,hi=-Infinity;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){const c=Math.cos(rot||0),s=Math.sin(rot||0),px=x+u*w/2*c-v*d/2*s,pz=z+u*w/2*s+v*d/2*c,g=hf(px,pz);lo=Math.min(lo,g);hi=Math.max(hi,g)}
   const ht=o.ruin?h*0.6:h;const b=K.box(w,hi-lo+2+ht,d,x,lo-2,z,m);b.rotation.y=-(rot||0);
   if(o.church){const ap=new THREE.Mesh(new THREE.CylinderGeometry(d/2.4,d/2.4,ht*0.8,12,1,false,0,Math.PI),m);ap.position.set(x+Math.cos(rot||0)*w/2,hi+ht*0.4,z+Math.sin(rot||0)*w/2);ap.rotation.y=-(rot||0)+Math.PI/2;G.add(ap);const dm=new THREE.Mesh(new THREE.SphereGeometry(d/3,12,8,0,Math.PI*2,0,Math.PI/2),m);dm.position.set(x,hi+ht,z);dm.castShadow=true;G.add(dm)}
   if(o.wins||o.queen){for(let k=-2;k<=2;k++){const c=Math.cos(rot||0),s=Math.sin(rot||0),u=-w/2-0.05,v=k*d/6;const wm=new THREE.Mesh(new THREE.BoxGeometry(0.3,o.queen&&k==0?2.4:1.6,0.9),dark);wm.position.set(x+u*c-v*s,hi+ht-3.2,z+u*s+v*c);wm.rotation.y=-(rot||0);G.add(wm)}}
   return b},
  ruin(x,z,w,d,h,m,y0){const n=Math.ceil(Math.max(w,d)/3);for(let i=0;i<n;i++){const t=(i+0.5)/n;const hh=h*(0.4+rnd()*0.6);if(w>d)K.box(w/n,hh,1.6,x-w/2+w*t,y0||0,z-d/2,m),K.box(w/n,hh*0.7,1.6,x-w/2+w*t,y0||0,z+d/2,m);else K.box(1.6,hh,d/n,x-w/2,y0||0,z-d/2+d*t,m),K.box(1.6,hh*0.7,d/n,x+w/2,y0||0,z-d/2+d*t,m)}},
  vault(x,z,w,d,h,m,rot){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot||0;G.add(g);
   const wl=K.box(w,h*0.5,0.9,0,0,-d/2,m,g),wr=K.box(w,h*0.5,0.9,0,0,d/2,m,g);
   const v=new THREE.Mesh(new THREE.CylinderGeometry(d/2+0.4,d/2+0.4,w,16,1,true,0,Math.PI),new THREE.MeshLambertMaterial({map:m.map,side:THREE.DoubleSide}));v.rotation.set(0,0,Math.PI/2);v.rotation.order='ZYX';v.position.set(0,h*0.5,0);v.castShadow=true;g.add(v)},
  column(x,z,r,L,m,rot){const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,10),m);c.rotation.set(Math.PI/2,0,rot);c.position.set(x,r,z);c.castShadow=true;G.add(c)},
  cannon(x,y,z){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.3,2,10),new THREE.MeshLambertMaterial({color:0x3a3a38}));c.rotation.z=Math.PI/2;c.rotation.y=Math.atan2(-z,x);c.position.set(x,y+0.5,z);G.add(c)},
  cannonball(x,y,z){const c=new THREE.Mesh(new THREE.SphereGeometry(0.4,10,8),mat('granite'));c.position.set(x,y+0.4,z);c.castShadow=true;G.add(c)},
  church(x,z,w,d,h,m,rot,dome,gothic){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot||0;G.add(g);
   K.box(w,h,d,0,0,0,m,g);
   if(gothic){K.box(w*0.3,h*1.4,d*0.42,-w/2+w*0.15,0,-d*0.29,m,g);K.box(w*0.3,h*1.4,d*0.42,-w/2+w*0.15,0,d*0.29,m,g);for(let k=-3;k<=3;k++){const b=K.box(1.2,h*0.8,d+2.4,k*w/8,0,0,m,g)}}
   else{const roof=new THREE.Mesh(K.prism(w,d+0.6,d*0.32),roofM);roof.position.set(0,h,0);roof.castShadow=true;g.add(roof);
    const ap=new THREE.Mesh(new THREE.CylinderGeometry(d*0.38,d*0.38,h*0.85,12,1,false,0,Math.PI),m);ap.position.set(w/2,h*0.42,0);g.add(ap)}
   if(dome){const dm=new THREE.Mesh(new THREE.SphereGeometry(d*0.32,14,8,0,Math.PI*2,0,Math.PI/2),m);dm.position.set(0,h+d*0.25,0);K.box(d*0.5,d*0.25,d*0.5,0,h,0,m,g);g.add(dm)}
   return g},
  prism(w,d,hh){const sh=new THREE.Shape([new THREE.Vector2(-d/2,0),new THREE.Vector2(d/2,0),new THREE.Vector2(0,hh)]);const g=new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);return g},
  colonnade(x1,z1,x2,z2,n,h,r,m,o={}){let top=-Infinity;const P=[];for(let i=0;i<n;i++){const t=n==1?0.5:i/(n-1),x=x1+(x2-x1)*t,z=z1+(z2-z1)*t;P.push([x,z,hf(x,z)]);top=Math.max(top,hf(x,z))}
   const y0=(o.y!=null?o.y:top);P.forEach(([x,z,g])=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.1,y0+h-g+1,10),m);c.position.set(x,(g-1+y0+h)/2,z);c.castShadow=true;G.add(c)});
   if(!o.noTop){const L=Math.hypot(x2-x1,z2-z1)+r*3;const e=K.box(L,h*0.12,r*3,(x1+x2)/2,y0+h,(z1+z2)/2,m);e.rotation.y=-Math.atan2(z2-z1,x2-x1)}return y0},
  temple(x,z,w,d,h,rot,m){/* простиль: подиум, целла, 4 колонны спереди (фасад в сторону +x по rot), фронтон и черепичная кровля */
   const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=-(rot||0);G.add(g);let lo=Infinity;for(const[u,v]of[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]]){const c=Math.cos(rot||0),s=Math.sin(rot||0);lo=Math.min(lo,hf(x+u*c-v*s,z+u*s+v*c))}
   const pod=2.6,y0=lo-1;K.box(w,pod+1,d,0,y0,0,m,g);
   for(let i=0;i<6;i++)K.box(1,0.5*(i+1),d*0.6,w/2+5.5-i,y0,0,m,g);
   const cl=w*0.62;K.box(cl,h,d-1.6,-w/2+cl/2+0.4,y0+pod+1,0,m,g);
   const cm=K._marble||(K._marble=new THREE.MeshLambertMaterial({color:0xf0e9da}));
   for(let i=0;i<4;i++){const v=-d/2+1.2+i*(d-2.4)/3;const c=new THREE.Mesh(new THREE.CylinderGeometry(0.75,0.85,h,12),cm);c.position.set(w/2-1.2,y0+pod+1+h/2,v);c.castShadow=true;g.add(c)}
   K.box(w,1.2,d,0,y0+pod+1+h,0,cm,g);
   const roof=new THREE.Mesh(K.prism(w,d+0.4,3.2),roofM);roof.position.set(0,y0+pod+2.2+h,0);roof.castShadow=true;g.add(roof);return g},
  jar(x,z,s){const g=hf(x,z);const pts=[];for(let i=0;i<=12;i++){const t=i/12;pts.push(new THREE.Vector2((1.1+0.5*Math.sin(t*Math.PI)-0.35*t)*s,t*1.85*s))}
   const j=new THREE.Mesh(new THREE.LatheGeometry(pts,20),mat('lime2',2,1));j.position.set(x,g,z);j.castShadow=true;G.add(j);
   for(let i=0;i<4;i++){const a=i*Math.PI/2+0.3;const hdl=new THREE.Mesh(new THREE.TorusGeometry(0.28*s,0.09*s,6,10,Math.PI),j.material);hdl.position.set(x+Math.cos(a)*1.45*s,g+1.45*s,z+Math.sin(a)*1.45*s);hdl.rotation.y=-a;G.add(hdl)}},
  hut(x,z,w,d,h,rot,roof){const m=K._house();const b=K.building(x,z,w,d,h,m,rot);if(roof){let hi=-Infinity;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){const c=Math.cos(rot),s=Math.sin(rot);hi=Math.max(hi,hf(x+u*w/2*c-v*d/2*s,z+u*w/2*s+v*d/2*c))}
   const r=new THREE.Mesh(K.prism(w+0.4,d+0.4,1.8),roofM);r.position.set(x,hi+h,z);r.rotation.y=-rot;r.castShadow=true;G.add(r)}return b},
  inPoly(x,z,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,f]=P[j];if((b>z)!=(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c},
  house(x,z,w,d,h,rot,white){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),white?K._white:K._house());b.position.set(x,(K._y0||0)+h/2,z);b.rotation.y=rot||0;b.castShadow=b.receiveShadow=true;G.add(b);
   if(rnd()<0.5){const r=new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w,d)/2,2.4,4),roofM);r.rotation.y=(rot||0)+Math.PI/4;r.scale.set(w/Math.hypot(w,d)*1.41,1,d/Math.hypot(w,d)*1.41);r.position.set(x,(K._y0||0)+h+1.2,z);G.add(r)}},
  _white:white,_house:()=>[white,new THREE.MeshLambertMaterial({color:0xe9dcc2}),new THREE.MeshLambertMaterial({color:0xd9c39a})][(rnd()*3)|0],
  palm(x,z){const y=K._y0||0;const t=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.35,8,6),trunk);t.position.set(x,y+4,z);G.add(t);for(let i=0;i<7;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(0.5,4.5,4),leaf);const a=i/7*Math.PI*2;f.position.set(x+Math.cos(a)*1.6,y+7.8,z+Math.sin(a)*1.6);f.rotation.set(Math.sin(a)*1.9,0,-Math.cos(a)*1.9);G.add(f)}},
  trees(list){list.forEach(([x,z,s])=>{const y=hf(x,z)+(K._y0||0);const t=new THREE.Mesh(new THREE.CylinderGeometry(.25*s,.35*s,2*s,6),trunk);t.position.set(x,y+s,z);G.add(t);const c=new THREE.Mesh(new THREE.SphereGeometry(2.6*s,10,8),leaf);c.position.set(x,y+3.6*s,z);c.castShadow=true;G.add(c)})},
  boat(x,z,rot){const g=new THREE.Group();g.position.set(x,0.2,z);g.rotation.y=rot||0;G.add(g);const h=new THREE.Mesh(new THREE.BoxGeometry(7,1.2,2.4),white);h.position.y=0.4;g.add(h);const c=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.2,1.8),new THREE.MeshLambertMaterial({color:0x2f6f9a}));c.position.set(-0.6,1.5,0);g.add(c)},
  fields(x,z,w,d){for(let i=0;i<8;i++)for(let j=0;j<3;j++){const p=new THREE.Mesh(new THREE.BoxGeometry(w/8-2,0.12,d/3-2),new THREE.MeshLambertMaterial({color:[0xa99a5c,0x8c9a4f,0xb59b62][(i+j)%3]}));p.position.set(x+(i+0.5)*w/8,0.06,z+(j+0.5)*d/3);p.receiveShadow=true;G.add(p)}},
  water(x,z,w,d,y,col,under){const p=new THREE.Mesh(new THREE.BoxGeometry(w,0.2,d),new THREE.MeshLambertMaterial({color:col||0x3f8fae}));p.position.set(x,y||0,z);p.receiveShadow=true;if(!under)G.add(p);return p},
  sea(y,o={}){const p=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshLambertMaterial({color:0x3c8db0}));p.rotation.x=-Math.PI/2;p.position.y=(y||0)+(o.z?0.06:0);if(o.z){p.position.z=o.z+2000}p.receiveShadow=true;G.add(p);if(o.z){/* полоса пляжа */const b=new THREE.Mesh(new THREE.PlaneGeometry(4000,20),new THREE.MeshLambertMaterial({color:0xe4d3a8}));b.rotation.x=-Math.PI/2;b.position.set(0,0.1,o.z-2);G.add(b)}},
  land(poly,h){const sh=new THREE.Shape(poly.map(([x,z])=>new THREE.Vector2(x,-z)));const g=new THREE.ExtrudeGeometry(sh,{depth:(h||0)+3,bevelEnabled:false});const m=new THREE.Mesh(g,K._groundM);m.rotation.x=-Math.PI/2;m.position.y=-3;m.receiveShadow=true;G.add(m);return m},
  groundFlat(col){const t=noiseTex(col,['#7a6a3a','#8c7d4a','#6b5a33','#a89a6a']);t.repeat.set(40,40);const g=new THREE.Mesh(new THREE.CircleGeometry(1600,64),new THREE.MeshLambertMaterial({map:t}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;G.add(g)},
  road(pts){for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6);for(let k=0;k<n;k++){const x=a[0]+(b[0]-a[0])*(k+0.5)/n,z=a[1]+(b[1]-a[1])*(k+0.5)/n;const s=new THREE.Mesh(new THREE.BoxGeometry(4,0.3,7),new THREE.MeshLambertMaterial({color:0x8c8070}));s.position.set(x,hf(x,z)+0.3,z);s.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2;G.add(s)}}},
  stairs(pts){for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.5);for(let k=0;k<n;k++){const x=a[0]+(b[0]-a[0])*(k+0.5)/n,z=a[1]+(b[1]-a[1])*(k+0.5)/n;const s=new THREE.Mesh(new THREE.BoxGeometry(2,0.6,2.6),mat('rough2'));s.position.set(x,hf(x,z)+0.2,z);s.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);s.castShadow=true;G.add(s)}}},
  cistern(x,z){const g=hf(x,z);const c=new THREE.Mesh(new THREE.BoxGeometry(6,1.4,4),mat('rough2'));c.position.set(x,g+0.5,z);G.add(c);const w=new THREE.Mesh(new THREE.BoxGeometry(5,0.1,3),new THREE.MeshLambertMaterial({color:0x2f5f6b}));w.position.set(x,g+1.25,z);G.add(w)},
  async dem(id,o={}){const D=await fetch(`data/castles/${id}.json`).then(r=>r.json());demInfo=D;const N=D.N,sp=D.span,st=sp/(N-1),ex=o.ex||1;
   const sea=D.h.some(v=>v==null),H=D.h.map(v=>v==null?-6:v);
   const base=sea?0:Math.min(...H);const at=(i,j)=>(H[Math.max(0,Math.min(N-1,j))*N+Math.max(0,Math.min(N-1,i))]-base)*ex;
   if(sea){const w=new THREE.Mesh(new THREE.PlaneGeometry(sp*6,sp*6),new THREE.MeshLambertMaterial({color:0x3c8db0}));w.rotation.x=-Math.PI/2;w.position.y=0.15;w.receiveShadow=true;G.add(w)}
   hf=(x,z)=>{const fi=(x+sp/2)/st,fj=(z+sp/2)/st,i=Math.floor(fi),j=Math.floor(fj),u=fi-i,v=fj-j;return at(i,j)*(1-u)*(1-v)+at(i+1,j)*u*(1-v)+at(i,j+1)*(1-u)*v+at(i+1,j+1)*u*v};
   const geo=new THREE.PlaneGeometry(sp,sp,N-1,N-1);geo.rotateX(-Math.PI/2);const P=geo.attributes.position;const col=[];const top=(Math.max(...H)-base)*ex;
   for(let k=0;k<P.count;k++){const x=P.getX(k),z=P.getZ(k),y=hf(x,z);P.setY(k,y);const t=Math.max(0,y)/top;if(sea&&y<2.5)col.push(0.95,0.88,0.7);else col.push(0.55+0.2*t,0.52+0.12*t,0.36+0.1*t)}
   geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));geo.computeVertexNormals();
   const t=noiseTex('#9a8f6a',['#4d6b2e','#5f7a34','#6b5a33','#c9bfa5','#3f5a28'],14000);t.repeat.set(10,10);
   const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:t,vertexColors:true}));m.receiveShadow=true;G.add(m);
   /* юбка до основания, чтобы блок выглядел как макет */
   const skirt=new THREE.MeshLambertMaterial({color:0x7d6b52});
   for(const side of[0,1,2,3]){const pts=[];for(let k=0;k<N;k++){const s=-sp/2+k*st;const[x,z]=side==0?[s,-sp/2]:side==1?[sp/2,s]:side==2?[-s,sp/2]:[-sp/2,-s];pts.push([x,z])}
    const pos=[];for(let k=0;k<N-1;k++){const[a,b]=[pts[k],pts[k+1]];const ya=hf(a[0],a[1]),yb=hf(b[0],b[1]);pos.push(a[0],-20,a[1],b[0],-20,b[1],b[0],yb,b[1],a[0],-20,a[1],b[0],yb,b[1],a[0],ya,a[1])}
    const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g2.computeVertexNormals();const sm=new THREE.Mesh(g2,skirt);sm.material.side=THREE.DoubleSide;G.add(sm)}
   /* кусты */
   for(let i=0;i<260;i++){const x=(rnd()-0.5)*sp*0.95,z=(rnd()-0.5)*sp*0.95;const s=0.8+rnd()*1.6;if(hf(x,z)<3||(o.noBush&&o.noBush(x,z)))continue;const c=new THREE.Mesh(new THREE.SphereGeometry(2*s,7,5),leaf);c.position.set(x,hf(x,z)+s,z);c.scale.y=0.7;G.add(c)}
   return D}
 };
 K._groundM=new THREE.MeshLambertMaterial({map:(()=>{const t=noiseTex('#c8b78a',['#7a6a3a','#8c7d4a','#a89a6a']);t.repeat.set(30,30);return t})()});

 Promise.resolve(B[T.id](K,era||0)).then(cfg=>{
  if(!alive)return;
  const isDem=!!demInfo,far=isDem?demInfo.span:400;
  S.fog=new THREE.Fog(0xc4dbe0,far*1.1,far*3);
  const span=isDem?demInfo.span/2:Math.max(120,cfg.home.r*0.9);
  sun.position.set(-span*0.6,span*1.1,span*0.5);sun.target.position.set(0,0,0);Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:1,far:span*4});sun.shadow.camera.updateProjectionMatrix();
  const mk=(t,cl)=>{const d=document.createElement('div');d.className='lbl '+cl;d.textContent=t;stage.appendChild(d);return d};
  const labs=cfg.labels.filter(l=>T.L&&T.L[l[0]]).map(([k,p],i)=>({el:mk(T.L[k],i>3?'pin minor':'pin'),p}));
  const nL={el:mk(tr('С ↑'),'cmp'),p:isDem?[-demInfo.span*0.42,hf(-demInfo.span*0.42,-demInfo.span*0.42)+20,-demInfo.span*0.42]:[-span*0.8,1,-span*0.8]};labs.push(nL);
  const home={...cfg.home},st={...home},tgt=new THREE.Vector3(...cfg.tgt),t0=tgt.clone();
  const rmin=home.r*0.25,rmax=home.r*2.2;
  let spin=!matchMedia('(prefers-reduced-motion: reduce)').matches,drag=null,pinch=null;
  const place=()=>{cam.position.set(tgt.x+st.r*Math.sin(st.ph)*Math.sin(st.th),tgt.y+st.r*Math.cos(st.ph),tgt.z+st.r*Math.sin(st.ph)*Math.cos(st.th));cam.lookAt(tgt)};
  const ptrs=new Map();
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);drag=[e.clientX,e.clientY];if(ptrs.size==2){const a=[...ptrs.values()];pinch=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}setSpin(false)});
  cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
   if(ptrs.size==2&&pinch){const a=[...ptrs.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);st.r=Math.max(rmin,Math.min(rmax,st.r*pinch/d));pinch=d;return}
   if(drag){st.th-=(e.clientX-drag[0])*0.006;st.ph=Math.max(0.25,Math.min(1.45,st.ph-(e.clientY-drag[1])*0.005));drag=[e.clientX,e.clientY]}});
  const up=e=>{ptrs.delete(e.pointerId);pinch=null;drag=ptrs.size?[...ptrs.values()][0]:null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();st.r=Math.max(rmin,Math.min(rmax,st.r*Math.exp(e.deltaY*0.001)))},{passive:false});
  const spinB=$('spin');function setSpin(v){spin=v;spinB.textContent=tr('Вращение: ')+(v?tr('вкл'):tr('выкл'));spinB.setAttribute('aria-pressed',v)}
  spinB.onclick=()=>setSpin(!spin);setSpin(spin);
  $('reset').onclick=()=>{Object.assign(st,home);tgt.copy(t0)};
  function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(w<600&&!home.m){home.m=1;home.r*=1.8;st.r=home.r}}
  const roS=new ResizeObserver(size);roS.observe(stage);size();cleanup.push(()=>roS.disconnect(),()=>labs.forEach(l=>l.el.remove()));
  load.remove();
  const v3=new THREE.Vector3();let last=performance.now();
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(50,now-last);last=now;
   if(spin)st.th+=dt*0.00008;place();R.render(S,cam);
   const w=stage.clientWidth,h=stage.clientHeight;
   labs.forEach(l=>{v3.set(...l.p).project(cam);l.el.style.left=((v3.x+1)/2*w)+'px';l.el.style.top=((1-v3.y)/2*h)+'px';l.el.style.opacity=v3.z<1?1:0});
  }
  raf=requestAnimationFrame(frame);
 }).catch(e=>{console.error(e);if(alive)load.textContent=tr('Не удалось построить модель')});
 return destroy;
}

function page(T,hero,view){
 document.title=T.n+' — Love Cyprus';
 hero.innerHTML=`<div class="band" style="padding-top:22px"><div class="wrap">
  <div class="crumbs">${T.back?`<a class="crumb" href="#${T.back[0]}">← ${esc(T.back[1])}</a>`:`<a class="crumb" href="#castles">← ${tr('Замки в 3D')}</a>`}<span></span></div>
  <p class="kicker">${esc(T.place)} · ${esc(T.era)}</p><h1>${esc(T.title||T.n)}</h1><p class="lede">${esc(T.lede)}</p>
  <div class="stage castle" data-k="stage"><canvas data-k="gl" aria-label="${esc(T.n)}"></canvas><div class="loading" data-k="load">${tr('Загружаю…')}</div></div>
  <div class="ctrl">${(T.eras||[]).map((e,i)=>`<button class="btn${i==0?' main':''}" data-era="${i}" aria-pressed="${i==0}">${esc(e)}</button>`).join('')}<button class="btn" data-k="spin" aria-pressed="true">${tr('Вращение: ')}${tr('вкл')}</button><button class="btn" data-k="reset">${tr('Исходный вид')}</button></div>
  ${T.eraNote?`<p class="hint" data-k="eranote" style="color:var(--ink-on-dark,#e9f1f1);opacity:.85"></p>`:''}<p class="hint">${tr('Тяните пальцем или мышью, чтобы повернуть; щипок или колесо меняют масштаб.')}</p></div></div>`;
 view.innerHTML=`<section class="band" style="padding-bottom:0"><div class="wrap stats">${T.facts.map(f=>`<div class="stat"><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('')}</div></section>
 <section class="band about"><div class="wrap"><h2>${tr('О замке')}</h2><div class="two"><div>${T.about.map(p=>`<p>${esc(p)}</p>`).join('')}
  <div class="links"><a class="lbtn main" href="https://www.google.com/maps/dir/?api=1&destination=${T.lat},${T.lon}" target="_blank" rel="noopener">${tr('Маршрут в Google Maps')}</a></div></div>
  <div><p class="hint" style="margin-top:0">${esc(T.note||'')} ${tr('Модель приблизительная: размеры и устройство взяты из описаний, детали показаны условно.')}</p><h3 style="font-size:17px;margin:16px 0 6px">${tr('Источники')}</h3><ul class="srcs">${T.src.concat([['© OpenStreetMap contributors','https://www.openstreetmap.org/copyright']]).map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul></div></div></div></section>`;
 const stage=hero.querySelector('[data-k="stage"]');let d=null;
 const start=i=>{if(d)d();stage.innerHTML=`<canvas data-k="gl" aria-label="${esc(T.n)}"></canvas><div class="loading" data-k="load">${tr('Загружаю…')}</div>`;
  hero.querySelectorAll('[data-era]').forEach(b=>{const on=b.dataset.era==i;b.classList.toggle('main',on);b.setAttribute('aria-pressed',on)});
  const en=hero.querySelector('[data-k="eranote"]');if(en&&T.eraNote)en.textContent=T.eraNote[i];
  d=mount(T,stage,hero,i)};
 hero.querySelectorAll('[data-era]').forEach(b=>b.onclick=()=>start(+b.dataset.era));
 start(0);return()=>d&&d();
}
window.Castles={page,has:id=>!!B[id]};
})();
