// Barinas · nivel de prueba. La distancia aumenta hacia el eje -Z.
const Llano=(()=>{
 const finish=192,intro=4.8,period=1.32,clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 const crews=[-2.5,1.7,-.8,2.5,-2,0,2.2,-1.7,2.6,0,-2.7,1.4,-1].map((x,i)=>({x,d:14+i*14,burra:i%3===1,offset:i*.36,beat:-1}));
 const skyColor=['#151335','#39225d','#a64267','#ff994b','#ffe59a'];
 let run,sky,voice,gain,route,voiceReady=false;
 function reset(){
  run={d:0,x:0,g:-6,gx:0,watch:false,slow:0,stun:0,jump:0,rings:[],fatigue:0,time:0,frozen:0,steps:0};
  for(const pair of crews){pair.beat=-1;pair.hit=false}
  if(!voice){
   voice=new Audio('voces/patria.mp3');voice.loop=true;voice.preload='auto';
   if(location.protocol!=='file:')try{
    gain=ac.createGain();gain.gain.value=0;
    route=ac.createMediaElementSource(voice);route.connect(gain).connect(ac.destination)
   }catch{gain=null}
  }
  voice.currentTime=0;voiceReady=false;
  enemies=[];wave=1;rest=0;ammo=reload=0
 }
 function audio(){
  if(!voice)return;
  const playing=level===5&&state==='play'&&enabled&&!muted;
  if(!playing){voice.pause();voiceReady=false;return}
  const strength=clamp((16-(run.d-run.g))/13,0,1)*clamp((clock-.95)/1.1,0,1);
  const value=volume*.01*strength;
  if(gain)gain.gain.setTargetAtTime(value,ac.currentTime,.07);
  else{voice.volume=value;voice.muted=value<.01}
  if(!voiceReady){
   voiceReady=true;
   voice.play().catch(()=>{voiceReady=false})
  }
 }
 function stop(){if(voice){voice.pause();voiceReady=false}}
 function update(dt){
  const r=run,look=!!(keys[' ']||keys.s||keys.arrowdown||fire||shotId!==null||tapShot);
  const jump=tapReload||keys.w||keys.arrowup||keys.r;
  tapShot=tapReload=false;
  if(clock<intro){r.watch=true;audio();return}
  r.watch=look;
  r.time+=dt;
  r.slow=Math.max(0,r.slow-dt);r.stun=Math.max(0,r.stun-dt);
  r.fatigue=look?Math.min(1,r.fatigue+dt*.45):Math.max(0,r.fatigue-dt*.8);
  if(jump&&!r.jump&&!r.latch){r.jump=.68;beep(355,.13,'triangle',.055)}
  r.latch=!!jump;r.jump=Math.max(0,r.jump-dt);
  r.alt=r.jump?Math.sin(Math.PI*r.jump/.68):0;
  const lateral=clamp(axisX+Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft)),-1,1);
  r.x=clamp(r.x+lateral*dt*(look?-1:1)*6.45,-4.25,4.25);
  const pace=(look?4.9*(1-r.fatigue):7.45)*(r.slow?.34:1);
  r.d+=pace*dt;r.steps+=pace*dt;
  if(!look){r.g+=dt*(9.35+.45*r.d/finish);r.gx+=clamp(r.x-r.gx,-dt*7,dt*7)}
  else r.frozen+=dt;
  if(r.d-r.g<=.94){mode('lose');return}
  if(r.d>=finish){r.d=finish;mode('win');return}
  function impact(x){
   if(r.stun>0)return;
   r.stun=.62;r.slow=.82;r.x=clamp(r.x+(r.x<x?-1:1)*.72,-4.25,4.25);
   beep(122,.27,'sawtooth',.09)
  }
  for(const b of crews){
   const dist=Math.hypot(r.x-b.x,r.d-b.d),s=Math.floor((clock+b.offset)/period);
   if(dist<1.28&&!b.hit){impact(b.x);b.hit=true}
   if(s!==b.beat){
    b.beat=s;
    if(dist<24){
     r.rings.push({x:b.x,d:b.d,radius:0,spent:false});
     if(dist<12)beep(168,.11,'triangle',.13*(1-dist/12))
    }
   }
  }
  r.rings=r.rings.filter(o=>{
   o.radius+=dt*5.35;
   const d=Math.hypot(r.x-o.x,r.d-o.d);
   if(!o.spent&&Math.abs(d-o.radius)<.34&&r.alt<.29){o.spent=true;impact(o.x)}
   return o.radius<3.85
  });
  audio()
 }
 function night(){
  if(sky)return sky;
  sky=layer(960,270,()=>{
   let seed=59;const random=()=>((seed=seed*16807%2147483647)/2147483647);
   let bg=g.createLinearGradient(0,0,0,150);skyColor.forEach((x,i)=>bg.addColorStop(i/4,x));box(0,0,960,270,bg);
   for(let i=0;i<175;i++)box(960*random(),100*random(),1,1,'#ffeacaaa');
   for(let x of [143,615]){
    for(let r of [58,43,33,25]){g.beginPath();g.arc(x,81,r,0,Math.PI*2);g.fillStyle=r===25?'#fff2bb':'#ffbf611b';g.fill()}
   }
   for(let j=0;j<115;j++)box(random()*960,53+random()*75,10+random()*92,1+random()*3,'#ea728459');
   for(let x=0;x<960;x++)box(x,128+Math.sin(x*.037)*3+random()*3,1,145,'#562954')
  });return sky
 }
 function icon(){
  g.drawImage(night(),79,4,144,128,0,0,144,128);
  for(let x of [14,122]){box(x,65,4,65,ink);for(let s of [-1,1])poly(ink,x,66,x+s*25,58,x+s*19,65,x+s*23,78)}
  poly('#251537',17,128,35,87,56,78,51,42,86,40,90,72,110,88,129,128);
  poly('#799ca3',52,45,89,43,88,66,78,80,61,79,53,64);
  poly('#cf2348',41,49,53,33,82,28,97,43,93,49);
  box(72,35,7,7,gold);box(54,55,12,3,cream);box(76,55,11,3,cream);box(64,68,15,4,ink);
  label('BARINAS',72,115,20,gold,'center')
 }
 function hud(W){
  const r=run,X=W/2,back=r.watch,dist=r.d-r.g;
  if(r.stun>0)box(0,0,W,270,'rgba(255,78,11,'+r.stun*.49+')');
  box(9+safeL,9,91,25,ink);label('BARINAS  /  05',54+safeL,20,9,gold,'center');label('NEOMAR LANDER',54+safeL,30,8,cream,'center');
  box(X-74,9,148,25,ink);
  label(clock<intro?'LA INVOCACIÓN':back?'CHÁVEZ · DETENIDO':'CHÁVEZ · '+dist.toFixed(1)+' m',X,21,10,back?cyan:dist<5?pink:cream,'center');
  box(X-66,25,132,4,'#38243a');box(X-66,25,132*clamp(dist/15,0,1),4,back?cyan:dist<5?red:gold);
  if(clock<intro){
   box(X-101,183,202,29,'#100b1ce8');
   label('SANTEROS Y PALEROS CHAVISTAS',X,195,10,gold,'center');
   label('Invocan al espíritu de Chávez',X,207,9,cream,'center')
  }else if(back||r.slow>0||r.time<6||dist<5){
   let tip=back?(r.fatigue>.86?'SUELTA PARA CORRER':'LO TIENES A LA VISTA'):r.slow>0?'¡ZAPATEO!  PASO LENTO':dist<5?'¡MIRA ATRÁS!':'ESQUIVA LAS PAREJAS';
   box(X-75,42,150,16,'#110d20dd');label(tip,X,53,10,back?cyan:gold,'center')
  }
  box(0,245,W,25,ink);box(0,245,W*r.d/finish,3,cyan);
  label(Math.floor(r.d)+' / '+finish+' m',safeL+10,263,10,cream);
  label(touch?'PALANCA · ESQUIVAR    ↑ SALTAR    OJO · MIRAR ATRÁS':'A/D · ESQUIVAR    W · SALTAR    MANTÉN ESPACIO · MIRAR ATRÁS',X+38,263,9,gold,'center')
 }
 function end(s){
  c.drawImage(night(),(cv.width-960)/2,0);box(19,38,348,121,'#100b1cf2');
  label(s==='win'?'¡ESCAPASTE!':s==='lose'?'TE ALCANZÓ':'PAUSA',32,88,29,gold);
  label('BARINAS   /   '+Math.floor(run.d)+' DE '+finish+' m',34,117,13,cream);
  label('Espíritu detenido  '+run.frozen.toFixed(1)+' s',34,138,11,cyan)
 }
 function scene3D({T,renderer,part,group,pack,texture,ball,tube,cap,cone,cube}){
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,16/9,.04,130),land=group(scene),ritual=group(scene);
  scene.fog=new T.FogExp2(0xac5861,.025);
  scene.add(new T.HemisphereLight(0xffd8bf,0xbb88d7,1.85));
  const sun=new T.DirectionalLight(0xffce91,2.15);sun.position.set(4,6,3);scene.add(sun);
  const glow=new T.PointLight(0xff432c,18,10);glow.position.set(0,1.2,6);scene.add(glow);
  const dark='#22172c',palm='#423344',skin='#af6542',ivory='#ffebc4',ruby='#d51c36',flame='!#ff9f42';
  let seed=512;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  const road=texture(layer(128,128,()=>{
   box(0,0,128,128,'#a26149');
   for(let x of [25,88])box(x,0,15,128,'#80453f');
   for(let j=0;j<750;j++)box(rnd()*128,rnd()*128,1+rnd()*3,1+rnd()*6,rnd()<.5?'#532a383b':'#ffcb8244');
   box(0,0,3,128,'#e89859');box(125,0,3,128,'#e89859')
  }),1,24);
  part(land,road,0,-.047,-91,10,.09,240);
  part(land,'#806139',0,-.16,-91,145,.22,275);
  for(let s of [-1,1]){
   for(let j=0;j<52;j++){
    let x=s*5.32,z=19-j*4.5;
    part(land,'#643238',x,.5,z,.138,1.22,.14);
    for(let y of [.4,.83])part(land,'#422331',x,y,z,.07,.075,4.55);
    if(j%4===0)part(land,flame,x,1.15,z,.16,.11,.16);
    for(let k=0;k<3;k++)part(land,'#cf9845',x+s*rnd()*3,.19,z+rnd()*4,.58,.4+rnd()*.4,.56,cone);
    if(j%3===1){
     let px=x+s*(3+17*rnd()),h=3+rnd()*5;
     part(land,'#493140',px,h/2,z,.32,h,.3,tube);
     for(let i=0;i<7;i++){
      const a=i*.898;let l=part(land,palm,px+Math.cos(a),h-.19,z+Math.sin(a),2.6,.32,.86,ball);
      l.rotation.order='YXZ';l.rotation.y=-a;l.rotation.z=-.28
     }
    }
    if(j%8===2){
     let a=14*s;
     part(land,'#7c4440',a,1.15,z,6,2.3,3.6);
     part(land,dark,a,2.82,z,9,1.55,6,cone);
     for(let q of [-1,1])part(land,flame,a-s*3.02,1.27,z+q,.09,.63,.67)
    }
   }
   part(land,ivory,s*4.6,2.4,-finish,.23,4.8,.23)
  }
  const gate=texture(layer(128,24,()=>{box(0,0,128,24,ink);label('FIN DEL LLANO',64,17,14,gold,'center')}),1,1,false);
  part(land,gate,0,4.37,-finish,9.6,1.6,.24);
  pack(land);
  const ringGeo=new T.RingGeometry(.935,1,48),rim=new T.MeshBasicMaterial({color:0xffcc46,side:T.DoubleSide});
  function ring(parent,x,z,r,m){
   let a=part(parent,m,x,.035,z,r,r,1,ringGeo);a.rotation.x=-Math.PI/2;return a
  }
  const sigil=new T.MeshBasicMaterial({color:0xff3433,side:T.DoubleSide});
  ring(ritual,0,6,2.3,sigil);
  for(let j=0;j<5;j++){
   let a=j*Math.PI*.4,b=a+Math.PI*.8,x=2.18*Math.sin(a),z=2.18*Math.cos(a),X=2.18*Math.sin(b),Z=2.18*Math.cos(b);
   part(ritual,sigil,(x+X)/2,.043,6+(z+Z)/2,.105,.022,Math.hypot(x-X,z-Z)).rotation.y=Math.atan2(x-X,z-Z)
  }
  for(let j=0;j<20;j++){
   const x=Math.sin(j*.31416)*2.55,z=6+Math.cos(j*.31416)*2.55;
   part(ritual,ivory,x,.17,z,.12,.34,.12,tube);
   part(ritual,flame,x,.44,z,.13,.25,.13,cone)
  }
  function person(parent,type,tone){
   const root=group(parent),woman=type==='dress',priest=type==='rite',ch=type==='ghost';
   const suit=ch?'#527769':priest?ruby:woman?tone:ivory,face=ch?'#c98e66':skin;
   const body=group(root,0,.79,0);
   part(body,suit,0,.36,0,.62,.76,.43,cap);
   part(body,priest?ivory:dark,0,.062,0,.55,.099,.46,tube);
   const head=group(body,0,1,0);
   part(head,face,0,0,0,.555,.616,.55,ball);
   part(head,face,0,-.08,.058,.421,.322,.382,cap);
   part(head,dark,0,.143,-.055,.55,.336,.472,ball);
   for(let s of [-1,1]){
    part(head,ch?'!#fff7a2':dark,s*.097,.003,.25,.087,.045,.026);
    part(head,dark,s*.099,.067,.247,.145,.032,.029).rotation.z=s*.15;
    part(head,face,s*.245,-.024,0,.085,.119,.073,ball);
    part(body,ch?'#344b44':tone,s*.111,.717,.174,.211,.121,.1).rotation.z=s*.49
   }
   part(head,face,0,-.064,.252,.091,.111,.096,ball);
   part(head,dark,0,-.14,.236,.17,.035,.018);
   if(ch){
    part(head,'#9b222e',-.04,.247,0,.694,.227,.626,ball).rotation.z=.13;
    part(head,'!#ffcf48',.093,.236,.287,.085,.076,.028);
    for(let i=0;i<3;i++)part(body,['#eec735','#2352b0',ruby][i],.139,.514-i*.032,.207,.131,.034,.039);
    for(let j=0;j<4;j++)part(body,'#223d3e',0,.53-.125*j,.029,.028,.218)
   }else if(priest){
    part(head,ivory,0,.213,0,.608,.212,.594,tube);
    for(let i=0;i<=8;i++)part(body,i%2?ivory:dark,(i-4)*.044,.387+.017*(i-4)**2,.214,.064,.064,.064,ball)
   }else if(woman){
    part(head,dark,0,-.046,-.203,.51,.771,.284,ball);part(head, ruby,.214,.17,.08,.211,.231,.21,ball);
    part(body,suit,0,-.152,0,1.04,.73,1.04,cone);part(body,ivory,0,-.475,0,1.044,.075,1.044,tube)
   }else{
    part(head,'#bd863d',0,.225,0,.977,.077,.969,tube);
    part(head,'#dfaa54',0,.336,0,.567,.227,.534,tube);
    part(head,dark,0,.271,0,.583,.068,.548,tube)
   }
   const limbs=[];
   for(let s of [-1,1]){
    const arm=group(body,s*.325,.618,0),leg=group(root,s*.151,.81,0);
    part(arm,suit,0,-.211,0,.194,.455,.195,cap);
    part(arm,face,0,-.49,.081,.143,.283,.14,tube).rotation.x=-.5;
    part(arm,face,0,-.618,.16,.167,.183,.163,ball);
    part(leg,ch?'#344749':woman?face:ivory,0,-.36,0,.213,.733,.213,tube);
    part(leg,dark,0,-.738,.075,.231,.139,.378);
    limbs.push({s,leg,arm})
   }
   root.tick=(t,kick)=>{
    body.rotation.z=.055*Math.sin(t);body.position.y=.79+kick*.083;
    for(let {s,arm,leg} of limbs){
     leg.rotation.x=s*kick*.61;
     arm.rotation.z=s*(priest?2.52+.22*Math.sin(t):ch?s===1?2.59:.37:woman?1.16:.73);
     arm.rotation.x=priest?-.34:ch?-.47:-.86+.28*s*Math.cos(t)
    }
   };
   return root
  }
  const circle=[];
  for(let j=0;j<7;j++){
   let a=-2.03+j*.677,o=person(ritual,'rite',ivory);
   o.position.set(3.34*Math.sin(a),0,6+3.34*Math.cos(a));o.rotation.y=a+Math.PI;circle.push(o)
  }
  const ghost=person(scene,'ghost',ruby);
  ghost.traverse(m=>{if(!m.isMesh)return;
   const f=m.material.clone();f.transparent=true;f.opacity=.81;
   if(f.emissive)f.emissive.setHex(0x154644);m.material=f
  });
  const wisps=[];
  for(let j=0;j<18;j++)wisps.push(part(ghost,'!#8efae6',0,0,0,.042,.155,.042,ball));
  const green=new T.PointLight(0x62ffb8,6,5);ghost.add(green);
  function donkey(parent){
   const o=group(parent),coat='#897579',nose='#cab198';
   part(o,coat,0,.835,0,.59,.63,1.317,ball);
   part(o,coat,0,1.183,.531,.39,.742,.368,cap).rotation.x=.386;
   part(o,coat,0,1.546,.74,.453,.422,.693,ball);
   part(o,nose,0,1.461,1.002,.398,.291,.314,ball);
   part(o,ruby,0,1.518,.897,.439,.057,.134);
   part(o,dark,0,1.21,.363,.119,.622,.158).rotation.x=.386;
   part(o,dark,0,.635,-.633,.074,.695,.075,tube).rotation.x=.285;
   const legs=[];
   for(let s of [-1,1]){
    part(o,coat,s*.147,1.848,.616,.141,.546,.138,ball).rotation.z=-s*.26;
    part(o,dark,s*.193,1.59,.827,.057,.077,.06,ball);
    for(let l of [-1,1]){
     const leg=group(o,s*.191,.752,l*.386);
     part(leg,coat,0,-.338,0,.121,.68,.121,tube);part(leg,dark,0,-.685,.019,.15,.135,.179);
     legs.push([leg,l*s])
    }
   }
   o.tick=(t,k)=>{for(let [leg,s] of legs)leg.rotation.x=s*.52*k;o.rotation.z=.061*Math.cos(t)};
   return o
  }
  const pairs=crews.map((b,i)=>{
   const pivot=group(scene,b.x,0,-b.d),tint=['#ed304d','#48cacc','#ffbd2e'][i%3];
   const left=person(pivot,'man',ruby),right=b.burra?donkey(pivot):person(pivot,'dress',tint);
   left.position.x=-.696;right.position.x=.696;left.rotation.y=1.25;right.rotation.y=b.burra?-.52:-1.25;
   return {pivot,left,right,b}
  });
  const pulses=Array.from({length:10},()=>ring(scene,0,0,1,rim));
  return W=>{
   const r=run,back=r.watch,begin=clock<intro;
   let w=Math.round(W*240/270);
   if(renderer.domElement.width!==w)renderer.setSize(w,240,false);
   cam.aspect=W/270;cam.updateProjectionMatrix();
   cam.position.set(r.x,1.61+(r.alt||0)*.73+.032*Math.sin(r.steps*2.4),-r.d);
   const spin=begin?clamp((clock-intro+.55)/.55,0,1):0;
   cam.rotation.order='YXZ';
   cam.rotation.y=back?Math.PI*(1-spin)+Math.atan2(r.gx-r.x,r.d-r.g)*(1-spin):0;
   cam.rotation.x=begin?-.145:-.097;
   cam.rotation.z=r.stun*.081*Math.cos(clock*28);
   ritual.visible=r.d<36;
   circle.forEach((o,i)=>o.tick(clock*3+i,0));
   const appear=clamp((clock-.9)/1.95,0,1),t=begin?clock:r.time-r.frozen+intro;
   ghost.position.set(r.gx,.24+.13*Math.sin(t*3)-2.55*(1-appear),-r.g);
   ghost.rotation.y=Math.PI;ghost.scale.setScalar(1.16);ghost.tick(t,.11);
   green.intensity=appear*6;glow.intensity=14+Math.sin(clock*14)*4;
   wisps.forEach((o,i)=>{let a=i*2.3+t*1.5;o.position.set(.59*Math.sin(a),(i*.123+t*.65)%2,.48*Math.cos(a))});
   for(let {pivot,left,right,b} of pairs){
    const d=b.d-r.d;
    if(!(pivot.visible=back?d<3&&d>-44:d>-3&&d<44))continue;
    const u=(clock+b.offset)/period*2*Math.PI;
    pivot.rotation.y=.8*Math.sin(u*.39)+.14;
    left.tick(u,Math.sin(u));right.tick(u,-Math.sin(u))
   }
   pulses.forEach((o,i)=>{let a=r.rings[i];o.visible=!!a;if(a){o.position.set(a.x,.047,-a.d);o.scale.set(a.radius,a.radius,1)}});
   renderer.clear();renderer.render(scene,cam);c.imageSmoothingEnabled=false;c.drawImage(renderer.domElement,0,0,W,270)
  }
 }
 function flat(W){
  const r=run,C=W/2,dir=r.watch?-1:1;
  box(0,126,W,144,'#806139');
  poly('#a26149',C-4,126,C+4,126,C+(5-dir*r.x)*92,270,C-(5+dir*r.x)*92,270);
  function actor(x,d,kind,step){
   const z=(d-r.d)*dir;if(z<.45||z>48)return;
   const k=208/z; c.save();c.translate(C+(x-r.x)*dir*k,126+(1.61+(r.alt||0)*.75)*k);
   c.scale(k/40,k/40);const ghost=kind===3;
   if(ghost)c.translate(0,40*(1-clamp((clock-.9)/2,0,1))-5);
   const f=['#fff1bf','#ce293e','#e1b038','#5fb599','#887979'][kind];
   box(-6,-17,4,17+step,ink);box(2,-17,4,17-step,ink);
   if(kind===4){box(-14,-24,28,14,f);box(7,-33,12,13,f);box(9,-40,3,9,f);box(15,-40,3,9,f);box(14,-29,2,2,ink)}
   else{
    box(-7,-29,14,17,f);box(-6,-39,12,11,ghost?'#b7e2ae':'#da8451');
    box(-9,-40,18,4,ghost?red:cream);box(-4,-34,2,2,ink);box(2,-34,2,2,ink);
    box(-11,-32+step,4,12,f);box(7,-32-step,4,12,f);if(kind===2)poly(f,-11,-8,0,-26,11,-8)
   }
   c.restore()
  }
  if(r.watch){
   for(let j=0;j<7;j++)actor((j-3)*1.3,-8,1,Math.sin(j+clock*4)*4);
   actor(r.gx,r.g,3,0)
  }
  for(const o of r.rings){let z=(o.d-r.d)*dir;if(z>.1){let k=208/z;c.beginPath();c.ellipse(C+(o.x-r.x)*dir*k,126+1.61*k,k*o.radius,k*o.radius*.29,0,0,7);c.strokeStyle=gold;c.lineWidth=3;c.stroke()}}
  for(let b of crews.slice().reverse()){let k=Math.sin((clock+b.offset)*2*Math.PI/period)*4;actor(b.x-.72,b.d,0,k);actor(b.x+.72,b.d,b.burra?4:2,-k)}
 }
 function draw(W){
  c.drawImage(night(),Math.floor((W-960)/2),0);
  if(!render64(W))flat(W);
  hud(W)
 }
 return {reset,update,audio,stop,icon,end,scene3D,draw,get run(){return run}}
})();
