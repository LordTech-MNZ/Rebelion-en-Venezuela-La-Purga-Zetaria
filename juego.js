
const extraSky=document.querySelector('.hero').cloneNode(false);
extraSky.className='skyExtra';extraSky.alt='';
document.querySelector('.hero').after(extraSky);

const $=s=>document.querySelector(s),main=$('main'),cv=$('canvas'),c=cv.getContext('2d'),btn=$('#start'),foot=$('footer'),touch=matchMedia('(pointer:coarse)').matches||navigator.userAgentData?.mobile===true||/Android|iPhone|iPod|iPad/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&navigator.platform==='MacIntel');
if(touch){main.classList.add('mobile');foot.textContent='PALANCA PARA MOVERTE  ·  DESLIZA PARA GIRAR  ·  ◎ DISPARA';if(!document.fullscreenEnabled)$('#full').hidden=true}
const ink='#100b1c',cream='#fff2bc',gold='#ffce39',red='#ff3826';
let g=c,seed=45;function rnd(){return(seed=seed*16807%2147483647)/2147483647}
function box(x,y,w,h,f){g.fillStyle=f;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function label(t,x,y,n,f=cream,a='left'){g.font='900 '+n+'px monospace';g.fillStyle=f;g.textAlign=a;g.fillText(t,x,y)}
function poly(f,...p){g.fillStyle=f;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
function layer(w,h,fn){let l=document.createElement('canvas');l.width=w;l.height=h;let old=g;g=l.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;fn();g=old;return l}
c.imageSmoothingEnabled=false;
function flag(x,y){[gold,'#2650bd','#ea2839'].forEach((f,i)=>box(x,y+i*4,20,4,f));for(let i=0;i<8;i++)box(x+3+i*2,y+6-1.6*Math.sin(i*.45),1,1,'white')}
const city=layer(480,270,()=>{
let sky=g.createLinearGradient(0,0,0,174);['#412157','#b73c59','#ff6637','#ffb547','#ffe271'].forEach((f,i)=>sky.addColorStop(i/4,f));box(0,0,480,270,sky);
for(let y=-34;y<=34;y++){let w=Math.sqrt(1156-y*y);if(y<10||y%6>1)box(282-w,94+y,w*2,1,'#fff6a0')}
for(let i=0;i<74;i++){let x=rnd()*480,y=rnd()*106;for(let j=0;j<7;j++)box(x+rnd()*38,y+j,6+rnd()*46,1,y<60?'#67265666':'#ff865277')}
for(let j=0;j<3;j++){let k=0;for(let i=0;i<480;i++){k=k*.9+rnd()*4-2;let y=118+j*19+17*Math.sin(i*.022+j)+6*Math.cos(i*.079)+k;box(i,y,1,180,['#bc4551','#833353','#482348'][j])}}
for(let j=0;j<4;j++)for(let x=0;x<480;){let w=5+~~(rnd()*15),y=153+j*15-rnd()*27-30*Math.cos(x*.012);box(x,y,w,120,['#843552','#572144','#371831','#201329'][j]);box(x,y,w,2,'#ee6843');box(x+w-4,y,4,90,'#30133388');for(let a=2;a<w-2;a+=4)for(let b=4;b<45;b+=5)if(rnd()<.6)box(x+a,y+b,2,2,rnd()<.3?'#ffbd52':'#160e29');x+=w+1}
for(let [x,y] of [[217,96],[242,89]]){box(x,y,19,94,'#281831');box(x+2,y-3,15,3,'#42203a');box(x+10,y-9,1,8,ink);for(let i=2;i<90;i+=3){box(x,y+i,18,1,'#974053');box(x+14,y+i,5,1,'#ff9751');box(x+rnd()*10,y+i,3,1,'#ffb14a')}box(x+12,y,2,90,'#180f28')}
for(let j=0;j<3;j++)for(let x=0;x<480;x++)box(x,1+j*3+.14*x-.00037*x*x,1,1,ink)
for(let x of [13,309]){box(x,22,4,195,ink);box(x-11,28,27,3,ink);box(x-8,24,2,5,ink);box(x+8,24,2,5,ink)}
for(let i=0;i<10;i++){let x=196+rnd()*83,y=46+rnd()*38;poly(ink,x-4,y-1,x,y,x+4,y-2,x,y+2)}
let shade=g.createLinearGradient(0,0,0,240);shade.addColorStop(0,'#0b081500');shade.addColorStop(.53,'#0b081500');shade.addColorStop(1,ink);box(0,0,480,270,shade)
});
const monster=layer(158,167,()=>{
const d='#18313a',m='#356054',h='#83a35f',l='#c4ce70',r='#9b1025',b='#500f26',o='#f82b21';
poly(ink,0,167,8,134,29,109,56,96,113,78,154,99,158,167);
poly(r,1,167,13,134,34,111,58,99,117,84,155,103,158,167);
poly(o,6,161,16,132,40,111,55,108,42,130,31,125,17,143,25,138);
poly(b,24,166,48,129,55,132,45,148,71,136,101,105,116,86,141,104,121,101,142,126,113,117,131,156,104,143,111,167);
poly(ink,41,112,56,92,105,68,116,99,91,130,83,119,66,157,61,121);
poly(m,54,101,104,72,96,107,66,135,69,113);
poly(ink,34,32,56,17,111,19,114,47,125,43,119,67,106,76,101,94,84,110,64,118,47,111,44,95,36,81,40,67,31,51);
poly(m,37,34,102,25,107,58,119,49,115,64,102,70,96,92,80,106,61,114,49,108,48,94,40,80,44,65,35,50);
poly(h,37,40,80,33,95,41,78,48,92,51,83,66,96,64,85,75,72,78,67,71,47,82,45,67,36,48);
poly(d,94,35,107,36,107,58,99,55,96,66,83,72,95,69,88,82,97,84,81,101,76,95,66,109,51,104,62,114,86,104,101,86,103,67,114,61,111,56,105,61);
poly(l,37,47,75,43,46,50,55,55,54,60,42,55);
poly(ink,37,54,56,62,54,70,44,73,39,68);
poly(ink,62,60,90,46,91,56,85,66,73,70,64,66);
poly('#ff6426',65,61,85,54,80,63,70,65);poly(cream,67,61,82,56,78,62,71,63);
poly(gold,40,59,52,64,49,69,43,67);box(44,63,5,3,cream);
poly(ink,57,65,61,68,66,78,59,76,52,80);
poly(l,57,62,55,72,48,76,47,72);poly(l,69,71,84,68,76,74);
poly(ink,44,86,55,81,65,82,76,77,85,80,79,86,74,101,61,107,50,102);
poly(r,52,99,61,93,71,95,66,102);
for(let i=0;i<6;i++){let x=48+i*5,y=86-i;box(x,y,4,i===3?2:5,cream);box(x,y+4,3,2,'#ac945c');if(i<5)box(x+4,99-Math.abs(i-2)*2,4,4,'#d1bf80')}
box(75,84,3,12,r);box(78,90,2,15,r);box(47,90,2,12,r);
poly(ink,28,46,19,39,18,26,30,14,63,3,94,4,114,12,122,26,119,42,103,47,89,39,62,43);
poly(r,29,41,22,37,21,26,34,15,69,6,96,8,112,15,119,30,116,39,103,42,91,34,63,38);
poly(o,22,32,23,25,39,15,70,6,93,8,107,14,73,12,52,19,87,15,64,22,40,28,29,37);
poly(b,27,41,43,32,85,26,103,18,93,29,115,34,107,42,88,34);
poly('#ff8142',24,26,36,16,68,7,55,13);
poly(gold,63,17,66,23,73,23,68,27,70,34,63,30,57,34,59,27,54,23,61,23);
for(let i=0;i<150;i++){let x=rnd()*80+33,y=rnd()*110+12;if(g.getImageData(x,y,1,1).data[3])box(x,y,1+rnd()*2,1,'#190b2144')}
poly(ink,104,167,108,142,98,136,91,120,96,109,107,109,115,118,113,93,119,83,131,82,138,90,136,105,145,95,157,99,158,167);
poly(m,111,167,113,139,102,134,95,120,98,113,105,113,118,129,118,94,122,87,130,86,134,91,131,121,146,101,155,104,156,166);
poly(h,99,124,96,119,100,113,104,114,113,130,103,125);poly(h,118,114,119,93,124,86,132,88,126,95,125,110);poly(h,137,116,147,101,155,104,146,108,141,117);
poly(d,110,166,118,139,128,131,121,144,153,122,144,143,158,139,158,167);
box(120,96,9,3,d);box(119,104,8,2,d);box(147,111,6,3,d)
});
const glyph={C:[30,51,48,48,48,51,30],A:[30,51,51,63,51,51,51],R:[62,51,51,62,60,54,51],S:[31,48,48,30,3,3,62],Z:[63,7,14,28,56,48,63],O:[30,51,51,51,51,51,30],M:[51,63,63,45,33,33,33],B:[62,51,51,62,51,51,62],I:[63,30,30,30,30,30,63]};
function logo(t,x,y,w,h,f,s){
for(let [dy,pad,color] of [[5,3,ink],[0,3,ink],[5,0,s],[0,0,f]]){
[...t].forEach((ch,i)=>glyph[ch].forEach((row,j)=>{for(let a=0;a<6;a++)if(row&32>>a){let X=x+(i*7+a)*w,Y=y+j*h+dy;box(X-pad,Y-pad,w+pad*2,h+pad*2,color);if(!dy&&!pad){if(!j)box(X,Y,w,1,'#fff79a');if(j>4)box(X,Y,w,h,'#700c2826');if(rnd()<.48)box(X+rnd()*(w-2),Y+rnd()*(h-2),2,1,s)}}}))}}
const cover=layer(480,270,()=>{g.drawImage(city,0,0);g.drawImage(monster,259,21,221,234);flag(34,24);label('V E N E Z U E L A',61,33,8);logo('CARACAS',34,53,5,6,cream,'#be653b');logo('ZOMBI',34,108,7,8,red,'#84132c');for(let i=0;i<95;i++)box(rnd()*480,148+rnd()*98,1+rnd()*2,1,rnd()<.5?'#f24a20':gold)});
c.drawImage(cover,0,0);
let grid=[
'111111111111111',
'1.............1',
'1..22....33...1',
'1..22....33...1',
'1......1......1',
'1.3....1...22.1',
'1.3...........1',
'1....22..33...1',
'1.............1',
'1.11.......11.1',
'1.11.......11.1',
'1....3...2....1',
'1....3...2....1',
'1.............1',
'111111111111111'];
const walls=['','#b36648','#238487','#cb953c'].map((color,k)=>layer(96,96,()=>{
box(0,0,96,96,color);for(let i=0;i<750;i++)box(rnd()*96,rnd()*96,rnd()*6,2,'#32193322');
box(0,0,96,5,ink);box(0,5,96,3,'#ffbe75');box(0,80,96,16,'#45203988');
for(let x of [10,56]){box(x,12,30,21,ink);box(x+2,14,25,16,'#754056');for(let j=2;j<30;j+=6)box(x+j,13,2,19,ink);box(x-2,32,34,3,'#e6aa78')}
box(16,52,64,44,ink);for(let i=0;i<10;i++)box(18,54+i*4,60,3,'#504057');
box(7,37,82,16,ink);label(['','AREPAS','CARACAS','METRO'][k],48,49,13,gold,'center')
}));
const zombie=layer(44,72,()=>{box(10,28,25,26,ink);box(12,30,21,22,'#c31429');box(14,31,5,19,red);box(12,52,9,18,ink);box(24,52,9,18,ink);box(13,53,5,13,'#403a52');box(26,53,5,13,'#403a52');
 // Dibujar desde el hombro hasta los dedos y reflejar solo en horizontal.
 for(const lado of [1,-1]){
  g.save();
  if(lado<0){g.translate(44,0);g.scale(-1,1)}
  poly(ink,12,28,6,29,3,32,2,39,4,41,11,41,13,35);
  poly('#c31429',12,30,7,30,5,33,4,38,10,39,12,34);
  box(6,31,5,2,red);box(5,33,3,4,red);
  box(4,37,7,2,'#86152c');
  box(3,39,8,9,ink);box(2,45,9,7,ink);
  box(4,39,6,9,'#50673d');box(4,40,4,7,'#83994e');
  box(4,40,2,4,'#bace71');
  box(3,46,7,4,'#71944a');box(9,46,2,3,'#94ab5c');
  for(const x of [3,5,7]){
   box(x,49,2,x===5?5:4,ink);
   box(x,49,1,x===5?4:3,'#bace71')
  }
  g.restore()
 }
 g.drawImage(monster,16,0,110,113,8,0,28,32)});
const bossSprite=layer(44,72,()=>{
const skin='#eda37c',light='#ffcc99',shade='#ad5e50',beard='#704248',blue='#124bce',navy='#102560';
box(11,48,22,10,ink);
for(let x of [11,24]){
 box(x,54,9,17,ink);box(x+1,54,6,12,'#25335c');box(x+1,55,2,9,'#455583');box(x-2,68,11,4,ink);
}
poly(ink,8,36,20,30,33,32,40,39,39,49,32,51,32,55,11,55,11,49,4,48);
poly('#727694',9,37,21,32,32,33,38,39,37,47,30,46,30,53,13,53,13,46,6,45);
poly('#adb3c7',9,37,20,33,25,40,30,33,36,37,31,37,27,44,16,38,13,45,7,42);
poly(shade,17,30,31,26,28,36,24,40,18,36);
box(23,41,1,12,'#44425a');box(16,43,5,4,'#44425a');
[gold,blue,red].forEach((f,i)=>box(26,43+i,5,1,f));
for(let x of [2,32]){box(x,32,10,13,ink);box(x+1,33,8,10,shade);box(x+1,33,7,7,skin);box(x+2,33,5,2,light);box(x+3,37,6,1,shade)}
poly(ink,11,11,34,12,37,17,35,24,33,26,28,31,20,35,15,34,13,28,9,23);
poly(skin,12,11,33,14,36,17,34,23,31,25,27,30,20,34,16,33,14,28,10,23);
poly(light,12,12,26,15,25,19,28,22,24,25,16,23,11,23);
poly(shade,24,15,34,15,35,18,31,20,32,23,28,29,20,33,25,27,30,21);
poly(beard,12,24,17,25,23,24,26,26,24,29,29,25,26,30,20,34,16,33,14,29,17,31,22,30,24,26,16,28);
poly(ink,27,14,34,14,33,17,31,18,30,21);
box(33,18,2,3,shade);
for(let x of [11,18]){
 box(x,17,5,1,beard);box(x+1,16,4,1,ink);box(x,18,5,1,'#fff5da');box(x+1,18,2,2,ink);box(x+3,19,2,1,shade)
}
poly(shade,16,19,14,23,19,23,15,25,13,23);
box(15,22,3,1,light);poly('#9a3843',13,26,24,25,21,29,16,30);
poly('white',14,26,23,25,20,28,16,28);
poly(ink,4,16,5,12,10,9,16,3,23,0,30,2,35,7,36,16,33,17,30,15,22,16,13,12,11,15);
poly(blue,10,10,16,4,23,1,29,3,33,9,29,14,17,11);
poly(red,29,3,34,8,35,16,28,13);
poly(navy,5,15,7,11,11,9,19,10,30,14,23,15,13,11,10,14);
box(6,12,1,3,gold);box(7,11,2,1,gold);
for(let [x,y] of [[16,7],[20,5],[24,3]]){box(x-1,y,3,1,'white');box(x,y-1,1,3,'white')}
poly(red,12,10,15,10,22,15,20,15);
});
const square=['111111111111111',...Array(13).fill('1.............1'),'111111111111111'];
const plaza=layer(960,160,()=>{
for(let i=0;i<2;i++)g.drawImage(city,i*480,-50);
for(let x=0;x<960;x+=48){
let h=78+~~(rnd()*16),color=['#ffac61','#e27853','#f6ce90','#d56153'][~~(rnd()*4)];
box(x,h,48,85,color);box(x,h-4,48,6,'#662740');box(x,h,48,2,cream);
for(let j=0;j<2;j++){let u=x+j*24;
box(u+5,h+5,14,15,'#3e2a46');box(u+11,h+5,2,14,gold);box(u+3,h+20,18,3,'#813f43');
box(u+3,113,18,38,'#492438');box(u+6,110,12,4,'#492438');box(u,111,3,32,cream);box(u,127,24,4,'#aa5352')}
}
for(let x of [296,365,711,780]){
box(x,46,27,87,cream);box(x+2,51,23,10,'#ba6148');box(x+7,52,13,8,ink);box(x,63,28,3,'#a94036');
poly('#91364a',x-3,46,x+13,23,x+30,46);box(x+12,17,2,11,ink);box(x+9,20,8,2,ink);
box(x+6,71,15,14,'#a66242');box(x+8,73,11,10,cream);box(x+13,73,1,6,ink);box(x+13,78,4,1,ink);box(x+6,104,16,31,'#5a3141')
}
for(let x of [323,738]){box(x,71,42,63,'#edac66');poly(cream,x,72,x+21,51,x+42,72);box(x+10,99,22,35,ink);box(x+14,94,14,6,ink);box(x+5,78,32,3,cream)}
for(let x=8;x<960;x+=75){
if(x>280&&x<413)continue;
box(x,81,6,54,'#382237');for(let j=0;j<55;j++){let u=x-23+rnd()*45,v=72+rnd()*29;box(u,v,12,13,'#163739');box(u,v,9,5,rnd()<.6?'#447142':'#77913b')}
}
for(let x=0;x<960;x+=96){box(x,93,3,44,ink);box(x-3,90,9,12,ink);box(x-2,91,7,9,'#fff78b');box(x-4,87,11,3,ink);box(x,83,3,6,ink)}
box(0,133,960,5,'#ffdb9c')
});
const elves=Array.from({length:24},(_,i)=>layer(76,94,()=>{
const t=i%8*Math.PI/4,step=Math.round(5*Math.sin(t)),color=['#392459','#173953','#3f2045'][i>>3],shade=['#221433','#10203c','#261128'][i>>3],skin='#65e6ca',glint=['#b49aff','#58fff7','#ff77bb'][i>>3];
const bounce=Math.round(Math.abs(Math.sin(t))*2);
function segment(x,y,X,Y,w,f){
 const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);
 for(let k=0;k<=n;k++)box(x+(X-x)*k/n-w/2,y+(Y-y)*k/n-w/2,w,w,f)
}
for(let a of [-1,1]){
 let x=29+a*9+step*a,y=85-Math.max(0,step*a),k=35+a*9+step*a;
 for(let w of [12,8]){
 let f=w===12?ink:'#302446';
 segment(28+a*8,64,k,75-bounce,w,f);segment(k,75-bounce,x,y,w-1,f)
 }
 box(x-5,y-2,16,9,ink);box(x-3,y,12,5,'#51364c');box(x+4,y,5,2,gold)
}
g.translate(0,-bounce);
poly(ink,9,69,10,42,19,27,46,26,54,43,55,69);
box(13,33,38,34,color);box(13,56,38,6,shade);box(27,55,10,8,gold);
for(let s of [-1,1]){
 segment(32+s*18,41,32+s*27,49+step*s,10,shade);
 box(28+s*27,47+step*s,8,9,skin);
 poly(skin,32+s*16,29,32+s*33,25,32+s*18,42);
}
box(17,27,30,19,skin);box(20,46,24,4,skin);
for(let x of [21,36]){box(x,34,8,6,cream);box(x+2,34,4,6,ink)}
box(29,44,7,2,ink);
// Sombrero de copa y emblema de los Agentes M
poly('#05050a',1,22,9,19,55,19,63,22,63,26,52,29,12,29,1,26);
box(4,22,56,2,'#403b52');
poly('#090810',13,23,13,4,17,1,47,1,51,4,51,23);
box(17,2,29,2,'#4c455c');box(15,4,4,15,'#302c40');box(20,5,2,9,'#211d31');
box(14,16,36,7,'#372c47');box(14,19,36,2,glint);
box(24,8,16,16,'#090810');
for(let [j,row] of ['1100011','1110111','1011101','1001001','1000001','1000001'].entries()){
 for(let k=0;k<7;k++)if(row[k]==='1')box(25+2*k,10+2*j,2,2,glint)
}
box(9,25,46,1,'#77708b');
box(15,28,33,5,ink);box(18,29,10,2,glint);box(36,29,10,2,glint);
}));
let defeated,arrivals,sparks,prizes,serial;
function appear(x,y){
 let id=serial++;
 bots.push({x,y,id,life:2,ice:0,blink:0,wait:.45});
}
function magic(q,tint){
 for(let i=0;i<14;i++)sparks.push({x:q.x,y:q.y,age:0,a:i*Math.PI/7,tint:i%2?tint:cream})
}
function reinforcement(){
 const spots=[[1.6,2],[7.5,1.5],[13.5,2],[13.5,7],[13.5,13],[7,13.5],[1.5,13],[1.5,7]];
 const free=spots.filter(([x,y])=>distance(p,{x,y})>4&&bots.every(o=>distance(o,{x,y})>2));
 const [x,y]=free[~~(rnd()*free.length)]||spots[0];appear(x,y);magic({x,y},'#59ffff')
}
function elfTick(dt){
 sparks=sparks.filter(s=>(s.age+=dt)<.52);
 for(let b of bots){b.blink-=dt;b.wait-=dt}
 for(let i=arrivals.length-1;i>=0;i--)if((arrivals[i]-=dt)<=0){arrivals.splice(i,1);reinforcement()}
 for(let i=prizes.length-1;i>=0;i--)if(distance(p,prizes[i])<.95){bank++;saveBank();prizes.splice(i,1);bonus=.65;beep(1250,.18,'sine',.18)}
}
function cast(){
 let targets=bots.filter(b=>{
 let x=b.x-p.x,y=b.y-p.y,d=distance(p,b);
 return gun===2||d<.45||(x*Math.cos(p.a)+y*Math.sin(p.a)>0&&Math.abs(y*Math.cos(p.a)-x*Math.sin(p.a))<.52+d*.045)
 }).sort((a,b)=>distance(a,p)-distance(b,p));
 if(gun!==2)targets=targets.slice(0,1);
 for(let b of targets){
 b.life-=gun===2?2:1;b.blink=.12;b.ice=gun===1?5:.22;hit=.16;
 if(b.life<=0){
 defeated++;bots.splice(bots.indexOf(b),1);magic(b,'#baff38');beep(490,.22,'triangle');
 prizes.push({x:b.x,y:b.y,coin:true,bonus:true});arrivals.push(1.6+rnd()*.6)
 }
 }
}
const coin=layer(24,24,()=>{
for(let [pad,f] of [[0,'#6d3317'],[1,'#ff9c00'],[3,'#fffa95'],[5,'#ec7c00']]){
let a=pad,b=24-a;poly(f,a,8,8,a,16,a,b,8,b,16,16,b,8,b,a,16)}
box(10,6,4,12,cream);box(8,8,3,2,cream);box(8,16,9,2,cream);box(4,3,4,4,'white')
});
let coins,bots,theirs,bank=0,owned=1,gun=0,bonus=0,burst=0;
const catalog=[['PULSO',0,'Dos impactos'],['CRIO',3,'Congela durante 5 s'],['NOVA',6,'Elimina a todos']];
try{let data=JSON.parse(localStorage.getItem('czPlaza1'));if(data&&Number.isInteger(data.bank)&&data.bank>=0&&catalog[data.gun]&&(data.owned&1)){({bank,owned,gun}=data)}}catch{}
function saveBank(){try{localStorage.setItem('czPlaza1',JSON.stringify({bank,owned,gun}))}catch{}}
function raceStart(){
 p={x:7.5,y:12.5,a:-Math.PI/2};wave=1;score=theirs=clock=flash=hit=delay=bonus=burst=radio=0;rest=0;clip.pause();
 coins=[[7.5,10.5],[7.5,8.4],[7.5,6.2],[5,10],[10,10],[3,11],[12,11],[1.8,8],[13.2,8],[4,7],[11,7],[5.6,5],[9.4,5],[3,3],[12,3],[7.5,2],[4,13],[11,13],[2,5],[13,5],[7.5,4]].map(([x,y])=>({x,y,coin:true}));
 bots=[];defeated=serial=0;sparks=[];prizes=[];arrivals=[3.5,8];appear(6,8);appear(9,8);enemies=bots;
}
function market(){
 let el=$('#market');el.hidden=level!==3||state==='play';
 if(el.hidden)return;
 el.innerHTML='<strong>TIENDA · '+bank+' MONEDAS</strong>';
 catalog.forEach(([name,price,desc],i)=>{
 let b=document.createElement('button'),have=owned&(1<<i);
 b.disabled=gun===i||(!have&&price>bank);
 b.innerHTML='<span>'+name+'<small>'+desc+'</small></span><b>'+(gun===i?'EN USO':have?'EQUIPAR':price+' ●')+'</b>';
 b.onclick=()=>{if(!have){if(bank<price)return;bank-=price;owned|=1<<i}gun=i;saveBank();market();beep(850)};
 el.append(b)
 })
}
const distance=(u,v)=>Math.hypot(u.x-v.x,u.y-v.y);
function raceUpdate(dt,shot,shop){
 if(rest>0){
  rest-=dt;
  if(rest<=0){choose(4);liveStart();syncMusic();resetPad();keys={};fire=false}
  return
 }
 bonus-=dt;burst-=dt;elfTick(dt);
 if(shop)return mode('pause');
 if(shot&&delay<=0){
 delay=[.45,.85,5][gun];burst=.24;beep([640,950,320][gun],.3,'sine',.15);
 cast();}
 for(let i=coins.length-1;i>=0;i--)if(distance(p,coins[i])<.83){
 coins.splice(i,1);score++;bank++;saveBank();bonus=.65;beep(1450,.2,'sine',.2);
 if(score===11){rest=3.3;return}
 }
 let reserved=null;
 for(let b of bots){
 b.ice-=dt;if(b.ice>0||b.wait>0||clock<2)continue;
 let t=null,d=Infinity;
 for(let o of coins){if(o===reserved&&coins.length>1)continue;let r=distance(o,b);if(r<d){d=r;t=o}}
 reserved=t;
 if(d<.28){coins.splice(coins.indexOf(t),1);beep(190,.16);if(++theirs===11)return mode('lose')}
 else{let k=dt*.65/d;b.x+=(t.x-b.x)*k;b.y+=(t.y-b.y)*k}
 }
}
function raceRender(W,C,a,b){
 if(!render64(W)){
 const start=C-240-Math.floor((p.a+Math.PI/2)*960/(2*Math.PI));
 for(let x=start%960-960;x<W;x+=960)c.drawImage(plaza,x,0);
 for(let j=1;j<136;j++){
 let z=155/j;box(0,134+j,W,1,'#705464');
 for(let i=0;i<W;i+=3){
 let r=(i-C)/252,x=p.x+z*(a-b*r),y=p.y+z*(b+a*r);
 if(x<1||x>14||y<1||y>14){box(i,134+j,3,1,'#384742');continue}
 if(x%1<.035||y%1<.035)continue;
 box(i,134+j,3,1,Math.abs(x-7.5)<1.5||Math.abs(y-7.5)<1.5?((~~x+~~y)%2?'#cf936c':'#e7ae7d'):((~~x+~~y)%2?'#ad7865':'#92646a'))
 }}
 let visible=[];
 for(let o of coins.concat(prizes,bots)){let x=o.x-p.x,y=o.y-p.y,z=a*x+b*y;if(z>.25)visible.push({o,z,u:C+(a*y-b*x)*252/z})}
 for(let {o,z,u} of visible.sort((x,y)=>y.z-x.z)){
 let h=(o.coin?94:284)/z,w=o.coin?h*(.65+.35*Math.cos(clock*5+o.x)**2):h*76/94,Y=135+155/z;
 if(u+w<0||u-w>W)continue;
 box(u-h*.42,Y-2,h*.84,h*.09,'#30142c77');
 Y-=h*(o.coin?1.12+.065*Math.sin(clock*5+o.x):1);
 if(o.blink>0)c.filter='brightness(220%)';else if(o.ice>.25||o.bonus)c.filter='hue-rotate(145deg)';
 const frame=o.coin?coin:elves[o.id%3*8+(o.ice>0?0:~~(clock*12+o.id)%8)];
 c.drawImage(frame,~~(u-w/2),~~Y,~~w,~~h);c.filter='none';
 if(!o.coin){box(u-11,Y-6,22,4,ink);box(u-10,Y-5,10*o.life,2,o.ice>.25?'#68edff':'#a5fc42')}
 }
 }
 for(let s of sparks){let dx=s.x-p.x,dy=s.y-p.y,z=dx*a+dy*b;if(z<=.2)continue;
 let r=s.age*280/z;box(C+252*(a*dy-b*dx)/z+r*Math.cos(s.a),135+32/z+r*Math.sin(s.a)+r*s.age,4,4,s.tint)}
 let glow=[gold,'#59ffff','#ff76fc'][gun];
 for(let i of [-1,1]){box(C+i*7-2,134,5,2,cream);box(C-1,134+i*7,2,5,cream)}
 if(burst>0){c.strokeStyle=glow;c.lineWidth=3;c.beginPath();c.arc(C,135,10+(.24-burst)*340,0,7);c.stroke()}
 c.save();c.translate(safeL,0);box(9,9,70,70,ink);box(12,12,64,64,'#3b3044');
 for(let o of coins.concat(prizes,bots))box(12+(o.x-1)*4.7,12+(o.y-1)*4.7,o.coin?3:5,o.coin?3:5,o.coin?(o.bonus?'#56edff':gold):'#ff5194');
 let x=14+(p.x-1)*4.7,y=14+(p.y-1)*4.7;poly('#6efeff',x+7*a,y+7*b,x-3*a+4*b,y-3*b-4*a,x-3*a-4*b,y-3*b+4*a);c.restore();
 box(C-81,9,162,31,ink);label('PLAZA BOLÍVAR · CARACAS',C,21,10,cream,'center');label('TÚ '+score+'/11   AGENTES M '+theirs+'/11',C,34,10,gold,'center');
 box(safeL+9,79,70,13,ink);label(defeated+' BAJAS',safeL+44,89,9,cream,'center');
 if(clock<3){box(C-114,47,228,27,'#140f24ed');label('Supera a los Agentes M · Reúne 11 monedas',C,58,9,cream,'center');label('◎ Ataca  ·  $ o R abre tienda',C,69,9,gold,'center')}
 if(rest>0){box(C-89,93,178,25,ink);label('SIGUE · EN VIVO',C,110,13,gold,'center')}
 if(bonus>0)label('+1',C+17,122,13,gold);
 ribbon(W);label('● '+bank+' MONEDAS',safeL+13,262,11,gold);
 label(catalog[gun][0],C,260,11,glow,'center');box(C-34,263,68*Math.max(0,1-delay/[.45,.85,5][gun]),3,glow);
 label(touch?'$ TIENDA':'R · TIENDA',W-14-safeR,262,11,cream,'right')
}

const hava=new Audio('musica/plaza.mp3');hava.loop=true;const namesLive=['MICHELO','LUIS DÍAZ','LA DIVAZA','PEDRO CARVAJALINO','ARTURO PADILLA'];
const liveMap=[
'111111111111111',
'1.............1',
'1..22.....22..1',
'1..22.....22..1',
'1.............1',
'1.....33......1',
'1.1.........1.1',
'1.1.........1.1',
'1.............1',
'1...2.....2...1',
'1...2.....2...1',
'1.............1',
'1.............1',
'1.............1',
'111111111111111'];
const cyan='#51f4ff',pink='#ff4386';
const night=layer(480,150,()=>{
let grad=g.createLinearGradient(0,0,0,138);
['#0c1039','#352073','#cf4884','#ff9769'].forEach((f,i)=>grad.addColorStop(i/3,f));box(0,0,480,150,grad);
for(let i=0;i<120;i++)box(rnd()*480,rnd()*80,1,1,cream);
for(let j=-13;j<=13;j++){let w=Math.sqrt(169-j*j);box(136-w,40+j,2*w,1,'#ffeaaf')}
for(let i=0;i<480;i++){let h=73+Math.sin(i*.028)*12+Math.cos(i*.063)*4+rnd()*3;box(i,h,1,90,'#302252');for(let y=h+5;y<108;y+=4)if(rnd()<.18)box(i,y,2,1,gold)}
for(let x=0;x<480;x+=14){let y=78+rnd()*33;box(x,y,14,65,ink);box(x,y,13,2,'#5e4091');for(let j=y+4;j<133;j+=4)for(let k=1;k<12;k+=4)if(rnd()<.6)box(x+k,j,2,2,rnd()<.4?'#4180ae':'#ff956e')}
for(let [x,y] of [[292,34],[324,29]]){box(x+12,y-11,1,12,ink);box(x+12,y-12,2,2,pink);box(x,y,26,111,ink);for(let j=y+3;j<132;j+=3){box(x+2,j,21,1,'#51509a');box(x+3+rnd()*14,j,4,1,gold)}box(x+22,y,2,100,cyan);box(x,y,26,2,pink)}
for(let x of [18,95,186,284,388,460]){box(x,73,3,62,ink);box(x-5,71,13,4,ink);box(x-3,72,9,2,cream);poly('#ffee9920',x-3,74,x+6,74,x+24,133,x-20,133)}
box(0,132,480,3,cyan)
});
const signs=[0,1,2,3].map(k=>layer(96,96,()=>{
let f=[gold,pink,cyan,'#b38aff'][k];box(0,0,96,96,'#161533');box(0,3,96,2,f);
for(let x=4;x<96;x+=15){box(x,9,11,17,'#404483');box(x,9,2,17,f);box(x,18,11,1,ink)}
box(4,30,88,20,ink);box(4,30,88,1,f);box(4,49,88,1,f);label(['','SABANA','CHACAÍTO','EN VIVO'][k],48,44,14,f,'center');
for(let x=5;x<95;x+=30){box(x,54,26,39,'#38365a');for(let y=56;y<92;y+=4)box(x,y,26,2,'#1c193c');box(x,55,2,36,f)}
box(0,92,96,2,f)
}));

let speaker=-1,voice=new Audio();
voice.loop=true;
function spreadHosts(dt){
 const group=enemies.slice().sort((a,b)=>a.id-b.id);
 const close=group.filter(o=>clear(o.x-p.x,o.y-p.y));
 const rank=o=>distance(o,p)-(o.hold===false?.85:0);
 close.sort((a,b)=>rank(a)-rank(b)||a.id-b.id);
 for(let e of group){
  e.hold=!close.includes(e)||close.indexOf(e)>=2;
  let dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);
  let gap=e.hold?2.85:1.18;
  if(d<gap){
   let t=d>.001?Math.atan2(dy,dx):e.id*2.4;
   let step=Math.min(dt*2.15,gap-d);
   move(e,Math.cos(t)*step,Math.sin(t)*step)
  }
 }
 for(let i=0;i<group.length;i++)for(let j=i+1;j<group.length;j++){
  let a=group[i],b=group[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  if(d>=1.78)continue;
  const t=d<.001?(i*2+j)*2.4:Math.atan2(dy,dx);
  const push=Math.min(dt*1.9,(1.78-d)*Math.min(.42,dt*4.8));
  const x=Math.cos(t)*push,y=Math.sin(t)*push;
  move(a,-x,-y);move(b,x,y);
  if(d<1.25&&distance(a,b)<d+push*.6){move(a,y,-x);move(b,-y,x)}
 }
}
let bgBuffer,bgGain,bgNode,bgLoading,bgOffset=0,bgStart=0;

let capGain=null,capSource=null,nearCap=false;
function fadeMusic(node,lower){
 if(!node||!ac)return;
 const param=node.gain,now=ac.currentTime;
 const next=muted||!enabled?0:volume/100*(lower?.15:1);
 const from=param.value;
 param.cancelScheduledValues(now);param.setValueAtTime(from,now);
 param.linearRampToValueAtTime(next,now+(next===0?.012:lower?.09:.42))
}
function fadeBeat(){
 fadeMusic(bgGain,speaker>=0&&voicesOn&&!!(voiceSource||!voice.paused))
}
function capMix(){
 const down=nearCap&&!clip.paused&&!clip.ended&&state==='play';
 if(capGain)fadeMusic(capGain,down);
 else if(level===1)petare.volume=muted||!enabled?0:volume/100*(down?.15:1)
}
function setupPetare(){
 if(capSource||level!==1||!ac)return;
 try{
  const gain=ac.createGain();
  capSource=ac.createMediaElementSource(petare);
  capSource.connect(gain).connect(ac.destination);capGain=gain;
  petare.volume=1;capMix()
 }catch{capMix()}
}
function checkCap(){
 const boss=enemies.find(e=>e.boss);
 const close=!!boss&&distance(p,boss)<(nearCap?3.85:3.35)&&clear(boss.x-p.x,boss.y-p.y);
 if(close!==nearCap){nearCap=close;capMix()}
}
queueMicrotask(()=>{clip.onplaying=clip.onpause=capMix});
voice.onplaying=voice.onpause=fadeBeat;
function audioBytes(text){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(text).buffer;
 const raw=atob(text),bytes=new Uint8Array(raw.length);
 for(let k=0;k<raw.length;k++)bytes[k]=raw.charCodeAt(k);
 return bytes.buffer
}
function beat(){
 if(state!=='play'||level!==4||!enabled){
  if(bgNode){bgOffset=(bgOffset+ac.currentTime-bgStart)%bgBuffer.duration;bgNode.stop();bgNode.disconnect();bgNode=null}
  if(level!==4||state==='win'||state==='lose')bgOffset=0;
  return
 }
 if(!bgBuffer){
  if(!bgLoading)bgLoading=ac.decodeAudioData(audioBytes(bgData)).then(data=>{bgBuffer=data;beat()}).catch(()=>{bgLoading=null;$('#musicStatus').textContent='No se pudo cargar la pista'});
  return
 }
 if(bgNode)return;
 if(!bgGain){bgGain=ac.createGain();bgGain.gain.value=0;bgGain.connect(ac.destination)}
 bgNode=ac.createBufferSource();bgNode.buffer=bgBuffer;bgNode.loop=true;
 bgNode.connect(bgGain);fadeBeat();bgStart=ac.currentTime;bgNode.start(0,bgOffset)
}

let candidate=-1,stableFor=0,voiceSource=null,voiceGain=null,voiceOffset=0,voiceStart=0,voiceStrength=1,voicesOn=true;
const banks=[],pending=[];
function prepareVoice(id){
 if(pending[id])return;
 const bytes=audioBytes(channels[id].slice(channels[id].indexOf(',')+1));
 pending[id]=ac.decodeAudioData(bytes).then(buf=>{
  banks[id]=buf;
  if(id===speaker)syncVoice()
 }).catch(()=>{banks[id]=false;if(id===speaker)syncVoice()})
}
function stopVoice(resume){
 if(voiceSource){
  const node=voiceSource,gain=voiceGain;
  if(resume)voiceOffset=(voiceOffset+ac.currentTime-voiceStart)%node.buffer.duration;
  gain.gain.cancelScheduledValues(ac.currentTime);
  gain.gain.setTargetAtTime(0,ac.currentTime,.009);
  node.stop(ac.currentTime+.045);node.onended=()=>{node.disconnect();gain.disconnect()};
  voiceSource=voiceGain=null
 }
 if(!voice.paused){if(resume)voiceOffset=voice.currentTime;voice.pause()}
 if(!resume)voiceOffset=0
}
function voiceLevel(){
 const value=muted||!voicesOn?0:voiceStrength*volume/100;
 if(voiceGain)voiceGain.gain.setTargetAtTime(value,ac.currentTime,.035);
 voice.volume=value;voice.muted=muted||!voicesOn
}
function syncVoice(){
 if(level!==4||state!=='play'||speaker<0||!voicesOn){stopVoice(true);return}
 if(voiceSource)return;
 if(banks[speaker]===false){
  if(voice.src!==channels[speaker])voice.src=channels[speaker];
  voice.currentTime=voiceOffset;voiceLevel();
  voice.play().catch(()=>{});return
 }
 if(!banks[speaker]){prepareVoice(speaker);return}
 voiceSource=ac.createBufferSource();voiceSource.buffer=banks[speaker];voiceSource.loop=true;
 voiceGain=ac.createGain();voiceGain.gain.value=0;
 voiceSource.connect(voiceGain).connect(ac.destination);
 voiceStart=ac.currentTime;voiceSource.start(0,voiceOffset);voiceLevel();fadeBeat()
}
function tune(id){
 if(id===speaker)return;
 stopVoice(false);speaker=id;candidate=-1;stableFor=0;
 syncVoice();fadeBeat()
}
function proximity(dt){
 const ax=Math.cos(p.a),ay=Math.sin(p.a);
 const options=[];
 for(const e of enemies){
  const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);
  if(d>(speaker===e.id?4.25:3.65)||!clear(dx,dy))continue;
  const facing=(ax*dx+ay*dy)/Math.max(.001,d);
  options.push({id:e.id,d,rank:d+Math.min(.95,(1-facing)*.77)})
 }
 options.sort((a,b)=>a.rank-b.rank||a.id-b.id);
 const old=options.find(q=>q.id===speaker),best=options[0];
 if(!old)tune(best?.id??-1);
 else if(old!==best&&old.rank-best.rank>.32){
  if(candidate!==best.id){candidate=best.id;stableFor=0}
  stableFor+=dt;
  if(stableFor>=(old.rank-best.rank>1?.075:.18))tune(best.id)
 }else{candidate=-1;stableFor=0}
 const now=options.find(q=>q.id===speaker);
 if(now){
  const next=Math.max(.3,Math.min(1,1-(now.d-1.9)*.29));
  if(Math.abs(next-voiceStrength)>.015){voiceStrength=next;voiceLevel()}
 }
}
function liveStart(){
 candidate=-1;stableFor=0;
 p={x:7.5,y:12.5,a:-Math.PI/2};hp=100;ammo=15;
 score=clock=delay=reload=flash=hurt=hit=radio=bob=rest=0;wave=1;
 enemies=[[7.5,8.6],[5.3,8.1],[9.7,8.1],[2.5,11.5],[12.5,11.5]].map(([x,y],id)=>Object.defineProperty({x,y,id,h:20,max:20,cool:0,stun:0},"actor",{value:actors[id]}));
 liveOrder=[];tune(-1);voiceStrength=1;prepareVoice(0);for(let id=1;id<5;id++)setTimeout(()=>{if(level===4)prepareVoice(id)},id*70)
}
function makePose(id,f){
 return layer(92,112,()=>{
 const t=f*Math.PI/8,s=Math.sin(t),v=Math.cos(t),hop=id===1?Math.round(12*Math.max(0,s)):0,low=id===4?Math.round(8+8*s):0;
 const hip=46+Math.round([s*8,0,s*5,s*2,5*v][id]),x=hip+Math.round([v*5,0,-s*4,s*2,-3+2*v][id]),y=id===4?low:low-hop+Math.round(3*Math.abs(v)),skin=['#ecac75','#c98060','#b66b50','#f2bd91','#bd745b'][id],light=['#ffcf93','#f2ae83','#eb9b79','#ffdbb4','#e79b75'][id],shirt=['#fbefdc','#252341','#c7ac74','#263549','#272039'][id];
 function line(x,y,u,v,w,f){let n=Math.ceil(Math.max(1,Math.abs(u-x),Math.abs(v-y)));for(let j=0;j<=n;j++)box(Math.round(x+(u-x)*j/n)-w/2,Math.round(y+(v-y)*j/n)-w/2,w,w,f)}
 for(let a of [-1,1]){
 let foot=46+a*(id===4?21:id===2?3:10)+Math.round((id===2?8:4)*s*a),fy=105-hop-Math.round(Math.max(0,s*a)*7),knee=foot+a*(id===4?7:1);
 if(id===4){foot=46+a*20;fy=105;knee=foot+a*Math.round(2+y*.42)}
 let kneeY=id===4?Math.round(86+.39*y):88-hop;
 for(let w of [13,9]){let color=w===13?ink:id===2?'#70456f':'#374467';line(hip+a*7,71+y,knee,kneeY,w,color);line(knee,kneeY,foot,fy,w-2,color)}
 box(foot-6,fy-1,14,6,ink);box(foot-5,fy,12,3,id===2?gold:cream);
 let ex=x+a*22,ey=y+57,hx=x+a*28,hy=y+60;
 if(id===0){ey+=12*s*a;hx+=v*6;hy=ey-16}
 if(id===1){ey-=hop;hy=ey-13;hx+=a*6}
 if(id===2){ex=x+a*19;ey=y+60;hx=ex+8*s*a;hy=ey+13}
 if(id===3){ex=x+a*26;ey=44+y+a*12*v;hx=ex+a*7*s;hy=ey-17}
 if(id===4){ex=hip+a*23;ey=64+y;hx=knee;hy=kneeY-2}
 for(let w of [12,8]){line(x+a*10,47+y,ex,ey,w,w===12?ink:shirt);line(ex,ey,hx,hy,w-3,w===12?ink:skin)}
 box(hx-4,hy-4,8,8,light)
 }
 poly(ink,x-17,y+43,x+17,y+43,hip+15,75+y,hip-15,75+y);
 poly(shirt,x-14,y+45,x+14,y+45,hip+12,72+y,hip-12,72+y);
 if(id===0)poly('#86233e',x-13,y+45,x,y+53,x+13,y+45,x+9,y+44,x-10,y+44);
 if(id===1){box(x-1,y+54,2,20,ink);box(x-6,y+52,12,9,'#1550d8');label('C',x,y+59,8,'white','center')}
 if(id===2){poly(cream,x-12,y+48,x+13,y+53,x+10,y+58,x-8,y+51);box(hip-12,y+66,24,2,cream);box(hip-2,y+61,4,4,gold)}
 if(id===4)label('AFRO',x,y+58,8,'#46edc2','center');
 g.translate(x,id===1?Math.max(9,y+13):y+13);if(id===0)g.rotate(.15*s);if(id===4)g.rotate(-.09+.045*v);
 poly(ink,-16,7,-10,0,9,0,16,7,15,23,6,33,-6,33,-15,24);
 poly(skin,-14,8,-9,2,8,2,14,9,13,23,5,31,-5,31,-13,23);
 poly(light,-12,9,-8,3,7,3,10,10,8,21,0,24,-10,21);
 for(let a of [-1,1]){let X=a*7;box(X-4,12,8,2,ink);box(X-3,16,6,3,'white');box(X-2,15,4,4,ink);if(id===1){box(X-6,13,12,2,ink);box(X-6,20,12,2,ink);box(X-6,14,2,7,ink);box(X+4,14,2,7,ink)}}
 box(-2,20,4,2,'#a75747');box(-6,24,12,3,id===2?'#aa3149':'#753e3a');box(-4,24,8,2,cream);
 if(id===1){box(-2,14,4,2,ink);box(-4,28,8,3,'#513547');for(let j=-3;j<=3;j++){let h=Math.abs(j)*2;box(j*5-4,h-6,9,10,'#082770');box(j*5-3,h-7,6,5,'#155dff');box(j*5-1,h-6,3,2,cyan)}box(-15,21,3,4,gold)}
 if(id===0||id===2){poly(ink,-15,14,-19,2,-14,3,-17,-4,-6,-2,-5,-8,6,-4,17,-5,13,0,17,4,14,14,10,5,-3,8,-9,6);poly('#453751',-15,0,0,-4,11,-2,-5,2);if(id===0)box(-4,23,9,1,'#623833')}
 if(id===3){box(-13,24,4,4,'#9c6758');box(9,24,4,4,'#9c6758');box(-7,29,14,3,'#94594c');box(-12,-2,24,3,ink);for(let a of [-1,1]){line(a*11,0,a*17,8,3,ink);box(a*17-4,9,8,14,ink);box(a*17-2,10,4,10,'#5f6888')}}
 if(id===4){box(-15,-2,30,9,ink);box(-17,1,4,26,ink);box(13,1,4,26,ink);box(-14,-2,27,4,pink);box(10,-5,6,6,'#b41c53')}
 })
}
// Each actor owns one immutable sequence of animation frames.
const actors=namesLive.map((name,id)=>{
 const poses=Array.from({length:16},(_,frame)=>makePose(id,frame));
 const atlas=layer(92*16,112,()=>poses.forEach((pose,f)=>g.drawImage(pose,f*92,0)));
 return Object.freeze({name,id,atlas,poses:Object.freeze(poses),portrait:poses[0]})
});
function host(id){return actors[id].portrait}
let liveOrder=[];
function orderLive(){
 liveOrder=liveOrder.filter(e=>enemies.includes(e));
 for(const e of enemies)if(!liveOrder.includes(e))liveOrder.push(e);
 for(let i=1;i<liveOrder.length;i++){
  let j=i;
  while(j>0&&liveOrder[j].z>liveOrder[j-1].z+.18){
   [liveOrder[j-1],liveOrder[j]]=[liveOrder[j],liveOrder[j-1]];j--
  }
 }
 return liveOrder
}
function drawLive(e,depth,W){
 const z=e.z;if(z<=.1)return;
 const h=Math.round(335/z),w=Math.round(h*92/112),x=Math.round(e.left-w/2),y=Math.round(135+155/z-h);
 const start=Math.max(0,x),end=Math.min(W,x+w);
 if(start>=end)return;
 const frame=Math.floor((clock*14+1e-8+e.actor.id*3)%16);
 c.save();c.beginPath();let any=false;
 for(let i=start;i<end;){
  if(depth[i]<=z){i++;continue}
  let from=i++;while(i<end&&depth[i]>z)i++;
  c.rect(from,0,i-from,270);any=true
 }
 if(any){
  c.clip();
  c.drawImage(e.actor.atlas,frame*92,0,92,112,x,y,w,h)
 }
 c.restore();
 if(e.left<0||e.left>=W||z>=depth[Math.floor(e.left)]||z>=7)return;
 const X=Math.round(e.left),Y=Math.max(69,y-6),bar=Math.min(54,Math.max(22,Math.round(h*.5)));
 box(X-bar/2-1,Y-1,bar+2,5,ink);
 box(X-bar/2,Y,bar*e.h/e.max,3,e.stun>0?cream:e.actor.id===speaker?pink:cyan)
}
function liveHud(){
 let active=enemies.find(e=>e.id===speaker);
 box(163,28,154,18,ink);label(active?(voicesOn&&!muted?'● ':'× ')+namesLive[speaker]:'SIN SEÑAL',240,39,10,pink,'center');
 if(active)box(165,43,150*active.h/20,2,cyan);
 if(clock<2){box(121,49,238,16,ink);label('PARODIA · ESQUIVA Y CORTA LAS 5 SEÑALES',240,60,9,cream,'center')}
}

