/* Тропы Кипра: рельеф-макет. Общий код для всех троп.
   Terrain.field(D)            — сетка высот + бикубическая интерполяция
   Terrain.texture(F,D,TW)     — холст: цвет по высоте + отмывка + горизонтали + тень трека
   Terrain.mount(root,meta,D)  — 3D-макет и профиль в разметке страницы тропы; возвращает destroy() */
(function(){
const cr=(p0,p1,p2,p3,t)=>p1+0.5*t*(p2-p0+t*(2*p0-5*p1+4*p2-p3+t*(3*(p1-p2)+p3-p0)));
const SEA=-18;

function field(D){
 const NX=D.dem[0].length,NZ=D.dem.length,W=D.W,H=D.H;
 let lo=Infinity,hi=-Infinity,sea=false;
 D.dem.forEach(r=>r.forEach(v=>{if(v<0)sea=true;else{if(v<lo)lo=v;if(v>hi)hi=v}}));
 const z0=sea?0:Math.max(0,Math.floor(lo-30)); // внутренние районы опускаем к нулю
 const g=D.dem.map(r=>r.map(v=>v<0?SEA:v-z0));
 const at=(i,j)=>g[Math.max(0,Math.min(NZ-1,j))][Math.max(0,Math.min(NX-1,i))];
 function hgt(x,z){
  const u=(x/W+0.5)*(NX-1),v=(z/H+0.5)*(NZ-1),i=Math.floor(u),j=Math.floor(v),fu=u-i,fv=v-j,r=[];
  for(let k=-1;k<3;k++)r.push(cr(at(i-1,j+k),at(i,j+k),at(i+1,j+k),at(i+2,j+k),fu));
  return cr(r[0],r[1],r[2],r[3],fv);
 }
 const steps=[5,10,20,25,50,100],want=(hi-lo)/30;
 const step=steps.find(s=>s>=want)||100;
 return {NX,NZ,W,H,lo,hi,sea,z0,hgt,top:hi-z0,base:sea?0:lo-z0,step};
}

const LAND=[[0,[214,204,170]],[.15,[200,190,140]],[.41,[168,170,108]],[.63,[140,150,92]],[.81,[190,165,110]],[1,[236,226,206]]];
function tint(F,h){
 if(h<0){const f=Math.max(0,(h+20)/20);return[63+(214-63)*f,120+(204-120)*f,128+(170-128)*f]}
 const f=Math.max(0,Math.min(1,(h-F.base)/(F.top-F.base||1)));
 for(let k=1;k<LAND.length;k++)if(f<=LAND[k][0]){const a=LAND[k-1],b=LAND[k],t=(f-a[0])/(b[0]-a[0]);return a[1].map((v,i)=>v+(b[1][i]-v)*t)}
 return LAND[LAND.length-1][1];
}

function blur(a,w,h,r){const t=new Float32Array(a.length),o=new Float32Array(a.length);
 for(let y=0;y<h;y++){let s=0,n=0;for(let x=-r;x<w;x++){if(x+r<w){s+=a[y*w+x+r];n++}if(x-r-1>=0){s-=a[y*w+x-r-1];n--}if(x>=0)t[y*w+x]=s/n}}
 for(let x=0;x<w;x++){let s=0,n=0;for(let y=-r;y<h;y++){if(y+r<h){s+=t[(y+r)*w+x];n++}if(y-r-1>=0){s-=t[(y-r-1)*w+x];n--}if(y>=0)o[y*w+x]=s/n}}
 return o}
function texture(F,D,TW,trail){
 const W=F.W,H=F.H,TH=Math.round(TW*H/W),c=document.createElement('canvas');c.width=TW;c.height=TH;
 const cx=c.getContext('2d'),img=cx.createImageData(TW,TH),hm=new Float32Array(TW*TH),px=W/TW,step=F.step;
 for(let y=0;y<TH;y++)for(let x=0;x<TW;x++)hm[y*TW+x]=F.hgt((x/(TW-1)-0.5)*W,(y/(TH-1)-0.5)*H);
 // затенение впадин: разница с размытым рельефом
 const bl=blur(hm,TW,TH,Math.max(2,Math.round(90/px))),bl2=blur(bl,TW,TH,Math.max(2,Math.round(90/px)));
 for(let y=0;y<TH;y++)for(let x=0;x<TW;x++){
  const i=y*TW+x,h=hm[i],hx=hm[y*TW+Math.min(TW-1,x+1)]-hm[y*TW+Math.max(0,x-1)],hy=hm[Math.min(TH-1,y+1)*TW+x]-hm[Math.max(0,y-1)*TW+x];
  const nx=-hx/(2*px)*1.6,ny=-hy/(2*px)*1.6,nl=Math.hypot(nx,ny,1),sh=Math.max(0,(nx*-0.55+ny*-0.55+0.62)/nl);
  const col=tint(F,h);let k=(0.55+0.6*sh)*(h>0?1+Math.max(-0.3,Math.min(0.12,(h-bl2[i])/40)):1);
  const ha=h+F.z0,m=((ha%step)+step)%step,w=Math.hypot(hx,hy)/2*0.9*10/step+0.25*step/10;
  if(h>0&&(m<w||step-m<w))k*=Math.round(ha/step)%5==0?0.68:0.84;
  img.data[i*4]=Math.min(255,col[0]*k);img.data[i*4+1]=Math.min(255,col[1]*k);img.data[i*4+2]=Math.min(255,col[2]*k);img.data[i*4+3]=255;
 }
 cx.putImageData(img,0,0);
 if(trail){
  const T=D.trk;cx.lineJoin='round';
  const line=()=>{cx.beginPath();T.forEach((p,k)=>{const X=(p[0]/W+0.5)*TW,Y=(p[1]/H+0.5)*TH;k?cx.lineTo(X,Y):cx.moveTo(X,Y)})};
  if(trail==='bold'){line();cx.strokeStyle='rgba(40,12,6,.5)';cx.lineWidth=Math.max(4,TW/90);cx.stroke();line();cx.strokeStyle='#ff6a4d';cx.lineWidth=Math.max(2.5,TW/170);cx.stroke()}
  else{line();cx.strokeStyle='rgba(60,20,10,.55)';cx.lineWidth=5*TW/1400;cx.stroke()}
 }
 return c;
}

function mount(root,meta,D){
 const $=k=>root.querySelector('[data-k="'+k+'"]');
 const F=field(D),T=D.trk,W=F.W,H=F.H,hgt=F.hgt;
 const len=T[T.length-1][3],minE=Math.min(...T.map(p=>p[2])),maxE=Math.max(...T.map(p=>p[2]));
 const sc=Math.max(W,H)/2655,BASE=-Math.max(70,F.top*0.26);
 const stage=$('stage'),cv=$('gl'),load=$('load'),cleanup=[];let curD=0,geom=null,setHikerFn=null,raf=0;
 const pf=$('pf'),ro2=$('ro');

 /* профиль */
 function draw(){const Wd=pf.clientWidth,Hd=pf.clientHeight;if(!Wd)return;const small=Wd<520,pl=small?34:44,pr=12,pt=12,pb=28;
  const gs=maxE-minE>300?100:20,lo=Math.floor(minE/gs)*gs-gs/2,hi=Math.ceil(maxE/gs)*gs,X=d=>pl+d/len*(Wd-pl-pr),Y=e=>pt+(1-(e-lo)/(hi-lo))*(Hd-pt-pb);
  geom={X,Y,pl,pr,Wd,Hd};
  const path=T.map((p,k)=>(k?'L':'M')+X(p[3]).toFixed(1)+','+Y(p[2]).toFixed(1)).join('');
  let ax='';for(let e=lo+gs/2;e<=hi;e+=small?gs*2:gs)ax+=`<line x1="${pl}" x2="${Wd-pr}" y1="${Y(e)}" y2="${Y(e)}" stroke="var(--line)"/><text x="${pl-6}" y="${Y(e)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${e}</text>`;
  const ks=len>20000?5:len>8000?2:1;
  for(let k=0;k<=len/1000;k+=ks)ax+=`<text x="${X(k*1000)}" y="${Hd-8}" text-anchor="middle" font-size="12" fill="var(--mute)">${k}${k==0?'':' '+tr('км')}</text>`;
  pf.innerHTML=`<defs><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a4d" stop-opacity=".35"/><stop offset="1" stop-color="#ff6a4d" stop-opacity="0"/></linearGradient></defs>${ax}<path d="${path}L${X(len)},${Y(lo)}L${X(0)},${Y(lo)}Z" fill="url(#gf)"/><path d="${path}" fill="none" stroke="#ff6a4d" stroke-width="2.5" stroke-linejoin="round"/><line class="ml" stroke="var(--ink)" stroke-dasharray="3 3"/><circle class="mc" r="6" fill="#fff" stroke="#ff6a4d" stroke-width="3"/>`;
  markProfile(curD);
 }
 function markProfile(d){curD=d;if(!geom)return;const l=pf.querySelector('.ml'),c=pf.querySelector('.mc');if(!l)return;
  const p=T.find(q=>q[3]>=d)||T[T.length-1],x=geom.X(d),y=geom.Y(p[2]);
  l.setAttribute('x1',x);l.setAttribute('x2',x);l.setAttribute('y1',12);l.setAttribute('y2',geom.Hd-28);c.setAttribute('cx',x);c.setAttribute('cy',y);
  ro2.textContent=tr('{0} км · {1} м над морем',(d/1000).toFixed(2).replace('.',LANG=='en'?'.':','),Math.round(p[2]));}
 const roP=new ResizeObserver(draw);roP.observe(pf);cleanup.push(()=>roP.disconnect());
 const pick=e=>{if(!geom)return;const r=pf.getBoundingClientRect(),d=Math.max(0,Math.min(len,(e.clientX-r.left-geom.pl)/(geom.Wd-geom.pl-geom.pr)*len));setHikerFn?setHikerFn(d,true):markProfile(d)};
 pf.addEventListener('pointermove',pick);pf.addEventListener('pointerdown',pick);

 /* 3D */
 let R=null;
 if(!window.THREE){load.textContent=tr('Не удалось загрузить three.js');return destroy}
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){load.textContent=tr('Браузер не поддерживает WebGL');return destroy}
 R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,10*sc,30000*sc);
 S.fog=new THREE.Fog(0x2f6f7c,1,2);
 S.add(new THREE.HemisphereLight(0xdff3ff,0x2a3b3f,0.75));
 const sun=new THREE.DirectionalLight(0xfff1dc,0.95);sun.position.set(-1800*sc,2600*sc,-1200*sc);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-2200*sc,right:2200*sc,top:2200*sc,bottom:-2200*sc,near:100*sc,far:8000*sc});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0006;S.add(sun);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(20000*sc,20000*sc),new THREE.ShadowMaterial({opacity:0.35}));floor.rotation.x=-Math.PI/2;floor.position.y=BASE-1;floor.receiveShadow=true;S.add(floor);

 const tex=new THREE.CanvasTexture(texture(F,D,F.NX>60?2048:1400,true));tex.anisotropy=8;if(THREE.sRGBEncoding)tex.encoding=THREE.sRGBEncoding;
 const G=new THREE.Group();S.add(G);
 const MX=Math.min(300,Math.max(180,Math.round(Math.max(F.NX,F.NZ*W/H)*2.6))),MZ=Math.round(MX*H/W);
 const geo=new THREE.PlaneGeometry(W,H,MX,MZ);geo.rotateX(-Math.PI/2);
 const pos=geo.attributes.position;for(let k=0;k<pos.count;k++)pos.setY(k,hgt(pos.getX(k),pos.getZ(k)));
 geo.computeVertexNormals();
 const land=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex}));land.castShadow=land.receiveShadow=true;G.add(land);
 function wall(pts){
  const v=[],cl=[],wv=[],idx=[];
  pts.forEach(([x,z],k)=>{const h=hgt(x,z);v.push(x,h,z,x,BASE,z);
   const top=new THREE.Color(h<0?0x8a7a5a:0xb79a6c),bot=new THREE.Color(0x4a3a2c);cl.push(top.r,top.g,top.b,bot.r,bot.g,bot.b);
   wv.push(x,0,z,x,Math.min(0,h),z);
   if(k){const a=(k-1)*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}});
  const g1=new THREE.BufferGeometry();g1.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g1.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g1.setIndex(idx);g1.computeVertexNormals();
  const m1=new THREE.Mesh(g1,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));m1.castShadow=true;G.add(m1);
  if(F.sea){const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(wv,3));g2.setIndex(idx.slice());
   G.add(new THREE.Mesh(g2,new THREE.MeshPhongMaterial({color:0x1d7f95,transparent:true,opacity:0.78,side:THREE.DoubleSide,shininess:60})))}
 }
 const edge=(a,b,n)=>Array.from({length:n+1},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);
 const c00=[-W/2,-H/2],c10=[W/2,-H/2],c11=[W/2,H/2],c01=[-W/2,H/2];
 [[c00,c10,MX],[c10,c11,MZ],[c11,c01,MX],[c01,c00,MZ]].forEach(e=>wall(edge(...e)));
 const bottom=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshLambertMaterial({color:0x3a2e24}));bottom.rotation.x=Math.PI/2;bottom.position.y=BASE;G.add(bottom);
 if(F.sea){const sea=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshPhongMaterial({color:0x2b98ad,transparent:true,opacity:0.72,shininess:90,specular:0x9fe6f0}));sea.rotation.x=-Math.PI/2;sea.position.y=0.6;sea.receiveShadow=true;G.add(sea)}

 /* спутник (Mapbox), если задан токен и известны координаты блока */
 const satB=$('sat'),attr=$('attr'),tok=window.MAPBOX_TOKEN;let satTex=null,satOn=false;
 const setMap=v=>{satOn=v;land.material.map=v&&satTex?satTex:tex;land.material.needsUpdate=true;satB.textContent=tr(v?'Вид: спутник':'Вид: рельеф');satB.setAttribute('aria-pressed',v);attr.hidden=!v;try{localStorage.setItem('cyw-sat',v?'1':'0')}catch(e){}};
 if(tok&&D.lat0!=null){
  const my=Math.PI/180*6371000,mx=my*Math.cos(D.lat0*Math.PI/180),lo1=D.lon0-W/2/mx,lo2=D.lon0+W/2/mx,la1=D.lat0-H/2/my,la2=D.lat0+H/2/my;
  const sw=W>=H?1280:Math.round(1280*W/H),sh=W>=H?Math.round(1280*H/W):1280;
  const url=`https://api.mapbox.com/styles/v1/mapbox/satellite-v9/static/[${lo1.toFixed(6)},${la1.toFixed(6)},${lo2.toFixed(6)},${la2.toFixed(6)}]/${sw}x${sh}@2x?access_token=${encodeURIComponent(tok)}&attribution=false&logo=false`;
  const L=new THREE.TextureLoader();L.setCrossOrigin('anonymous');
  satB.hidden=false;satB.textContent=tr('Спутник: загрузка…');
  L.load(url,t=>{t.anisotropy=8;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;satTex=t;let pref='1';try{pref=localStorage.getItem('cyw-sat')??'1'}catch(e){}setMap(pref=='1')},undefined,()=>{satB.hidden=true});
  satB.onclick=()=>satTex&&setMap(!satOn);
  cleanup.push(()=>{if(satTex)satTex.dispose()});
 }
 const exI=$('ex'),ex0=+(D.ex||(F.top>500?1:1.6));exI.value=ex0;$('exv').textContent=ex0.toFixed(1);
 let ex=ex0,RG=new THREE.Group();S.add(RG);
 const hiker=new THREE.Mesh(new THREE.SphereGeometry(22*sc,24,16),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x552010}));hiker.castShadow=true;S.add(hiker);
 const ring=new THREE.Mesh(new THREE.RingGeometry(30*sc,40*sc,40),new THREE.MeshBasicMaterial({color:0xff6a4d,side:THREE.DoubleSide,transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;S.add(ring);
 const colors={'Памятник':0xffd166,'Видовая точка':0xffffff,'Растения':0x7bc96f,'Вода':0x5ec4e6,'Фото':0x9fd3ff};
 const loop=meta.loop!==false;
 function buildRoute(){
  S.remove(RG);RG.traverse(o=>{if(o.geometry)o.geometry.dispose()});RG=new THREE.Group();S.add(RG);G.scale.y=ex;
  const pts=T.map(p=>new THREE.Vector3(p[0],(hgt(p[0],p[1])+4*sc)*ex,p[1]));
  const curve=new THREE.CatmullRomCurve3(pts,loop);
  const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.min(2400,T.length*3),8*sc,8,loop),new THREE.MeshLambertMaterial({color:0xff6a4d,emissive:0x3a0d05}));tube.castShadow=true;RG.add(tube);
  (D.wp||[]).forEach(w=>{const y=hgt(w.x,w.z)*ex;const st=new THREE.Mesh(new THREE.CylinderGeometry(2.5*sc,2.5*sc,55*sc,6),new THREE.MeshLambertMaterial({color:0x222222}));st.position.set(w.x,y+27*sc,w.z);RG.add(st);
   const b=new THREE.Mesh(new THREE.SphereGeometry((w.t=='Памятник'?17:12)*sc,16,12),new THREE.MeshLambertMaterial({color:colors[w.t]||0xffffff}));b.position.set(w.x,y+60*sc,w.z);b.castShadow=true;RG.add(b)});
  setHiker(cur);
 }
 let cur=0;
 function ptAt(d){let k=0;while(k<T.length-2&&T[k+1][3]<d)k++;const a=T[k],b=T[k+1],f=Math.max(0,Math.min(1,(d-a[3])/(b[3]-a[3]||1)));return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}
 function setHiker(d){cur=d;const p=ptAt(d),y=(hgt(p[0],p[1])+4*sc)*ex;hiker.position.set(p[0],y+22*sc,p[1]);ring.position.set(p[0],y+3*sc,p[1]);markProfile(d)}

 const c=D.cam||{},home={th:c.th??-0.62,ph:c.ph??0.93,r:c.r??4700*sc},st={...home},tgt=new THREE.Vector3(c.tx||0,c.ty??F.top*ex*0.25,c.tz||0);
 const rMin=1200*sc,rMax=11000*sc;
 let spin=true,drag=null,pinch=null;
 const place=()=>{cam.position.set(tgt.x+st.r*Math.sin(st.ph)*Math.sin(st.th),tgt.y+st.r*Math.cos(st.ph),tgt.z+st.r*Math.sin(st.ph)*Math.cos(st.th));cam.lookAt(tgt)};
 const ptrs=new Map();
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);drag=[e.clientX,e.clientY];if(ptrs.size==2){const a=[...ptrs.values()];pinch=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}setSpin(false)});
 cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptrs.size==2&&pinch){const a=[...ptrs.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);st.r=Math.max(rMin,Math.min(rMax,st.r*pinch/d));pinch=d;return}
  if(drag){st.th-=(e.clientX-drag[0])*0.006;st.ph=Math.max(0.2,Math.min(1.45,st.ph-(e.clientY-drag[1])*0.005));drag=[e.clientX,e.clientY]}});
 const up=e=>{ptrs.delete(e.pointerId);pinch=null;drag=ptrs.size?[...ptrs.values()][0]:null};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();st.r=Math.max(rMin,Math.min(rMax,st.r*Math.exp(e.deltaY*0.001)))},{passive:false});
 const spinB=$('spin');
 function setSpin(v){spin=v;spinB.textContent=tr('Вращение: ')+tr(v?'вкл':'выкл');spinB.setAttribute('aria-pressed',v)}
 spinB.onclick=()=>setSpin(!spin);
 $('reset').onclick=()=>Object.assign(st,home);
 exI.oninput=()=>{ex=+exI.value;$('exv').textContent=ex.toFixed(1);buildRoute()};

 const mk=(t,cl)=>{const d=document.createElement('div');d.className='lbl '+cl;d.textContent=t;stage.appendChild(d);return d};
 const labels=[[mk(tr('Старт и финиш'),'pin'),()=>[T[0][0],(hgt(T[0][0],T[0][1])+4*sc)*ex+70*sc,T[0][1]]],
  [mk(tr('С ↑'),'sea'),()=>[-W/2+120*sc,hgt(-W/2+120*sc,-H/2+120*sc)*ex+40*sc,-H/2+120*sc]]];
 if(!loop)labels.push([mk(tr('Финиш'),'pin'),()=>{const p=T[T.length-1];return[p[0],(hgt(p[0],p[1])+4*sc)*ex+70*sc,p[1]]}]);
 (D.labels||[]).forEach(l=>labels.push([mk(tr(l.t),l.c||'sea'),()=>[l.x,l.c=='sea'?2:(hgt(l.x,l.z)*ex+40*sc),l.z]]));
 const v3=new THREE.Vector3();

 let playing=false,t0=0;const playB=$('play'),dur=10000+len*1.2;
 const setPlay=v=>{playing=v;playB.textContent=tr(v?'❚❚ Пауза':'▶ Пройти маршрут')};
 playB.onclick=()=>{if(!playing){if(cur>=len-1)cur=0;t0=performance.now()-cur/len*dur;setSpin(false)}setPlay(!playing)};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)setSpin(false);
 setHikerFn=(d,stop)=>{if(stop)setPlay(false);setHiker(d)};

 function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(w<600&&st.r===home.r){st.r=home.r=home.r*1.75}}
 const roS=new ResizeObserver(size);roS.observe(stage);size();cleanup.push(()=>roS.disconnect());
 buildRoute();load.remove();
 let last=performance.now();
 function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(50,now-last);last=now;
  if(spin)st.th+=dt*0.00006;
  if(playing){const d=(now-t0)/dur*len;if(d>=len){setPlay(false);setHiker(len)}else setHiker(d)}
  ring.scale.setScalar(1+0.15*Math.sin(now/300));
  S.fog.near=st.r*0.9;S.fog.far=st.r*3.2;place();R.render(S,cam);
  const w=stage.clientWidth,h=stage.clientHeight;
  labels.forEach(([el,f])=>{v3.set(...f()).project(cam);el.style.left=((v3.x+1)/2*w)+'px';el.style.top=((1-v3.y)/2*h)+'px';el.style.opacity=v3.z<1?1:0});
 }
 raf=requestAnimationFrame(frame);
 cleanup.push(()=>{cancelAnimationFrame(raf);S.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});tex.dispose();R.dispose();try{R.forceContextLoss()}catch(e){}});

 function destroy(){cleanup.forEach(f=>f());cleanup.length=0}
 return destroy;
}

window.Terrain={field,texture,mount};
})();
