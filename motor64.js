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
  const grid=[null,caracas,tepui,square,liveMap][n];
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
 // Mallas cerradas por secciones. Las texturas frontales provienen del arte del juego.
 const skins=new Map(),effects=new Map();
 function tint(base,mode){
  if(!mode)return base;
  const key=base.id*3+mode;
  if(!effects.has(key)){
   const inst=base.clone();inst.emissive.setHex(mode===2?0x207fbc:0x963521);effects.set(key,inst)
  }
  return effects.get(key)
 }
 const down=new T.Vector3(0,1,0),delta=new T.Vector3();
 function skinFor(n,id){
  const key=n*10+id;
  if(skins.has(key))return skins.get(key);
  const elf=n===3,dead=n===1&&!id,lady=n===2&&!id,live=n===4;
  const skin=[null,['#749448','#e9a27e'],['#e7a078','#bf744e','#efad77','#914c36'],['#65e6ca','#65e6ca','#65e6ca'],['#ecac75','#c98060','#b66b50','#f2bd91','#bd745b']][n][id];
  const shirt=[null,['#ca1429','#868aa5'],['#fff6dc','#1176ef','#1176ef','#1176ef'],['#392459','#173953','#3f2045'],['#fbefdc','#252341','#c7ac74','#263549','#272039']][n][id];
  const pants=elf?'#302446':n===1?dead?'#403a52':'#25335c':n===2?lady?'#353052':'#224278':id===2?'#70456f':'#374467';
  const source=live?actors[id].poses[12]:elf?elves[id*8]:n===2?danceFrame(id,0,false):dead?zombie:bossSprite;
  const face=n===1?dead?[12,10,19,21]:[9,10,23,24]:n===2?[35,13,26,25]:elf?[17,29,30,21]:[[26,20,27,27],[32,16,28,25],[32,19,28,28],[32,18,28,28],[29,17,28,28]][id];
  const chest=n===1?[12,31,20,21]:n===2?[33,39,30,26]:elf?[14,50,36,17]:[[25,46,27,25],[33,43,26,26],[33,47,26,25],[33,47,26,25],[30,44,27,27]][id];
  // Cada pieza tiene su propio contorno, laterales y espalda, con UV independientes.
  function shell(rect,color,rows,back){
   const [u,v,w,h]=rect;
   const tex=layer(64,64,()=>{
    box(0,0,64,64,color);
    g.drawImage(source,u,v,w,h,0,0,40,64);
    box(52,0,12,64,back||color);
   });
   let map=new T.CanvasTexture(tex);
   map.colorSpace=T.SRGBColorSpace;map.magFilter=map.minFilter=T.NearestFilter;map.generateMipmaps=false;
   const material=new T.MeshLambertMaterial({map,flatShading:true});
   const ring=[[-.91,.53],[-.62,.88],[0,1],[.62,.88],[.91,.53],[1,0],[.85,-.64],[.48,-.94],[0,-1],[-.48,-.94],[-.85,-.64],[-1,0]];
   const pos=[],uv=[];
   function put(j,k,f){
    const [y,a,b,d=0]=rows[j],[x,z]=ring[k%12];
    pos.push(a*x,y,b*z+d);
    uv.push((f<4?20+x*21.2:f>=6&&f<=9?58:46)/64, .01+.98*(y-rows[0][0])/(rows.at(-1)[0]-rows[0][0]))
   }
   for(let j=0;j<rows.length-1;j++)for(let k=0;k<12;k++){
    put(j,k,k);put(j,k+1,k);put(j+1,k,k);
    put(j+1,k,k);put(j,k+1,k);put(j+1,k+1,k)
   }
   for(let j of [0,rows.length-1])for(let k=1;k<11;k++){
    put(j,0,5);put(j,j?k:k+1,5);put(j,j?k+1:k,5)
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
   return new T.Mesh(geo,material)
  }
  const hair=elf||live&&id===3?skin:dead?'#344238':lady?'#42232b':live&&id===1?'#092d88':'#211928';
  const skull=shell(face,skin,[[-.17,.093,.116,.032],[-.112,.15,.149,.016],[.011,.181,.172],[.113,.169,.166,-.01],[.166,.113,.119,-.01]],hair);
  const chestMesh=shell(chest,shirt,[[0,.159,.129],[.085,.17,.136],[.289,.201,.142],[.339,.182,.121],[.369,.11,.085]]);
  const result={skin,shirt,pants,hair,skull,chestMesh};
  skins.set(key,result);return result
 }

 function figure(e,n=level){
  const live=n===4,elf=n===3,id=live?e.actor.id:elf?e.id%3:n===2?e.kind:+!!e.boss;
  const dead=n===1&&!id,capriles=n===1&&id,lady=n===2&&!id,art=live&&id===4;
  const {skin,shirt,pants,hair,skull,chestMesh}=skinFor(n,id);
  const root=new T.Group(),rig=group(root),torso=group(rig),head=group(torso,0,.492,.01);
  const scale=elf?.85:e.boss?1.13:live?1.12:.98;
  rig.scale.setScalar(scale);
  const shadow=part(root,shadowMat,0,.009,0,.64,.009,.43,tube);
  add(torso,chestMesh.clone());add(head,skull.clone());
  part(torso,skin,0,.372,0,.151,.121,.145,tube);
  part(torso,pants,0,.025,0,.346,.117,.273,cap);
  const accent=elf?['#b49aff','#58fff7','#ff77bb'][id]:dead?'#f92832':'#244fc2';
  if(elf){
   part(torso,'#151328',0,.091,0,.357,.062,.285,tube);
   part(torso,lemon,0,.091,.149,.096,.076,.029);
  }
  for(const side of [-1,1]){
   const ear=part(head,skin,.174*side,-.002,-.005,elf?.116:.062,elf?.262:.095,.079,elf?cone:ball);
   if(elf){ear.rotation.z=-side*1.12;ear.position.x=side*.236}
   if(lady)part(head,'#ffe294',.188*side,-.061,.033,.032,.068,.031,ball);
   if(live&&id===3)part(head,'#33344c',side*.19,0,0,.084,.177,.158,tube)
  }
  if(elf){
   const felt='#100f1d';
   part(head,felt,0,.137,0,.72,.052,.622,tube);
   part(head,'#28233a',0,.115,0,.69,.013,.596,tube);
   part(head,felt,0,.27,0,.459,.253,.432,tube);
   part(head,shirt,0,.199,0,.47,.085,.442,tube);
   part(head,accent,0,.203,0,.474,.017,.446,tube);
   part(head,black,0,.248,.219,.188,.171,.024);
   for(let side of [-1,1]){
    part(head,accent,side*.064,.245,.236,.023,.115,.012);
    part(head,accent,side*.032,.271,.236,.024,.091,.012).rotation.z=-side*.77
   }
  }else if(capriles){
   part(head,'#164fd6',0,.18,-.014,.41,.222,.417,ball);
   part(head,'#df2936',0,.166,-.087,.411,.155,.306,ball);
   part(head,'#122965',0,.132,.154,.379,.026,.271,tube).rotation.x=-.083;
   for(let j=-1;j<=1;j++)part(head,white,.054*j,.21-.017*Math.abs(j),.188,.026,.026,.02,ball)
  }else if(dead||n===2&&!lady){
   const hat=group(head,-.025,.135,0);hat.rotation.z=.158;
   part(hat,'#21182a',.017,-.024,0,.392,.056,.387,tube);
   part(hat,dead?'#c81225':'#185be5',0,.031,0,.49,.154,.446,ball);
   part(hat,dead?'#f63a29':'#4989ff',-.046,.072,.035,.309,.066,.313,ball);
   part(hat,lemon,.061,.021,.207,.055,.056,.018);
  }else if(lady){
   part(head,hair,0,-.071,-.103,.421,.572,.211,cap);
   part(head,hair,0,.135,0,.399,.177,.4,ball);
   for(let s of [-1,1]){
    part(head,hair,.171*s,-.081,.033,.089,.463,.207,cap).rotation.z=.112*s;
    part(head,'#643930',s*.084,.121,.136,.209,.066,.101,ball).rotation.z=-s*.54
   }
  }else if(id===3){
   part(head,skin,0,.124,0,.326,.127,.329,ball);
   part(head,black,0,.189,0,.295,.034,.049);
   for(let s of [-1,1])part(head,black,s*.154,.113,0,.04,.178,.047).rotation.z=s*.49
  }else{
   part(head,hair,0,.083,-.06,.38,.245,.314,ball);
   if(id===1){
    for(let j=-2;j<=2;j++)for(let z of [-1,1])
     part(head,j%2?'#1754d6':'#09369d',j*.069,.173-.014*j*j,z*.083,.171,.162,.216,ball);
    for(let s of [-1,1])part(head,black,s*.17,.005,.079,.027,.027,.22);
   }else if(art){
    part(head,black,0,.128,0,.391,.122,.395,ball);
    part(head,'#e62d68',0,.145,0,.406,.049,.403,tube).rotation.z=.12;
    part(head,'#b31d50',.14,.165,-.128,.134,.086,.109,ball);
    for(let s of [-1,1])part(head,black,s*.174,-.005,.028,.041,.257,.139,cap)
   }else for(let j=-2;j<=2;j++){
    let lock=part(head,j===1?'#3a3044':hair,j*.065,.155+.01*j,.017,.147,.19,.34,ball);
    lock.rotation.z=-.49;lock.rotation.x=.13*j
   }
  }
  if(!elf&&!dead){
   if(!capriles)part(head,skin,0,-.035,.172,.048,.058,.062,ball);
   if(!lady&&!(live&&id===3)){
    part(head,hair,0,.011,-.131,.348,.211,.122,ball);
    for(const s of [-1,1])part(head,hair,s*.151,.071,-.028,.067,.114,.181,ball);
   }
  }
  // Eslabones entre articulaciones. El pie y la mano conservan su propio eje.
  function bone(f,r,shape=cap){
   const link=part(rig,f,0,0,0,r,1,r,shape);
   return (a,b)=>{
    delta.subVectors(b,a);
    link.scale.y=delta.length()+.022;
    link.position.copy(a).lerp(b,.5);
    link.quaternion.setFromUnitVectors(down,delta.normalize())
   }
  }
  const limbs=[-1,1].map(s=>{
   const shoe=group(rig),hand=group(rig);
   part(shoe,black,0,0,.031,.145,.091,.225);
   part(shoe,elf?'#63537b':dead?'#231927':lady||live&&id===2?'#edbb49':white,0,-.034,.036,.152,.032,.234);
   part(hand,skin,0,0,0,.129,.144,.125,ball);
   part(hand,skin,-s*.051,.004,.038,.05,.082,.051,ball);
   if(dead)for(let k=-1;k<=1;k++)part(hand,'#9eae61',k*.034,-.065,0,.023,.072-.017*Math.abs(k),.047);
   return {s,hand,shoe,thigh:bone(pants,.145),shin:bone(pants,.121),sleeve:bone(shirt,.145),fore:bone(lady?white:skin,.104,tube),
    hip:new T.Vector3(),knee:new T.Vector3(),ankle:new T.Vector3(),shoulder:new T.Vector3(),elbow:new T.Vector3(),wrist:new T.Vector3()}
  });
  const mist=[];
  if(lady)for(let k=0;k<13;k++)mist.push(part(root,'!#c3ffff',0,0,0,.088,.08,.09,ball));
  let bar,meter;
  if(live){
   bar=group(root);part(bar,black,0,0,0,.76,.056,.012);
   meter=part(bar,'!#53ffff',0,0,.011,.72,.025,.012)
  }
  let effect=0;
  const surfaces=[];
  rig.traverse(m=>{if(m.isMesh&&m.material.emissive)surfaces.push([m,m.material])});
  const phase=(e.phase??id)*.84;
  let px,pz,yaw,prev,travel=phase,motion=0;
  root.tick=o=>{
   const x=o.x,z=o.y,dt=Math.min(.1,Math.max(0,clock-(prev??clock)));
   const dx=x-(px??x),dz=z-(pz??z),dist=Math.hypot(dx,dz);
   const toward=Math.atan2(p.x-x,p.y-z),walking=dist>.0001&&dist<.5;
   const target=walking&&(!live||Math.hypot(p.x-x,p.y-z)>1.55)?Math.atan2(dx,dz):elf&&yaw!==undefined?yaw:toward;
   const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
   if(yaw===undefined||dist>.5)yaw=target;
   yaw+=T.MathUtils.clamp(wrap(target-yaw),-dt*4.3,dt*4.3);
   if(walking)travel+=dist*8.8;
   px=x;pz=z;prev=clock;
   const frozen=o.ice>0;
   const next=frozen&&o.ice>.24?2:o.stun>0||o.blink>0?1:0;
   if(next!==effect){for(const [m,base] of surfaces)m.material=tint(base,next);effect=next}
   motion+=((walking?1:0)-motion)*Math.min(1,dt*12);
   const beat=clock*(live?5.5:4.32)+phase,q=Math.sin(beat),u=Math.cos(beat);
   const gait=frozen?0:art?motion*.27:motion;
   const stride=Math.sin(travel)*gait,lift=Math.cos(travel)*gait;
   const dance=n===2||live&&id===0,duck=art?(1+q)*.5:0,hop=live&&id===1?.19*Math.max(0,q):0;
   const side=art?.054*u:dance?.05*q:live&&id===2?.043*stride:.015*stride;
   const hip=.408-.144*duck+.021*Math.abs(lift)+hop+.004*u;
   root.position.set(x,0,z);rig.rotation.y=yaw;
   shadow.scale.x=.64-hop*.9;
   torso.position.set(side,hip,-.082*duck);
   torso.rotation.set((dead?.128:elf?.18:art?.105+.31*duck:0)-(o.stun>0||o.blink>0?.225:0),
    dance?.47*u:art?.34*u:.27*stride+(capriles?-.22:dead?.22:.094)*u, dance?.112*q:live&&id===2?.094*stride:-.049*stride);
   head.rotation.set(-torso.rotation.x*.61+.032*u,T.MathUtils.clamp(wrap(toward-yaw),-.69,.69)*.74-torso.rotation.y*.65,art?-.1:-.045*q);
   if(frozen)torso.rotation.z=.23;
   torso.updateMatrix();
   for(const L of limbs){
    const {s,ankle,knee,elbow,wrist,shoulder}=L;
    const step=s*stride,kick=Math.max(0,(dance?q:lift)*s);
    const spread=art?.225:dance?.15:live&&id===2?.051:.102;
    L.hip.set(.083*s,.016,0).applyMatrix4(torso.matrix);
    ankle.set(s*spread,.056+hop+kick*(dance?.098:art?.018:.066),step*(art?.043:.148));
    knee.copy(L.hip).lerp(ankle,.53);
    const bend=Math.sqrt(Math.max(.001,.043-L.hip.distanceToSquared(ankle)*.25));
    knee.z+=bend*(art?.74:1);
    knee.x+=s*(art?.049+duck*.045:dance?.023:0);
    L.thigh(L.hip,knee);L.shin(knee,ankle);L.shoe.position.copy(ankle);L.shoe.rotation.y=s*(art?.44:.14);
    shoulder.set(s*.185,.293,0).applyMatrix4(torso.matrix);
    elbow.set(.244*s,.115,-step*.104);wrist.set(.226*s,-.051,.065-step*.177);
    if(dead){elbow.set(.24*s,.13,.041-step*.08);wrist.set(.238*s,-.018,.134-step*.114)}
    if(capriles){elbow.set(.245*s,.126,.05);wrist.set(.204*s,.226+.039*step,.228)}
    if(elf){elbow.set(.284*s,.119,-.07*step);wrist.set(.348*s,.077,.157-.085*step)}
    if(dance||live&&[1,3].includes(id)){
     const wave=live&&id===3?s*u:Math.cos(beat+s*.91);
     elbow.set(.333*s,.224+.118*wave,.018);
     wrist.set(s*(.399+.053*q),.401+.109*wave,.114+.046*s*u)
    }
    elbow.applyMatrix4(torso.matrix);wrist.applyMatrix4(torso.matrix);
    if(art){wrist.copy(knee);wrist.y+=.034;wrist.z+=.04;elbow.copy(shoulder).lerp(wrist,.49);elbow.x+=.064*s;elbow.z-=.055}
    L.sleeve(shoulder,elbow);L.fore(elbow,wrist);L.hand.position.copy(wrist);
    L.hand.quaternion.setFromUnitVectors(down,delta.subVectors(elbow,wrist).normalize())
   }
   if(live){
    bar.rotation.y=toward;bar.position.y=scale*(hip+.79);
    meter.scale.x=.72*o.h/o.max;meter.position.x=(meter.scale.x-.72)/2;
    root.nameY=bar.position.y+.04
   }
   mist.forEach((m,j)=>{let a=j*2.4+clock*3;m.position.set(.62*Math.cos(a),(clock*.71+j/11)%1.4,.5*Math.sin(a));m.scale.setScalar(.08+.05*Math.sin(a))})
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
 let llano;
 function setupLlano(){
  return llano??=Llano.scene3D({T,renderer,part,group,pack,texture,ball,tube,cap,cone,cube})
 }
 let loadedLevel;
 function draw(W){
  if(loadedLevel!==level){
   const previous=cache.get(loadedLevel);
   if(previous){
    for(const model of previous.models.values())previous.scene.remove(model);
    previous.models.clear()
   }
   loadedLevel=level
  }
  if(renderer.getContext().isContextLost())return false;
  if(level===5){setupLlano()(W);return true}
  if(!cache.has(level))cache.set(level,world(level));
  let {scene,water,models}=cache.get(level);
  let objects=level===3?bots.concat(coins,prizes):enemies;
  for(let [e,m] of models)if(!objects.includes(e)){scene.remove(m);models.delete(e)}
  for(let e of objects){
   if(!models.has(e)){let m=e.coin?token(e):figure(e);scene.add(m);models.set(e,m)}
   models.get(e).tick(e)
  }
  water.forEach((m,i)=>m.position.y=2.34+.3*Math.sin(i+clock*8));
  let width=Math.round(240*W/270);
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
   v.set(o.x,models.get(o).nameY,o.y).project(cam);
   if(v.z>0&&v.z<1&&Math.abs(v.x)<1)label(namesLive[o.id],W*(1+v.x)/2,135*(1-v.y)-2,9,cream,'center')
  }
  return true
 }

 // Construir los escenarios y las poses en ratos libres, antes del primer uso.
 const ready=new Set(),jobs=new Map(),progress=[0,0,0,0,0];
 draw.progress=n=>progress[n];
 function* prepare(n){
  if(n===5){setupLlano();ready.add(n);return}
  if(!cache.has(n))cache.set(n,world(n));
  progress[n]=.1;yield;
  const count=[0,2,4,3,5][n],preview=[];
  for(let id=0;id<count;id++){
   const model=figure({id,kind:id,boss:n===1?id===1:n===2&&id===0,phase:0,actor:actors[id]},n);
   model.position.set(7.5+(id-(count-1)/2)*.94,0,8.5);
   preview.push(model);progress[n]=.1+.75*(id+1)/count;yield
  }
  const scene=cache.get(n).scene,camera=cam.clone();
  camera.position.set(7.5,.62,12.5);camera.rotation.set(0,0,0);
  scene.add(...preview);
  try{
   renderer.clear();renderer.render(scene,camera);renderer.clearDepth();renderer.render(hand,handCam)
  }finally{scene.remove(...preview)}
  progress[n]=1;
  ready.add(n)
 }
 draw.warm=(n,ms)=>{
  if(ready.has(n))return true;
  if(n===2&&!emblem.complete)return false;
  if(!jobs.has(n))jobs.set(n,prepare(n));
  const start=performance.now();
  do{
   if(jobs.get(n).next().done){jobs.delete(n);return true}
  }while(performance.now()-start<ms);
  return false
 };
 return draw
}