let level=1;
const caracas=grid,tepui=[
'111111111111111',
'1.............1',
'1..22.....33..1',
'1..2.......3..1',
'1.....22......1',
'1.............1',
'1.33........2.1',
'1...........2.1',
'1...2.........1',
'1..........3..1',
'1..3..........1',
'1..3.......2..1',
'1.............1',
'1.............1',
'111111111111111'];
const emblem=new Image();
emblem.src='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIgogICB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgdmVyc2lvbj0iMS4xIgogICBpZD0iQ29udG91cnMiCiAgIHg9IjBweCIKICAgeT0iMHB4IgogICB3aWR0aD0iOTYxLjUzNTk1MCIKICAgaGVpZ2h0PSIzMDguNTI5OTA3IgogICB2aWV3Qm94PSIwLjAwMDAwMCAwLjAwMDAwMCA5NjEuNTM1OTUwIDMwOC41Mjk5MDciCiAgIHhtbDpzcGFjZT0icHJlc2VydmUiCiAgIHN0cm9rZT0iYmxhY2siCiAgIGZpbGw9Im5vbmUiCiAgIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICAgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIKICAgc29kaXBvZGk6ZG9jbmFtZT0iVmVudGVfVmVuZXp1ZWxhLnN2ZyIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS4wLjIgKGU4NmM4NzA4NzksIDIwMjEtMDEtMTUsIGN1c3RvbSkiPjxtZXRhZGF0YQogICBpZD0ibWV0YWRhdGEzMyI+PHJkZjpSREY+PGNjOldvcmsKICAgICAgIHJkZjphYm91dD0iIj48ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD48ZGM6dHlwZQogICAgICAgICByZGY6cmVzb3VyY2U9Imh0dHA6Ly9wdXJsLm9yZy9kYy9kY21pdHlwZS9TdGlsbEltYWdlIiAvPjwvY2M6V29yaz48L3JkZjpSREY+PC9tZXRhZGF0YT48ZGVmcwogICBpZD0iZGVmczMxIiAvPjxzb2RpcG9kaTpuYW1lZHZpZXcKICAgcGFnZWNvbG9yPSIjZmZmZmZmIgogICBib3JkZXJjb2xvcj0iIzY2NjY2NiIKICAgYm9yZGVyb3BhY2l0eT0iMSIKICAgb2JqZWN0dG9sZXJhbmNlPSIxMCIKICAgZ3JpZHRvbGVyYW5jZT0iMTAiCiAgIGd1aWRldG9sZXJhbmNlPSIxMCIKICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAiCiAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjIiCiAgIGlua3NjYXBlOndpbmRvdy13aWR0aD0iMTM2MCIKICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iNzA1IgogICBpZD0ibmFtZWR2aWV3MjkiCiAgIHNob3dncmlkPSJmYWxzZSIKICAgaW5rc2NhcGU6em9vbT0iMC4zNjMzNjA1IgogICBpbmtzY2FwZTpjeD0iNDcxLjc2NDA1IgogICBpbmtzY2FwZTpjeT0iMTQ4LjYyMzc5IgogICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiCiAgIGlua3NjYXBlOndpbmRvdy15PSItOCIKICAgaW5rc2NhcGU6d2luZG93LW1heGltaXplZD0iMSIKICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0iQ29udG91cnMiCiAgIGlua3NjYXBlOmRvY3VtZW50LXJvdGF0aW9uPSIwIiAvPgo8ZGVzYwogICBpZD0iZGVzYzIiPgo8L2Rlc2M+CgoKCgoKPHBhdGgKICAgZD0iTSAxMS4xMjk0MDMsODcuNzQxNDg2IDQ0LjQyMzA5MSw4Ni41MzA1NTIgNDguODQ2MzU4LDEzNS44IDE1LjczODM2NiwxMzYuMjQ2MTgiCiAgIGZpbGw9IiMwMDAwMDAiCiAgIHN0cm9rZT0ibm9uZSIKICAgaWQ9InBhdGgxNCIKICAgc3R5bGU9ImZpbGw6IzFkYjNlNztmaWxsLW9wYWNpdHk6MSIKICAgc29kaXBvZGk6bm9kZXR5cGVzPSJjY2NjIiAvPgo8cGF0aAogICBkPSJtIDcxLjU4NzAxMywzNy4wMjM3OTMgMS41NDEwNTUsMzAuMzAzMSAtMjYuMjQyNjg5LDAuMTU2OTE5IC0xLjQ3OTA3MSwtMzAuNTE2NzQ2IgogICBmaWxsPSIjMDAwMDAwIgogICBzdHJva2U9Im5vbmUiCiAgIGlkPSJwYXRoMTYiCiAgIHN0eWxlPSJmaWxsOiMxZGIzZTc7ZmlsbC1vcGFjaXR5OjEiCiAgIHNvZGlwb2RpOm5vZGV0eXBlcz0iY2NjYyIgLz4KPHBhdGgKICAgZD0ibSA3NC41MjY4OTMsNzguMTU2OTE5IDEuMTgyMTQ1LDI1LjA2ODU3MSAtMjMuNDY2NzQsMC45NzE3NyAtMS4wMDE2NzEsLTI1Ljg1MjgyNCIKICAgZmlsbD0iIzAwMDAwMCIKICAgc3Ryb2tlPSJub25lIgogICBpZD0icGF0aDE4IgogICBzdHlsZT0iZmlsbDojMWRiM2U3O2ZpbGwtb3BhY2l0eToxIgogICBzb2RpcG9kaTpub2RldHlwZXM9ImNjY2MiIC8+CjxwYXRoCiAgIGQ9Ik0gMTkuMjY2NDUzLDQuMDAyNjAzOSA0MC4yMjE3OTcsMy44MDUzNjM4IDQyLjQzNzg4OSwyOS41NTY5MTkgMjEuMzQ4NjE2LDI5LjM1MTM4NCIKICAgZmlsbD0iIzAwMDAwMCIKICAgc3Ryb2tlPSJub25lIgogICBpZD0icGF0aDIwIgogICBzdHlsZT0iZmlsbDojMWRiM2U3O2ZpbGwtb3BhY2l0eToxIgogICBzb2RpcG9kaTpub2RldHlwZXM9ImNjY2MiIC8+CjxwYXRoCiAgIGQ9Ik0gNDEuMzY2ODQsNTAuNjg1NzcgNDEuMjY5MTksNjEuMzcxNTQgMzEuNTg0NzIyLDYxLjQ3NzI4MSAzMi4zNzA3NTcsNzkuOTM2ODEzIDE3LjczMDAyNiw3OS43IDE2Ljk3MjMyNCw2Mi4wMjg0NTkgMzEuNTg0NzIyLDYxLjQ3NzI4MSAzMS41NDMwODEsNTAuNDcxNTQiCiAgIGZpbGw9IiMwMDAwMDAiCiAgIHN0cm9rZT0ibm9uZSIKICAgaWQ9InBhdGgyMiIKICAgc3R5bGU9ImZpbGw6IzFkYjNlNztmaWxsLW9wYWNpdHk6MSIKICAgc29kaXBvZGk6bm9kZXR5cGVzPSJjY2NjY2NjYyIgLz4KPHBhdGgKICAgZD0iTSA3LjA0MzI1MjUsNTMuNzAyNzY3IDYuMjI0NDg2MywzMy42MTUxODkgMjEuMTY1MDUsMzMuODc4Mzc0IDIxLjg3MzAxLDUzLjYyMTc5NyIKICAgZmlsbD0iIzAwMDAwMCIKICAgc3Ryb2tlPSJub25lIgogICBpZD0icGF0aDI0IgogICBzdHlsZT0iZmlsbDojMWRiM2U3O2ZpbGwtb3BhY2l0eToxIgogICBzb2RpcG9kaTpub2RldHlwZXM9ImNjY2MiIC8+CjxwYXRoCiAgIGQ9Im0gNjEuMzMyMDMzLDE3LjY1NTk4OSA5LjE5NTY5OCwwLjAyMjU1IDAuMzkwMzA1LDEwLjc1MTYxNiBMIDYxLjMsMjguMDQ2MDMiCiAgIGZpbGw9IiMwMDAwMDAiCiAgIHN0cm9rZT0ibm9uZSIKICAgaWQ9InBhdGgyNiIKICAgc3R5bGU9ImZpbGw6IzFkYjNlNztmaWxsLW9wYWNpdHk6MSIKICAgc29kaXBvZGk6bm9kZXR5cGVzPSJjY2NjIiAvPgoKPGcKICAgYXJpYS1sYWJlbD0iViIKICAgdHJhbnNmb3JtPSJtYXRyaXgoMS4wMzkzNTM5LDAsMCwwLjk5NTI4MDE3LC0wLjI4Mjc2OTY5LC0wLjU5OTY3MTc3KSIKICAgaWQ9InRleHQ4NjAiCiAgIHN0eWxlPSJmb250LXN0eWxlOm5vcm1hbDtmb250LXdlaWdodDpub3JtYWw7Zm9udC1zaXplOjM2Mi42MjlweDtsaW5lLWhlaWdodDoxLjI1O2ZvbnQtZmFtaWx5OnNhbnMtc2VyaWY7ZmlsbDojMWRiM2U3O2ZpbGwtb3BhY2l0eToxO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo5LjA2NTY5Ij48cGF0aAogICAgIGQ9Im0gMzIuMTM4MDk4LDI5NS4xNjE4MyAtMTUuOTM1NzEsLTE0OC42MjM0OCAzOC43NDkzOTMsLTAuMDUwNCAtMS40ODQyNzQsLTI3LjA3MzY3IDIwLjk4Njc3NSwtMC41MzY4NyA1LjUzMjY5NCw1MS4xNzc0MiAzLjYyNjI5LDQ3Ljg2NzAzIGggMC43MjUyNTggQyA5MS4zNDkzNTEsMjAwLjUxNTY3IDk3Ljk5NzU1LDE4NS4xNjQzNyAxMDQuMjgzMTIsMTcxLjg2Nzk4IEwgMTY3LjM4MDU2LDM1Ljg4MjEwMSBoIDY0LjkxMDYgTCAxMDIuNDY5OTcsMjk1LjE2MTgzIFoiCiAgICAgc3R5bGU9ImZvbnQtc3R5bGU6aXRhbGljO2ZvbnQtdmFyaWFudDpub3JtYWw7Zm9udC13ZWlnaHQ6Ym9sZDtmb250LXN0cmV0Y2g6bm9ybWFsO2ZvbnQtZmFtaWx5OidOZXVlIEhhYXMgR3JvdGVzayBEaXNwbGF5IFBybyc7LWlua3NjYXBlLWZvbnQtc3BlY2lmaWNhdGlvbjonTmV1ZSBIYWFzIEdyb3Rlc2sgRGlzcGxheSBQcm8gQm9sZCBJdGFsaWMnO2ZpbGw6IzFkYjNlNztmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6OS4wNjU2OSIKICAgICBpZD0icGF0aDg2MiIKICAgICBzb2RpcG9kaTpub2RldHlwZXM9ImNjY2NjY2NjY2NjY2MiIC8+PC9nPjxnCiAgIGFyaWEtbGFiZWw9ImVudGUiCiAgIHRyYW5zZm9ybT0ic2NhbGUoMS4wNTgwNTk3LDAuOTQ1MTI2MjcpIgogICBpZD0idGV4dDg0NCIKICAgc3R5bGU9ImZvbnQtc3R5bGU6bm9ybWFsO2ZvbnQtd2VpZ2h0Om5vcm1hbDtmb250LXNpemU6MzczLjI3OXB4O2xpbmUtaGVpZ2h0OjEuMjU7Zm9udC1mYW1pbHk6c2Fucy1zZXJpZjtmaWxsOiMxZGIzZTc7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjkuMzMxOTkiPjxwYXRoCiAgICAgZD0iTSAzNzAuODc2MzEsMjI1Ljg5MDMzIEggMjM5Ljg1NTM4IHEgMC4zNzMyOCwyMC4xNTcwNyA3LjgzODg2LDMxLjM1NTQzIDcuODM4ODYsMTAuODI1MSAyNi44NzYwOSwxMC44MjUxIDI0LjI2MzEzLDAgMzIuODQ4NTUsLTE5LjQxMDUxIGggNTguOTc4MDggcSAtOS4zMzE5OCwyOC43NDI0OCAtMzMuOTY4MzksNDUuOTEzMzEgLTI0LjYzNjQxLDE2Ljc5NzU2IC02MC40NzEyLDE2Ljc5NzU2IC00MC42ODc0MSwwIC02Ni4wNzAzOCwtMjIuNzcwMDIgLTI1LjAwOTY5LC0yMi43NzAwMiAtMjUuMDA5NjksLTY1LjMyMzgyIDAsLTQ2LjY1OTg4IDI5Ljg2MjMyLC04MC4yNTQ5OSAyOS44NjIzMiwtMzMuOTY4MzggNzUuNzc1NjQsLTMzLjk2ODM4IDMwLjIzNTU5LDAgNTEuMTM5MjIsMTIuNjkxNDggNDQuNDIwMiwyNy45OTU5MyAzMy4yMjE4MywxMDQuMTQ0ODQgeiBNIDI4NS43Njg3LDE1MS45ODEwOSBxIC0xNC4xODQ2LDAgLTI1LjAwOTcsMTAuMDc4NTMgLTEwLjgyNTA5LDEwLjA3ODUzIC0xNi4wNTA5OSwyNy42MjI2NSBoIDcxLjY2OTU2IHEgMC43NDY1NiwtMTYuNzk3NTYgLTcuMDkyMywtMjcuMjQ5MzcgLTcuNDY1NTgsLTEwLjQ1MTgxIC0yMy41MTY1NywtMTAuNDUxODEgeiIKICAgICBzdHlsZT0iZm9udC1zdHlsZTppdGFsaWM7Zm9udC12YXJpYW50Om5vcm1hbDtmb250LXdlaWdodDpib2xkO2ZvbnQtc3RyZXRjaDpub3JtYWw7Zm9udC1mYW1pbHk6J05ldWUgSGFhcyBHcm90ZXNrIERpc3BsYXkgUHJvJzstaW5rc2NhcGUtZm9udC1zcGVjaWZpY2F0aW9uOidOZXVlIEhhYXMgR3JvdGVzayBEaXNwbGF5IFBybyBCb2xkIEl0YWxpYyc7ZmlsbDojMWRiM2U3O2ZpbGwtb3BhY2l0eToxO3N0cm9rZS13aWR0aDo5LjMzMTk5IgogICAgIGlkPSJwYXRoOTMxIiAvPjxwYXRoCiAgICAgZD0ibSAzNzQuMjM1NTQsMzA1Ljc3MjAzIDM2Ljk1NDYyLC0xOTEuMTE4ODQgaCA1Ny44NTgyNSBsIC01Ljk3MjQ3LDMwLjIzNTYgaCAxLjExOTg0IHEgMjUuMDA5NjksLTM1LjgzNDc4IDYxLjU5MTAzLC0zNS44MzQ3OCAyOS40ODkwNCwwIDQzLjY3MzY0LDIxLjY1MDE4IDE0LjU1Nzg4LDIxLjI3NjkgNy44Mzg4Niw1Ny40ODQ5NiBMIDU1NC41MjkyOSwzMDUuNzcyMDMgSCA0OTQuODA0NjYgTCA1MTYuODI4MTIsMTkyLjY2ODUgcSA2LjcxOTAyLC0zNC4zNDE2NyAtMjIuMzk2NzQsLTM0LjM0MTY3IC0xNC45MzExNiwwIC0yNS43NTYyNSwxMS45NDQ5MyAtMTAuODI1MDksMTEuOTQ0OTMgLTE0LjU1Nzg4LDMwLjYwODg4IGwgLTIwLjE1NzA3LDEwNC44OTEzOSB6IgogICAgIHN0eWxlPSJmb250LXN0eWxlOml0YWxpYztmb250LXZhcmlhbnQ6bm9ybWFsO2ZvbnQtd2VpZ2h0OmJvbGQ7Zm9udC1zdHJldGNoOm5vcm1hbDtmb250LWZhbWlseTonTmV1ZSBIYWFzIEdyb3Rlc2sgRGlzcGxheSBQcm8nOy1pbmtzY2FwZS1mb250LXNwZWNpZmljYXRpb246J05ldWUgSGFhcyBHcm90ZXNrIERpc3BsYXkgUHJvIEJvbGQgSXRhbGljJztmaWxsOiMxZGIzZTc7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlLXdpZHRoOjkuMzMxOTkiCiAgICAgaWQ9InBhdGg5MzMiIC8+PHBhdGgKICAgICBkPSJtIDY1My44MjA5MywzMDguMDExNzEgcSAtNjQuNTc3MjYsMCAtNTIuNjMyMzQsLTU4Ljk3ODA4IGwgMTguNjYzOTUsLTk2LjMwNTk4IGggLTI0LjI2MzEzIGwgNy40NjU1OCwtMzguMDc0NDYgaCAyNC4yNjMxMyBsIDExLjU3MTY1LC02MC40NzExOTcgaCA1OC42MDQ4IGwgLTExLjk0NDkyLDYwLjQ3MTE5NyBoIDMzLjk2ODM4IGwgLTcuNDY1NTgsMzguMDc0NDYgaCAtMzMuOTY4MzggbCAtMTcuMTcwODQsODkuMjEzNjggcSAtMS44NjYzOSwxMS4xOTgzNyAxLjQ5MzEyLDE1LjY3NzcxIDMuNzMyNzksNC40NzkzNSAxNC41NTc4OCw0LjQ3OTM1IDkuNzA1MjUsMCAxNC4xODQ2LC0wLjc0NjU2IGwgLTguNTg1NDIsNDMuMzAwMzcgcSAtOS4zMzE5NywzLjM1OTUxIC0yOC43NDI0OCwzLjM1OTUxIHoiCiAgICAgc3R5bGU9ImZvbnQtc3R5bGU6aXRhbGljO2ZvbnQtdmFyaWFudDpub3JtYWw7Zm9udC13ZWlnaHQ6Ym9sZDtmb250LXN0cmV0Y2g6bm9ybWFsO2ZvbnQtZmFtaWx5OidOZXVlIEhhYXMgR3JvdGVzayBEaXNwbGF5IFBybyc7LWlua3NjYXBlLWZvbnQtc3BlY2lmaWNhdGlvbjonTmV1ZSBIYWFzIEdyb3Rlc2sgRGlzcGxheSBQcm8gQm9sZCBJdGFsaWMnO2ZpbGw6IzFkYjNlNztmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6OS4zMzE5OSIKICAgICBpZD0icGF0aDkzNSIgLz48cGF0aAogICAgIGQ9Ik0gOTAxLjY3NzIxLDIyNS44OTAzMyBIIDc3MC42NTYyOCBxIDAuMzczMjgsMjAuMTU3MDcgNy44Mzg4NiwzMS4zNTU0MyA3LjgzODg2LDEwLjgyNTEgMjYuODc2MDksMTAuODI1MSAyNC4yNjMxNCwwIDMyLjg0ODU1LC0xOS40MTA1MSBoIDU4Ljk3ODA4IHEgLTkuMzMxOTcsMjguNzQyNDggLTMzLjk2ODM5LDQ1LjkxMzMxIC0yNC42MzY0MSwxNi43OTc1NiAtNjAuNDcxMTksMTYuNzk3NTYgLTQwLjY4NzQxLDAgLTY2LjA3MDM4LC0yMi43NzAwMiAtMjUuMDA5NywtMjIuNzcwMDIgLTI1LjAwOTcsLTY1LjMyMzgyIDAsLTQ2LjY1OTg4IDI5Ljg2MjMyLC04MC4yNTQ5OSAyOS44NjIzMiwtMzMuOTY4MzggNzUuNzc1NjQsLTMzLjk2ODM4IDMwLjIzNTYsMCA1MS4xMzkyMiwxMi42OTE0OCA0NC40MjAyLDI3Ljk5NTkzIDMzLjIyMTgzLDEwNC4xNDQ4NCB6IE0gODE2LjU2OTYsMTUxLjk4MTA5IHEgLTE0LjE4NDYsMCAtMjUuMDA5NjksMTAuMDc4NTMgLTEwLjgyNTA5LDEwLjA3ODUzIC0xNi4wNTEsMjcuNjIyNjUgaCA3MS42Njk1NyBxIDAuNzQ2NTYsLTE2Ljc5NzU2IC03LjA5MjMsLTI3LjI0OTM3IC03LjQ2NTU4LC0xMC40NTE4MSAtMjMuNTE2NTgsLTEwLjQ1MTgxIHoiCiAgICAgc3R5bGU9ImZvbnQtc3R5bGU6aXRhbGljO2ZvbnQtdmFyaWFudDpub3JtYWw7Zm9udC13ZWlnaHQ6Ym9sZDtmb250LXN0cmV0Y2g6bm9ybWFsO2ZvbnQtZmFtaWx5OidOZXVlIEhhYXMgR3JvdGVzayBEaXNwbGF5IFBybyc7LWlua3NjYXBlLWZvbnQtc3BlY2lmaWNhdGlvbjonTmV1ZSBIYWFzIEdyb3Rlc2sgRGlzcGxheSBQcm8gQm9sZCBJdGFsaWMnO2ZpbGw6IzFkYjNlNztmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6OS4zMzE5OSIKICAgICBpZD0icGF0aDkzNyIgLz48L2c+PC9zdmc+Cg==';
const jungle=layer(960,160,()=>{
let grad=g.createLinearGradient(0,0,0,140);
['#207bb2','#5ec8db','#ffdf9e','#fcac77'].forEach((f,i)=>grad.addColorStop(i/3,f));box(0,0,960,160,grad);
for(let y=-17;y<=17;y++){let w=Math.sqrt(289-y*y);box(122-w,48+y,2*w,1,'#ffefb4')}
for(let j=0;j<36;j++){let x=rnd()*960,y=rnd()*74;for(let i=0;i<8;i++)box(x+rnd()*40,y+rnd()*7,6+rnd()*45,1+rnd()*4,'#fff2d680')}
for(let j=0;j<3;j++)for(let x=0;x<960;x++){
let h=80+j*14+Math.sin(x*.027+j)*14+Math.sin(x*.07)*4+rnd()*3;
box(x,h,1,160,['#829aa8','#547d88','#306377'][j])}
function cliff(x,w,y){
for(let i=0;i<w;i++){
let k=Math.min(i,w-i),h=y+Math.max(0,19-k)*3+Math.sin(i*.11)*2+Math.sin(i*.04)*4+rnd()*3;
box(x+i,h,1,138,['#593e50','#805052','#aa6351','#c27656','#764559'][Math.floor(2+Math.sin(i*.28)*1.4+Math.sin(i*.7)*.55)]);
box(x+i,h,1,4+rnd()*6,'#174641');box(x+i,h-1,1,3+rnd()*3,'#609946');box(x+i,h-2,1,2,'#b7cd61');
for(let j=0;j<6;j++)box(x+i,h+rnd()*78,1,3+rnd()*25,rnd()<.5?'#2d2f4a77':'#ffbb7e44');
box(x+i,94+rnd()*18,1,56,'#285c6266')
}}
cliff(5,95,46);cliff(249,187,23);cliff(505,245,43);cliff(770,166,24);
for(let j=0;j<3;j++)for(let x=0;x<960;x++){
let y=112+j*11+Math.sin(x*.032+j)*7+Math.cos(x*.13)*3+rnd()*5;
box(x,y,1,63,['#327574','#1e6259','#104146'][j]);box(x,y,1,2+rnd()*4,['#7aa876','#4b985a','#288048'][j])}
for(let i=0;i<28;i++){let x=rnd()*960,y=36+rnd()*50;poly('#20384c',x-4,y-1,x,y,x+4,y-2,x,y+2)}
});
function waterfall(x){
for(let j=0;j<95;j++){
let d=j/95,X=x+Math.sin(j*.08)*2+Math.floor(d*d*6),w=6+Math.floor(d*d*9);
box(X-w-3,23+j,w*2+7,1,'#a3dfe66b');box(X-w,23+j,2*w,1,'#abe2ec');
for(let k=0;k<4;k++)box(X-w+Math.floor((k+.25)*w*.5+Math.sin(j*.2+clock*3+k)),23+j,2,1,(j-clock*75+k*13+50000)%19<13?'#f3ffff':'#cbeff6')
}
for(let j=0;j<36;j++)box(x-35+j*2,111+Math.sin(j*6.7+clock*2)*5,12,5,'#d2ffff42')
}
const rocks=[0,1,2,3].map(k=>layer(96,96,()=>{
box(0,0,96,96,'#423544');
for(let i=0;i<95;i++){let x=rnd()*96,y=rnd()*96,w=rnd()*22+4;box(x,y,w,rnd()*21,['#69565a','#826353','#564554','#a16e54'][i%4]);box(x,y,w,2,'#bc9169')}
for(let j=0;j<5;j++)for(let i=0;i<45;i++){let x=rnd()*96,y=j*3+rnd()*10;box(x,y,3+rnd()*10,3+rnd()*14,'#174740');box(x,y,7,5,'#46813a');box(x,y,4,2,'#a0c749')}
for(let i=0;i<15;i++){let x=rnd()*96;box(x,0,2,10+rnd()*52,'#265434');box(x,11+rnd()*14,3,3,k===2?'#ff6651':gold)}
}));
function danceFrame(kind,frame,mist=true){
return layer(96,96,()=>{
const star=kind===0,t=frame*Math.PI/12,s=Math.sin(t),up=Math.abs(Math.cos(t)),x=48+Math.round(5*s),y=~~(4+up*4),skin=['#e7a078','#bf744e','#efad77','#914c36'][kind],bright=['#ffcca0','#f8ac78','#ffdb9c','#d78756'][kind],shirt=star?'#fff6dc':'#1176ef',dark=star?'#b7b3bc':'#122b98',hair='#331d25';
function limb(x1,y1,x2,y2,w,f){let N=Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1);for(let i=0;i<=N;i++)box(Math.round(x1+(x2-x1)*i/N)-w/2,Math.round(y1+(y2-y1)*i/N)-w/2,w,w,f)}
function smoke(front){
for(let i=0;i<38;i++){let a=i*.49+t*2,r=27+9*Math.cos(i*.4+t),X=x+Math.cos(a)*r,Y=88-((i*5+frame*4)%96)+Math.sin(a)*6;
if((Math.sin(a)>0)!==front)continue;
let w=4+(i%5)*2;box(X-w/2,Y,w,6,'#d5faff55');box(X-w/2+2,Y-2,w-2,5,'#f6ffff55');box(X,Y-4,3,2,'#fffceaac')
}}
if(star&&mist)smoke(false);
for(let a of [-1,1]){
let lift=Math.max(0,s*a),fx=48+a*(11+Math.round(5*lift)),fy=91-Math.round(lift*11),kx=fx+Math.round(4*s),ky=74-5*lift;
for(let w of [12,9]){let f=w===12?ink:star?'#353052':'#224278';limb(x+a*7,59,kx,ky,w,f);limb(kx,ky,fx,fy-3,w-2,f)}
box(fx-5+(a<0?-3:0),fy-2,13,5,ink);box(fx-5+(a<0?-3:0),fy-2,13,3,star?gold:'#fcf5d4');
let v=Math.cos(t+a*.9),ex=x+a*(24+Math.round(v*3)),ey=40+y+Math.round(10*v),hx=ex+a*Math.round(6+4*s),hy=ey-15+Math.round(7*v);
for(let w of [12,9]){limb(x+a*12,36+y,ex,ey,w,w===12?ink:shirt);limb(ex,ey,hx,hy,w-3,w===12?ink:star?shirt:skin)}
box(hx-4,hy-5,8,9,skin);box(hx-3,hy-7,6,7,bright);box(hx-2,hy-9,2,4,bright)
}
g.save();g.translate(x,y);
if(star)poly(hair,-19,47,-16,12,-10,2,5,0,17,9,23,45,12,41);
poly(ink,-18,33,-7,27,8,27,18,34,15,59,-15,59);
poly(shirt,-16,34,-6,29,6,29,16,34,13,57,-13,57);
box(-13,38,3,18,dark);box(11,37,3,19,dark);box(-12,55,24,2,dark);
poly(skin,-6,27,6,27,0,star?44:35);
if(!star){box(-13,37,26,10,'white');if(emblem.naturalWidth)g.drawImage(emblem,-12,38,24,8);else label('VENTE',0,45,7,dark,'center')}
else{poly('#ead8be',-10,32,-2,45,-9,40);poly('#ead8be',9,32,1,45,8,40);[gold,'#164cce',red].forEach((f,i)=>box(6,37+i*2,6,2,f));box(-1,47,2,2,gold);box(-1,52,2,2,gold)}
g.translate(Math.round(s*2),0);
poly(hair,-15,19,-14,8,-7,1,7,1,14,8,14,20,7,28,-7,28);
poly(skin,-12,12,-9,6,3,4,12,12,10,24,4,30,-5,30,-12,22);
poly(bright,-10,11,-7,6,2,5,8,11,7,19,0,22,-9,20);
for(let a of [-1,1]){let X=a*6;box(X-3,13,6,1,hair);box(X-2,12,4,1,hair);box(X-3,16,6,2,'white');box(X-2,15,3,3,ink)}
box(-2,20,4,1,'#a65445');poly('#9a3344',-7,23,7,22,3,27,-3,27);box(-4,23,9,2,'#fff9d9');
if(star){
poly(hair,-16,16,-11,6,-3,1,6,1,13,6,18,22,22,39,14,33,9,11,2,5,-9,9,-11,16,-12,35,-18,46,-16,26);
poly('#704338',-15,19,-11,7,-2,3,-10,10,-15,35);poly('#633b34',4,3,13,9,17,30,12,14);box(11,21,2,5,gold);box(-13,21,2,5,gold)
}else{
poly(ink,-18,10,-19,5,-11,0,7,-3,17,3,15,10,4,9,-10,12);
poly('#155aea',-17,8,-16,5,-9,1,6,-1,15,4,13,8,3,7,-9,10);box(-10,3,14,2,'#54bdff');box(7,3,4,4,gold)}
g.restore();if(star&&mist)smoke(true)
})}
const steps=[];
function dancer(e){let n=(Math.floor(clock*16.5)+e.phase)%24,k=e.kind*24+n;return steps[k]??=danceFrame(e.kind,n)}
function soundDeck(){
if(flash>0){for(let j=0;j<3;j++){c.beginPath();c.arc(240,135,8+j*9+(1-flash/.09)*20,0,Math.PI*2);c.strokeStyle='#8efaff';c.lineWidth=2;c.stroke()}}
poly(ink,174,265,191,203,289,203,306,265);poly('#443760',180,257,193,206,287,206,300,257);
box(208,210,64,29,ink);for(let i=0;i<14;i++){let h=5+~~(17*Math.abs(Math.sin(clock*6+i*.5)));box(212+i*4,235-h,3,h,i%2?'#57f7f0':'#ff69a9')}
for(let x of [198,282]){box(x-6,214,13,22,ink);box(x-4,218,9,9,gold);box(x-4,230,9,3,'#40e7eb')}
}

