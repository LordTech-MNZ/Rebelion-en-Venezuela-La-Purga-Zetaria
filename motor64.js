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
 // Las siluetas originales se convierten una vez en mallas de relieve por fotograma.
 const volumes=new Map();
 const pixelMaterial=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
 const litPixel=pixelMaterial.clone(),coldPixel=pixelMaterial.clone();
 litPixel.emissive.setHex(0x983d28);
 coldPixel.emissive.setHex(0x207fbc);
 const linear=Array.from({length:256},(_,i)=>new T.Color(i/255,0,0).convertSRGBToLinear().r);
 // Reutilizar el espacio temporal entre poses. Cada cara contiene cuatro vértices.
 const coords=new Int8Array(16384*12),colors=new Uint8Array(coords.length),normals=new Int8Array(coords.length);
 const triangles=new Uint16Array(16384*6);
 for(let i=0,j=0;i<triangles.length;i+=6,j+=4){
  triangles[i]=triangles[i+3]=j;triangles[i+1]=j+1;
  triangles[i+2]=triangles[i+4]=j+2;triangles[i+5]=j+3
 }
 const depths=new Int16Array(112*112);
 function sculpt(src,height,center,kind){
  const w=src.width,h=src.height,step=height/h;
  const rgba=src.getContext('2d').getImageData(0,0,w,h).data;
  const depth=depths.subarray(0,w*h);depth.fill(0);let cursor=0,highest=0;
  // La distancia al borde da grosor a cada volumen, sin rellenar los huecos.
  for(let j=0;j<w*h;j++)if(rgba[4*j+3]>=128)depth[j]=Math.min(j%w?depth[j-1]:0,j>=w?depth[j-w]:0)+1;
  for(let j=w*h-1;j>=0;j--)if(depth[j])depth[j]=Math.min(depth[j],1+(j%w===w-1?0:depth[j+1]),1+(j+w>=depth.length?0:depth[j+w]));
  for(let j=0;j<w*h;j++)if(depth[j]){
   let y=Math.floor(j/w),r=h*.124;
   if(kind===3&&y<27)r=h*.19;
   if(kind===1&&y>52)r=5;
   const d=Math.min(r,depth[j]);
   depth[j]=2*Math.max(1,Math.round(Math.sqrt(d*(2*r-d))/2));
  }
  function face(j,x,y,z,dx,dy,dz,ux,uy,uz,shade){
   x-=center;y=h-y;
   const R=Math.round(linear[rgba[4*j]]*shade*255),G=Math.round(linear[rgba[4*j+1]]*shade*255),B=Math.round(linear[rgba[4*j+2]]*shade*255);
   // Caras ortogonales: las normales se conocen al emitir cada cara.
   const nx=Math.sign(dy*uz-dz*uy)*127,ny=Math.sign(dz*ux-dx*uz)*127,nz=Math.sign(dx*uy-dy*ux)*127;
   let b=cursor;
   coords[b]=x;coords[b+1]=y;coords[b+2]=z;
   coords[b+3]=x+dx;coords[b+4]=y+dy;coords[b+5]=z+dz;
   coords[b+6]=x+dx+ux;coords[b+7]=y+dy+uy;coords[b+8]=z+dz+uz;
   coords[b+9]=x+ux;coords[b+10]=y+uy;coords[b+11]=z+uz;
   for(let k=0;k<4;k++,b+=3){
    colors[b]=R;colors[b+1]=G;colors[b+2]=B;
    normals[b]=nx;normals[b+1]=ny;normals[b+2]=nz
   }
   cursor+=12
  }
  const palette=new Uint32Array(rgba.buffer);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let j=y*w+x,d=depth[j];if(!d)continue;if(!highest)highest=h-y;
   let left=x?depth[j-1]:0,right=x<w-1?depth[j+1]:0,top=y?depth[j-w]:0,bottom=y<h-1?depth[j+w]:0;
   for(let sign of [1,-1]){
    if(left<d)face(j,x,y+1,sign===1?left:-d,0,0,d-left,0,1,0,.68);
    if(right<d)face(j,x+1,y+1,sign===1?d:-right,0,0,right-d,0,1,0,.74);
    if(top<d)face(j,x,y,sign===1?d:-top,1,0,0,0,0,top-d,.93);
    if(bottom<d)face(j,x,y+1,sign===1?bottom:-d,1,0,0,0,0,d-bottom,.56);
   }
   if(x&&left===d&&palette[j-1]===palette[j])continue;
   let run=1;
   while(x+run<w&&depth[j+run]===d&&palette[j+run]===palette[j])run++;
   face(j,x,y+1,d,run,0,0,0,1,0,1);
   face(j,x,y,-d,run,0,0,0,-1,0,.63)
  }
  if(cursor>coords.length)throw Error('Demasiadas caras en la pose');
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(coords.slice(0,cursor),3));
  geo.setAttribute('color',new T.BufferAttribute(colors.slice(0,cursor),3,true));
  geo.setAttribute('normal',new T.BufferAttribute(normals.slice(0,cursor),3,true));
  geo.setIndex(new T.BufferAttribute(triangles.slice(0,cursor/2),1));
  geo.userData={step,top:highest*step};
  geo.boundingSphere=new T.Sphere(new T.Vector3(0,h/2,0),h*.84);
  return geo
 }
 function figure(e,n=level){
  const live=n===4,elf=n===3,star=n===2&&e.boss;
  const id=live?e.actor.id:elf?e.id%3:n===2?e.kind:+!!e.boss;
  const sequence=n===1?8:n===2?24:elf?8:16;
  const size=live?1.34:elf?1.01:e.boss?1.37:1.14;
  const root=new T.Group(),phase=e.phase??(live?id*3:e.id);
  const mesh=add(root,new T.Mesh(cube,pixelMaterial));
  const shadow=part(root,shadowMat,0,.009,0,.65,.009,.39,tube);
  function pose(f){
   const key=(n*10+id)*32+f;
   if(!volumes.has(key)){
    let frame;
    if(live)frame=e.actor.poses[f];
    else if(elf)frame=elves[id*8+f];
    else if(n===2)frame=danceFrame(id,f,false);
    else {
     const source=e.boss?bossSprite:zombie;
     frame=layer(44,72,()=>{
      const stride=Math.sin(f*Math.PI/4);
      g.drawImage(source,0,0,44,54,0,0,44,54);
      for(let side of [-1,1]){
       const lift=Math.round(4*Math.max(0,stride*side)),x=side<0?0:22;
       g.drawImage(source,x,54,22,18,x,54,22,18-lift)
      }
     })
    }
    volumes.set(key,sculpt(frame,size,elf?32:frame.width/2,n))
   }
   return volumes.get(key)
  }
  root.pose=pose;
  let meter,bar,smoke=[];
  if(live){
   bar=group(root);part(bar,black,0,0,0,.76,.056,.012);
   meter=part(bar,'!#53ffff',0,0,.011,.72,.025,.012)
  }
  if(star)for(let i=0;i<13;i++)smoke.push(part(root,'!#c3ffff',0,0,0,.08,.08,.09,ball));
  let lastFrame=-1;
  root.tick=o=>{
   const t=clock*(live?14:n===2?16.5:10)+phase;
   if(!(o.ice>0)||lastFrame<0)lastFrame=Math.floor(t)%sequence;
   mesh.geometry=pose(lastFrame);mesh.scale.setScalar(mesh.geometry.userData.step);
   mesh.material=o.ice>.24?coldPixel:o.stun>0||o.blink>0?litPixel:pixelMaterial;
   root.position.set(o.x,0,o.y);
   const dx=p.x-o.x,dz=p.y-o.y;
   root.rotation.y=Math.atan2(dx,dz);
   const angle=Math.sin(t*Math.PI*2/sequence);
   mesh.rotation.y=(elf?.27:live&&id===4?.16:.11)*angle;
   mesh.rotation.z=n===1?.036*angle:0;
   mesh.position.y=n===1?.026*Math.abs(angle):0;
   mesh.position.z=o.stun>0?-.04:0;
   if(live){
    bar.position.y=mesh.geometry.userData.top+.063;
    meter.scale.x=.72*o.h/o.max;meter.position.x=(meter.scale.x-.72)/2;
    root.nameY=bar.position.y+.04;
    if(id===1)shadow.scale.x=.65-.2*Math.max(0,angle)
   }
   smoke.forEach((m,j)=>{let a=j*2.4+clock*3;m.position.set(.59*Math.cos(a),(clock*.71+j/11)%1.4,.42*Math.sin(a));m.scale.setScalar(.08+.05*Math.sin(a))})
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
  if(!cache.has(n))cache.set(n,world(n));
  progress[n]=.1;yield;
  const count=[0,2,4,3,5][n],frames=[0,8,24,8,16][n];
  const actors3D=Array.from({length:count},(_,id)=>figure({
   id,kind:id,boss:n===1?id===1:n===2&&id===0,phase:0,actor:actors[id]
  },n));
  const scene=cache.get(n).scene;
  // Calentar los programas de sombreado y texturas en un fotograma fuera de pantalla.
  const camera=cam.clone();
  camera.position.set(7.5,.62,12.5);camera.rotation.set(0,0,0);
  const preview=new T.Mesh(actors3D[0].pose(0),pixelMaterial);
  preview.scale.setScalar(preview.geometry.userData.step);
  preview.position.set(7.5,0,8.5);
  scene.add(preview);
  try{
   renderer.clear();renderer.render(scene,camera);renderer.clearDepth();renderer.render(hand,handCam)
  }finally{scene.remove(preview)}
  progress[n]=.2;yield;
  let done=0;
  for(let f=0;f<frames;f++)for(let model of actors3D){
   model.pose(f);progress[n]=.2+.8*(++done)/(frames*count);yield
  }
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
