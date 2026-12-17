// Renderizador 3D de la edición web. Ejes X/Z del mundo = X/Y del mapa.
function motor64(T){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:false,powerPreference:'high-performance'});
 const cam=new T.PerspectiveCamera(56,16/9,.025,90),handCam=cam.clone(),hand=new T.Scene();
 renderer.autoClear=false;
 const cube=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(.5),tube=new T.CylinderGeometry(.5,.5,1,10),cap=new T.CylinderGeometry(.5,.37,1,8),cone=new T.ConeGeometry(.5,1,6);
 const mats=new Map(),cache=new Map(),v=new T.Vector3();
 function mat(f){
  if(typeof f==='object')return f;
  if(!mats.has(f))mats.set(f,f.startsWith('!')?new T.MeshBasicMaterial({color:f.slice(1)}):new T.MeshStandardMaterial({color:f,flatShading:true,roughness:.88}));
  return mats.get(f)
 }
 function texture(src,u=1,w=1,lit=true){
  let map=new T.CanvasTexture(src);
  map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(u,w);
  map.magFilter=T.NearestFilter;map.minFilter=T.LinearMipmapNearestFilter;
  return lit?new T.MeshLambertMaterial({map}):new T.MeshBasicMaterial({map})
 }
 function add(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
 function group(...a){return add(a[0],new T.Group(),...a.slice(1))}
 function part(parent,f,x,y,z,w,h,d,shape=cube){
  let m=add(parent,new T.Mesh(shape,mat(f)),x,y,z);m.scale.set(w,h,d);return m
 }
 function lights(scene,night=false){
  add(scene,new T.HemisphereLight(night?0xcad9ff:0xfff5e6,0x9982bd,1.65));
  add(scene,new T.DirectionalLight(night?0xff99df:0xffdfae,2.2),5,8,4);
  add(scene,new T.DirectionalLight(0x78dfff,1.35),-4,3,-6)
 }
 // Agrupar geometrías idénticas para reducir llamadas de dibujo.
 function pack(parent){
  parent.updateWorldMatrix(true,true);
  let inv=parent.matrixWorld.clone().invert(),batches=new Map();
  parent.traverse(m=>{if(m.isMesh){let k=m.material.uuid+m.geometry.uuid;if(!batches.has(k))batches.set(k,[]);batches.get(k).push(m)}});
  for(let list of batches.values()){
   if(list.length<2)continue;
   let a=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);
   list.forEach((m,i)=>{a.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));m.removeFromParent()});
   parent.add(a)
  }
 }
 function world(n){
  let scene=new T.Scene(),cityMap=n===1||n===4,night=n===4,park=n===3,forest=n===2;
  let land=group(scene),water=[];
  lights(scene,night);scene.fog=new T.Fog([0,0xcf8584,0x8cdad3,0xffc684,0x553a98][n],2.8,night?15:21);
  let seed=641;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  let ground=texture(layer(128,128,()=>{
   box(0,0,128,128,['','#564655','#427044','#ab7d67','#25243d'][n]);
   for(let i=0;i<1800;i++)box(rand()*128,rand()*128,rand()*4+1,rand()*2+1,rand()<.5?'#191a3436':'#ffebbc2b');
   if(park)for(let j=0;j<128;j+=32)for(let i=0;i<128;i+=32){
    box(i,j,32,2,'#654859');box(i,j,2,32,'#654859');box(i+2,j+2,29,1,'#ffca8d');
    if((i+j)%64)poly('#ce9b72',i+16,j+3,i+29,j+16,i+16,j+29,i+3,j+16)
   }
   if(forest)for(let i=0;i<100;i++)box(rand()*128,rand()*128,2,4,'#91a14588');
   if(cityMap){box(0,0,128,1,'#13132c77');box(0,0,1,128,'#13132c77')}
  }),8,8);
  part(land,ground,7.5,-.06,7.5,15,.12,15);
  function tree(x,z,h){
   part(land,'#724338',x,h*.36,z,.14,h*.72,.14,tube);
   for(let i=-1;i<=1;i++)part(land,['#167353','#65a13c','#378744'][i+1],x+i*.38,h-Math.abs(i)*.31,z,1.1,1.2,1.05,ball)
  }
  let tex=(night?signs:forest?rocks:walls).map(src=>texture(src,1,1,!night));
  for(let z=0;z<15;z++)for(let x=0;x<15;x++){
   let k=+grid[z][x],X=x+.5,Z=z+.5,border=!z||!x||x===14||z===14;
   if(!k)continue;
   if(border&&n!==1){
    part(land,forest?'#486434':night?'#43356c':'#985138',X,.15,Z,1,.3,1);
    part(land,forest?'#9bb459':night?'!#5eeeff':'#ffda9c',X,.32,Z,1,.055,1);
    if(!night&&(x+z)%3===0&&!(forest&&z===0&&x<7))tree(X,Z,1.5+rand());
    if(park&&(x+z)%3===1){
     part(land,'#323245',X,.95,Z,.075,1.9,.075,tube);part(land,'!#fff5ad',X,2,Z,.25,.37,.25,cap);part(land,'#23334a',X,2.26,Z,.36,.2,.36,cone)
    }
    continue
   }
   if(forest){
    part(land,tex[k],X,.51,Z,1,1.02,1);part(land,'#90b647',X,1.04,Z,1.06,.11,1.06);
    if(rand()<.55&&!(x<7&&z<9))tree(X,Z,2.35);else part(land,'#719449',X,1.2,Z,.84,.52,.76,ball);
   }else{
    let h=border?1.2:1.38;
    part(land,tex[k],X,h/2,Z,1,h,1);
    part(land,'#281e38',X,h+.03,Z,1.055,.085,1.055);
    part(land,night?'!#f453bb':'#ffbc78',X,h+.074,Z,1.065,.03,1.065);
    part(land,night?'#4b3761':'#998080',X,.038,Z,1.15,.075,1.15);
    if(rand()<.25)part(land,'#382d49',X,h+.22,Z,.38,.32,.38,tube)
   }
  }
  if(cityMap){
   for(let z=1.5;z<14;z++)part(land,night?'!#64dffe':'#ffc643',7.5,.003,z,.048,.005,.54);
   for(let x of [1.4,13.6])for(let z of [2,7,12]){
    part(land,'#27223b',x,1.22,z,.045,2.45,.045);
    part(land,'#27223b',x,2.45,z,.62,.045,.08);
    part(land,'!#fff3a3',x,2.39,z,.51,.08,.12)
   }
  }
  if(forest){
   for(let i=-8;i<=8;i++){
    let h=6+Math.cos(i*.5)*1.1;
    part(land,i%2?'#924e43':'#744552',7.5+i*1.25,h/2-1,-4,1.5,h+2,3,cap);
    part(land,'#629242',7.5+i*1.25,h,-4,1.54,.42,3.06,cap)
   }
   for(let tone of ["!#adf9ff","!#eaffff"])mat(tone).fog=false;
   for(let i=0;i<10;i++)water.push(part(scene,i%2?'!#adf9ff':'!#eaffff',1.55+i*.158,3,-2.15,.177,6.35,.2));
  }else{
   for(let i=0;i<60;i++){
    let a=i*Math.PI/30,h=1+rand()*4,r=12+rand()*4,X=7.5+r*Math.cos(a),Z=7.5+r*Math.sin(a);
    part(land,night?'#201438':'#855270',X,h/2,Z,1.5,h,1.5);
    for(let y=1;y<h;y+=.55)part(land,night?'!#cb71fa':'!#ffb36d',X,y,Z,1.51,.075,1.51)
   }
  }
  pack(land);
  return {scene,water,models:new Map()}
 }
 const black='#19162b',brown='#48282c',white='#fff9e1',blue='#1869e3',scarlet='#f22032',lemon='!#ffda40';
 const shadowMat=new T.MeshBasicMaterial({color:0x130c29,transparent:true,opacity:.46,depthWrite:false});
 function figure(e){
  const n=level,i=e.id,elf=n===3,live=n===4,zombie=n===1&&!e.boss,lady=n===2&&e.boss;
  const skin=elf?'#44d5ab':zombie?'#94bc52':live?['#f4ad78','#bd7854','#b56d43','#ffcd9f','#be774a'][i]:'#efa47d';
  const outfit=elf?['#392459','#173953','#3f2045'][i%3]:live?['#f5f1de',black,'#eed592','#252330','#231b31'][i]:lady?white:n===1?zombie?scarlet:'#737997':blue;
  const accent=elf?['!#b49aff','!#58fff7','!#ff77bb'][i%3]:live?['#a53147',blue,white,black,scarlet][i]:lemon;
  const root=group(new T.Group()),body=group(root),head=group(body,0,.924,0);
  part(root,shadowMat,0,.01,0,.68,.008,.42,tube);
  part(body,outfit,0,.578,0,.455,.434,.29,cap);
  part(body,black,0,.392,0,.38,.055,.255);
  part(body,accent,0,.393,.137,.08,.052,.024);
  if(n===2&&!lady&&emblem.naturalWidth){
   if(!cache.has('logo'))cache.set('logo',texture(layer(64,24,()=>{box(0,0,64,24,'white');g.drawImage(emblem,0,0,64,24)})));
   part(body,cache.get('logo'),0,.63,.15,.32,.12,.012)
  }
  if(lady||n===1&&e.boss)for(let j=0;j<3;j++)part(body,[lemon,blue,scarlet][j],.102,.687-j*.022,.138,.105,.023,.018);
  if(live)part(body,accent,0,.74,.133,.25,.055,.03);
  part(head,skin,0,0,0,.389,.402,.37,ball);
  part(head,skin,0,-.052,.04,.27,.212,.246,cap);
  const limbs=[];
  for(let s of [-1,1]){
   let arm=group(body,s*.232,.736,0),leg=group(body,s*.108,.381,0);
   part(arm,outfit,0,-.081,0,.15,.215,.159,cap);
   part(arm,lady?white:skin,0,-.234,.023,.11,.17,.118,tube);
   part(arm,skin,0,-.32,.055,.147,.146,.16,ball);
   part(leg,lady?'#e9cbbf':'#303051',0,-.164,0,.157,.333,.17,tube);
   part(leg,black,0,-.33,.042,.174,.102,.25);
   part(leg,white,0,-.37,.042,.177,.024,.25);
   limbs.push({arm,leg,s});
   part(head,skin,s*.181,.001,0,.085,.116,.089,ball);
   if(elf)part(head,skin,s*.236,.014,0,.123,.246,.096,cone).rotation.z=-s*1.03;
   part(head,zombie?lemon:white,s*.073,.009,.172,.105,.059,.02);
   part(head,black,s*.067,.008,.186,.042,.057,.012);
   part(head,brown,s*.073,.057,.176,.111,.022,.024).rotation.z=s*(zombie?.34:.09);
   if(lady)part(head,brown,s*.185,-.049,-.021,.092,.48,.211,cap);
   if(live&&i===1)part(head,black,s*.078,.005,.198,.144,.086,.016,cap);
   if(live&&i>=3)part(head,black,s*.201,0,0,.086,.168,.149,tube)
  }
  part(head,zombie?black:'#912e37',0,-.088,.165,.145,zombie?.082:.036,.026);
  part(head,white,0,-.079,.18,.114,.016,.008);
  if(elf){
   part(head,black,0,.172,0,.664,.044,.62,tube);
   part(head,'#121021',0,.285,0,.424,.22,.42,tube);
   part(head,outfit,0,.223,0,.433,.072,.433,tube);
   part(head,accent,0,.209,0,.438,.017,.438,tube);
   part(head,black,0,.272,.219,.163,.153,.024);
   for(let s of [-1,1]){
    part(head,accent,s*.056,.269,.236,.022,.105,.012);
    part(head,accent,s*.026,.294,.236,.022,.081,.012).rotation.z=s*-.72
   }
  }else if(n===1||n===2&&!lady){
   let f=n===1?zombie?scarlet:blue:blue;
   part(head,f,-.03,.16,0,.463,.155,.415,ball).rotation.z=.16;
   part(head,black,0,.111,0,.405,.039,.392,tube);
   part(head,lemon,0,.158,.201,.062,.058,.023);
   if(e.boss){part(head,blue,0,.108,.18,.37,.033,.232);part(head,scarlet,.133,.162,.002,.142,.133,.29,ball)}
  }else if(i!==3){
   for(let k=-2;k<=2;k++)part(head,i===1?'#154ce9':lady?brown:black,k*.067,.157+.023*Math.cos(k),-.019,.2,.15+(i===1?.109:0),.36,ball).rotation.z=.24;
   if(i===4)part(head,scarlet,0,.15,0,.447,.06,.418,tube)
  }
  let mist=[];
  if(lady)for(let j=0;j<12;j++)mist.push(part(root,'!#ccffff',0,0,0,.12,.11,.15,ball));
  if(live){
   part(root,black,0,1.48,0,.78,.062,.012);
   root.meter=part(root,'!#53ffff',0,1.48,.011,.744,.029,.012)
  }
  root.scale.setScalar(elf?.84:e.boss?1.12:1);
  root.tick=o=>{
   const t=clock*(elf?10:n===2?6.7:8)+(o.phase||i||0),q=Math.sin(t),w=Math.cos(t);
   root.position.set(o.x,0,o.y);root.rotation.y=Math.atan2(p.x-o.x,p.y-o.y);
   if(live){root.meter.scale.x=.744*o.h/20;root.meter.position.x=(root.meter.scale.x-.744)/2}
   body.position.y=live&&i===1?.28*Math.abs(q):.035*Math.abs(q);
   body.rotation.z=n===2||live&&i===0?.18*q:live&&i===2?.135*q:.045*q;
   body.rotation.x=elf?.19:live&&i===4?.42+.38*q:zombie?.14:0;
   body.scale.y=live&&i===4?.83+.16*w:1;
   body.rotation.y=live&&i===4?Math.PI+.34*w:n===2?.39*w:0;
   head.rotation.y=-body.rotation.y*.35;
   for(let {arm,leg,s} of limbs){
    leg.rotation.x=s*q*.48;arm.rotation.x=zombie?-1.35+s*q*.19:elf?-.91+s*q*.31:s*q*.62;
    arm.rotation.z=s*(n===2?1.88+.91*w:live&&i===3?2+q:live&&i===0?1.3+s*q:live&&i===2?.68:.2)
   }
   mist.forEach((m,j)=>{let a=j*2.4+clock*3;m.position.set(.64*Math.cos(a),(clock*.71+j/11)%1.4,.52*Math.sin(a));m.scale.setScalar(.082+.052*Math.sin(a))});
   body.rotation.x-=o.stun>0||o.blink>0?.23:0;
   if(o.ice>.24)body.rotation.z=.3
  };
  return root
 }
 function token(o){
  let m=new T.Group(),disk=group(m);
  part(m,shadowMat,0,.012,0,.33,.006,.19,tube);
  part(disk,o.bonus?'!#45ffff':'#ffd236',0,0,0,.312,.066,.312,tube).rotation.x=Math.PI/2;
  part(disk,o.bonus?'#118aff':'#db6700',0,0,0,.252,.07,.252,tube).rotation.x=Math.PI/2;
  part(disk,lemon,0,0,0,.071,.178,.081);
  m.tick=e=>{m.position.set(e.x,0,e.y);disk.rotation.y=clock*3+e.x;disk.position.y=.26+.044*Math.sin(clock*5+e.y)};
  return m
 }
 lights(hand);
 const device=group(hand),barrel=group(device),pulse=group(device),muzzle=part(device,'!#fff0a2',0,0,-.4,.11,.11,.18,ball);
 const steel='#61667b',gunmetal='#272b42';
 part(device,'#a85939',.016,-.146,.09,.122,.125,.32,cap).rotation.x=-1.17;
 part(device,black,0,-.08,.03,.11,.19,.16,cap);
 part(barrel,gunmetal,0,0,-.09,.119,.114,.417);
 part(barrel,steel,0,.037,-.085,.115,.042,.413);
 part(barrel,black,0,.07,-.27,.021,.035,.02);
 part(barrel,'!#ff492d',0,.073,-.255,.013,.022,.01);
 for(let s of [-1,1])part(barrel,black,s*.031,.069,.079,.027,.025,.029);
 for(let j=0;j<6;j++)part(barrel,black,0,.059,.052-j*.017,.084,.004,.006);
 part(barrel,black,0,.018,.12,.084,.045,.01);
 part(barrel,lemon,0,.019,.127,.052,.009,.008);
 part(pulse,gunmetal,0,0,-.081,.18,.18,.448,tube).rotation.x=Math.PI/2;
 let rings=[];
 for(let j=0;j<6;j++)rings.push(part(pulse,steel,0,0,.09-j*.075,.198,.028,.198,tube));
 for(let ring of rings)ring.rotation.x=Math.PI/2;
 part(pulse,black,0,.084,-.046,.1,.07,.19);
 let lamp=part(pulse,lemon,0,.09,.054,.073,.026,.012);
 return function draw(W){
  if(renderer.getContext().isContextLost())return false;
  if(!cache.has(level))cache.set(level,world(level));
  let {scene,water,models}=cache.get(level);
  let objects=level===3?bots.concat(coins,prizes):enemies;
  for(let [e,m] of models)if(!objects.includes(e)){scene.remove(m);models.delete(e)}
  for(let e of objects){
   if(!models.has(e)){let m=e.coin?token(e):figure(e);scene.add(m);models.set(e,m)}
   models.get(e).tick(e)
  }
  water.forEach((m,i)=>m.position.y=2.34+.3*Math.sin(i+clock*8));
  let width=Math.round(320*W/480);
  if(renderer.domElement.width!==width){renderer.setSize(width,240,false);cam.aspect=W/270;cam.updateProjectionMatrix()}
  let bg=[null,city,jungle,plaza,night][level],size=bg.width,shift=(p.a+Math.PI/2)*size/(2*Math.PI)*(size===480?3:2);
  for(let x=W/2-(level===2?319:240)-shift%size-size*2;x<W;x+=size)c.drawImage(bg,Math.floor(x),level===1?-42:0);
  cam.position.set(p.x,.62+.012*Math.sin(bob),p.y);
  cam.rotation.y=-p.a-Math.PI/2;
  renderer.clear();renderer.render(scene,cam);renderer.clearDepth();
  const firing=level===3?Math.max(0,burst)*.45:Math.max(0,flash);
  barrel.visible=level===1;pulse.visible=!barrel.visible;
  lamp.material=mat(level===3?['!#ffce29','!#46eeff','!#f85eff'][gun]:level===2?'!#44ffff':'!#ff39b6');
  rings.forEach((m,i)=>m.material=i%2?lamp.material:mat(steel));
  muzzle.material=barrel.visible?mat('!#fff3af'):lamp.material;muzzle.visible=firing>.01;
  muzzle.scale.setScalar(.07+firing*1.4);
   device.scale.setScalar(level===1?1:.84);
  let drop=reload>0&&level!==3?Math.sin(reload*2.99):0;
  device.position.set(.165+.009*Math.cos(bob),-.189+.008*Math.sin(bob)-drop*.18,-.565+firing*.6);
  device.rotation.set(.087+firing*1.2-drop*.45,.19,-.065-drop*.78);
  handCam.aspect=cam.aspect;handCam.updateProjectionMatrix();renderer.render(hand,handCam);
  c.imageSmoothingEnabled=false;c.drawImage(renderer.domElement,0,0,W,270);
  if(level===4)for(let o of enemies){
   if(!clear(o.x-p.x,o.y-p.y))continue;
   v.set(o.x,1.51,o.y).project(cam);
   if(v.z>0&&v.z<1&&Math.abs(v.x)<1)label(namesLive[o.id],W*(1+v.x)/2,135*(1-v.y)-2,9,cream,'center')
  }
  return true
 }
}