let state='menu',keys={},p,enemies,wave,score,ammo,hp,reload,delay,flash,hurt,radio,clock,bob,hit,rest,fire=false,muted=false,ac,last=0;
const clip=new Audio('voces/capriles.wav');
const musicPanel=$('#musicPanel'),musicButton=$('#music'),petare=new Audio('musica/caracas.mp3');
const jeru=new Audio('musica/salto-angel.mp3');
let track=petare;jeru.loop=petare.loop=true;
function choose(n){
 Llano.stop();main.classList.toggle('llano',n===5);
 nearCap=false;
 $('#voiceRow').hidden=n!==4;
 tune(-1);
 track.pause();track.currentTime=0;level=n;main.classList.toggle('dance',n===2);grid=n===4?liveMap:n===3?square:n===2?tepui:caracas;track=n===4?voice:n===3?hava:n===2?jeru:petare;
 main.classList.toggle('race',n===3);refill.textContent=n===5?'↑':n===3?'$':'R';refill.setAttribute('aria-label',n===5?'Saltar':n===3?'Tienda':'Recargar');
 $('#musicStatus').textContent=n===5?'Chávez · Patria querida':n===4?'Nacho · Perro Mujeriego (Sandman Version)':n===3?'Hava Nagila':n===2?'Master KG · Jerusalema (feat. Nomcebo)':'El Prieto · Petare Barrio de Pakistan';
 $('#musicOn').parentElement.lastChild.textContent=n===5?' VOZ DEL ESPÍRITU':n===4?' MÚSICA · 0:50 ↻':n!==1?' MÚSICA · 0:00 ↻':' MÚSICA · 1:12 ↻';
 $('#shoot').setAttribute('aria-label',n===5?'Mantén para mirar atrás':n===2?'Pulso musical':'Disparar');
 foot.innerHTML=n===5?(touch?'PALANCA PARA ESQUIVAR · ↑ SALTAR · OJO PARA MIRAR ATRÁS':'A/D ESQUIVAR · W SALTAR · MANTÉN ESPACIO PARA MIRAR ATRÁS'):n===4?(touch?'DESLIZA PARA GIRAR · ◎ CORTA LA SEÑAL · R RECARGA':'WASD MOVER · RATÓN GIRAR · CLIC CORTAR SEÑAL · R RECARGA'):n===3?'RECOGE 11 MONEDAS  ·  ◎ ATACA  ·  R TIENDA':n===2?(touch?'DESLIZA PARA GIRAR  ·  ◎ PULSO MUSICAL  ·  R RECARGA':'WASD MOVER  ·  RATÓN GIRAR  ·  CLIC PULSO MUSICAL  ·  R RECARGA'):originalFoot;
}
const originalFoot=foot.innerHTML;

let enabled=true,volume=100;
function mix(){if(level===5)return Llano.audio();fadeBeat();voiceLevel();if(level===1)capMix();else if(level!==4)track.volume=muted?0:volume/100}
function syncMusic(){
 setupPetare();
 beat();
 if(level===5)return Llano.audio();
 mix();
 if(level===4){syncVoice();return}
 if(state==='play'&&enabled)track.play().catch(e=>{if(e.name!=='AbortError')$('#musicStatus').textContent='Pulsa Continuar para activar la música.'});
 else track.pause()
}
function musicState(s){musicPanel.hidden=true;syncMusic();if(s==='win'||s==='lose')track.currentTime=0}
musicButton.onclick=()=>{if(state==='play')mode('pause');musicPanel.hidden=!musicPanel.hidden};
$('#voiceOn').onchange=e=>{voicesOn=e.target.checked;syncVoice();mix()};
$('#musicOn').onchange=e=>{enabled=e.target.checked;musicButton.textContent=enabled?'♫':'×';syncMusic()};
$('#volume').oninput=e=>{volume=+e.target.value;$('#volText').textContent=volume+'%';mix()};
function beep(freq,dur=.1,type='square',vol=.045){if(muted||!ac)return;let o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*.28,ac.currentTime+dur);v.gain.value=vol;v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+dur);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+dur)}
clip.onended=()=>{radio=0;nearCap=false;mix()};
function playPhrase(){clip.muted=muted;clip.play().catch(()=>{})}
function cameo(){nearCap=true;radio=clip.duration||3.74;mix();clip.currentTime=0;playPhrase()}
const picker=$('#picker'),levels=$('#levels'),back=$('#back');
function closePicker(){picker.hidden=true;levels.focus()}
function openPicker(){
 if(state==='play')return;
 musicPanel.hidden=true;picker.hidden=false;
 picker.querySelector('[data-level="'+level+'"]').focus()
}
levels.onclick=openPicker;back.onclick=closePicker;
const cards=[
 ['Caracas','Oleadas de zombis',gold,()=>{g.drawImage(city,0,-32);g.drawImage(monster,12,5,129,136)}],
 ['Salto Ángel','Bailoterapia',cyan,()=>{g.drawImage(jungle,-200,0);g.drawImage(danceFrame(0,4),-7,0,140,140)}],
 ['La plaza','Carrera de monedas','#ee98ff',()=>{g.drawImage(plaza,-74,0);g.drawImage(elves[11],2,3,110,136);g.drawImage(coin,94,74,38,38)}],
 ['En vivo','Corta las señales',pink,()=>{g.drawImage(night,-216,0);g.drawImage(host(1),47,-1,111,135);g.drawImage(host(0),-16,-5,123,150)}],
 ['Barinas','PRUEBA · Huye de Chávez', '#ff9963', Llano.icon]
];
cards.forEach(([title,text,color,draw],i)=>{
 let el=document.createElement('button');el.dataset.level=i+1;
 el.style.setProperty('--accent',color);
 el.innerHTML='<img alt=""><div><small>NIVEL 0'+(i+1)+'</small>'+title.toUpperCase()+'<span>'+text+'</span></div>';
 el.querySelector('img').src=layer(144,128,draw).toDataURL();
 el.onclick=()=>{picker.hidden=true;el.blur();choose(i+1);state='menu';btn.click()};
 $('#choices').append(el)
});
function spawn(){nearCap=false;capMix();wave++;rest=0;hp=Math.min(100,hp+25);ammo=15;reload=0;enemies=[];for(let [x,y] of level===2?[[7,8],[5,8],[9,8],[4,6],[10,5],[7,3],[1,3],[13,3],[2,12],[12,12],[6,1],[1,8],[13,7]]:[[7,8],[4,7],[10,6],[7,2],[1,3],[13,2],[2,12],[12,12],[6,1],[11,4],[1,8],[13,7]]){if(Math.hypot(p.x-x-.5,p.y-y-.5)<3)continue;enemies.push({kind:1+enemies.length%3,phase:enemies.length*5,x:x+.5,y:y+.5,h:2,cool:0,stun:0});if(enemies.length>=2+wave*2)break}Object.assign(enemies[0],{kind:0,boss:true,h:5+wave,spoken:false});beep(750,.4)}
let safeL=0,safeR=0;
if(touch)document.body.style.setProperty('--sky','url('+city.toDataURL()+')');
function fitScreen(){
 if(!touch)return;
 const wide=state==='play'&&matchMedia('(min-aspect-ratio:16/9)').matches;
 const width=wide?Math.max(480,2*Math.round(135*main.clientWidth/main.clientHeight)):480;
 if(cv.width!==width){cv.width=width;c.imageSmoothingEnabled=false}
 safeL=safeR=0;
 if(wide){
 const pos=getComputedStyle($('#touch')),scale=width/main.clientWidth;
 safeL=Math.max(0,Math.round(parseFloat(pos.left)*scale-width*.04));
 safeR=Math.max(0,Math.round(parseFloat(pos.right)*scale-width*.04))
 }
}
if(touch)new ResizeObserver(fitScreen).observe(main);
let frameId=0;function mode(s){main.classList.remove('home');cancelAnimationFrame(frameId);state=s;resetPad();musicState(s);let play=s==='play';market();picker.hidden=true;levels.hidden=play;levels.classList.add("secondary");levels.textContent="☰ NIVELES";btn.hidden=foot.hidden=play;main.classList.toggle('play',play);fitScreen();$('#pause').hidden=!play;keys={};fire=false;
if(play){if(radio>0&&!clip.ended)playPhrase();btn.blur();if(!touch)cv.requestPointerLock?.()?.catch(()=>{});last=performance.now();frameId=requestAnimationFrame(loop)}
else{document.exitPointerLock?.();clip.pause();btn.textContent=s==='pause'?'▶ CONTINUAR':'▶ REINTENTAR';if(level===5)return Llano.end(s);if(level===4){c.drawImage(night,0,0,480,270);c.drawImage(host(1),265,22,173,210);c.drawImage(host(0),340,12,176,215)}else if(level===3){c.drawImage(plaza,0,0,480,150,0,0,480,270)}else if(level===2){c.drawImage(jungle,0,0,480,150,0,0,480,270);c.drawImage(danceFrame(0,4),232,8,251,251)}else c.drawImage(cover,0,0);box(25,44,261,134,'#100b1cf5');label(s==='pause'?'PAUSA':s==='win'?'¡VICTORIA!':'FIN DEL JUEGO',36,102,29,gold);label(level===4?'SEÑALES CORTADAS  '+score+'/5':level===3?'TÚ '+score+'   •   AGENTES M '+theirs:'OLEADA '+wave+'/3   •   '+score+(level===4?' / 5 SEÑALES':level===2?' PUNTOS':' BAJAS'),37,139,12)}}
btn.onclick=()=>{ac??=new AudioContext();ac.resume();
if(state==='menu'&&!muted)for(let [i,freq] of [330,494,660,988].entries()){
 const osc=ac.createOscillator(),gain=ac.createGain(),start=ac.currentTime+i*.072;
 osc.type='triangle';osc.frequency.value=freq;gain.gain.setValueAtTime(.09,start);gain.gain.exponentialRampToValueAtTime(.001,start+.22);
 osc.connect(gain).connect(ac.destination);osc.start(start);osc.stop(start+.24)
}if(state!=='pause'){p={x:7.5,y:12.5,a:-Math.PI/2};wave=score=delay=flash=hurt=radio=clock=bob=hit=0;hp=100;if(level===5)Llano.reset();else if(level===4)liveStart();else if(level===3)raceStart();else spawn()}mode('play')};
$('#pause').onclick=()=>mode('pause');
$('#sound').onclick=()=>{muted=!muted;clip.muted=muted;mix();$('#waves').style.display=muted?'none':'';beep(680)};
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
onkeydown=e=>{let k=e.key.toLowerCase();
if(!picker.hidden){
 const options=[...picker.querySelectorAll('[data-level]')],i=options.indexOf(document.activeElement);
 if(k==='escape'){e.preventDefault();closePicker()}
 else if(/^[1-5]$/.test(k)){e.preventDefault();options[+k-1].click()}
 else if(k.startsWith('arrow')){e.preventDefault();options[(Math.max(i,0)+({arrowright:1,arrowleft:4,arrowup:3,arrowdown:2}[k]))%5].focus()}
 else if(k==='tab'){e.preventDefault();[...options,back][((i<0?4:i)+(e.shiftKey?5:1))%6].focus()}
 return
}
if(k==='enter'&&state==='menu'){e.preventDefault();openPicker();return}
if(k==='enter'&&state!=='play'&&document.activeElement?.tagName==='BUTTON')return;
if(level===3&&state==='play'&&(k==='r'||k==='b')){mode('pause');return}if(k==='m')$('#sound').click();else if(k==='escape'&&state==='play')mode('pause');else if(e.key==='Enter'&&state!=='play'){e.preventDefault();btn.click()}else if(state==='play'){keys[k]=1;if(k===' ')e.preventDefault()}};
onkeyup=e=>keys[e.key.toLowerCase()]=0;
onblur=()=>{if(state==='play')mode('pause')};
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&state==='play')mode('pause')};
const stick=$('#stick'),knob=$('#knob'),shoot=$('#shoot'),refill=$('#reload');
let axisX=0,axisY=0,stickId=null,lookId=null,shotId=null,lastX=0,tapShot=false,tapReload=false;
function resetPad(){axisX=axisY=0;stickId=lookId=shotId=null;tapShot=tapReload=false;knob.style.transform='';shoot.classList.remove('held')}
function steer(e){
 const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
 const radius=r.width*.31,d=Math.hypot(x,y),scale=Math.max(radius,d);
 axisX=d<radius*.13?0:x/scale;axisY=d<radius*.13?0:y/scale;
 knob.style.transform='translate('+axisX*radius*.85+'px,'+axisY*radius*.85+'px)'
}
stick.onpointerdown=e=>{if(stickId!==null)return;stickId=e.pointerId;stick.setPointerCapture(stickId);steer(e)};
stick.onpointermove=e=>{if(e.pointerId===stickId)steer(e)};
function aim(e){if(lookId===null){lookId=e.pointerId;lastX=e.clientX;e.currentTarget.setPointerCapture(lookId)}}
cv.onpointerdown=e=>{if(state!=='play')return;if(e.pointerType==='touch')aim(e);else fire=true};
shoot.onpointerdown=e=>{if(shotId!==null)return;shotId=e.pointerId;tapShot=true;shoot.classList.add('held');shoot.setPointerCapture(shotId);aim(e)};
refill.onpointerdown=()=>{tapReload=true};
onpointermove=e=>{if(state!=='play')return;if(document.pointerLockElement||fire&&e.pointerType==='mouse')p.a+=e.movementX*.003;
if(e.pointerId===lookId){p.a+=(e.clientX-lastX)*4.6/cv.clientWidth;lastX=e.clientX}};
function release(e){
 if(e.pointerType==='mouse')fire=false;
 if(e.pointerId===lookId)lookId=null;
 if(e.pointerId===stickId){stickId=null;axisX=axisY=0;knob.style.transform=''}
 if(e.pointerId===shotId){shotId=null;shoot.classList.remove('held')}
}
onpointerup=onpointercancel=release;
for(let el of [cv,stick,shoot])el.onlostpointercapture=release;
const wall=(x,y)=>grid[Math.floor(y)]?.[Math.floor(x)]!=='.';
function move(q,x,y){if(!wall(q.x+x+Math.sign(x)*.2,q.y))q.x+=x;if(!wall(q.x,q.y+y+Math.sign(y)*.2))q.y+=y}
function clear(x,y){let n=Math.ceil(Math.hypot(x,y)*16);for(let i=1;i<n;i++)if(wall(p.x+x*i/n,p.y+y*i/n))return false;return true}
const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
function update(dt){
if(level===5){clock+=dt;return Llano.update(dt)}
clock+=dt;delay-=dt;hurt-=dt;hit-=dt;flash-=dt;if(radio>0&&radio<=dt){radio=0;mix()}else radio-=dt;
let key=k=>keys[k]||0;p.a+=(key('arrowright')-key('arrowleft'))*dt*2.6;
let u=-axisY+key('w')-key('s')+key('arrowup')-key('arrowdown'),v=axisX+key('d')-key('a'),a=Math.cos(p.a),b=Math.sin(p.a),speed=dt*3/Math.max(1,Math.hypot(u,v));if(u||v)bob+=dt*11;move(p,(a*u-b*v)*speed,(b*u+a*v)*speed);
let pressed=tapShot,reloading=tapReload;tapShot=tapReload=false;if(level===3)return raceUpdate(dt,pressed||shotId!==null||fire||keys[' '],reloading||keys.r||keys.b);
if(reload>0){reload-=dt;if(reload<=0){ammo=15;beep(410)}}
else if((reloading||keys.r||!ammo)&&ammo<15){reload=1.05;beep(220,.22)}
else if((pressed||shotId!==null||fire||keys[' '])&&delay<=0){delay=level===4?.145:.18;ammo--;flash=.09;if(level===2||level===4)beep(620,.22,'sine',level===4?.045:.11);else{beep(155,.19,'sawtooth',.17);beep(80,.24,'square',.14)}
let best=Infinity,t;for(let e of enemies){let x=e.x-p.x,y=e.y-p.y,z=a*x+b*y;if(z>0&&z<best&&Math.abs(a*y-b*x)<(level===4?.42:.29)+z*.023&&clear(x,y)){t=e;best=z}}
if(t){hit=.11;t.stun=level===4?.043:.12;if(!--t.h){score++;enemies.splice(enemies.indexOf(t),1);beep(330,.28);if(!enemies.length){rest=3.3}}}}
if(level===1&&(!clip.paused||nearCap))checkCap();
if(level===4){spreadHosts(dt);proximity(dt);if(rest>0){rest-=dt;if(rest<=0)return mode('win');return}}
if(rest>0){rest-=dt;if(rest<=0){if(wave===3){
 if(level===2){choose(3);raceStart();syncMusic();resetPad();keys={};fire=false;return}
 choose(2);clip.pause();radio=clock=wave=score=delay=flash=hit=hurt=bob=0;hp=100;p={x:7.5,y:12.5,a:-Math.PI/2};syncMusic();resetPad();keys={};fire=false
}spawn()}return}
let q=[[~~p.x,~~p.y]],dist=Array.from({length:15},()=>Array(15).fill(999));dist[~~p.y][~~p.x]=0;
for(let [x,y] of q)for(let [i,j] of dirs)if(!wall(x+i,y+j)&&dist[y+j][x+i]===999){dist[y+j][x+i]=dist[y][x]+1;q.push([x+i,y+j])}
for(let e of enemies){e.cool-=dt;e.stun-=dt;if(e.stun>0)continue;let x=p.x-e.x,y=p.y-e.y,L=Math.hypot(x,y);
if(level===1&&e.boss&&!e.spoken&&L<3.35&&clear(-x,-y)){e.spoken=true;cameo()}
if(level===4&&e.hold&&L<2.95&&clear(-x,-y))continue;
if(L<(level===4?1.28:.72)&&clear(-x,-y)){if(e.cool<=0&&(level!==4||hurt<=-.7)){e.cool=1.15;hp-=level===4?8:10;hurt=.25;beep(96,.35);if(hp<=0)return mode('lose')}continue}
if(!clear(-x,-y)){let X=~~e.x,Y=~~e.y;for(let [i,j] of dirs)if(dist[Y+j][X+i]<dist[Y][X]){x=X+i+.5-e.x;y=Y+j+.5-e.y;
if(level===4){if(i&&Math.abs(y)>.27)x=0;if(j&&Math.abs(x)>.27)y=0}break}}
let f=dt*(level===4?1.06+e.id*.048:.56+.16*wave)/Math.max(.1,Math.hypot(x,y));move(e,x*f,y*f)
}}
function ribbon(W){
 let color=[null,gold,cyan,'#d19cff',pink][level];
 box(0,246,W,24,'#0c0b1bed');box(0,245,W,1,color);
 for(let side of [-1,1]){
  let x=W/2+side*62;
  for(let k=0;k<3;k++){
   let u=x+side*k*6;poly(k===0?color:'#584567',u,252,u+4,252,u+side*5+4,264,u+side*5,264)
  }
 }
}
let engine64;
function render64(W){
 if(engine64===false)return false;
 try{
  if(!engine64)engine64=motor64(window.THREE);
  return engine64(W)
 }catch(error){console.warn('Modo compatible',error);engine64=false;return false}
}
function render(){
if(level===5)return Llano.draw(cv.width);
const W=cv.width,C=W/2,extra=C-240;let a=Math.cos(p.a),b=Math.sin(p.a),depth=[],offset=((p.a+Math.PI/2)*170%480+480)%480;
if(level===3)return raceRender(W,C,a,b);const dance=level===2,live=level===4;
if(!render64(W)){
if(dance){let start=extra-Math.floor((p.a+Math.PI/2)*960/(2*Math.PI));for(let x=start%960-960;x<W;x+=960){c.drawImage(jungle,x,0);if(x+360>0&&x+280<W)waterfall(x+319)}}
else for(let x=(extra-~~offset)%480-480;x<W;x+=480)c.drawImage(live?night:city,x,live?0:-45);
box(0,135,W,135,live?'#11142d':dance?'#22595b':'#35273a');
for(let j=1;j<136;j++){let z=155/j;box(0,135+j,W,1,(live?'rgba(89,67,172,':dance?'rgba(169,206,99,':'rgba(213,143,103,')+(.38*j/135)+')');if((z%1)<.04)box(0,135+j,W,1,'#19142344');for(let i=0;i<W;i+=3){let x=p.x+z*(a-b*(i-C)/252),y=p.y+z*(b+a*(i-C)/252);if(dance){if(((x*27|0)^(y*29|0))%11===0)box(i,135+j,3,1,'#aad9796b');else if(Math.sin(x*6+y*3)+Math.sin(y*7)>.8)box(i,135+j,3,1,'#48394266')}else if(Math.abs(x-7.5)<.045&&y%2<1)box(i,135+j,3,1,'#efac52');else if(((x*17|0)^(y*23|0))%17===0)box(i,135+j,3,1,'#22142c33')}}
for(let i=0;i<W;i++){
let r=(i-C)/252,x=a-b*r,y=b+a*r,X=~~p.x,Y=~~p.y,dx=Math.abs(1/x),dy=Math.abs(1/y),sx=x<0?-1:1,sy=y<0?-1:1,tx=(x<0?p.x-X:X+1-p.x)*dx,ty=(y<0?p.y-Y:Y+1-p.y)*dy,z,side;
do{side=tx>ty;if(side){Y+=sy;z=ty;ty+=dy}else{X+=sx;z=tx;tx+=dx}}while(grid[Y][X]==='.');
depth.push(z);let h=310/z,top=Math.floor(135-h*.5),u=side?p.x+x*z:p.y+y*z;
if((live||dance)&&(X===0||Y===0||X===14||Y===14))continue;
c.drawImage((live?signs:dance?rocks:walls)[grid[Y][X]],~~(u%1*96),0,1,96,i,top,1,Math.ceil(h));box(i,top,1,h,'rgba(29,12,37,'+Math.min(.75,z*.047+(side?.18:0))+')')
}
for(let e of enemies){let x=e.x-p.x,y=e.y-p.y;e.z=x*a+y*b;e.left=(a*y-b*x)*252/e.z+C}
const drawingOrder=live?orderLive():enemies.slice().sort((x,y)=>y.z-x.z||(x.id||0)-(y.id||0));
for(let e of drawingOrder){if(live){drawLive(e,depth,W);continue}if(e.z<.1)continue;let h=(e.boss?345:281)/e.z,w=h*(dance?1:.61),x=e.left-w/2,y=135+155/e.z-h+Math.sin(clock*9+e.x)*h*.023;
const sprite=dance?dancer(e):e.boss?bossSprite:zombie;c.filter=e.stun>0?'brightness(210%)':'none';for(let i=Math.max(0,Math.ceil(x));i<Math.min(W,x+w);i++)if(depth[i]>e.z)c.drawImage(sprite,~~((i-x)/w*sprite.width),0,1,sprite.height,i,~~y,1,~~h);c.filter='none';
}
c.save();c.translate(extra+~~(Math.cos(bob)*4),~~(Math.sin(bob)*3+Math.max(flash,0)*80+(reload>0?Math.sin(reload*3)*74:0)));
if(live||dance)soundDeck();else{if(flash>0){poly(gold,262,190,241,147,266,166,274,139,280,165,299,149,283,189);box(265,164,12,24,cream)}
poly(ink,213,270,247,224,265,206,304,220,364,270);poly('#9e4b39',218,270,249,231,273,231,285,246,258,270);
poly(ink,256,213,256,179,276,179,341,232,341,270,287,270);
poly('#393148',260,186,276,186,335,236,295,236);
poly('#74637a',260,186,266,186,303,236,296,236);
poly('#241e31',260,193,290,235,290,259,260,212);
for(let i=0;i<5;i++)box(266+i*6,191+i*7,14+i*2,3,ink);
box(264,171,5,15,ink);box(265,173,3,4,red);box(289,218,35,19,ink);box(295,223,22,8,'#524158');box(298,225,15,3,gold);box(301,244,32,22,'#30273a')}c.restore();
}
if(hurt>0)box(0,0,W,270,'rgba(255,20,0,'+hurt*1.5+')');
for(let i of [-1,1]){box(C-1+i*6,134,4,2,hit>0?red:cream);box(C,133+i*6,2,4,hit>0?red:cream)}
c.save();c.translate(safeL,0);box(10,10,51,51,ink);for(let y=0;y<15;y++)for(let x=0;x<15;x++)if(wall(x,y))box(13+x*3,13+y*3,3,3,'#725161');for(let e of enemies)box(12+e.x*3,12+e.y*3,e.boss?5:3,e.boss?5:3,e.boss?gold:red);let X=13+p.x*3,Y=13+p.y*3;poly(gold,X+6*a,Y+6*b,X-2*a+3*b,Y-2*b-3*a,X-2*a-3*b,Y-2*b+3*a);
c.restore();c.save();c.translate(extra,0);box(164,10,152,17,ink);label(live?'CARACAS · EN VIVO':dance?'SALTO ÁNGEL  '+wave+'/3  ·  '+enemies.length:'OLEADA '+wave+'/3  •  ZOMBIS '+enemies.length,240,22,10,gold,'center');
c.restore();ribbon(W);c.save();c.translate(safeL,0);label('✚ '+hp,13,263,14,cream);for(let k=0;k<10;k++){box(66+k*8,255,7,6,'#54223a');box(66+k*8,255,Math.max(0,Math.min(7,(hp-k*10)*.7)),6,hp>25?'#57ecac':red)};c.restore();label(score+(level===4?' / 5 SEÑALES':level===2?' PUNTOS':' BAJAS'),C,262,11,gold,'center');label(reload>0?'RECARGANDO…':ammo+' / 15',W-16-safeR,263,14,cream,'right');
c.save();c.translate(extra,0);let boss=enemies.find(e=>e.boss);
if(boss){box(164,28,152,14,ink);label(dance?'M. CORINA':'CAPRILES',169,38,9,gold);box(224,33,86,5,'#54223a');box(224,33,86*boss.h/(5+wave),5,gold)}
if(live)liveHud();if(dance&&clock<4){box(109,47,262,25,'#102137df');label('CORINALOVERS  ·  BAILOTERAPIA',240,57,9,'#7dfbff','center');label(touch?'Usa ◎ para lanzar pulsos musicales':'Clic para lanzar pulsos musicales',240,68,9,cream,'center')}
if(radio>0){box(82,199,288,37,ink);c.drawImage(bossSprite,2,0,39,35,84,200,39,35);label('CAPRILES  //  PARODIA',240,212,9,gold,'center');label('«Coño que manguangua vale»',240,229,13,cream,'center')}
else if(rest>0){box(151,93,178,25,ink);label(live?'¡FUERA DEL AIRE!':wave===3&&dance?'SIGUE · LA PLAZA':wave===3&&!dance?'SIGUE · SALTO ÁNGEL':'¡OLEADA SUPERADA!',240,110,13,gold,'center')}
c.restore();}
// No avanzar la simulación ni consumir munición mientras se prepara el mapa.
function loop(t){
 if(state!=='play')return;
 if(engine64!==false&&!warmed64.has(level)){
  const progress=engine64?.progress(level)||0;
  const mid=cv.width/2,tint=cards[level-1][2];
  box(0,0,cv.width,270,ink);
  c.drawImage(picker.querySelector('[data-level="'+level+'"] img'),mid-54,36,108,96);
  label('0'+level+'  /  '+cards[level-1][0].toUpperCase(),mid,156,15,tint,'center');
  box(mid-82,171,164,6,'#413755');box(mid-82,171,164*progress,6,tint);
  label('PREPARANDO ESCENARIO  '+Math.floor(progress*100)+'%',mid,197,9,cream,'center');
  last=t;frameId=requestAnimationFrame(loop);return
 }
 const before=level;
 update(Math.max(0,Math.min(.05,(t-last)/1000)));last=t;
 if(state==='play'){
  if(before===level||warmed64.has(level)||engine64===false)render();
  frameId=requestAnimationFrame(loop)
 }
}

let priority64=1;
const warmed64=new Set();
function warm64(){
 if(engine64===false||warmed64.size===5)return;
 const playing=state==='play';
 const next=playing?(rest>0&&level<4&&(level===3||wave===3)?level+1:level):priority64;
 const target=!warmed64.has(next)?next:playing?0:[1,2,3,4,5].find(i=>!warmed64.has(i));
 if(target)try{
  engine64??=motor64(window.THREE);
  if(engine64.warm(target,!playing?5:target===level?8:3))warmed64.add(target)
 }catch(err){console.warn('Modo compatible',err);engine64=false;return}
 if(!target)setTimeout(schedule64,60);
 else if(playing&&target===level)setTimeout(warm64,4);
 else schedule64()
}
function schedule64(){
 if(window.requestIdleCallback)requestIdleCallback(warm64,{timeout:100});
 else setTimeout(warm64,16)
}
for(const option of picker.querySelectorAll('[data-level]')){
 const prioritize=()=>{priority64=Number(option.dataset.level)};
 option.addEventListener('focus',prioritize);option.addEventListener('pointerenter',prioritize)
}
requestAnimationFrame(()=>requestAnimationFrame(schedule64));
