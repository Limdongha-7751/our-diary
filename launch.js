const loadUI=(()=>{
const artModule=(()=>{
// Original vector drawings. All distances use the local SVG viewBox.
// Both actors pivot at the ground between their feet, facing one another.
let serial = 0;
const ink = '#734328', cocoa = '#583222', ginger = 'url(#@fur)', milk = 'url(#@milk)';
const rose = '#ff7993', candy = '#cf5366', ivory = '#fff7e4';
const rep = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
const pen = (f, s, w) => `fill="${f}" stroke="${s}" stroke-width="${w}"`;
const p = (d, f='none', s='none', w=3, extra='') => `<path d="${d}" ${pen(f,s,w)} ${extra}/>`;
const l = (d,s=ink,w=3,extra='') => p(d,'none',s,w,extra);
const e = (x,y,rx,ry,f,s='none',w=3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${pen(f,s,w)}/>`;
const c = (x,y,r,f,s='none',w=3) => e(x,y,r,r,f,s,w);
const rect = (x,y,w,h,r,f,s='none',sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${pen(f,s,sw)}/>`;
const g = (content,cls='',attrs='') => `<g${cls?' class="art-'+cls+'"':''} ${attrs}>${content}</g>`;
const at = (x,y,content,scale=1,rot=0)=>g(content,'',`transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})"`);
const flip = (content)=>g(content,'','transform="scale(-1 1)"');
const both = (content)=>content+flip(content);
const label = (x,y,text,size,color=ink,font='Jua')=>`<text text-anchor="middle" fill="${color}" x="${x}" y="${y}" font-family="${font},sans-serif" font-size="${size}">${text}</text>`;
const grad = (id,a,b,m='')=>`<linearGradient id="@${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/>${m?'<stop offset=".55" stop-color="'+m+'"/>':''}<stop offset="1" stop-color="${b}"/></linearGradient>`;
const defs = grad('sky','#bfe8ed','#fff4de','#e2f4ed')+grad('lawn','#f4f5bb','#c4df90','#e2efab')
  +grad('fur','#e2ac77','#c78252','#dda168')+grad('milk','#fffff2','#ffe4b6','#fff9dc')
  +grad('bow','#ffb1bf','#ff6d89')+grad('scarf','#ffd39a','#fb9461')
  +grad('cottage','#fffad4','#ffdfa3')+grad('cherry','#ff9b99','#e95d70')
  +grad('water','#d0f3ef','#71ccd0')+grad('bed','#c78551','#e4ac73')
  +grad('evening','#a1aff2','#ffe4ca','#ffc4c5')+grad('blush','#ffdde1','#fff5e6')
  +'<radialGradient id="@glow"><stop stop-color="#fff7b4"/><stop offset="1" stop-color="#ffe569" stop-opacity="0"/></radialGradient>'
  +'<radialGradient id="@warm"><stop stop-color="#ffabb1"/><stop offset="1" stop-color="#ff8297" stop-opacity="0"/></radialGradient>'
  +'<filter id="@chalk" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".57" numOctaves="3" stitchTiles="stitch" result="t"/><feColorMatrix in="t" type="saturate" values="0"/></filter>'
  +'<pattern id="@paper" width="108" height="108" patternUnits="userSpaceOnUse"><rect width="108" height="108" filter="url(#@chalk)" opacity=".16"/></pattern>';
function frame(w,h,content,name,cls,extra='',interactive=false) {
  const id = 'ap'+(++serial)+'-';
  return `<svg class="art-svg art-${cls}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="${interactive?'group':'img'}" aria-label="${name}" stroke-linejoin="round" stroke-linecap="round"><defs>${defs+extra}</defs>${content}<rect width="${w}" height="${h}" pointer-events="none" fill="url(#@paper)"/></svg>`.replaceAll('@',id);
}
const heart = (f=rose,s=candy)=>p('M0 10 C-2 9-13 2-12-5 C-11-12-3-13 0-7 C4-13 12-11 12-4 Q12 2 0 10Z',f,s,1.7)
  +l('M-8-5 Q-8-7-6-7','#fff5f0',2);
const glint = (x,y,s=1)=>at(x,y,p('M0-14Q2-1 10 0Q2 1 0 14Q-2 1-10 0Q-2-1 0-14','#fff189','#f0a347',1.6),s);
const shadow = (x,y,w)=>e(x,y,w,w*.129,'#79933d43');
const sprig = (x,y,s=1,r=0)=>at(x,y,p('M0 0Q-15-1-18-16Q-6-16 0 0Q-4-29 4-28Q10-27 4 0Q13-18 21-14Q19-6 4 0Z','#94ba66'),s,r);
const bow = both(p('M2-3 C9-14 23-21 26-11 Q32 4 24 12 Q16 16 2 6Z','url(#@bow)','#914734',3.4)
  +l('M8 0Q15-3 17 0','#de5d77',2.4)+l('M16-9L20-10','#ffe4dd',3))
  +rect(-7,-7,14,15,5,'#ff8da0','#914734',3);

function faceEyes(x,y,closed,isBear,mode='') {
  const eye = e(0,0,5.8,7.6,cocoa)+c(-1.7,-2.6,1.65,'#fffce9');
  const smile = l('M-6 2Q0-7 6 2',cocoa,4.6);
  const tear = e(0,5,7,3.9,'#9ae1f5','#60849d',1.25)+e(-2,4,2,1.2,'#fff');
  return at(0,y,both(at(x,0,(closed?smile:g(eye,'blink'))+(mode==='tears'&&isBear?g(tear,'tears'):''))));
}
const cheek = (x,y,isBear)=>at(x,y,g(
  e(0,0,16.5,9.3,isBear?'#fb9478':'#ffac98')+
  l('M-8 0l2-3M-1 2l2-4M6 2l2-4',isBear?'#e2745e':'#f7827a',2.2),'cheek'));

function bearHead(pose,mode) {
  const close = pose==='hug';
  const ear = at(65,-50,g(
    c(0,0,26,'url(#@fur)',ink,5.1)+c(0,1,14,'#a45f3d')+
    e(-2,4,11,10,'#ffa388')+l('M10-17q6 3 8 7','#f7c790',3.5),'ear'));
  const contour = 'M-92 9C-92-31-61-69-17-72 Q-10-81-6-75 L-5-72 Q5-82 8-72 C48-73 83-44 88-7 C98 14 93 43 76 54 C49 74-26 77-62 61 C-85 52-98 34-92 9Z';
  const smile = l('M0 19v6Q-6 34-13 27M0 25Q6 34 13 26',cocoa,3.55);
  return g(both(ear)+p(contour,ginger,ink,5.25)
    +p('M-87 23 Q-85 52-46 58Q60 75 87 23 Q87 72-19 67 Q-84 64-87 23','#b76f423b')
    +l('M-66-34q7-10 17-14 M-39-53l3-1','#f4bf89',5)
    +at(close?0:10,1,
      both(cheek(60,22,true))+
      (mode==='red'?g(both(e(55,21,32,23,'url(#@warm)')),'red'): '')+
      faceEyes(36,6,close,true,mode)+
      g(e(0,23,26,20,'#ffe6bc')+
      p('M-9 14 Q-11 8 0 8 Q11 8 9 14 Q6 21 0 20 Q-6 21-9 14',cocoa)+e(-2.8,11.5,2.3,1.2,'#fff2cc')+
      (pose==='run'?e(1,29,5,4,cocoa):smile),'mouth')
    ),'head');
}
function hamsterHead(pose) {
  const close=pose==='hug'||pose==='excited';
  const ear = at(50,-37,g(c(0,0,20,'#ffdfaa',ink,4.6)+e(0,2,11,11,'#ffab95'),'ear'));
  return g(both(ear)
    +p('M-65 0 Q-60-55-8-59 Q-6-65 1-60 C33-61 60-44 64-8 C83 15 71 44 47 50 C21 57-29 57-51 49 Q-87 35-65 0Z',milk,ink,5)
    +p('M-60-8C-51-52-24-53-14-55Q-38-49-36-30Q-40-12-60-8 M14-54Q52-49 58-11Q34-14 31-31Q26-48 14-54','#ffdaa4')
    +at(close?0:-6,1,both(cheek(46,21,false))+faceEyes(28,6,close,false)+
      g(p('M-5 10Q0 7 5 10Q4 14 0 14Q-4 14-5 10','#844439')+
      (close?'':p('M-6 21 Q0 34 6 21','#fc8a93','#80432d',2.3))+
      l('M-10 19Q-6 24 0 16Q5 24 10 19','#693824',3.1),'mouth'))
    +at(34,-45,bow,1.14,18),'head');
}
function foot(isBear,seated,lift) {
  const scale = isBear?1:.76;

  const toe = seated||lift?p('M-19 0C-21-26-5-30 8-23C19-17 25 3 16 14C8 25-17 21-19 0Z',isBear?ginger:milk,ink,4.5)
    +e(0,3,9,7,isBear?'#f6b487':'#ffb5a2')+both(c(8,-9,3,'#ef997e'))+c(0,-13,3,'#ef997e'):
    p('M-16-20 Q-20-3-9 0 Q1 3 14 0 Q28-7 17-16 L11-24',isBear?ginger:milk,ink,4.7);
  return lift?at(isBear?31:22,-17,toe,.85*scale,-10):at(isBear?30:22,seated?-18*scale:0,toe,scale,seated?13:0);
}
function scarf(pose) {
  return g(p(pose==='run'?'M-49-75Q-84-57-113-75L-108-61L-121-53Q-90-34-51-58Z':'M-31-73Q-47-41-72-40L-67-55L-79-62Q-62-62-53-82Z','url(#@scarf)',ink,4.2)
    +p('M-55-101 Q-21-82 53-97 Q70-92 54-66 Q3-44-55-67 Q-67-85-55-101Z','url(#@scarf)',ink,4.6)
    +l('M-49-75 Q1-58 49-74','#fff3d0',3,'stroke-dasharray="4 7"')
    +at(-44,-68,heart('#fff4db','#f69258'),.53,15),'scarf');
}
function paw(isBear,angle=0,ext=1,cls='arm') {
  const pawShape = p('M-13-1 C-17 6-20 43-4 47 C17 51 21 20 13 0 Q0-9-13-1',isBear?ginger:milk,ink,4.4)
    +l('M4 40l2-3 M-3 42l1-3',isBear?'#a9613b':'#d89d71',2.3);
  return at(0,0,g(g(pawShape,cls),'',`transform="scale(1 ${ext})"`),isBear?1:.81,angle);
}
function actor(bear,pose='stand',mode='') {
  const sit=pose==='sit'||pose==='picnic', hug=pose==='hug', run=pose==='run', walk=pose==='walk'||pose==='give';
  const bend=hug?(bear?19:-7):sit?12:pose==='plant'?19:bear?5:0;
  const body = bear?
    p('M-44-89C-71-51-69-22-38-14Q6-4 40-15Q71-23 45-93Z',ginger,ink,5)+e(4,-37,32,22,'#f9cf96'):
    p('M-41-68Q-60-30-35-16Q-4-4 33-13Q56-22 40-68Z',milk,ink,4.7)+e(0,-28,27,17,'#fffced');
  const tail = bear?c(-54,-33,13,ginger,ink,4):c(45,-29,10,ivory,ink,4);
  const legs = g(foot(bear,sit,walk&&bear),'step-r')+g(flip(foot(bear,sit,walk&&!bear)),'step-l');
  const reach=pose==='open';
  let arms;
  if (bear) {
    const left = at(-45,-64,paw(true,hug?-77:reach?84:run?-59:sit?-29:walk?27:8,hug?2.25:1,'left'));
    const right = at(44,-67,paw(true,reach?-84:pose==='give'?-113:pose==='plant'?-52:run?55:sit?25:pose==='hand'||pose==='walk'?-62:-52,pose==='hand'||pose==='walk'?1.15:1,'right'));
    arms=left+(hug?'':right);
  } else {
    const left = at(-35,-47,paw(false,hug?83:reach?78:pose==='hand'||pose==='walk'||pose==='water'?81:-64,hug?1.54:pose==='hand'||pose==='walk'?1.35:1,'left'));
    const right = at(34,-47,paw(false,reach?-78:hug?75:pose==='walk'?-20:64,1,'right'));
    arms=left+right;
  }
  const head=at(hug&&bear?7:0,(bear?-149:-105)+bend,
    bear?bearHead(pose,mode):hamsterHead(pose),1,
    bear?(hug?10:pose==='plant'?14:walk?5:sit?-4:3):(hug?-12:pose==='water'?-9:-5));
  return g(tail+(!sit&&!walk?legs:'')+body+
    (bear?at(0,bend,scarf(pose)):'')+head+at(0,bear&&hug?10:0,arms)+(sit||walk?legs:''),
    bear?'bear':'hamster');
}

function blossom(season,stemless=false) {
  const col=['#fffef8','#ff99b4','#ffca36','#ff92a0'][season], rim=['#bd8d6e','#c95b77','#ce8032','#c25864'][season];
  const stem=stemless?'':l('M0 5Q-4 15 0 26','#69914b',3.6)+p('M-1 23Q-14 21-15 11Q-4 11-1 23Q3 12 13 10Q14 21-1 23Z','#95c966','#628f4b',1.9);
  if(season===1) return stem+p('M-13-11Q-9-11-6-7Q-2-17 0-17Q4-16 6-8L13-12Q16 10 0 10Q-15 10-13-11Z',col,rim,2.3)+l('M-10-3Q-8 5-4 5','#ffdaeb',2.9);
  const n=[5,0,11,8][season];
  return stem+rep(n,i=>at(0,0,e(0,-8,season===0?7.5:season===2?4:5,8,col,rim,1.4),1,360*i/n))+c(0,0,11,col)+c(0,0,season===2?8:5,season===2?'#9a5638':'#ffca46')+c(-2,-2,2,'#ffeba1');
}
const monthOf=day=>Number(String(day).slice(5,7));
const season=day=>Math.floor(monthOf(day)%12/3);
function flower(day) {
  return frame(46,52,at(23,20,blossom(season(day)),1,Number(String(day).slice(-2))%2?7:-7),'이 꽃이 핀 날','flower');
}
const cloud = (x,y,s)=>at(x,y,p('M-67 5Q-69-8-49-10Q-46-33-18-26Q6-63 33-26Q56-29 55-9Q82-7 77 7Q72 16 8 15Q-67 19-67 5','#fffdf4')+l('M83 5h11M-76 5h-4','#fffdf4',5),s);
function hillscape(w,h,dusk=false) {
  const layers=rect(0,0,800,302,0,dusk?'url(#@evening)':'url(#@sky)')+
    cloud(195,83,.63)+cloud(593,48,.64)+cloud(69,125,.32)+cloud(747,90,.38)
    +p('M0 153 Q96 90 264 151T616 133Q696 88 800 151V302H0Z','#bfdfb2')
    +p('M0 115 Q114 126 260 166Q388 202 559 162T800 132V302H0Z','#b1d79d')
    +p('M0 178 Q115 159 283 177T800 162V302H0Z','url(#@lawn)')
    +l('M124 83q6-7 13 1q4-9 12-7M111 64q4-4 9 1q3-6 8-4','#9db6ae',2.9);
  return g(layers,'',`transform="scale(${w/800} ${h/302})"`);
}
const shrub=(x,y,s=1)=>at(x,y,
  p('M-67 0Q-77-28-47-31Q-48-48-31-47Q-20-80 9-56Q34-56 36-31Q69-34 68 0Q0 15-67 0Z','#9fc971')
  +p('M-59 0Q-52-34-29-20Q-12-43 1-21Q20-39 35-19Q57-20 60 0Q0 9-59 0Z','#afd67c')
  +l('M-20-44l-6-6M-20-44l-1-9M-20-44l7-7M12-14l-1-5M12-14l4-4','#d0e992',3.6)
  +c(2,-39,3.5,'#ffe790')+c(-37,-17,3,'#fffaca')+c(43,-11,3,'#ffe790'),s);
function tree(x,y,s) {
  return at(x,y,shadow(0,0,63)+
    p('M-13-1Q-4-72-25-103L16-102Q4-44 15-2Q7 5-13-1','#d09462','#a56546',4)+
    l('M-5-42L-7-17','#ffcb94',4)+
    p('M-65-118Q-69-160-39-161Q-31-202 14-187Q46-184 46-158Q78-151 69-112Q94-87 63-67Q49-50 22-65Q0-47-22-66Q-52-51-68-78Q-92-93-65-118Z','#a4ce75','#7da85f',4)
    +p('M-60-122Q-64-157-36-157Q-30-190 8-184Q44-179 42-153Q69-149 62-114Q48-94 28-115Q9-83-14-106Q-38-89-60-122','#c8e686')
    +l('M-50-136Q-46-145-37-144M-26-167Q-18-175-8-174','#eaf6ae',6)
    +sprig(18,-142,.44,6)+sprig(-33,-122,.5,12)+sprig(-1,-80,.48,-5)
    +rep(4,i=>at([-27,28,-50,49][i],[-99,-125,-82,-88][i],c(0,0,7,'#f79277','#c36c54',2)+c(-2,-2,2.2,ivory))),s);
}
const bench=(x,y,s)=>at(x,y,shadow(0,1,65)+both(rect(36,-47,8,47,2,'#b47e56','#956344',3))
  +rect(-55,-50,110,19,5,'#f5c481','#9d6645',3)+rect(-60,-25,120,9,3,'#f5c481','#9d6645',3)
  +both(c(41,-41,2,'#93624d'))+l('M-31-44h19M-6-44h10','#ffe6ae',3.4),s);
function fence(x,y,s) {
  return at(x,y,rect(0,-23,158,10,3,'#e5ad76','#ae794e',3)+rep(7,i=>at(23*i,0,
    p('M0 0V-33L8-41L16-33V0Z','#ffdb9d','#b17d53',3)+c(8,-18,2,'#ae7950'))),s);
}
const mail=(x,y,s)=>at(x,y,shadow(0,0,24)+rect(-5,-43,10,43,2,'#ebb979','#965d40',3)
  +p('M-24-31V-49Q-24-66-9-66H9Q25-66 25-49V-31Z','#ff9085','#97503b',3.7)
  +p('M-24-31V-49Q-24-66-9-66Q5-66 5-49V-31Z','#ffb3a4','#97503b',3.7)
  +l('M-17-53h16','#965443',4)+at(-9,-42,heart('#fff9e0','#fb8b7e'),.4)
  +l('M17-46V-78','#934f38',4)+rect(17,-78,12,8,1,'#f57979','#934f38',3),s);
function cottage(n,x,y,s,animated=false) {
  if(n<100) return '';
  const warm=n===365;
  const window=at(49,-60,c(0,0,24,'#fffbe7','#a45c43',4)+c(0,0,18.5,'#a3d5df','#ca845c',3)
    +(warm?g(c(0,0,48,'url(#@glow)')+c(0,0,17,'#ffdf68'),animated?'lit':''):'')
    +l('M0-18V18M-18 0H18','#fff8e7',3.9));
  const roof=rect(38,-163,26,63,2,'#f28876','#a65446',4)+rect(34,-168,34,13,3,'#fff2cf','#a65446',4)
    +p('M-98-98L-5-177Q0-181 6-176L98-98Q105-91 99-84Q93-77 84-84L0-155L-84-84Q-93-77-99-84Q-105-92-98-98Z','url(#@cherry)','#a54c41',4.4)
    +l('M-84-100L-35-142M-25-151L-11-162','#ffbdb3',5);
  const door=at(-24,0,p('M-27 0V-60A27 27 0 0 1 27-60V0Z','#df9461','#9a513c',4)
    +p('M-19 0V-58A19 19 0 0 1 19-58V0Z','#efae72','#c7744b',2.6)+c(10,-28,4,'#ffe193','#97533c',2.6)
    +at(0,-54,heart('#ff786d','#a8543c'),.85));
  const garland=at(-24,-97,both(l('M-38 16Q-38-8-2-2','#75a457',5)
    +at(-31,2,blossom(0,true),.51)+at(-18,-3,heart('#ff8f96'),.58))
    +c(0,-3,10,'#fff9d2','#ad7541',2)
    +(warm?g(at(0,-5,blossom(3,true),.91),animated?'ornament':''):''));
  return at(x,y,shadow(0,2,103)
    +(n>=200?p('M-84-4V-90L0-163L84-90V-4Z','url(#@cottage)','#b67c4d',4)+window+at(0,-127,heart(),.91):'')
    +both(rect(73,-93,12,89,2,'#d58f58','#9d603e',3))
    +(n<200?both(rect(40,-101,10,86,2,'#deb06f','#9d603e',3)):'')
    +(n>=300?roof+door:'')
    +(n>=364?garland:'')
    +rect(-91,-10,182,12,4,'#f6c381','#9a6240',4)+rect(-58,-4,69,12,4,'#ffdf9d','#9a6240',4),s);
}
const wateringCan = at(0,0,l('M14-16Q35-17 30-1Q27 11 15 9','#55878d',8)+l('M14-16Q35-17 30-1Q27 11 15 9','#b5e8ea',3)
  +p('M-19 2L-43-21L-34-27L-13-10','url(#@water)','#507477',3.5)+at(-40,-25,rect(-5,-10,10,20,3,'#95dde9','#507477',3),1,43)
  +rect(-20,-20,40,38,6,'url(#@water)','#507477',3.5)+at(0,-1,heart('#ff99a2'),.72),1,-33);
const picnic=at(0,0,p('M-124-33L116-33L185 8L-163 8Z','#f58f87','#ca625f',3)
  +l('M-129-13H135M-88-32L-121 5M-31-32L-47 6M28-32L44 6M89-32L116 6','#ffe9d19c',13));
const basket=at(0,0,l('M-21-31Q0-92 21-31','#9c6038',8)+c(-12,-30,11,'#fa8464','#9c4931')+c(11,-31,12,'#fddf64','#af693b')
  +p('M-32-29H32L25 0H-25Z','#ebb06b','#964925',4)+l('M-28-18H28M-26-8H26M-12-25L-10-3M2-25V-3M15-25L12-3','#be7946',3));
function pair(n) {
  if(n>=100&&n<200) return snug();
  const pose=n<10?'give':n<30||n===365?'sit':n<60?'hand':n<100?'walk':n<300?'picnic':'plant';
  const bx=n<10?-116:-85,hx=n<10?111:87;
  return (pose==='picnic'?picnic:'')+
    at(bx,0,actor(true,pose))+at(hx,0,actor(false,pose==='plant'?'water':pose==='give'?'stand':pose))+
    (n<10?at(bx+95,-102,blossom(1),1.64,19):'')+
    (pose==='picnic'?at(161,1,basket,1.2):'')+
    (pose==='plant'?at(16,-35,wateringCan,1.24)+at(-17,-9,blossom(1),.75):'');
}
function snug(mode='') {
  return at(-66,0,actor(true,'hug',mode))+at(71,0,actor(false,'hug'))+
    at(126,-58,g(p('M11-7C22 9 6 38-12 33Q-21 30-18 19Q-12-3 1-9Q7-10 11-7Z',ginger,ink,4.4)+l('M-8 26l3-3 M-13 21l3-3','#a9613b',2.3),'wrap'));
}
function greenery(width) {
  return rep(18,i=>sprig((i*151+16)%width,196+(i*37)%113,.25+(i%4)*.1,i%2?9:-9))
    +rep(32,i=>e((i*47)%width,184+(i*17)%110,2+(i*13)%6,2.4,i%2?'#fff9cd':'#acd673'));
}
function scene(score,{mini=true,dates=[],milestone=false}={}) {
  const n=Math.max(0,Math.min(365,score));
  const blooms=dates.slice(-22).map((d,i)=>at((i%2?615:30)+(i*33)%153,226+(i*29)%52,blossom(season(d)),.46+(i%3)*.1,i%2?9:-9)).join('');
  const picnicGround=shadow(398,260,190);
  return frame(800,302,hillscape(800,302)
    +shrub(6,191,1.66)+shrub(138,177,.63)+shrub(722,171,1.4)+shrub(797,190,1.5)
    +greenery(800)
    +(n>=7?rep(5,i=>e(120+i*33,202+i*8,14,5,'#fff2c5','#dec88d',2)):'')
    +(n>=30?fence(6,202,1.12)+fence(626,194,1)+mail(170,212,.97):'')
    +(n>=50?tree(38,217,.81)+bench(89,224,.77):'')
    +cottage(n,678,209,1.04)
    +picnicGround+at(401,258,pair(n),1.01)
    +at(n<10?412:448,49,g(heart('#ff8d9c','#c96163'),'beat'),1.84,10)
    +glint(161,105,.84)+glint(599,93,.66)+glint(422,93,.52)
    +sprig(790,296,1.8,-22)+sprig(10,290,1.6,28)+sprig(193,278,.63,10)
    +blooms+(milestone?rep(7,i=>at(88+i*109,23+(i*27)%49,heart(),.38+(i%3)*.11,i%2?19:-19)):''),
    '두 친구가 함께하는 약속 정원','scene');
}


// The anchor depends solely on the day, so corrections never shift other flowers.
function spot(m,d) {
  // Four rows of eight, boustrophedon order for a natural looking patch.
  const row=Math.floor((d-1)/8), col=(d-1)%8;
  return [(row%2?7-col:col)*21-74+(row%2?4:-2),row*17+13+(d*13)%5];
}
function coords(m) {
  return [[115,312,588,785][(m-1)%4],373+Math.floor((m-1)/4)*130];
}
function bed(m,days,newDay,interactive) {
  const [cx,cy]=coords(m);
  const patch=shadow(0,66,99)
    +rect(-94,1,188,85,24,'#d1995b','#a1693f',3.6)
    +rect(-94,-4,188,82,23,'#ffd791','#b77844',3.4)
    +rect(-87,3,174,67,18,'url(#@bed)','#bd8045',2.4)
    +rep(13,i=>e((i*37)%148-70,10+(i*17)%57,6,2.6,'#bb7645'))
    +both(l('M53 73h17','#fff2be',3.2))
    +rect(-43,-33,86,38,16,'#fffdf0','#b87d50',3)
    +label(0,-4,m+'월',28)
    +days.map(day=>{
      const d=Number(day.slice(-2));
      const [x,y]=spot(m,d);
      return at(x,y,g(`<use href="#@petal${season(day)}"/>`,day===newDay?'sprout':'',`data-flower="${day}"`),.62,(m*7+d*11)%27-13);
    }).join('');
  const attrs = interactive?`role="button" tabindex="0" data-month="${m}" aria-label="${m}월 화단, ${days.length}송이 · 확대하기"`:'';
  return at(cx,cy,g(patch+rect(-94,-38,188,127,18,'transparent','none',3),interactive?'bed':'patch',attrs));
}
function backyard(n,animated=false,dusk=animated) {
  const lawn=hillscape(900,390,dusk)
    +rect(0,352,900,398,0,'#c4df90')
    +p('M0 332 Q156 275 444 314 Q713 365 900 302 V750H0Z','url(#@lawn)')
    +shrub(49,235,1.6)+shrub(201,216,.86)+shrub(808,229,1.24)+shrub(897,237,1.72)
    +rep(70,i=>e((i*157+31)%900,238+(i*79)%520,4+i%7,3,i%2?'#c2dc82':'#faf6c0'))
    +rep(23,i=>sprig((i*216+31)%900,241+(i*27)%520,.42+(i%5)*.1,i%2?15:-15));
  const stones=n<7?'':rep(11,i=>e(450+(i%2?-9:9),334+39*i,22,12,'#fff3cb','#cdb177',3))
    +(n<100?'':rep(4,i=>e(488+i*37,313-i*10,19,9,'#fff3cb','#cdb177',3)));
  const scenery=(n>=30?fence(16,245,1.47)+fence(665,246,1.5)+mail(822,282,1.26):'')
    +(n>=50?tree(70,250,1.2)+bench(130,266,1.25):'')+cottage(n,658,264,1.31,animated);
  const tag=n<1?'':at(109,324,shadow(0,3,47)+rect(-6,-45,12,47,4,'#ecb06d','#99562c',3)
    +rect(-89,-79,178,68,13,'#fff7d6','#af6b3f',4)
    +both(c(79,-45,3.5,'#a96141'))+at(47,-58,heart(),.8)+label(-11,-49,'__D__',26)+label(0,-20,'__S__',26),1,-4);
  return lawn+stones+scenery+tag;
}
const petals=rep(4,i=>`<g id="@petal${i}">${blossom(i)}</g>`);
function garden(dates,{newDay='',ending=false,reduced=false}={}) {
  const all=[...new Set(dates)].filter(day=>{
    if(typeof day!=='string'||!/^2027-\d\d-\d\d$/.test(day))return false;
    const m=monthOf(day),d=Number(day.slice(-2));
    return m>=1&&m<=12&&d>=1&&d<=new Date(Date.UTC(2027,m,0)).getUTCDate();
  }).sort();
  const n=all.length, finished=ending&&n===365, animated=finished&&!reduced;
  const current=all.includes(newDay)?newDay:'';
  const x=n>=100?374:460, scale=n>=100?.93:1.15;
  const stage=backyard(n,animated,finished)+
    (finished?finale(reduced):shadow(x,296,176*scale)+at(x,295,pair(n),scale)+
      at(x+34,n>=100?64:41,g(heart(),'beat'),1.86,10))
    +rep(12,i=>bed(i+1,all.filter(d=>monthOf(d)===i+1),reduced?'':current,!ending))
    +sprig(12,740,1.26,15)+sprig(893,752,1.96,-19);
  let camera=stage;
  if(animated) {
    const last=current||all.at(-1), m=monthOf(last);
    const [cx,cy]=coords(m), [sx,sy]=spot(m,Number(last.slice(-2)));
    // Zoom around final bloom. Origin chosen so its magnified position is centered.
    camera=g(g(stage,'push'),'camera',`transform-origin="${Math.max(0,Math.min(900,(4*(cx+sx)-450)/3))} ${Math.max(0,Math.min(750,(4*(cy+sy)-375)/3))}"`);
  }
  return frame(900,750,camera,'우리의 약속 정원, '+n+'송이',ending?(reduced?'finale art-still':'finale'):'garden',petals,!ending);
}
function ending(dates,reduced=false,day='') {
  return garden(dates,{newDay:day||dates.at(-1),ending:true,reduced});
}


const bouquet=at(0,0,p('M-31-9L-4 40H10L33-9Z','#fff9d7','#85482e',3)
  +at(1,-22,blossom(2),1,0)+at(-19,-15,blossom(1),1,-28)
  +at(18,-12,blossom(3),1,28)+at(-3,-5,blossom(0),.95,-5)+at(1,21,bow,.62),1,-7);
function sparks(x,y,n=10,radius=200) {
  return at(x,y,rep(n,i=>{
    const turn=i*(360/n);
    return at(0,0,g(at(0,-radius, i%3===0?glint(0,0):heart(i%2?'#ff809a':'#ffb5b9'),.72+i%4*.19,-turn+i%2*20),'spark'),.8+(i*7)%4*.09,turn);
  }));
}
function puff(x,y) {
  return at(x,y,g(e(0,-5,27,6,'#fff9e7')+c(0,-11,9,'#fff9e7')+c(-16,-14,12,'#fff9e7')
    +c(-30,-27,4,'#fff9e7')+at(-7,-35,heart(),.55,-19),'puff'));
}
function bubble(x,y,left) {
  const lines=left?label(0,-5,'__S__야 고마워!!',25)+label(0,28,'더 잘할게 ♥',27,candy):
    label(0,10,'앞으로도 잘해라~ ♥',26);
  const h=left?44:34,w=left?143:130;
  return at(x,y,g(rect(-w,-h+6,2*w,2*h,26,'#e5bca899')
    +rect(-w,-h,2*w,2*h,26,'#fffdf6','#aa654b',3)
    +p(left?'M24 43Q43 69 68 62Q52 53 54 43':'M-54 33Q-53 44-73 53Q-48 58-25 33','#fffdf6','#aa654b',3)
    +lines,left?'thanks':'reply'));
}
// A separate rear pose and two side poses keep the bodies solid in the turn.
function backPose(isBear) {
  return both(at(27,-10,e(0,0,19,10,isBear?ginger:milk,ink,4)))+
    e(0,-55,59,43,isBear?ginger:milk,ink,5)+
    (isBear?scarf('stand'):'')+
    c(0,-33,14,isBear?'#f4c99b':'#fffbed',ink,4)+
    both(c(60,-191,22,isBear?ginger:milk,ink,5))+
    e(0,-124,91,72,isBear?ginger:milk,ink,5)+
    l('M-62-157q7-12 20-16M-34-177l4-1',isBear?'#f7c995':'#fffef7',5)+
    (isBear?'':at(-49,-183,bow,1.27,-22));
}
function turnPose(side) {
  if(!side)return at(67,0,backPose(true))+at(-72,-4,backPose(false),.82);
  return side==='bear'?at(19,-7,actor(false,'hug'))+at(-3,0,backPose(true))+
    at(79,-75,paw(false,20)):at(-24,0,actor(true,'hug'))+at(19,-4,backPose(false),.82)+at(-63,-59,paw(true,-30));
}
function cuddle(mode) {
  const front=g(snug(mode),'front');
  const turn=mode==='turn'?g(turnPose('bear'),'turn1')+g(turnPose(''),'turn2')+g(turnPose('ham'),'turn3'):'';
  return g(g(front+turn,mode==='turn'?'turn':'sway'),'snuggle');
}
function runner(mode) {
  const hand=mode==='bouquet'?at(68,-91,bouquet,1.1,12):'';
  const run=g(actor(true,'run',mode)+hand,'run');
  const leap=g(g(actor(true,'open',mode),'rise'),'leap');
  const friend=g(at(71,0,actor(false,'excited')),'waiting')+
    g(at(71,0,actor(false,'open')),'ready');
  return g(shadow(0,2,76),'footprint')+shadow(71,2,62)+
    g(g(run,'strides')+leap,'runner')+friend+
    (mode==='bouquet'?g(bouquet,'hand-off'):'')+
    at(-225,0,g(puff(0,0),'dust1'))+at(-175,-1,g(puff(0,0),'dust2'))+at(-124,0,g(puff(0,0),'dust3'));
}
function pastel() {
  return rect(0,0,640,474,0,'url(#@blush)')+rep(10,i=>l('M0 '+(i*47+24)+'h640','#e5958e36',2))
    +rep(12,i=>at(20+i*51,184+(i*97)%248,heart('#ffbace','#f29aa9'),.45+i%3*.18,i%2?15:-15))
    +glint(64,276,1.5)+glint(533,186,1.36)+glint(521,428,.76)+glint(138,126,.78);
}
function hug(index,reduced=false) {
  const mode=['jump','bouquet','red','tears','turn'][index]||'jump';
  const effect=mode==='bouquet'?at(-145,-22,bouquet,.83,-64):'';
  const free=at(320,392,shadow(0,0,180)+snug(mode)+effect,1.2);
  const motion=g(c(325,315,460,'url(#@warm)'),'wash')+at(320,392,
    g(runner(mode),'approach')+sparks(-3,-101,12,217)+(mode==='turn'?g(sparks(28,-105,9,181),'again'):'')+
    g(shadow(0,1,156)+cuddle(mode),'arrival'),1.2);
  return frame(640,474,pastel()+(reduced?free:motion)+
    bubble(156,69,true)+bubble(481,116,false),'고마운 마음을 담은 포옹','hug art-'+(mode==='turn'?'spin':mode)+(reduced?' art-still':''));
}
function firstFlower(reduced=false,day='2027-01-01') {
  const stage=hillscape(640,474)+shrub(10,301,1.3)+shrub(621,305,1.6)+
    e(320,404,243,37,'#b3c66a')+e(321,411,112,29,'#d19b61','#aa7049',4)+(reduced?'':sparks(321,350,8,119))+
    at(166,394,g(actor(true,'plant'),'sow'),1.26)+
    at(482,391,actor(false,'water'),1.33)+at(402,333,g(wateringCan,'water'),1.49)
    +sprig(59,437,1.15,-11)+sprig(559,414,1.3,-13);
  const grow=g(at(321,340,blossom(season(day)),2.8),'grow');
  const seed=g(e(281,357,9,6,'#ab6b44','#724f37',3),'seed');
  const drops=rep(3,i=>at(330+i*7,334+i*5,g(e(0,0,4,7,'#50bdd5','#519baa',1.5),'drop'+i)));
  return frame(640,474,stage+(reduced?grow:seed+drops+grow)+
    at(316,115,g(heart(),'beat'),2.2,15),'첫 씨앗을 심고 물을 주는 두 친구','first'+(reduced?' art-still':''));
}


// The ending uses the exact flower field, with one camera for the last petal
// and a second camera for the visit to the front door.
function finale(still=false) {
  const arrive=g(at(627,283,g(at(-100,0,actor(true,'open'))+at(98,0,actor(false,'open')),'place'),.67)+
    at(627,238,g(blossom(3,true),'lift'),1.13),'hanging');
  const greet=g(at(512,293,actor(false,'open'),.8)+
    at(490,291,g(g(g(actor(true,'run'),'run'),'strides'),'dash'),.79),'greet');
  const meet=at(455,294,g(sparks(0,-94,10,198)+g(snug(),'sway'),'together'),.8);
  const sit=g(bench(454,330,2.1)+at(454,303,pair(365),.87),'rest');
  const star=at(659,30,g(c(0,0,70,'url(#@glow)')+heart('#fff1a0','#f5b24f'), 'star'),1.53,-8);
  return still?sit+star:arrive+g(greet+meet+sit,'journey')+star;
}


return {flower,scene,garden,ending,hug,firstFlower}
})();
const iconsModule=(()=>{
const drawings={
heart:'<path fill="#ff9caf" d="M12 21S2 14 2 7.9C2 2.6 9 1 12 6c3-5 10-3.4 10 2 0 6-10 13-10 13Z"/><path stroke="#fff3e6" d="M6 9q0-2 2-2"/>',
chick:'<path fill="#ffdc80" d="M13 5c9 0 11 15 2 15H9C0 20 2 6 10 5L8 2l5 2 4-2-2 3"/><path stroke-width="2.3" d="M8 11h.1M16 11h.1"/><path fill="#f89159" d="m10 13 2-1 2 1-2 2Z"/>',
clock:'<path fill="#ffb5ad" d="M3 9Q0 2 8 2Zm18 0Q24 2 16 2Z"/><circle cx="12" cy="13" r="8.1" fill="#fffcf3"/><path d="M12 8v5l3 1M7 20l-2 2m12-2 2 2"/>',
ticket:'<path fill="#ffbfd1" d="M2 6Q2 4 4 4h16q2 0 2 2v4q-4 2 0 4v4q0 2-2 2H4q-2 0-2-2v-4q4-2 0-4Z"/><path d="M16 6v1m0 4v1m0 4v1M10 14.5q-4-3-2-4.5 1-1 2 .4 1-1.4 2-.4 2 1.5-2 4.5" fill="#ffefee"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="4" fill="#fff9ed"/><path fill="#ffaeaf" d="M3 11V9q0-4 4-4h10q4 0 4 4v2Z"/><path d="M8 3v4m8-4v4M8 15h1m3 0h1m3 0h.2M8 18h1m3 0h1"/>',
star:'<path fill="#ffdf8b" d="m12 2 3 6 7 1-5 5 1.3 7-6.3-3-6.3 3L7 14 2 9l7-1Z"/>',
flower:'<path fill="#ffadba" d="M8 6c0-6 8-6 8 0 6-2 9 6 3 8 4 6-4 10-7 5-4 5-11 1-7-5C-1 12 1 4 8 6Z"/><circle cx="12" cy="11.5" r="3.4" fill="#ffde87"/>',
sprout:'<path fill="#abd48a" d="M12 16Q2 16 2 6q10 0 10 10Zm0-3Q12 3 22 3q0 10-10 10Z"/><path d="M12 13v8M6 21h12"/>',
bell:'<path fill="#ffe7ab" d="M5 10a7 7 0 0 1 14 0c0 6 3 5 2 8H3c-1-3 2-2 2-8Z"/><path d="M10 20q2 3 4 0M12 2v1"/>',
check:'<path d="m4 12 5 5 11-11" stroke-width="2.5"/>',
left:'<path d="m15 5-7 7 7 7"/>',
right:'<path d="m9 5 7 7-7 7"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
pen:'<path fill="#ffdf90" d="m4 15 12-12q2-2 5 1 2 2 0 4L9 20l-7 2Z"/><path d="M4 15l5 5m5-15 5 5"/>',
mail:'<rect x="2" y="5" width="20" height="15" fill="#fff6de" rx="3"/><path d="m3 7 9 7 9-7"/><path fill="#ff96ab" d="M12 17q-5-4-3-6 2-1 3 1 1-2 3-1 2 2-3 6Z"/>',
book:'<rect fill="#ffc3cc" x="4" y="2.5" width="16" height="19" rx="2.8"/><path d="M7 3v18m-5-5h3M2 8h3"/><path fill="#fff7d9" d="M13 15q-5-4-3-6 2-1 3 1 1-2 3-1 2 2-3 6Z"/>',
history:'<path d="M3 9a9 9 0 1 1 1 8M3 4v6h6m3-3v5l4 2"/>',
gift:'<path fill="#ffd29a" d="M4 9h16v12H4Z"/><path d="M2 8h20v4H2zM12 8v13M12 8C1 8 6-4 12 8c6-12 11 0 0 0Z" fill="#ffadb8"/>',
menu:'<g fill="#966552" stroke="none"><circle cx="4" cy="12" r="2.3"/><circle cx="12" cy="12" r="2.3"/><circle cx="20" cy="12" r="2.3"/></g>',
report:'<rect x="4" y="3" width="16" height="18.5" rx="3" fill="#efe7ff"/><path d="M8 17v-5m4 5V8m4 9v-3"/>',
bow:'<path fill="#ffa6b4" d="M11 10C1 2 2 7 2 12s1 7 9 2h2c8 5 9 3 9-2s1-10-9-2Z"/><path d="m11 14-4 7m6-7 5 7"/><circle cx="12" cy="12" r="3" fill="#ffc0c5"/>'
}
function icon(key,size=22){return '<svg width="'+size+'" height="'+size+'" class="ui-icon" viewBox="0 0 24 24" stroke="#855647" stroke-width="1.65" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(drawings[key==='chevron'?'right':key]||drawings.heart)+'</svg>'}

return {icon}
})();
const recordsModule=(()=>{
// Daily diary, shared wallet, praise album and the monthly review.
const esc = value => String(value ?? '').replace(/[&<>"'_]/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '_':'&#95;'
})[c]);
const number = n => n.toLocaleString('ko-KR');
const padded = n => String(n).padStart(2, '0');
const md = day => `${+day.slice(5, 7)}월 ${+day.slice(8)}일`;
const weekday = day => '일월화수목금토'[new Date(day).getUTCDay()];
const nearby = (day, by) => new Date(Date.parse(day) + by * 86400000).toISOString().slice(0, 10);
const korea = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false
});
const stamp = at => {
  const year = new Date(Date.parse(at) + 32400000).getUTCFullYear();
  return (year === 2027 ? '' : year + '. ') + korea.format(new Date(at));
};
const timeDiff = (a, b) => Math.max(0, (Date.parse(b + 'Z') - Date.parse(a + 'Z')) / 60000);
const duration = n => n < 60 ? n + '분' : Math.floor(n / 60) + '시간' + (n % 60 ? ' ' + n % 60 + '분' : '');
const action = (name, label, style = '', attrs = '') => `<button type="button" class="rc-btn ${style}" data-rc="${name}" ${attrs}>${label}</button>`;
const chip = (label, color = '') => `<span class="rc-chip ${color}">${label}</span>`;
const hint = label => `<p class="rc-hint">${label}</p>`;
const memo = (name, label, placeholder, value = '', max = 2000) =>
  `<label class="rc-memo">${label}<textarea rows="2" name="${name}" maxlength="${max}" placeholder="${placeholder}">${esc(value)}</textarea></label>`;
const star = '<path fill="#ffdf81" d="M18 3q2-3 4 1l3 8 8 1q5 1 1 5l-6 6 1 9q0 5-5 2l-6-4-8 4q-4 2-3-3l2-9-7-7q-3-3 2-4l9-1Z"/><path stroke="#fff9ed" stroke-width="3" d="m16 14 2-5"/>';
const smile = '<path stroke-width="2.8" d="M14 19v1m9-1v1"/><path d="M16 23q2.5 3 5 0"/><path stroke="#f68c80" stroke-width="2.7" d="M10 22h2m13 0h2"/>';
const bloom = '<path fill="#ffc2d5" d="M13 10C10 0 26-1 25 10 35 4 42 19 30 21 40 29 26 38 20 28 16 40 2 34 9 23-4 23-1 6 13 10Z"/><circle cx="19" cy="18" r="7" fill="#ffdf81"/>';
const blush = '<path d="M6 13C1 8 9 2 13 8 16 7 22 7 25 8 29 2 37 7 32 13 42 31 27 35 19 35S-4 30 6 13Z" fill="#fff1d8"/><path stroke="#eb9a98" stroke-width="4" d="M8 24h4m14 0h4"/>';
const sprout = '<path fill="#a9dfb9" d="M19 23Q1 25 3 7Q20 7 19 23ZM19 18Q17 3 34 2Q35 18 19 18Z"/><path d="M19 30V17"/><path fill="#ffdfa4" d="M3 34Q5 24 19 24Q32 24 35 34Z"/>';
const heart = '<path fill="#ff94ae" d="M19 12C9-3-6 10 6 23L19 35 32 23C45 9 28-3 19 12Z"/><path stroke="white" stroke-width="3" d="M8 15q0-4 4-4"/>';
const sticker = index => `<svg class="rc-sticker" aria-hidden="true" viewBox="-2 -2 42 42" fill="none" stroke="#754941" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${[star+smile, bloom, blush+smile, sprout, heart][index]}</svg>`;
const phrases = ['오늘 정말 잘했어요', '오늘 나를 행복하게 해줬어요', '귀여워서 봐준다', '요즘 많이 달라졌어요', '사랑해'];



const notes = {good:'오늘 잘한 행동', sorry:'미안했던 일', promise:'내일 꼭 지킬 약속', note:'__S__에게 남기는 한마디'};
const labels = {read:'읽씹', lies:'거짓말', changes:'말 바꾸기', overlap:'겹치는 사건'};
const kindNames = {fine:'읽씹 벌금', flick:'딱밤', tickets:'소환권'};
const units = {fine:'원', flick:'대', tickets:'장'};
const tActions = {request:'소환 요청', schedule:'시간 제안', accept:'수락', complete:'만남 완료', cancel:'요청 취소'};
const statuses = {held:'보유', requested:'요청 중', accepted:'수락', done:'만남 완료'};
const paid = entries => entries.reduce((sum, s) => s.canceledAt ? sum : sum + s.amount, 0);

// Never convert an untouched count to zero. Only a button press or a typed value supplies it.
function quantity(name, value, max = 999) {
  const label = labels[name];
  return `<div class="rc-quantity">
    <label for="rc-${name}">${label}</label>
    <div class="rc-stepper">
      ${action('minus', '−', '', `aria-label="${label} 줄이기"`)}
      <input id="rc-${name}" type="number" name="${name}" min="0" max="${max}" inputmode="numeric" step="1" placeholder="–" value="${value ?? ''}" aria-label="${label} 횟수">
      ${action('plus', '+', '', `aria-label="${label} 늘리기"`)}
    </div>
    ${action('zero', '없음', '', `aria-label="${label} 없음"`)}
  </div>`;
}
function count(form, key) {
  const el = form.elements[key];
  return el.validity.valid && el.value !== '' ? el.valueAsNumber : null;
}
function answers(form, date) {
  const fields = form.elements;
  const read = count(form, 'read'), lies = count(form, 'lies'), changes = count(form, 'changes');
  const overlap = fields.same.checked ? count(form, 'overlap') : 0;
  const wake = fields.wake.value || null;
  const planned = wake === 'time' && fields.planned.value ? date + 'T' + fields.planned.value : null;
  const actual = wake === 'time' && fields.actual.value ? fields.realDay.value + 'T' + fields.actual.value : null;
  const texts = Object.fromEntries(Object.keys(notes).map(key => [key, fields[key].value.trim()]));
  return {op:'day', day:date, read, wake, planned, actual, lies, changes, overlap, ...texts};
}
function dayEffects(input) {
  const {read, wake, planned, actual, lies, changes, overlap} = input;
  const late = wake === 'none' ? 0 : planned && actual ? timeDiff(planned, actual) : null;
  const fine = read === null ? null : read * 10000;
  const flick = late === null ? null : Math.floor(late / 30);
  const tickets = [lies, changes, overlap].includes(null) ? null : lies + changes - overlap;
  return {late, fine, flick, tickets};
}
function blockers(state, date, {fine, flick, tickets}) {
  const messages = [];
  for (const [key, destination] of Object.entries({fine, flick})) {
    if (destination === null) continue;
    const used = paid(state.settlements.filter(s => s.day === date && s.kind === key));
    if (destination < used) messages.push(`${kindNames[key]} 정산액 ${number(used)}${units[key]} 중 최소 ${number(used-destination)}${units[key]}를 먼저 정산 취소해 주세요.`);
  }
  const locked = state.tickets.filter(t => t.day === date && t.status !== 'held');
  if (tickets !== null && tickets < locked.length) {
    const used = locked.filter(t => t.status === 'done').length;
    messages.push(`사용함 ${used}장, 조율 중 ${locked.length-used}장이 있어요. ${tickets < used ? '이미 사용한 소환권은 지울 수 없어요.' : '먼저 소환 요청을 ' + (locked.length - tickets) + '건 취소해 주세요.'}`);
  }
  return messages.join(' ');
}

function createRecords(ui) {
  let active;
  const icon = ui.icon;
  const title = (symbol, text) => `<h3>${icon(symbol, 24)}${text}</h3>`;
  const empty = (symbol, text, body = '') => `<div class="rc-blank">${icon(symbol, 46)}<strong>${text}</strong>${body ? hint(body) : ''}</div>`;

  function open(heading, body, reload, click, input, dateKey) {
    const state = ui.state();
    const host = ui.sheet(heading, `<section class="rc" aria-label="${heading}">
      <div class="rc-warn rc-stale" role="alert" hidden></div>${body}</section>`);
    const root = host.querySelector('.rc');
    const stale = root.querySelector('.rc-stale');
    // A ticket elsewhere or a new sticker should never cost someone a long draft.
    // Allow keeping the draft only if the exact source day is still unchanged.
    const original = dateKey && JSON.stringify(state.days[dateKey]);
    const view = active = {root, stale, reload, rev:state.rev, today:state.today, busy:false, dirty:false, edits:0, review};
    function review() {
      const latest = ui.state();
      const keep = dateKey && original === JSON.stringify(latest.days[dateKey]);
      const last = latest.history[0];
      const change = last && last.day ? md(last.day) + ' · ' + esc(last.summary) : '날짜가 바뀌었어요.';
      view.reviewed = keep ? latest.rev : null;
      stale.hidden = false;
      stale.innerHTML = `<strong>새로 저장된 내용을 확인해 주세요.</strong>
        <p>${change}</p>
        ${dateKey && !keep ? `<details><summary>이 날의 최신 기록 보기</summary>${ui.name(dayDetail(latest.days[dateKey],dateKey))}</details>` : ''}
        ${keep ? action('keep','확인 후 현재 입력 유지','rc-wide') : ''}
        ${action('reload','입력한 내용 버리고 다시 열기','rc-wide')}`;
    }
    function changed(e) {
      view.dirty = true;
      view.edits++;
      input?.(e.target, root);
    }
    root.addEventListener('input', changed);
    root.addEventListener('change', changed);
    root.addEventListener('submit', e => e.preventDefault());
    root.addEventListener('click', async e => {
      const button = e.target.closest('[data-rc]');
      if (!button || view.busy) return;
      const {rc, id, date, tab} = button.dataset;
      if (rc === 'reload') return reload();
      if (rc === 'keep') {
        if (view.reviewed !== ui.state().rev) return review();
        view.rev = view.reviewed;
        view.today = ui.state().today;
        stale.hidden = true;
        stale.replaceChildren();
        if (root.querySelector('.rc-day')) preview(root.querySelector('.rc-day'), dateKey);
        return;
      }
      if (rc === 'day') return day(date);
      if (rc === 'history') return ui.history(date);
      if (rc === 'wallet') return wallet(tab);
      if (rc === 'album') return praise();
      if (rc === 'replay') {
        const item = ui.state().praises.find(p => p.id === id);
        if (item) ui.replay(item);
        return;
      }
      if (rc === 'discard') {
        button.closest('details').open = false;
        return;
      }
      // Each view captures its revision, independent of subsequent realtime updates.
      const save = async (data, next, message) => {
        if (!stale.hidden || view.rev !== ui.state().rev) {
          review();
          stale.scrollIntoView({block:'center'});
          return;
        }
        view.busy = true;
        const edits = view.edits;
        root.setAttribute('aria-busy', 'true');
        button.disabled = true;
        try {
          await ui.mutate(data, view.rev);
        } catch (error) {
          if (!error.status) view.pending ??= {data, next, edits};
          if (error.status === 409 && view.rev !== ui.state().rev) {
            review();
            stale.scrollIntoView({block:'center'});
          }
          ui.toast(error.message);
          return;
        } finally {
          view.busy = false;
          root.removeAttribute('aria-busy');
          button.disabled = false;
        }
        if (active === view && root.isConnected) next();
        if (message) ui.toast(message);
      };
      await click?.(rc, button, save, root);
    });
    return root;
  }

  function refresh(recovered) {
    if (!active?.root.isConnected || active.busy) return;
    const pending = active.pending;
    // Connection returned. Follow the original save action only after the server
    // acknowledged this exact command, and only if no newer input would be lost.
    if (recovered && pending && Object.keys(pending.data).every(k => pending.data[k] === recovered[k])) {
      active.pending = null;
      if (active.edits === pending.edits) return pending.next();
    }
    const {rev, today} = ui.state();
    if (active.rev === rev && active.today === today) return;
    if (active.dirty) {
      active.review();
      return;
    }
    // Rebuild a clean view in place, preserving the user's reading position.
    let scroll = active.root;
    while (scroll.parentElement && !/auto|scroll/.test(getComputedStyle(scroll).overflowY)) scroll = scroll.parentElement;
    const y = scroll.scrollTop;
    active.reload();
    if (scroll.isConnected) scroll.scrollTop = y;
  }

  function praiseCards(items, inAlbum = false) {
    return items.map(item => `<article class="rc-praise rc-tone-${item.index}">
      <div class="rc-line">
        <strong class="rc-phrase">${sticker(item.index)}${phrases[item.index]}</strong>
      </div>
      ${item.comment ? `<p class="rc-letter">${esc(item.comment)}</p>` : ''}
      <div class="rc-line">
        ${inAlbum ? action('day', `${md(item.day)} (${weekday(item.day)}) ${icon('right', 16)}`, 'rc-link', `data-date="${item.day}"`) : hint(stamp(item.at))}
        ${action('replay', '포옹 다시 보기', 'rc-small', `data-id="${esc(item.id)}"`)}
      </div>
    </article>`).join('');
  }

  function dayDetail(d, date) {
    if (!d) return empty('book','아직 이 날의 기록이 없어요');
    const wakeText = d.wake === 'none' ? '약속 없음' : d.wake === 'time'
      ? `${d.planned?.slice(11) || '미입력'} → ${d.actual && d.actual.slice(0,10) !== date ? md(d.actual.slice(0,10)) + ' ' : ''}${d.actual?.slice(11) || '미입력'}` : '미입력';
    const {fine, flick, tickets, late} = dayEffects(d);
    const summary = (symbol, label, text, kind, value) =>
      `<div class="rc-fact"><div>${icon(symbol, 26)}<div>${label}${hint(text)}</div></div>
        ${value === null ? chip('미입력') : value && d.closed
          ? action('wallet', number(value) + units[kind] + icon('right',16), 'rc-link', `data-tab="${kind}"`)
          : chip(number(value) + units[kind])}
      </div>`;
    const cnt = n => n === null ? '미입력' : n + '회';
    return `<div class="rc-banner ${d.success ? 'rc-success' : ''}">
      ${icon(d.success ? 'heart' : d.closed ? 'sprout' : 'pen', 34)}
      <div>${d.success ? '오늘도 약속을 지켜줘서 고마워 ♥' : d.closed ? '내일은 어떤 약속부터 지켜볼까?' : '아직 작성 중이에요'}
        ${hint(`${stamp(d.at)} ${d.closed ? '마감' : '임시 저장 · 정산 전'}`)}
      </div></div>
      <div class="rc-card">
        ${summary('chick', '읽씹', cnt(d.read), 'fine', fine)}
        ${summary('clock', '기상 약속', wakeText + (late ? ` · ${duration(late)} 늦음` : ''), 'flick', flick)}
        ${summary('ticket', '소환권', `거짓말 ${cnt(d.lies)} · 말 바꾸기 ${cnt(d.changes)}${d.overlap ? ' · 같은 일 ' + d.overlap + '건' : ''}`, 'tickets', tickets)}
      </div>
      ${Object.entries(notes).map(([key, label]) => d[key] ? `<div class="rc-note">${hint(label)}<p class="rc-letter">${esc(d[key])}</p></div>` : '').join('')}`;
  }

  function corrections(state, date, canRequest) {
    const items = state.corrections.filter(c => c.day === date).reverse();
    if (!items.length && !canRequest) return '';
    return `<details class="rc-card" ${items.some(c => !c.resolvedAt) ? 'open' : ''}>
      <summary>${icon('pen')}정정 요청 ${items.length || ''}</summary>
      ${items.map(c => `<div class="rc-request">
        <div class="rc-line">${chip(c.resolvedAt ? '확인 완료' : '확인 대기', c.resolvedAt ? 'rc-green' : '')}${hint(stamp(c.at))}</div>
        <p class="rc-letter">${esc(c.text)}</p>
        ${c.resolvedAt ? hint(stamp(c.resolvedAt) + ' 확인') : state.role === 'd' ? action('resolve','확인 완료로 표시','rc-small',`data-id="${esc(c.id)}"`) : ''}
      </div>`).join('')}
      ${canRequest ? `${memo('correction','정정할 내용','어떤 부분을 다시 살펴보면 좋을까요?', '', 500)}
        ${action('correct','정정 요청 보내기','rc-wide')}` : ''}
    </details>`;
  }

  function praiseForm() {
    return `<details class="rc-card rc-pick">
      <summary>${icon('gift')}칭찬 스티커 붙이기</summary>
      <fieldset><legend>어떤 마음을 전할까요?</legend>
        ${phrases.map((p,i) => `<label class="rc-option rc-tone-${i}">
          <input type="radio" name="sticker" value="${i}">${sticker(i)}<span>${p}</span>${icon('check',20)}
        </label>`).join('')}
      </fieldset>
      ${memo('comment', '댓글 · 선택', '함께 전할 말을 적어 주세요', '', 500)}
      ${action('praise', '칭찬 저장하고 꼭 안아주기 ♥', 'rc-primary rc-wide')}
    </details>`;
  }


  function editor(state, date, d = {}) {
    const wake = (value, label) => `<label><input type="radio" name="wake" value="${value}" ${d.wake === value ? 'checked' : ''}><span>${label}</span></label>`;
    const realDay = d.actual?.slice(0,10) || date;
    return `<form autocomplete="off" class="rc-day">
      <div class="rc-intro">
        <h3>오늘 __D__는 약속을 잘 지켰을까요?</h3>
        ${hint('둘이 함께 쓰는 기록이에요. 없었다면 ‘없음’을 눌러요.')}
      </div>
      <div class="rc-card">
        ${title('chick', '연락과 답장')}
        <p>오늘 __S__의 연락을 읽고 답장하지 않은 적이 있나요?</p>
        ${quantity('read',d.read)}
        <div class="rc-line">${hint('1회당 10,000원')}<output name="fine" for="rc-read"></output></div>
      </div>
      <div class="rc-card">
        ${title('clock','기상 약속')}
        <div class="rc-wake">${wake('time','시각 입력')}${wake('none','약속 없음')}</div>
        <div data-times>
          <div class="rc-clock">
            <label>약속한 시각<input type="time" name="planned" value="${d.planned?.slice(11) || ''}"></label>
            <label>실제 기상<input type="time" name="actual" value="${d.actual?.slice(11) || ''}"></label>
          </div>
          <label class="rc-line">실제 기상일<select name="realDay">
            ${[-1,0,1].map(n => {
              const optionDate = nearby(date,n);
              return optionDate <= state.today ? `<option value="${optionDate}" ${realDay === optionDate ? 'selected' : ''}>${md(optionDate)} (${['전날','당일','다음 날'][n+1]})</option>` : '';
            }).join('')}
          </select></label>
        </div>
        <div class="rc-line">${hint('30분마다 딱밤 1대')}<output name="late"></output></div>
        ${hint('1분만 늦어도 늦잠으로 기록해요. 딱밤은 장난스러운 표시예요.')}
      </div>
      <div class="rc-card">
        ${title('ticket','솔직한 대화')}
        ${quantity('lies',d.lies)}
        ${quantity('changes',d.changes)}
        <label class="rc-same"><input type="checkbox" name="same" ${d.overlap ? 'checked' : ''}>같은 일로 기록</label>
        <div data-overlap>${quantity('overlap',d.overlap || 1)}${hint('두 항목에 모두 적은 일은 한 번만 세어요.')}</div>
        <div class="rc-line">${hint('1건당 소환권 1장')}<output name="tickets"></output></div>
      </div>
      <details class="rc-card" ${Object.keys(notes).some(k => d[k]) ? 'open' : ''}>
        <summary>${icon('mail')}오늘의 이야기 ${chip('선택')}</summary>
        ${Object.entries(notes).map(([key,label],i) => memo(key, label, [
          '오늘 지킨 약속을 떠올려 봐요.', '다시 한다면 어떻게 할까요?', '한 가지라도 구체적으로 적어 봐요.', '오늘의 마음을 남겨요.'
        ][i],d[key])).join('')}
      </details>
      <div class="rc-preview" aria-live="polite"></div>
      <div class="rc-error" role="alert" hidden></div>
      <div class="rc-controls">
        ${d.closed ? `<details class="rc-reopen"><summary>임시 저장</summary>
          <div>마감을 풀면 이 날의 점수, 꽃과 적립분이 빠져요.
            ${action('draft','마감 풀고 임시 저장','rc-wide')}
          </div></details>` : action('draft','임시 저장')}
        ${action('finish','오늘 하루 마무리하기 ♥','rc-primary')}
      </div>
      ${d.at ? action('view','기록으로 돌아가기','rc-link rc-wide') : ''}
    </form>`;
  }

  function preview(form, date) {
    const fields = form.elements;
    const max = Math.min(count(form,'lies') || 0, count(form,'changes') || 0);
    const same = fields.same;
    same.closest('label').hidden = max < 1;
    if (max === 0) same.checked = false;
    fields.overlap.max = max || 1;
    if (max === 1 || fields.overlap.valueAsNumber > max || !same.checked) fields.overlap.value = 1;
    form.querySelector('[data-overlap]').hidden = !same.checked || max === 1;
    fields.overlap.disabled = !same.checked;
    form.querySelector('[data-times]').hidden = fields.wake.value !== 'time';
    form.querySelectorAll('[data-times] input').forEach(input => input.disabled = fields.wake.value !== 'time');
    form.querySelectorAll('.rc-quantity').forEach(row => {
      const field = row.querySelector('input');
      row.querySelector('[data-rc="minus"]').disabled = !(field.valueAsNumber > 0);
      row.querySelector('[data-rc="plus"]').disabled = field.valueAsNumber >= Number(field.max);
      row.querySelector('[data-rc="zero"]').setAttribute('aria-pressed', String(field.valueAsNumber === 0));
    });
    const input = answers(form, date);
    const effects = dayEffects(input);
    const {fine, flick, tickets, late} = effects;
    fields.fine.value = fine === null ? '미입력' : number(fine) + '원';
    fields.late.value = late === null ? '미입력' : `${duration(late)} · ${flick}대`;
    fields.tickets.value = tickets === null ? '미입력' : number(tickets) + '장';
    const missing = [input.read, late, input.lies, input.changes].filter(v => v === null).length;
    const tip = form.querySelector('.rc-preview');
    const issue = blockers(ui.state(), date, effects);
    tip.textContent = issue || (missing ? `아직 확인하지 않은 항목이 ${missing}개 있어요.` :
      late === 0 && fine === 0 && tickets === 0 ? '마감하면 이 날에 꽃 한 송이가 피어요 ♥' : '이 날은 꽃을 피우지 않고 기록만 남겨요.');
    tip.classList.toggle('rc-warn', Boolean(issue));
    form.querySelector('.rc-error').hidden = true;
  }

  function day(date, edit = false) {
    const state = ui.state();
    const d = state.days[date];
    const future = date > state.today;
    const partner = state.role === 's';
    const writing = !future && (edit || !d);
    const items = state.praises.filter(p => p.day === date).reverse();
    const body = future ? empty('calendar', '아직 오지 않은 날이에요', '한국 시간 ' + md(date) + '부터 기록할 수 있어요.') :
      `${partner && writing ? praiseForm() : ''}
      ${writing ? editor(state, date, d) : dayDetail(d, date)}
      ${writing ? '' : action('edit', icon('pen') + (d.closed ? '기록 수정하기' : '이어서 작성하기'), 'rc-wide rc-primary')}
      ${partner && !writing ? praiseForm() : ''}
      ${corrections(state, date, partner)}
      ${items.length ? `<div class="rc-line">${title('heart',`이 날의 칭찬 ${items.length}개`)}${action('album','모음집','rc-link')}</div>${praiseCards(items)}` : ''}
      ${d || items.length || state.corrections.some(c => c.day === date) ? action('history',icon('history')+'이 날의 변경 이력','rc-wide rc-link',`data-date="${date}"`) : ''}`;

    const root = open(`${md(date)} (${weekday(date)})${date === state.today ? ' · 오늘' : ''}`, body, () => day(date, edit),
      async (rc, button, save, el) => {
        const form = el.querySelector('.rc-day');
        if (['zero','minus','plus'].includes(rc)) {
          const field = button.closest('.rc-quantity').querySelector('input');
          const value = Number.isInteger(field.valueAsNumber) ? field.valueAsNumber : 0;
          field.value = rc === 'zero' ? 0 : Math.max(0, Math.min(Number(field.max), value + (rc === 'minus' ? -1 : 1)));
          field.dispatchEvent(new Event('input',{bubbles:true}));
          return;
        }
        if (rc === 'edit' || rc === 'view') return day(date,rc === 'edit');
        if (rc === 'draft' || rc === 'finish') {
          const closed = rc === 'finish';
          const input = answers(form,date);
          if (!form.reportValidity()) return;
          const {read, lies, changes, wake, planned, actual, overlap} = input;
          const fail = (text, field) => {
            const box = form.querySelector('.rc-error');
            box.textContent = text;
            box.hidden = false;
            if (field) {
              const target = form.querySelector('[name="'+field+'"]');
              target.focus({preventScroll:true});
              target.scrollIntoView({block:'center'});
              ui.toast(text);
            } else box.scrollIntoView({block:'center'});
          };
          if (overlap === null) return fail('같은 일의 횟수를 확인해 주세요.','overlap');
          if (closed) {
            if (read === null) return fail('읽씹 횟수를 확인해 주세요.', 'read');
            if (!wake) return fail('기상 시각을 입력하거나 약속 없음을 골라 주세요.', 'wake');
            if (wake === 'time' && !planned) return fail('약속한 시각을 입력해 주세요.', 'planned');
            if (wake === 'time' && !actual) return fail('실제 기상 시각을 입력해 주세요.', 'actual');
            if (lies === null) return fail('거짓말 횟수를 확인해 주세요.', 'lies');
            if (changes === null) return fail('말 바꾸기 횟수를 확인해 주세요.', 'changes');
          }
          const conflict = blockers(ui.state(), date, closed ? dayEffects(input) : {fine:0, flick:0, tickets:0});
          if (conflict) return fail(conflict);
          const effects = dayEffects(input);
          const praiseText = effects.fine === 0 && effects.late === 0 && effects.tickets === 0
            ? '오늘도 약속을 지켜줘서 고마워 ♥' : '내일은 어떤 약속부터 지켜볼까?';
          return save({...input,closed}, ui.close, closed ? praiseText : '임시 저장했어요.');
        }
        if (rc === 'praise') {
          const chosen = el.querySelector('[name="sticker"]:checked');
          if (!chosen) return ui.toast('붙일 스티커를 골라 주세요.');
          return save({op:'praise',day:date,index:Number(chosen.value),comment:el.querySelector('[name="comment"]').value.trim()},ui.close);
        }
        if (rc === 'correct') {
          const text = el.querySelector('[name="correction"]').value.trim();
          if (!text) return ui.toast('정정할 내용을 적어 주세요.');
          return save({op:'correct',day:date,text},() => day(date),'정정을 요청했어요.');
        }
        if (rc === 'resolve') {
          if (form && active.dirty) return ui.toast('작성 중인 하루 기록부터 저장해 주세요.');
          return save({op:'resolve',id:button.dataset.id},() => day(date),'정정 요청을 확인했어요.');
        }
      }, (target,el) => {
        if (target.form?.matches('.rc-day')) {
          if (target.name === 'overlap' && target.valueAsNumber === 0) target.form.elements.same.checked = false;
          preview(target.form, date);
        }
      },date);
    if (writing) preview(root.querySelector('.rc-day'), date);
  }


  const confirmButton = (label, question, buttonName, args) =>
    `<details class="rc-confirm">
      <summary>${label}</summary>
      <p>${question}</p>
      <div class="rc-controls">${action('discard','돌아가기')}${action(buttonName,label,'rc-primary',args)}</div>
    </details>`;
  function ticketCard(t, state) {
    const isS = state.role === 's';
    const ongoing = t.status === 'requested' || t.status === 'accepted';
    const previous = t.messages || [];
    const lastRequest = previous.map(m => m.action).lastIndexOf('request');
    const scheduled = previous.slice(lastRequest).some(m => m.action === 'schedule');
    const accepting = t.status === 'requested' && !isS;
    const ticketBtn = (name,label) => action(name,label,'rc-wide rc-primary');
    const issued = new Date(Date.parse(t.at) + 32400000).toISOString().slice(0,10).replaceAll('-','.');
    return `<article class="rc-ticket" data-serial="${esc(t.id)}">
      <div class="rc-ticket-top">
        <div class="rc-line">
          <h3>__DF__ 당장 소환권</h3>
          ${chip(statuses[t.status], t.status === 'accepted' ? 'rc-green' : '')}
        </div>
        <div class="rc-line">
          <div>소유자　__SF__<br>발급일　${issued}<br>기록일　${md(t.day)}</div>
          <span class="rc-seal">${sticker(4)}</span>
        </div>
        <div class="rc-serial">No. ${esc(t.id)}</div>
      </div>
      <div class="rc-ticket-bottom">
        ${previous.length ? `<details class="rc-chat" ${ongoing ? 'open' : ''}>
          <summary>약속 내역 ${previous.length}건</summary>
          ${previous.map(m => `<div class="rc-message">
            <div class="rc-line"><strong>${m.role === 's' ? '__S__' : '__D__'} · ${tActions[m.action]}</strong>
              ${hint(stamp(m.at))}</div>
            ${m.text ? `<p>${esc(m.text)}</p>` : ''}
          </div>`).join('')}
        </details>` : ''}
        ${t.status === 'held' ? isS ? ticketBtn('request','지금 __D__ 소환하기') : hint('아직 요청이 없어요.') : ''}
        ${accepting ? ticketBtn('accept', scheduled ? '약속 수락하기 ♥' : '지금 갈게 ♥') : ''}
        ${ongoing ? `<details class="rc-schedule">
          <summary>${icon('clock')}${accepting && !scheduled ? '오늘 가능한 시간 알려주기' : '일정 다시 잡기'}</summary>
          ${memo('schedule','만날 날짜와 시간','오늘 저녁 7시, 공원에서 만날까?', '', 500)}
          ${action('schedule','시간 제안 보내기','rc-wide')}
        </details>
        ${t.status === 'accepted' ? confirmButton('만남 완료','만남을 완료하면 사용함으로 옮겨져요. 완료한 소환권은 다시 쓸 수 없어요.','complete') : ''}
        ${confirmButton('요청 취소','요청을 취소하면 이 소환권을 다시 쓸 수 있어요.','cancel')}` : ''}
      </div>
    </article>`;
  }

  function ticketList(state, group, page) {
    const all = state.tickets.slice().reverse();
    const byStatus = {
      held:all.filter(t => t.status === 'held'),
      active:all.filter(t => t.status === 'requested' || t.status === 'accepted'),
      done:all.filter(t => t.status === 'done')
    };
    group ||= byStatus.active.length ? 'active' : 'held';
    const items = byStatus[group];
    const pages = Math.ceil(items.length / 8);
    page = Math.min(page, Math.max(0, pages-1));
    return `<div class="rc-ticket-list" data-group="${group}" data-page="${page}">
      <div class="rc-line">${title('ticket','__S__의 소환권 지갑')}${chip('총 ' + number(all.length) + '장')}</div>
      <div class="rc-tabs rc-groups">
        ${Object.entries({held:'보유',active:'조율 중',done:'사용함'}).map(([key,label]) =>
          action('filter', `${label} ${number(byStatus[key].length)}`, '', `data-filter="${key}" aria-pressed="${group === key}"`)).join('')}
      </div>
      ${!items.length ? empty('ticket', {held:'보유 중인 소환권이 없어요', active:'조율 중인 약속이 없어요', done:'완료한 만남이 없어요'}[group],
          group === 'held' ? '거짓말이나 말 바꾸기를 기록하고 마감한 날에 발급돼요.' : '') : ''}
      ${items.slice(page*8,page*8+8).map(t => ticketCard(t,state)).join('')}
      ${pages > 1 ? `<div class="rc-line">
        ${action('page','이전','',`data-page="${page-1}" ${page ? '' : 'disabled'}`)}
        ${page+1} / ${pages}
        ${action('page','다음','',`data-page="${page+1}" ${page+1<pages ? '' : 'disabled'}`)}
      </div>` : ''}
    </div>`;
  }

  function ledger(state, kind) {
    const fine = kind === 'fine';
    const unit = units[kind];
    const records = state.settlements.filter(s => s.kind === kind);
    const byDate = new Map();
    for (const record of records) {
      if (!byDate.has(record.day)) byDate.set(record.day, []);
      byDate.get(record.day).push(record);
    }
    const days = Object.values(state.days).filter(d => d[kind] || byDate.has(d.day)).sort((a,b) => b.day.localeCompare(a.day));
    const total = days.reduce((n,d) => n + d[kind],0);
    const settled = paid(records);
    const isS = state.role === 's';
    const fmt = amount => number(amount) + unit;
    return `<div class="rc-account">
      ${title(fine ? 'chick' : 'clock',kindNames[kind]+' 정산')}
      <dl class="rc-balance">
        <div><dt>총 적립</dt><dd>${fmt(total)}</dd></div>
        <div><dt>처리 완료</dt><dd>${fmt(settled)}</dd></div>
        <div><dt>남은 ${fine ? '금액':'횟수'}</dt><dd>${fmt(total-settled)}</dd></div>
      </dl>
      ${hint(fine ? '다이어리에만 기록해요. 실제 송금이나 결제는 일어나지 않아요.' : '두 사람 사이의 장난스러운 표시예요. 실제로 하지 않아도 괜찮아요.')}
      ${days.length ? '' : empty(fine ? 'chick' : 'clock','아직 적립된 내역이 없어요')}
      ${days.map(d => {
        const entries = byDate.get(d.day) || [];
        const remaining = d[kind] - paid(entries);
        return `<article class="rc-card" data-origin="${d.day}">
          <div class="rc-line">
            ${action('day',md(d.day)+' 기록'+icon('right',16),'rc-link',`data-date="${d.day}"`)}
            ${chip(remaining ? '잔여 ' + fmt(remaining) : d[kind] ? '정산 완료' : '기록 정정',remaining ? '' : 'rc-green')}
          </div>
          <div class="rc-line"><span>${fine ? `읽씹 ${d.read ?? 0}회` : `늦잠 ${duration(d.late || 0)}`}</span><b>${fmt(d[kind])} 적립</b></div>
          ${isS && remaining ? `<details class="rc-settle">
            <summary>정산하기</summary>
            <form autocomplete="off">
              <label>정산할 ${fine ? '금액(원)' : '횟수(대)'}
                <input type="number" name="amount" inputmode="numeric" min="1" max="${remaining}" step="1" required placeholder="최대 ${fmt(remaining)}">
              </label>
              ${action('full','전부 입력','rc-small')}
              <label>정산 사유 · 선택<input type="text" name="reason" maxlength="500" placeholder="어떻게 정산했나요?"></label>
              ${action('settle','정산 기록 남기기','rc-wide rc-primary')}
            </form>
          </details>` : ''}
          ${entries.slice().reverse().map(s => `<div class="rc-entry ${s.canceledAt ? 'rc-undone' : ''}">
            <div class="rc-line">${hint(stamp(s.at)+' 처리')}<strong>${fmt(s.amount)}</strong></div>
            ${s.reason ? `<p>${esc(s.reason)}</p>` : ''}
            ${s.canceledAt ? hint(stamp(s.canceledAt)+' 정산 취소') : isS
              ? confirmButton('정산 취소',fmt(s.amount)+'를 잔여 내역에 다시 더할까요?', 'undo', `data-id="${esc(s.id)}"`) : ''}
          </div>`).join('')}
        </article>`;
      }).join('')}
    </div>`;
  }

  function wallet(tab = 'tickets', group, page = 0) {
    const state = ui.state();
    const body = `<div class="rc-tabs">
      ${['fine','flick','tickets'].map(key => action('wallet',kindNames[key], '',`data-tab="${key}" aria-pressed="${tab === key}"`)).join('')}
    </div>${tab === 'tickets' ? ticketList(state, group, page) : ledger(state, tab)}`;
    open('정산과 소환권',body,() => wallet(tab,group,page), async (rc, button, save, el) => {
      const form = button.form;
      if (rc === 'full') {
        form.elements.amount.value = form.elements.amount.max;
        form.elements.amount.dispatchEvent(new Event('input',{bubbles:true}));
        return;
      }
      if (rc === 'settle') {
        if (!form.reportValidity()) return;
        const data = {op:'settle',kind:tab,day:button.closest('[data-origin]').dataset.origin,
          amount:form.elements.amount.valueAsNumber,reason:form.elements.reason.value.trim()};
        return save(data,() => wallet(tab),'정산 내역을 기록했어요.');
      }
      if (rc === 'undo') return save({op:'undo',id:button.dataset.id},() => wallet(tab),'정산을 취소했어요.');
      if (rc === 'filter') return wallet('tickets',button.dataset.filter);
      if (rc === 'page') return wallet('tickets',el.querySelector('[data-group]').dataset.group,Number(button.dataset.page));
      if (Object.hasOwn(tActions,rc)) {
        const card = button.closest('[data-serial]');
        const text = rc === 'schedule' ? card.querySelector('textarea').value.trim()
          : rc === 'accept' ? (button.textContent.includes('지금') ? '지금 갈게 ♥' : '좋아, 그때 만나자 ♥') : '';
        if (rc === 'schedule' && !text) return ui.toast('만날 날짜와 시간을 적어 주세요.');
        const to = rc === 'complete' ? 'done' : rc === 'cancel' ? 'held' : 'active';
        return save({op:'ticket',id:card.dataset.serial,action:rc,text},() => wallet('tickets',to),
          {request:'소환 요청을 보냈어요.',accept:'만남을 수락했어요.',schedule:'시간을 제안했어요.',cancel:'소환 요청을 취소했어요.',complete:'사용함에 옮겼어요.'}[rc]);
      }
    });
  }

  function praise() {
    const items = ui.state().praises.slice().reverse();
    open('칭찬 모음집', `<div class="rc-line">${title('heart','우리의 칭찬')}${chip(number(items.length)+'개')}</div>
      ${items.length ? praiseCards(items,true) : empty('gift','첫 칭찬을 기다리고 있어요', '달력에서 날짜를 고르면 __S__가 스티커를 붙일 수 있어요.')}`,praise);
  }

  function summary(month) {
    const state = ui.state();
    month = Math.min(12, Math.max(1, Math.trunc(month) || Number(state.today.slice(5,7))));
    function totals(m) {
      const start = '2027-' + padded(m) + '-';
      const dates = Array.from({length:new Date(Date.UTC(2027,m,0)).getUTCDate()}, (_, i) => start + padded(i+1))
        .filter(day => day <= state.today);
      const existing = dates.map(date => state.days[date]).filter(Boolean);
      const closed = existing.filter(d => d.closed);
      const success = closed.filter(d => d.success).length;
      const sum = key => closed.reduce((n,d) => n + d[key],0);
      const rate = closed.length ? Math.round(success * 1000 / closed.length) / 10 : null;
      return [success,closed.length,dates.length-existing.length,existing.length-closed.length,
        rate,sum('read'),sum('late'),sum('lies'),sum('changes')];
    }
    const current = totals(month);
    const future = '2027-' + padded(month) + '-01' > state.today;
    const before = !future && month > 1 ? totals(month-1) : null;
    const names = ['성공일','마감일','미기록일','작성 중','성공률','읽씹','늦잠','거짓말','말 바꾸기'];
    const units = ['일','일','일','일','%','회','분','회','회'];
    const format = (n,i,delta=false) => n === null ? '기록 대기' : i === 6 ? duration(n) : number(n) + units[i] + (delta && i === 4 ? 'p' : '');
    const rows = names.map((name,i) => {
      const diff = !before || before[i] === null || current[i] === null ? null : Math.round((current[i]-before[i])*10)/10;
      return `<tr><th scope="row">${name}</th>
        <td>${format(current[i],i)}</td>
        <td class="${diff > 0 ? 'rc-up' : diff < 0 ? 'rc-down' : ''}">${diff === null ? '—' : diff === 0 ? '같음' :
          (diff > 0 ? '+' : '−') + format(Math.abs(diff), i, true)}</td>
      </tr>`;
    }).join('');
    const body = `<div class="rc-line rc-month">
      ${action('prev',icon('left'),'','aria-label="이전 달" '+(month === 1 ? 'disabled' : ''))}
      <h3>2027년 ${month}월</h3>
      ${action('next',icon('right'),'','aria-label="다음 달" '+(month === 12 ? 'disabled' : ''))}
    </div>
    <div class="rc-banner rc-success">
      ${icon('flower',42)}
      <div>${future ? '아직 오지 않은 달이에요' : current[0] ? `꽃 ${current[0]}송이가 피었어요 ♥` : '이번 달 첫 꽃을 기다려요'}
        ${hint(`마감 ${current[1]}일 · 성공률 ${format(current[4],4)}`)}
      </div>
    </div>
    <table class="rc-report"><thead><tr><th scope="col">항목</th><th scope="col">${month}월</th><th scope="col">지난달 대비</th></tr></thead>
      <tbody>${rows}</tbody></table>
    ${hint('성공률은 마감한 날 중 약속을 지킨 날의 비율이에요. 횟수와 시간도 마감한 기록만 합산해요.')}
    ${hint('미기록일은 오늘까지 기록이 없는 날이에요. 비교할 기록이 없으면 — 로 표시해요.')}`;
    open('월별 결산',body,() => summary(month),rc => summary(month + (rc === 'prev' ? -1 : 1)));
  }

  return {day, wallet, praise, summary, refresh};
}


return {createRecords,phrases}
})();
const guideModule=(()=>{
const { scene, garden, hug, flower }=artModule
const { phrases }=recordsModule

// Practice data belongs to a single page of the guide. No form or API is shared
// with the diary. Replacing the sheet discards the selected examples.
const dates = Array.from({length:364},(_,i)=>new Date(Date.UTC(2027,0,i+1)).toISOString().slice(0,10))
const steps = ['둘이 쓰는 하루','꽃이 피는 약속 정원','다섯 가지 칭찬','소환권과 정산','홈 화면에서 만나요']
const practice = (op,text,cls='',attr='')=>`<button type="button" data-try="${op}" class="${cls}" ${attr}>${text}</button>`
const option = (title,values)=>`<label>${title}<select>${values.map(s=>'<option>'+s+'</option>').join('')}</select></label>`

function guide(step, role, {sheet,icon,quiet,name}) {
  const i=Number.isInteger(step)&&steps[step]?step:0
  const last=i===steps.length-1
  const box=sheet('사용법 미리보기',`<section class="tour">
    <div class="tour-count"><b>${i+1} / ${steps.length}</b>
      <span aria-hidden="true">${steps.map((_,k)=>'<i class="'+(k<=i?'filled':'')+'"></i>').join('')}</span>
      <small>연습 내용은 저장되지 않아요</small>
    </div>
    <h3 tabindex="-1">${steps[i]}</h3>
    <section class="tour-stage"></section>
    <footer><button type="button" class="sub" data-go="${i?'help/'+(i-1):'close'}">${i?icon('left',18)+' 이전':'닫기'}</button>
      <button type="button" class="primary" data-go="${last?'close':'help/'+(i+1)}">${last?'다이어리로 돌아가기':'다음 '+icon('right',18)}</button>
    </footer>
  </section>`,'guide')
  const root=box.querySelector('.tour-stage')
  let date=1, choice=0, score=7, ticket=0, paid=0, tab='ticket'
  const draw=html=>{root.innerHTML=name(html)}
  const radio=(op,label,selected)=>practice(op,label,'tour-choice','aria-pressed="'+selected+'"')
  const note=s=>`<p class="tour-msg" role="status">${s}</p>`
  const banner=()=>`<div class="tour-art">${scene(0)}</div>`

  function calendar() {
    draw(banner()+`<p>날짜를 눌러 하루를 기록해 보세요. 둘 다 같은 기록을 쓰고 수정할 수 있어요.</p>
      <div class="tour-card"><b>${icon('calendar')} 2027년 1월</b>
        <div class="tour-grid">${['금','토','일'].map((d,k)=>practice('date/'+(k+1),`<small>${d}요일</small><strong>${k+1}일</strong>${icon('pen',17)}`)).join('')}</div>
      </div><p class="tour-caption">수정한 내용은 변경 이력에 남아요.</p>`)
  }
  function editor() {
    const fields=
      option('읽씹',['0회','1회','3회'])+option('늦잠',['약속 없음','제시간','1분','30분','60분'])+
      option('거짓말',['0건','1건','2건'])+option('말 바꾸기',['0건','1건','2건'])
    draw(`<div class="tour-card tour-editor"><b>${icon('pen')} 1월 ${date}일 · 함께 쓰는 기록</b>
      ${fields}${option('한마디',['늘 고마워 ♥','같이 꽃을 피우자!','오늘도 수고했어.'])}
      <div class="tour-pair">${practice('draft','임시 저장')}${practice('finish','마감 체험 ♥','tour-rose')}</div></div>
      <p class="tour-caption">실제로는 모든 항목을 직접 확인하고 마감해요.</p>`)
  }
  function finish(draft) {
    const values=[...root.querySelectorAll('select')].map(el=>el.value)
    const [read,late,lie,change]=values.map(v=>parseInt(v,10)||0)
    const good=!draft&&!read&&!late&&!lie&&!change
    const result=draft?'작성 중인 날에는 점수와 꽃이 생기지 않아요.':
      good?'하트 도장을 찍고 꽃 한 송이를 피웠어요. 같은 날짜에 다시 저장해도 한 송이예요.':
      '이날은 0점이에요. 다른 날의 꽃은 그대로 남아요. '+[read?'읽씹 '+(read*10000).toLocaleString('ko-KR')+'원':'',late?'늦잠 '+late+'분 · 딱밤 '+Math.floor(late/30)+'대':'',lie+change?'서로 다른 사건이면 소환권 '+(lie+change)+'장':''].filter(Boolean).join(' · ')
    draw(`<div class="tour-card tour-result"><b>1월 ${date}일 · ${draft?'임시 저장':'마감'} 예시</b>
      <div class="tour-bud">${good?flower(dates[date-1]):icon(draft?'pen':'sprout',64)}</div>
      ${note(result)}<p class="tour-letter">“${values.at(-1)}”</p></div>
      ${practice('again','다른 날짜로 연습하기','tour-wide')}`)
  }
  function beds() {
    const example=dates.slice(0,score)
    const map=garden(example,{newDay:example.at(-1),reduced:quiet}).replaceAll('data-month=','data-try-month=')
    draw(`<p>약속을 모두 지키고 마감한 하루에 1점, 꽃 한 송이예요. 꽃 수를 바꿔 보세요.</p>
      <div class="tour-art">${map}</div>
      <label class="tour-limit">성공한 날<select aria-label="정원에 피울 꽃 수">${[1,7,30,50,100,200,300,364].map(n=>`<option value="${n}" ${score===n?'selected':''}>${n}일 · ${n}송이</option>`).join('')}</select></label>
      <div class="tour-bed">${note('월별 화단을 눌러 보세요. 365송이를 피우면 특별한 엔딩이 열려요.')}</div>`)
  }
  function visitMonth(m) {
    const count=dates.slice(0,score).filter(day=>Number(day.slice(5,7))===m).length
    root.querySelector('.tour-bed').innerHTML=note(`${m}월 · ${count}송이　${count?'실제 정원에서는 꽃을 눌러 그날의 기록과 칭찬을 볼 수 있어요.':'아직 빈 화단이에요. 성공한 날을 늘려 보세요.'}`)
  }
  function praise() {
    draw(`<p>${role==='s'?'내가':'__S__가'} 칭찬 스티커를 붙이면 둘에게 포옹이 보여요. 칭찬은 꽃 수에 영향을 주지 않아요.</p>
      <div class="tour-art tour-hug">${hug(choice,quiet)}</div>
      <label class="tour-limit">${icon(['star','flower','bow','sprout','heart'][choice],26)}
        <select aria-label="칭찬 스티커 선택">${phrases.map((s,j)=>`<option ${choice===j?'selected':''}>${s}</option>`).join('')}</select>
      </label>${practice('play','포옹 다시 보기 ♥','tour-wide')}`)
  }
  function wallet() {
    const state=['보유','요청 중','수락','만남 완료'][ticket]
    const actions=['소환 요청 체험','수락 체험','만남 완료 체험','처음부터 해 보기']
    draw(`<p>달력 위 스티커를 누르면 소환권과 정산 내역이 열려요.</p>
      <div class="tour-pair">${radio('ticket',icon('ticket')+' 소환권',tab==='ticket')}${radio('fine',icon('chick')+' 정산',tab==='fine')}</div>
      ${tab==='ticket'?`<div class="tour-card tour-ticket">
        <b>__D__ 당장 소환권</b><p>거짓말이나 말 바꾸기 한 건에 한 장씩 생겨요.</p>
        ${note(state+' · '+['__S__가 요청할 수 있어요.','__D__가 가능한 시간을 알려줘요.','만날 시간을 함께 정해요.','사용한 티켓은 다시 쓸 수 없어요.'][ticket])}
        ${practice('send',actions[ticket],'tour-wide')}${ticket===1||ticket===2?practice('reset','요청 취소 체험','tour-wide'):''}</div>`:
        `<div class="tour-card"><b>읽씹 3회 · 30,000원</b>
        <p>__S__가 일부만 정산하거나 잘못된 정산을 취소할 수 있어요.</p>
        ${note('남은 금액 '+((3-paid)*10000).toLocaleString('ko-KR')+'원')}
        <div class="tour-pair">${practice('undo','정산 취소','',paid?'':'disabled')}${practice('settle','1만 원 정산','tour-rose',paid===3?'disabled':'')}</div></div>`}
      <p class="tour-caption">실제 송금은 없어요. 딱밤은 장난스러운 기록용 표시예요.</p>`)
  }
  function install() {
    draw(`<div class="tour-home"><img src="./icon192.png" width="82" height="82" alt="곰과 햄스터가 그려진 앱 아이콘"><strong>365일 약속</strong></div>
      <p>홈 화면에 추가하면 아이콘으로 바로 열려요. 처음에 연결 화면이 보이면 받은 링크나 코드를 넣어 주세요. 연결은 1년(365일) 동안 유지돼요.</p>
      <div class="tour-card"><b>iPhone · Safari</b><p>공유 메뉴에서 ‘홈 화면에 추가’를 선택해요.</p><b>Android · Chrome</b><p>오른쪽 위 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 눌러요.</p></div>
      <button type="button" class="tour-wide" data-go="install">홈 화면에 추가하기 ${icon('right',18)}</button>`)
  }
  const pages=[calendar,beds,praise,wallet,install]
  pages[i]()
  box.querySelector('.tour h3').focus({preventScroll:true})
  root.onchange=e=>{
    if(!e.target.matches('select'))return
    if(i===1)score=Number(e.target.value)
    else if(i===2)choice=e.target.selectedIndex
    else return
    pages[i]()
    root.querySelector('select').focus({preventScroll:true})
  }
  root.onkeydown=e=>{
    if(e.target.matches('[data-try-month]')&&['Enter',' '].includes(e.key)){
      e.preventDefault()
      visitMonth(+e.target.dataset.tryMonth)
    }
  }
  root.onclick=e=>{
    const month=e.target.closest('[data-try-month]')
    if(month)return visitMonth(+month.dataset.tryMonth)
    const b=e.target.closest('[data-try]')
    if(!b)return
    const [op,value]=b.dataset.try.split('/')
    switch(op){
      case 'date':date=Number(value);editor();break
      case 'finish':case 'draft':finish(op==='draft');break
      case 'again':calendar();break
      case 'play':praise();break
      case 'ticket':case 'fine':tab=op;wallet();break
      case 'send':ticket=(ticket+1)%4;wallet();break
      case 'reset':ticket=0;wallet();break
      case 'settle':paid=Math.min(3,paid+1);wallet();break
      case 'undo':paid=Math.max(0,paid-1);wallet();break
    }
    const panel=root.closest('dialog')
    if(panel&&['date','finish','draft','again','play'].includes(op))panel.scrollTop=0
    const target=root.querySelector('[data-try="'+op+'"]:not(:disabled)')||root.querySelector('select,button:not(:disabled)')
    target?.focus({preventScroll:true})
  }
}

return {guide}
})();
const appModule=(()=>{
const {scene,garden,flower,hug,firstFlower,ending}=artModule
const {icon}=iconsModule
const {createRecords,phrases}=recordsModule
const {guide}=guideModule
const $=q=>document.querySelector(q), pad=n=>String(n).padStart(2,'0')
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replaceAll('_','&#95;')
const dateAt=(m,n)=>'2027-'+pad(m)+'-'+pad(n)
const dateLabel=d=>Number(d.slice(5,7))+'월 '+Number(d.slice(-2))+'일'
const monthAt=d=>d<'2027'?1:d>'2027-12-31'?12:Number(d.slice(5,7))
const range=(n,cb)=>Array.from({length:n},(_,i)=>cb(i+1)).join('')
const daysIn=m=>new Date(Date.UTC(2027,m,0)).getUTCDate()
const first='2027-01-01',last='2027-12-31'
const monthStart=m=>new Date(Date.UTC(2027,m-1,1)).getUTCDay()
const milestones=[1,7,30,50,100,200,300,365]
const stepNames={1:'첫 번째 꽃과 이름표',7:'정원으로 가는 디딤돌',30:'나무 울타리와 우체통',50:'그늘 아래 작은 벤치',100:'우리 집의 첫 기둥',200:'크림색 벽과 둥근 창',300:'딸기빛 지붕과 현관',364:'마지막 장식을 기다리는 집',365:'불이 켜진 우리 집'}
const stamp=(name,label)=>`<span class="stamp" aria-label="${label}">${icon(name,16)}</span>`
const daystamp=r=>!r||!r.closed?`<span class="open-dot ${r?'draft':''}"></span>`:r.success?stamp('heart','성공'):(r.read?stamp('chick','읽씹'):'')+(r.late?stamp('clock','늦잠'):'')+(r.count?stamp('ticket','소환권'):'')
const formatTime=at=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(at))
const navItems=[['home','calendar','달력'],['garden','sprout','약속 정원'],['praise','heart','칭찬 모음'],['report','report','월별 결산'],['more','menu','더보기']]
const button=(key,ico,label)=>`<button type="button" data-go="${key}" aria-label="${label}">${icon(ico,23)}</button>`
const tile=(key,ico,label,suffix='')=>`<button class="tile" data-go="${key}">${icon(ico)}<span>${label}</span><small>${suffix}</small>${icon('right',16)}</button>`
const sub=(key,label)=>`<button class="sub" data-go="${key}">${label}</button>`
function start(state,api,getInstall,{remembered=true}={}){
 let page='home',month=monthAt(state.today),motion=matchMedia('(prefers-reduced-motion: reduce)'),reduce=motion.matches
 let online=true,save=null,unsent=null,queueBusy=false,active=null,timer,toastTimer,sse,loggingOut=false,refreshing=false,needsRefresh=false,lastFocus,kind='',newDay='',version=0
 const name=str=>String(str).replace(/__(DF|SF|D|S|DN|SN)__/g,(_,k)=>esc(state.profile[({DF:'fullD',SF:'fullS',D:'d',S:'s',DN:'nickD',SN:'nickS'})[k]]))
 function roleFace(){
   const bear=state.role==='d'
   return `<svg class="role-face" viewBox="0 0 40 38" aria-hidden="true" stroke="#744637" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">
     <g fill="${bear?'#d59b69':'#fff3d8'}">
       <circle cx="8" cy="11" r="6"/><circle cx="32" cy="11" r="6"/>
       <path fill="#ffaf9e" stroke="none" d="M5 11a3 3 0 1 1 6 0a3 3 0 1 1-6 0m24 0a3 3 0 1 1 6 0a3 3 0 1 1-6 0"/>
       <path d="M3 22C3 12 10 6 20 6s17 6 17 16S28 34 20 34 3 32 3 22Z"/>
     </g>
     <ellipse cx="20" cy="25" rx="7" ry="5.5" fill="#fff1d9" stroke="none"/>
     <path d="M13 19v1m14-1v1" stroke-width="3.4"/>
     <path d="m18 22 2 1.7 2-1.7z" fill="#744637" stroke-width="1.4"/>
     <path d="M17 25q1 2 3-1 2 3 3 1" fill="none" stroke-width="1.5"/>
     <path d="M8 24h3m18 0h3" stroke="#f69788" stroke-width="3.3"/>
     ${bear?'<path d="M10 33q10 3 20 0" fill="none" stroke="#e28453" stroke-width="3"/>':'<path d="M27 6c-7-8-11 4-5 5l5-1c8 7 13-5 4-4z" fill="#ff89ab"/><circle cx="27" cy="8" r="2.7" fill="#ffc5d6"/>'}
   </svg>`
 }
 function identity(interactive=false){
   const person=state.role==='d'?'__D__':'__S__'
   const label=`접속 중 · <b>${person}</b>`
   const style=`role-badge role-${state.role}`
   return interactive
     ? `<button type="button" class="${style}" data-go="identity" data-active-role="${state.role}" aria-label="접속 중 · ${person}, 더보기 열기" aria-haspopup="dialog">${roleFace()}<span>${label}</span>${icon('right',13)}</button>`
     : `<span class="${style}">${roleFace()}<span>${label}</span></span>`
 }
 document.body.innerHTML=`<aside id="network" hidden role="status"></aside><div id="compact" hidden></div>
 <main id="app"></main>
 <nav id="dock" aria-label="주 메뉴">${navItems.map(([key,i,label])=>`<button data-go="${key}">${icon(i,25)}${label}</button>`).join('')}</nav>
 <dialog id="sheet" aria-labelledby="heading"><header><h2 id="heading"></h2>${button('close','close','닫기')}</header><section id="contents"></section></dialog>
 <dialog id="film" aria-label="우리의 기념 장면"></dialog><div id="toast" aria-live="polite" hidden></div>`
 const panel=$('#sheet'),film=$('#film'),app=$('#app')
 const records=createRecords({state:()=>state,sheet,close,mutate,toast,replay,history,name,icon})
 const replayOptions=()=>reduce||motion.matches
 function setMotion(){document.body.classList.toggle('art-reduced',replayOptions())}
 motion.addEventListener('change',setMotion);setMotion()
 function toast(msg){
   const t=$('#toast');clearTimeout(toastTimer);(film.open?film:panel.open?panel:document.body).append(t);t.textContent=name(msg);t.hidden=false
   toastTimer=setTimeout(()=>t.hidden=true,3300)
 }
 function sheet(title,html,mode='records'){
   kind=mode
   if(!panel.open)lastFocus=document.activeElement
   const daySheet=mode==='records'&&/^\d+월 \d+일 /.test(title)
   $('#heading').innerHTML=daySheet?name(title).replace(' · 오늘','<small class="today-tag">오늘</small>'):name(title)
   panel.querySelector('.day-account')?.remove()
   if(daySheet)$('#heading').insertAdjacentHTML('afterend',name(`<div class="day-account">${identity()}</div>`))
   const box=$('#contents');box.innerHTML=name(html);box.scrollTop=0
   if(!panel.open)panel.showModal()
   panel.scrollTop=0
   return box
 }
 function close(){
   if(panel.open){if(panel.contains($('#toast')))document.body.append($('#toast'));panel.close();$('#contents').replaceChildren();kind='';if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})}
   queueMicrotask(events)
 }
 panel.oncancel=e=>{e.preventDefault();close()}
 panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right)close()}}
 film.oncancel=e=>{e.preventDefault();finish()}
 function balance(key){
   return Object.values(state.days).reduce((s,d)=>s+d[key],0)-state.settlements.reduce((s,v)=>s+(!v.canceledAt&&v.kind===key?v.amount:0),0)
 }
 function header(){
   const ds=Math.round((Date.parse(state.today)-Date.parse(first))/86400000)
   const count=ds<0?'D−'+(-ds):ds>364?'2027년의 기록':'D+'+(ds+1)
   return `<header class="mast"><div><h1><span>__S__와 __D__의</span> <em>365일</em> 약속</h1></div><div class="mast-tools"><div class="mast-side"><span>${count}</span><button class="help-open" aria-label="사용법 미리보기" data-go="help/0">?</button>${button('history','bell','소식과 변경 이력')}</div><div class="role-anchor">${identity(true)}</div></div></header>`
 }
 function hero(){
   const {score,dates,streak,best}=state
   const ticketCount=state.tickets.filter(t=>t.status==='held').length
   return `<section class="postcard">
    <button class="hero" data-go="garden" aria-label="우리의 약속 정원 열기">${scene(score,{mini:true,dates})}
    <span class="photo-count">${icon('flower',17)} ${score}송이</span></button>
    <div class="trust">
      <div class="spread"><h2>우리의 신뢰도 ${icon('heart',21)}</h2><strong>${score} <small>/ 365</small></strong></div>
      <div class="track" role="progressbar" aria-label="마감한 성공일" aria-valuemin="0" aria-valuemax="365" aria-valuenow="${score}"><div style="width:${score/3.65}%">${icon('heart',17)}</div></div>
      <div class="spread caption"><span>약속을 지킨 <b>${score}일</b>이 모였어요</span><span>연속 ${streak}일 · 최장 ${best}일</span></div>
    </div>
    <div class="stickers">${[['fine','chick','읽씹',balance('fine').toLocaleString('ko-KR')+'원'],['flick','clock','딱밤',balance('flick')+'대'],['tickets','ticket','소환권',ticketCount+'장']].map(([k,i,l,b])=>`<button data-go="${k}">${icon(i,22)}<span>${l} <b>${b}</b></span></button>`).join('')}</div>
    </section>`
 }
 function calendar(){
   const before=state.today<first,ended=state.today>last
   const current=state.days[state.today]
   const title=ended?'올해의 기록 돌아보기':before?'기록 방법 미리보기':current?.closed?'오늘의 기록 확인하기':current?'이어서 기록하기':'오늘의 기록 남기기'
   const offset=monthStart(month)
   return `<section class="calendar paper-card">
    <div class="cal-head"><button data-go="legend" aria-label="달력 표시 안내">${icon('book',20)}</button>
     <div>${button('prev','left','이전 달')}<button data-go="months" class="month-btn" aria-label="월 선택">2027년 ${month}월</button>${button('next','right','다음 달')}</div>
     <button data-go="today">오늘</button></div>
     <div class="grid-week">${[...'일월화수목금토'].map(d=>`<span>${d}</span>`).join('')}</div>
     <div class="grid-days">${range(offset,()=>'<span></span>')}${range(daysIn(month),d=>{
       const key=dateAt(month,d),r=state.days[key],isToday=state.today===key
       return `<button class="day ${isToday?'today':''}" data-go="day/${key}" ${isToday?'aria-current="date"':''} aria-label="${dateLabel(key)} ${r?.success?'약속 성공':r?.closed?'마감':r?'작성 중':key>state.today?'예정':'미기록'}"><b>${d}</b><span>${daystamp(r)}</span></button>`
     })}</div>
   </section>
   <button class="primary" data-go="${ended?'year':before?'help/0':'day/'+state.today}">${icon(ended?'flower':'pen',22)}${title}</button>
   <div class="note">${icon('mail',25)}<div><h3>오늘의 한마디</h3><p>${esc(current?.note|| (current?.success?'오늘도 약속을 지켜줘서 고마워 ♥':current?.closed?'내일은 어떤 약속부터 지켜볼까?':before?'1월 1일부터 함께 기록해요.':ended?'우리의 2027년을 기억해요.':'오늘은 어떤 말을 남겨 볼까요?'))}</p></div></div>`
 }
 function orchard(){
   const {score,dates}=state
   const next=Object.keys(stepNames).map(Number).find(i=>i>score)
   return `<section class="orchard"><h2>${icon('flower')} 우리의 약속 정원</h2><p>화단을 눌러 그달의 꽃을 만나 보세요.</p>
   <div class="garden-art">${garden(dates,{newDay,reduced:replayOptions()})}</div>
   <h3>우리가 함께 피운 꽃 <em>${score}송이</em></h3><p>${next?'다음은 '+next+'송이 · '+stepNames[next]:'우리 집에 따뜻한 불이 켜졌어요 ♥'}</p></section>
   ${score===365?'<button class="primary" data-go="ending">엔딩 다시 보기 ♥</button>':''}
   <section class="paper-card rows">${tile('beds','sprout','월별 화단 보기','12개월')}${tile('milestones','star','우리의 기념일',milestones.filter(t=>t<=score).length+' / 8')}${state.today>=last?tile('year','book','우리의 2027년'):''}</section>`
 }
 function paint(){
   app.innerHTML=name(header()+(page==='home'?'<div class="home-cols"><div>'+hero()+'</div><div class="calendar-side">'+calendar()+'</div></div>':orchard()))
   newDay=''
   const bar=$('#compact');bar.innerHTML=`<div class="compact-trust">신뢰도 ${icon('heart',17)} ${state.score} / 365</div><span>연속 ${state.streak}일</span>`
   $('#dock').querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===page?'page':'false'))
   const rows=$('.grid-days')
   if(rows){
     $('[data-go=prev]').disabled=month===1;$('[data-go=next]').disabled=month===12
     let down
     rows.ontouchstart=e=>down=e.changedTouches[0]
     rows.ontouchend=e=>{if(!down)return;let end=e.changedTouches[0],dx=end.clientX-down.clientX,dy=end.clientY-down.clientY;down=null;if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(dy))move(month+(dx<0?1:-1))}
   }
   window.onscroll()
 }
 window.onscroll=()=>{
   if(loggingOut)return
   const anchor=$('.role-anchor'),badge=$('[data-active-role]'),bar=$('#compact')
   const pinned=anchor.getBoundingClientRect().top<0
   if(pinned&&badge.parentNode!==bar)bar.prepend(badge)
   if(!pinned&&badge.parentNode!==anchor)anchor.append(badge)
   bar.hidden=!pinned
 }
 function move(n){month=Math.max(1,Math.min(n,12));paint()}
 function navigate(p){close();page=p;paint();window.scrollTo(0,0)}
 function pickMonth(bed=false){
   sheet(bed?'월별 화단':'2027년',`<div class="months">${range(12,m=>`<button data-go="${bed?'bed':'month'}/${m}">${m}월<small>${state.dates.filter(d=>monthAt(d)===m).length}송이</small></button>`)}</div>`,'month')
 }
 function showBed(m){
   const species=m<3||m===12?'흰 동백':m<=5?'연분홍 튤립':m<=8?'노란 해바라기':'코스모스'
   const count=state.dates.filter(d=>monthAt(d)===m).length
   sheet(m+'월의 '+species,`<div class="inset"><div class="spread"><button class="sub" data-go="beds">전체 화단</button><b>${count}송이</b></div><section class="flowers">${range(daysIn(m),n=>{
     const d=dateAt(m,n)
     return state.days[d]?.success?`<button data-go="flower/${d}">${flower(d)}<span>${n}일</span></button>`:`<button class="empty" data-go="day/${d}"><i></i>${n}일</button>`
   })}</section></div>`,'bed/'+m)
 }
 function showFlower(d){
   const record=state.days[d]
   if(!record?.success)return showBed(monthAt(d))
   const praise=state.praises.filter(p=>p.day===d)
   sheet('이 꽃이 핀 날',`<div class="inset flowerpage"><div class="bloom">${flower(d)}</div><h2>2027년 ${dateLabel(d)}</h2>
   <div class="little-note">${icon('heart',19)} __D__가 지킨 약속<p>${esc(record.good||'연락과 기상 약속을 지키고 솔직하게 이야기했어요.')}</p></div>
   ${record.note?`<div class="little-note">${icon('mail',20)} __D__의 한마디<p>${esc(record.note)}</p></div>`:''}
   ${praise.map(p=>`<div class="little-note">${icon('star',20)} ${phrases[p.index]}<p>${esc(p.comment)}</p>${sub('hug/'+p.id,'포옹 다시 보기')}</div>`).join('')}
   <div class="spread">${sub('bed/'+monthAt(d),monthAt(d)+'월 화단으로')}${sub('day/'+d,'기록 전체 보기')}</div></div>`,'flower/'+d)
 }
 function memories(year=false){
   const flowers=state.score
   sheet(year?'우리의 2027년':'우리의 기념일',`<div class="inset memories">
   ${year?`<div class="garden-art">${garden(state.dates)}</div><h2>꽃 ${flowers}송이와 칭찬 ${state.praises.length}개</h2><p>가장 길게 이어 간 약속은 ${state.best}일이에요.</p>${tile('praise','heart','한 해의 칭찬 다시 읽기')}`:''}
   ${milestones.map(t=>t>flowers?`<div class="locked">${icon('star',17)} ${t}일 · ${stepNames[t]}</div>`:
    `<button class="post" data-go="${t===365?'ending':t===1?'first':'flower/'+state.dates[t-1]}">${scene(t,{milestone:true,dates:state.dates.slice(0,t)})}<span>${t}일 · ${stepNames[t]}</span><small>${dateLabel(state.dates[t-1])}</small></button>`).join('')}</div>`,'memories')
 }

 function history(day){
   const fields={closed:'마감',read:'읽씹',wake:'기상',planned:'약속 시각',actual:'실제 시각',lies:'거짓말',changes:'말 바꾸기',overlap:'같은 일',good:'잘한 행동',sorry:'미안했던 일',promise:'내일의 약속',note:'한마디',fine:'벌금',flick:'딱밤',late:'늦잠(분)',count:'소환권',success:'성공',status:'상태',messages:'조율',text:'내용',amount:'수량',reason:'사유',comment:'댓글',index:'칭찬',resolvedAt:'해결 시각',canceledAt:'취소 시각'}
   const labels={held:'보유',requested:'요청 중',accepted:'수락',done:'만남 완료',true:'예',false:'아니요',none:'약속 없음',time:'시간 약속'}
   const val=(k,x)=>x==null||x===''?'—':k==='index'?phrases[x]:k==='messages'?esc(x.at(-1)?.text||'—'):k.endsWith('At')?formatTime(x):Object.hasOwn(labels,x)?labels[x]:esc(x)
   const rows=state.history.filter(h=>!day||h.day===day)
   sheet(day?dateLabel(day)+' 변경 이력':'소식과 변경 이력',`<section class="inset history">${!rows.length?'<p>아직 변경된 기록이 없어요.</p>':''}${rows.map(h=>{
     const a=h.after,b=h.before
     return `<details><summary><strong>${dateLabel(h.day)} · ${h.summary}</strong><br><small>${h.role==='d'?'__D__':'__S__'} · ${formatTime(h.at)}</small></summary>
     ${Object.keys(fields).filter(k=>Object.hasOwn(a,k)&&JSON.stringify(b?.[k])!==JSON.stringify(a[k])).map(k=>`<p><b>${fields[k]}</b> ${b?val(k,b[k])+' → ':''}${val(k,a[k])}</p>`).join('')}
     ${sub('day/'+h.day,'이날의 기록 보기')}</details>`
   }).join('')}</section>`,'history')
 }
 function legend(){
   sheet('달력의 표시',`<div class="inset legend">${[['heart','약속을 지킨 날'],['chick','읽씹'],['clock','늦잠'],['ticket','거짓말 또는 말 바꾸기']].map(([i,s])=>`<p>${icon(i)}${s}</p>`).join('')}<p><i class="open-dot"></i>미기록</p><p><i class="open-dot draft"></i>작성 중</p><hr><p>신뢰도는 약속을 모두 지키고 마감한 날짜의 수예요. 하루에 한 송이씩, 정원에도 같은 수의 꽃이 피어요.</p></div>`,'legend')
 }
 function more(){
   const connection=!remembered?'<p>이번 창에서만 연결돼요.</p>':state.linked&&state.deviceExpires?`<p>기기 연결 · ${formatTime(state.deviceExpires)}까지</p>`:''
   sheet('더보기',`<div class="rows"><div class="profile role-${state.role}">${roleFace()}<div><h3>${state.role==='d'?'__D__':'__S__'}</h3><p>${state.role==='d'?'약속 기록과 소환 응답':'약속 기록과 칭찬, 정산과 소환'}</p>${connection}</div></div>
   ${tile('help/0','book','사용법 미리보기') }
   ${tile('tickets','ticket','소환권 지갑')}${tile('fine','chick','정산 내역')}${tile('milestones','star','우리의 기념일')}${state.today>=last?tile('year','flower','우리의 2027년'):''}
   ${tile('history','history','소식과 변경 이력')}${tile('letter','mail','첫 편지 다시 읽기')}
   ${tile('motion','heart','동작 줄이기',replayOptions()?'켜짐':'꺼짐')}${tile('push','bell','기기 알림')}${tile('install','book','홈 화면에 추가')}
   ${!state.hosted?tile('password','pen','비밀번호 변경'):!state.linked&&state.role==='d'?tile('partner','mail','두 번째 계정 설정',state.partnerLinked?'연결됨':state.partnerPending?'지정됨':'미지정'):''}
   ${tile('logout','right','로그아웃')}</div>`,'more')
 }
 function partner(){
   sheet('두 번째 계정 설정',`<div class="inset account"><p>${state.partnerLinked?'두 번째 계정이 이미 연결되었어요. 로그인한 기기에서 역할을 바꿀 수 없어요.':'함께 쓸 분의 ChatGPT 로그인 이메일을 먼저 지정한 후, 사이트의 공유 메뉴에서 같은 이메일을 열람자로 초대해 주세요. 초대받은 계정으로 처음 접속하면 __S__ 계정으로 연결돼요.'}</p>
    ${state.partnerLinked?'':`<form id="bind"><label>__S__의 로그인 이메일<input name="email" type="email" autocomplete="off" required></label><p>이 단계에서는 초대 메일을 보내지 않아요.</p><button class="primary">계정 지정하기</button></form>`}</div>`,'partner')
   if($('#bind'))$('#bind').onsubmit=async e=>{e.preventDefault();try{await api('partner',{email:e.target.email.value});await sync();close();toast('두 번째 계정을 지정했어요.')}catch(err){toast(err.message)}}
 }
 function password(){
   sheet('비밀번호 변경',`<form class="inset account" id="change"><label>현재 비밀번호<input name="oldPassword" type="password" autocomplete="current-password" required></label><label>새 비밀번호 · 12자 이상<input name="password" type="password" autocomplete="new-password" minlength="12" required></label><button class="primary">변경하기</button></form>`,'password')
   $('#change').onsubmit=async e=>{e.preventDefault();try{await api('password',Object.fromEntries(new FormData(e.target)));close();toast('비밀번호를 변경했어요.')}catch(err){toast(err.message)}}
 }
 async function push(){
   if(!state.pushKey||!('Notification' in window)||!('PushManager' in window)||!navigator.serviceWorker?.controller)return sheet('기기 알림','<div class="inset">현재 앱 안에서 실시간으로 소식을 받아요. 웹 푸시가 지원되는 환경에서 홈 화면에 추가한 뒤 다시 열어 보세요.</div>','push')
   const sw=await navigator.serviceWorker.ready
   let old=await sw.pushManager.getSubscription()
   sheet('기기 알림',`<div class="inset account"><p>새 소식만 알려 드려요. 잠금 화면에 이름이나 기록은 표시하지 않아요.</p><button id="pushOpt" class="primary">${old?'이 기기 알림 끄기':'이 기기에서 알림 허용'}</button></div>`,'push')
   $('#pushOpt').onclick=async()=>{
     try{
       if(!old&&await Notification.requestPermission()!=='granted')return toast('기기에서 알림을 허용해야 받을 수 있어요.')
       let sub=old?null:await sw.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:state.pushKey})
       await api('push',{subscription:sub,endpoint:old?.endpoint});if(old)await old.unsubscribe()
       close();toast(old?'이 기기에서 알림을 껐어요.':'새 소식 알림을 켰어요.')
     }catch{toast('알림 설정을 저장하지 못했어요.')}
   }
 }
 function install(){
   const event=getInstall()
   if(event){event.prompt().catch(()=>{});return}
   sheet('홈 화면에 추가','<div class="inset account"><p>카카오톡 안에서 열었다면 처음 받은 링크를 복사하고 휴대폰의 기본 브라우저에서 열어 주세요.</p><h3>iPhone · Safari</h3><p>공유 버튼을 누르고 ‘홈 화면에 추가’를 선택한 다음 추가를 눌러 주세요.</p><h3>Android · Chrome</h3><p>오른쪽 위 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 눌러 주세요.</p><p>처음 아이콘으로 열 때 연결 화면이 보이면 전용 링크나 연결 코드를 붙여 넣어 주세요. 기기 연결은 1년(365일) 동안 유지돼요.</p></div>','install')
 }
 async function logout(){
   if(unsent||save)return toast('저장 대기 중이에요. 연결을 확인해 주세요.')
   loggingOut=true
   try{
     sse?.close()
     let sub
     if(navigator.serviceWorker?.controller)try{const reg=await navigator.serviceWorker.ready;sub=await reg.pushManager?.getSubscription()}catch{}
     await api('logout',{endpoint:sub?.endpoint??null})
     try{await sub?.unsubscribe()}catch{}
     clearScreen(state.linked?'./':state.hosted?'/signout-with-chatgpt?return_to=%2F':'/')
   }catch{loggingOut=false;connect();toast('로그아웃하려면 인터넷에 연결해 주세요.')}
 }
 function clearScreen(path='/'){
   if(state?.linked)path='./'
   sse?.close();loggingOut=true;window.onscroll=null;document.body.replaceChildren();state=null;location.replace(path)
 }
 async function go(cmd){
   const [key,value]=cmd.split('/')
   switch(key){
    case 'home': case 'garden':return navigate(key)
    case 'close':return close()
    case 'next':return move(month+1)
    case 'prev':return move(month-1)
    case 'months':return pickMonth()
    case 'beds':return pickMonth(true)
    case 'month':close();return move(+value)
    case 'bed':return showBed(+value)
    case 'flower':return showFlower(value)
    case 'milestones':return memories()
    case 'year':return memories(true)
    case 'day':return records.day(value)
    case 'legend':return legend()
    case 'fine':case 'flick':case 'tickets':return records.wallet(key)
    case 'report':return records.summary(month)
    case 'praise':return records.praise()
    case 'history':return history()
    case 'today':move(monthAt(state.today));if(state.today<first||state.today>last)toast('2027년의 달력을 보여 드려요.');return
    case 'identity':case 'more':return more()
    case 'motion':reduce=!reduce;setMotion();more();paint();if(motion.matches)toast('기기의 동작 줄이기가 켜져 있어요.');return
    case 'password':return password()
    case 'partner':return partner()
    case 'install':return install()
    case 'help':return guide(+value,state.role,{sheet,icon,quiet:replayOptions(),name})
    case 'push':return push()
    case 'logout':return logout()
    case 'retry':return sync()
    case 'hug':return replay(state.praises.find(p=>p.id===value))
    case 'letter':case 'first':return play({type:key,day:state.dates[0]})
    case 'ending':if(await sync()&&state.score===365)play({type:key,day:last});return
    case 'skip':return finish()
    case 'back':finish();return navigate('garden')
    case 'again':return play(active)
    case 'notify':{let current=active;finish();if(current.type==='ticket')records.wallet('tickets');else records.day(current.day);return}
   }
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-go]')
   if(b&&!b.disabled){go(b.dataset.go);return}
   const bed=e.target.closest('.garden-art [data-month]')
   if(bed)showBed(+bed.dataset.month)
 })
 document.addEventListener('keydown',e=>{
   if(['Enter',' '].includes(e.key)&&e.target.matches('.garden-art [data-month]')){e.preventDefault();showBed(+e.target.dataset.month)}
 })
 function replay(p){if(p)play({type:'hug',ref:p.id,day:p.day})}
 function play(event){
   clearTimeout(timer);active=event
   const {type,day,ref}=event,quiet=replayOptions()
   const skip=sub('skip','건너뛰기')
   let s='',duration=0
   if(type==='letter')s=`<article class="letter"><div class="seal" aria-hidden="true"><svg width="95" height="81" viewBox="0 0 100 83" stroke-width="2" stroke-linejoin="round" stroke="#9a5a50"><rect x="8" y="25" width="84" height="51" rx="6" fill="#fcacb4"/><path class="flap" d="M8 26 46 3Q50 0 54 3L92 26Z" fill="#ffc6c5"/><g class="slip"><rect x="18" y="16" width="64" height="49" rx="3" fill="#fff7df"/><path stroke="#e99d97" d="M29 26h42M29 33h35"/></g><path fill="#ffe2d6" d="M8 28 50 54 92 28V73Q92 76 86 76H14Q8 76 8 71Z"/><path fill="#ffcbc7" d="M10 74 50 45 90 74Z"/><path fill="#ff7f98" d="M50 65C24 47 45 40 50 50 55 40 76 47 50 65Z"/></svg></div><button class="pass" data-go="skip">건너뛰기</button>${identity()}<p>${esc(state.profile.letter)}</p><button class="primary" data-go="skip">우리의 약속 시작하기 ♥</button></article>`
   if(type==='hug'){
     const p=state.praises.find(x=>x.id===ref)
     if(!p)return finish()
     duration=quiet?3200:5200
     s=`<h2>${state.role==='d'?'__S__가 __D__를 칭찬했어요 ♥':'칭찬을 전했어요 ♥'}</h2>${hug(p.index,quiet)}<p class="hand ${quiet?'':'delay'}">${phrases[p.index]}</p>${skip}`
   }
   if(type==='first'){
     duration=quiet?3200:5100
     s=`${firstFlower(quiet,day)}<p class="hand ${quiet?'':'delay'}">우리의 첫 번째 꽃이 피었어요 ♥</p>${skip}`
   }
   if(type==='ending'){
     if(state.score!==365)return finish()
     s=`${ending(state.dates,quiet,day)}<div class="finale ${quiet?'':'reveal'}" ${quiet?'':'inert'}><p class="hand">${esc(state.profile.ending)}</p><div class="spread">${sub('back','우리 정원으로')}${sub('again','엔딩 다시 보기')}</div></div>${quiet?'':skip}`
     if(!quiet)timer=setTimeout(()=>{film.querySelector('.finale')?.removeAttribute('inert');film.querySelector('[data-go="skip"]')?.remove()},9000)
   }
   if(type==='ticket'||type==='correct'){
     const ticket=state.tickets.find(t=>t.id===ref)
     s=`<div class="inset">${icon(ticket?'ticket':'mail',45)}<h2>${ticket?(state.role==='d'&&ticket.status==='requested'?'__S__가 __D__를 소환했어요 ♥':'소환권 소식이 도착했어요'):'기록 정정 소식이 도착했어요'}</h2><p>${dateLabel(day)}의 기록</p><div class="spread">${sub('skip','닫기')}${sub('notify',ticket?'소환권 보기':'기록 보기')}</div></div>`
   }
   film.className='film-'+type;film.innerHTML=name(s)
   if(!film.open)film.showModal()
   film.scrollTop=0
   if(duration)timer=setTimeout(finish,duration)
 }
 function finish(){
   clearTimeout(timer);active=null
   if(film.contains($('#toast')))document.body.append($('#toast'))
   film.close();film.replaceChildren()
   setTimeout(events,60)
 }
 async function events(){
   if(queueBusy||active||loggingOut||document.hidden||save||!online)return
   queueBusy=true
   try{
     while(!active&&state?.pending.length&&!document.hidden){
       const e=state.pending[0]
       if(e.type==='ending'&&!await sync(false))break
       const ok=await api('claim',{id:e.id})
       state.pending=state.pending.filter(v=>v.id!==e.id)
       if(!ok.claimed)continue
       if(e.type==='flower'){
         newDay=e.day;paint()
         toast(dateLabel(e.day)+'에 새 꽃이 피었어요 ♥')
         continue
       }
       play(e)
     }
   }catch{if(!loggingOut)network(false)}
   finally{queueBusy=false}
 }
 function network(on){
   online=on
   const n=$('#network')
   n.hidden=on&&!unsent
   n.innerHTML=`${unsent?'아직 저장되지 않았어요. 연결되면 다시 시도해요.':'연결을 확인하고 있어요. 변경 사항은 저장 전이에요.'} ${sub('retry','재연결')}`
 }
 function update(fresh,own=false){
   if(loggingOut||fresh.rev<state.rev)return
   if(fresh.role!==state.role)return clearScreen()
   const change=fresh.rev!==state.rev||fresh.today!==state.today
   const old=state
   state=fresh
   if(active?.type==='ending'&&state.score!==365){finish();navigate('garden')}
   if(change){
     newDay=state.dates.find(d=>!old.days[d]?.success)||''
     paint()
     if(panel.open&&!own){
       if(kind==='records')records.refresh()
       if(kind.startsWith('bed/')||kind.startsWith('flower/'))go(kind)
       if(kind==='memories')memories()
     }
   }
   network(true)
 }
 async function send(body){
   try{
     const fresh=await api('act',body)
     unsent=null;update(fresh,true)
     return fresh
   }catch(err){
     if(err.status===401)return clearScreen()
     if(!err.status||err.status>=500){
       unsent=body;network(false)
       throw new Error('미저장 상태예요. 이 창을 열어 두면 연결 후 다시 시도해요.')
     }
     unsent=null
     if(err.status===409)await sync(false)
     throw err
   }
 }
 async function mutate(data,rev=state.rev){
   if(save||unsent)throw new Error('먼저 대기 중인 저장을 완료해 주세요.')
   const body={...data,rev,requestId:crypto.randomUUID()}
   save=send(body)
   try{return await save}finally{save=null;setTimeout(events,90)}
 }
 async function sync(run=true){
   if(loggingOut)return false
   if(refreshing){needsRefresh=true;return false}
   refreshing=true
   try{
     if(unsent&&!save){
       const recovered=unsent
       save=send(recovered)
       try{await save;if(kind==='records')records.refresh(recovered);toast('다시 연결되어 저장했어요.')}
       catch(e){if(e.status)toast(e.message)}
       finally{save=null}
     }
     const data=await api('state');update(data)
     if(run)setTimeout(events,10)
     return true
   }catch(err){
     if(err.status===401||err.status===403)clearScreen()
     else if(!loggingOut)network(false)
     return false
   }finally{refreshing=false;if(needsRefresh){needsRefresh=false;setTimeout(sync,120)}}
 }
 function connect(){
   if(loggingOut)return
   sse?.close()
   if(state.linked){
     let busy=false,interval
     const watcher=sse={readyState:1,close(){clearInterval(interval);this.readyState=2}}
     async function poll(){
       if(document.hidden||loggingOut||watcher!==sse||busy)return
       busy=true
       try{
         const fresh=await api('revision')
         if(watcher===sse&&(!online||fresh.rev!==state.rev||fresh.today!==state.today))await sync()
       }catch(e){if(watcher===sse){if(e.status===401)clearScreen();else network(false)}}finally{busy=false}
     }
     interval=setInterval(poll,2800)
     return
   }
   const stream=sse=new EventSource('/api/events')
   stream.onmessage=e=>{
     if(stream!==sse||loggingOut)return
     const msg=JSON.parse(e.data)
     if(!online||unsent||msg.rev!==state.rev||msg.today!==state.today)sync()
   }
   stream.addEventListener('logout',()=>{if(!loggingOut)clearScreen()})
   stream.onerror=()=>{if(!loggingOut&&stream===sse){if(!navigator.onLine)network(false);else setTimeout(()=>{if(stream.readyState!==1&&stream===sse)sync()},1200)}}
 }
 window.onoffline=()=>network(false)
 window.ononline=()=>{connect();sync()}
 document.onvisibilitychange=()=>{if(!document.hidden){connect();sync()}}
 window.onbeforeunload=e=>{if(unsent||save){e.preventDefault();e.returnValue=true}}
 setInterval(()=>{if(!document.hidden&&(!online||sse.readyState!==1||unsent))sync()},6500)
 paint();connect();events()
 if(!remembered)toast('기기 저장이 차단돼서 다음에 전용 링크로 다시 열어 주세요.')
}

return {start}
})();
return ()=>{if(!document.getElementById("diary-style")){const link=document.createElement("style");link.id="diary-style";link.textContent=".ui-icon{vertical-align:middle;flex:none}\nbody:has(dialog[open]){overflow:hidden}\n#app{max-width:522px;margin:auto;padding:calc(env(safe-area-inset-top) + 18px) 14px calc(env(safe-area-inset-bottom) + 115px)}\n.mast,.mast-side,.spread,.tile,.profile,.legend p,.cal-head,.cal-head>div,.trust h2,.orchard h2,#sheet>header,#compact,.stickers button,.photo-count{display:flex;align-items:center}\n.mast,.spread,.cal-head,#sheet>header{justify-content:space-between}\n.mast{margin:0 3px 14px;gap:4px}\n.mast h1{font-size:clamp(1.28rem,5.9vw,1.9rem);letter-spacing:-.025em}\n.mast p{margin-top:2px;font-weight:700;color:#856364;font-size:.82rem}\n#app em{color:#cc4569;font-style:normal}\n.mast-side{gap:2px;font:16px Jua;color:#a63b59}\n.mast-side>span{font-size:.93rem;white-space:nowrap;padding:7px 9px 5px;background:#ffe0e6;border:1px dashed #ed9aaa;transform:rotate(3deg);border-radius:11px}\n.mast-side button,.cal-head button,#sheet>header button{min-width:40px;min-height:44px;display:grid;place-items:center}\n.mast-side button{min-width:36px}\n.hero{width:100%;display:block;position:relative;border-radius:21px;overflow:hidden;outline:1px solid #8e725021;outline-offset:-1px}\n.hero>svg,.garden-art>svg,.post>svg,#film>svg{width:100%;display:block;height:auto}\n.photo-count{gap:4px;position:absolute;top:9px;left:9px;background:#fffdf2eb;font:14px/1 Jua;border-radius:16px;padding:5px 7px}\n.postcard,.paper-card,.orchard{background:#fffefb;border:1px solid #f1cdcd;padding:7px;border-radius:27px;box-shadow:0 3px 0 #f9e0df,0 5px 15px #91554908}\n.trust{padding:12px 10px 10px}\n.trust h2{font-size:1.24rem;gap:6px}\n.trust strong{font:1.52rem/1 Jua;color:var(--rose)}\n.trust strong small{font-size:1.05rem;color:#916c68}\n.track{height:10px;border-radius:10px;margin:10px 3px;background:#ffe5e9;box-shadow:inset 0 1px 2px #8c414014}\n.track>div{display:flex;justify-content:flex-end;position:relative;align-items:center;height:100%;background:linear-gradient(90deg,#ffc1c5,#ff86a7);border-radius:12px}\n.track svg{position:absolute;right:-8px;filter:drop-shadow(0 1px white)}\n.caption{font-size:.83rem;font-weight:600;gap:8px;color:#775755}\n.caption b{color:var(--rose)}\n.stickers{display:grid;grid-template-columns:1.19fr .93fr 1fr;gap:6px;margin:0 3px 4px}\n.stickers button{gap:4px;justify-content:center;background:var(--cream);padding:5px 4px;min-height:43px;border-radius:13px;border:1px dashed #ecca8d;font-size:.85rem;font-weight:700}\n.stickers button:nth-child(2){background:var(--lavender);border-color:#cfc3e8}\n.stickers button:nth-child(3){background:#ffe2ea;border-color:#eeb4c3}\n.stickers b{white-space:nowrap}\n.calendar{margin:15px 0 17px;padding:7px 9px 12px;touch-action:pan-y}\n.cal-head{padding:0 3px 3px}\n.cal-head>div{gap:7px}\n.cal-head button:disabled{opacity:.25}\n.cal-head .month-btn{font:1.36rem Jua;padding-top:2px}\n.cal-head button[data-go=today]{font-size:.875rem;color:var(--rose);font-weight:700}\n.grid-week,.grid-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center}\n.grid-week{background:#fff1ef;border-radius:12px;font-weight:700;font-size:.86rem;padding:4px 0;color:#7f5f60;margin-bottom:5px}\n.grid-week span:first-child,.day:nth-child(7n+1){color:#c0435e}\n.grid-week span:last-child,.day:nth-child(7n){color:#426da1}\n.day{min-height:clamp(46px,6.1vh,55px);border-radius:14px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1px}\n.day b{font:1.05rem/1.15 Jua}\n.day>span{display:flex;align-items:center;justify-content:center;height:17px}\n.day:hover{background:#fff5e8}\n.day.today{background:#ffe3e9;outline:1.5px solid #ee91a2;outline-offset:-1.5px;color:#a23452}\n.open-dot{width:7px;height:7px;display:inline-block;border:1.35px solid #d7bfba;border-radius:50%;margin:0 4px}\n.open-dot.draft{width:12px;height:12px;border:1.5px dashed #96695e}\n.stamp{display:inline-flex}.stamp+.stamp{margin-left:-3px}\n.stamp:has(~.stamp+.stamp) svg,.stamp~.stamp svg{width:14px}\n.note{display:flex;gap:12px;padding:20px 16px 16px;background:repeating-linear-gradient(transparent 0 27px,#e4d2ad70 27px 28px) 0 15px,#fff6dc;border-radius:7px;margin:24px 2px 0;position:relative;box-shadow:1px 3px 4px #8f68611a}\n.note::before{content:'';position:absolute;top:-7px;right:30px;background:#ffb4c4a8;transform:rotate(6deg);width:62px;height:19px}\n.note h3{font-size:1.07rem}.note p{font:1.32rem/28px Gaegu;white-space:pre-line;margin-top:4px}\n#dock{position:fixed;z-index:5;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,520px);display:grid;grid-template-columns:repeat(5,1fr);padding:5px 6px calc(6px + env(safe-area-inset-bottom));background:#fffefcf7;box-shadow:0 -6px 20px #9846380a;border:1px solid #f5d1d3;border-bottom:0;border-radius:23px 23px 0 0;backdrop-filter:blur(12px)}\n#dock button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:19px;font-size:.82rem;min-height:57px;font-weight:700;line-height:1.15}\n#dock button[aria-current=page]{color:#a82d50;background:#ffebee}\n#compact{position:fixed;z-index:4;top:0;left:50%;transform:translateX(-50%);width:min(100%,520px);padding:calc(4px + env(safe-area-inset-top)) 10px 4px;gap:7px;background:#fff8f5;border-bottom:1px solid var(--line);font:16px Jua}\n#compact>span{margin-left:auto;color:var(--rose)}\n.compact-trust{margin-left:auto;white-space:nowrap}\n#network{position:sticky;z-index:10;top:0;background:#ffebb6;padding:6px 12px;font-weight:700;text-align:center;font-size:14px}\n#network .sub{min-height:34px}\n#toast{position:fixed;bottom:calc(85px + env(safe-area-inset-bottom));padding:12px 17px;border-radius:17px;background:#5d4146f7;color:white;max-width:min(88vw,440px);width:max-content;z-index:99;left:50%;transform:translateX(-50%);text-align:center;font-weight:600;pointer-events:none}\n#sheet #toast,#film #toast{bottom:22px}\ndialog{color:var(--ink);padding:0;border:1px solid #f4dad6;background:#fffdfa;width:min(100%,510px);max-width:100vw;overflow:auto;overscroll-behavior:contain}\ndialog::backdrop{background:#42253057;backdrop-filter:blur(3px)}\n#sheet{position:fixed;margin:auto auto 0;border-radius:28px 28px 0 0;max-height:92dvh;padding-bottom:env(safe-area-inset-bottom);scroll-padding-top:64px}\n#sheet[open]{animation:sheet-up .25s ease-out}\n@keyframes sheet-up{from{transform:translateY(25%);opacity:.35}}\n#sheet>header{position:sticky;top:0;z-index:4;padding:11px 14px 5px 22px;background:#fffdfa;border-bottom:1px solid #f5e2df}\n#heading{font-size:1.35rem}\n#sheet>header button{background:#fff1ef;border-radius:50%;min-height:40px}\n.inset,.rows{padding:17px 19px 24px}\n.rows .tile:last-child{border-bottom:none}\n.tile{display:flex;width:100%;min-height:56px;text-align:left;gap:10px;border-bottom:1px dashed #ead6d3;font-size:1.02rem;font-weight:700}\n.tile small{margin-left:auto;color:var(--rose)}\n.profile{background:#ffefef;border-radius:18px;padding:15px;gap:15px;margin-bottom:8px}\n.profile p,.account p,.legend p{margin:8px 0;font-weight:600}\n.account p{margin-bottom:20px}.legend p{gap:14px}.legend hr{border:0;border-top:1px dashed var(--line)}\n.sub{min-height:44px;padding:8px 13px;background:#fff0ef;border:1px solid #f0c8c8;color:#993f58;border-radius:15px;font-weight:700;font-size:.94rem}\n.history details{padding:13px 0;border-bottom:1px dashed var(--line)}\n.history summary{cursor:pointer}\n.history p{padding:6px 0;white-space:pre-line}\n.history .sub{margin-top:9px}\n.orchard{text-align:center;padding:20px 9px 15px;margin-bottom:20px}\n.orchard h2{justify-content:center;gap:8px;font-size:1.6rem}\n.orchard h3{font-size:1.3rem}\n.orchard p{font-size:.92rem;color:#785a5b;font-weight:600;margin-top:6px}\n.garden-art{margin:15px 0 16px;border-radius:18px;overflow:hidden}\n#app>.rows{margin-top:17px;padding-top:8px;padding-bottom:8px}\n.months,.flowers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:20px;gap:9px}\n.months button,.flowers button{display:grid;place-items:center;padding:10px 2px;border:1px solid #f6c9ce;background:#fff4f4;border-radius:14px;font-weight:700}\n.months small{color:var(--rose)}\n.flowers{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding:16px 0}\n.flowers button{font-size:14px;color:#67483f;background:#f1f8e3;border-color:#dae8ba}\n.flowers .empty{background:#fffaf7;border-color:#eedfda;min-height:70px;color:#796567}\n.flowers svg{width:85%;height:45px}.empty i{display:block;height:9px;width:9px;border-radius:50%;border:1px dashed #b5a19d}\n.flowerpage h2{text-align:center}\n.bloom{height:98px;text-align:center}.bloom svg{height:100%;width:auto;margin:auto}\n.little-note{font-weight:700;background:#fff3ed;padding:14px 16px;margin:15px 0;border-radius:16px}\n.little-note p{font:1.38rem/1.22 Gaegu;white-space:pre-line;margin:8px 0}\n.memories .post{display:block;width:100%;font:1.45rem Gaegu;padding:11px 11px 13px;background:white;border:1px solid var(--line);border-radius:16px;margin:10px auto 18px;box-shadow:0 4px #f0dbd0}\n.post svg{border-radius:12px;margin-bottom:7px}\n.post small{font-size:1rem;display:block}.locked{padding:14px 2px;border-bottom:1px dashed var(--line)}\n#film{width:min(92%,460px);max-height:94dvh;border-radius:27px;text-align:center;padding:15px;background:radial-gradient(ellipse at 50% 35%,#ffe0e6,#fffaf6 66%);border:2px solid white}\n#film[open]{animation:glow .5s ease-out}\n#film::backdrop{background:#6e323c61}\n#film h2{margin:12px auto;font-size:1.28rem}\n#film .sub{margin-top:11px}\n#film .hand,.letter p{font:1.45rem/1.25 Gaegu;white-space:pre-line;margin:10px 0}\n.letter{text-align:center;padding:0 6px 5px}\n.letter .pass{position:absolute;top:10px;right:13px;min-height:44px;color:var(--rose);font-size:14px;font-weight:700}\n.letter .flap{transform-origin:50px 26px;animation:lift-flap .62s both}\n.letter .slip{animation:lift-card .52s .35s backwards}\n.letter .seal{perspective:500px}\n@keyframes lift-card{from{transform:translateY(9px);opacity:0}}\n@keyframes lift-flap{0%,24%{transform:rotateX(180deg)}100%{transform:rotateX(0deg)}}\n.art-reduced .letter *{animation:none!important}\n.letter p{text-align:left;background:repeating-linear-gradient(transparent 0 26px,#e8cdce70 26px 27px);font-size:clamp(17px,4.9vw,21px);line-height:27px;letter-spacing:-.02em;animation:unfold .7s ease-out;transform-origin:top;margin-bottom:21px}\n.letter .seal{animation:open-letter .7s ease-out;transform-origin:center}\n#film .delay{animation:glow .4s 3.48s backwards}\n#film .reveal{animation:glow 2.3s 9s backwards}\n#film>.art-svg{border-radius:15px}\n#film .finale[hidden]{display:none}\n.film-ending:has(.reveal)>.sub{animation:hide-skip .1s 9s forwards}\n@keyframes hide-skip{to{visibility:hidden}}\n#film .finale p{font-size:clamp(19px,5.4vw,24px)}\n#film .finale .spread{justify-content:center;gap:12px}\n.art-reduced :is(.reveal,.delay,.letter p,.seal),.art-reduced #film[open]{animation:none!important}\n@keyframes glow{from{opacity:0}to{opacity:1}}\n@keyframes open-letter{0%{transform:translateY(130px) scale(2)}60%{transform:translateY(10px) rotate(-8deg)}}\n@keyframes unfold{from{opacity:0;transform:scaleY(.04)}}\n@media(max-width:370px){\n #app{padding-left:9px;padding-right:9px}.caption{font-size:.76rem}.stickers{gap:3px}.stickers button{font-size:.78rem;gap:3px}.stickers svg{width:17px}\n .mast-side>span{font-size:.8rem;padding:5px}.mast-side button{min-width:31px}\n .mast p{font-size:.76rem}.calendar{padding-left:6px;padding-right:6px}.cal-head>div{gap:0}\n .stamp+.stamp{margin-left:-5px}.inset{padding:14px}.sub{padding:8px}.flowers{gap:4px}\n}\n@media(min-width:371px) and (max-width:430px) and (min-height:820px){\n .calendar{margin:12px 0 13px;padding-block:4px 8px}\n .day{min-height:45px}\n .mast{margin-bottom:11px}\n #app{padding-top:calc(env(safe-area-inset-top) + 13px)}\n}\n@media(min-width:780px){\n body{background:linear-gradient(90deg,#fff1ed88,transparent 30%,transparent 70%,#fff1ed88),radial-gradient(#c8887728 .75px,transparent .9px) 0 0/7px 7px}\n #app{max-width:1030px;padding:32px 25px 110px}\n .home-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.04fr);gap:20px;align-items:start}\n .calendar{margin-top:0}\n .mast{padding-bottom:14px;border-bottom:1px dashed #e3b9b4;margin-bottom:20px}\n .mast h1{font-size:2.1rem}.mast p{font-size:.96rem}.mast-side{gap:15px}\n .postcard{padding:10px}.trust{padding:24px 14px 22px}.track{margin:17px 5px}\n .stickers button{min-height:49px}.day{min-height:56px}\n #dock{border-radius:25px;bottom:17px;border-bottom:1px solid var(--line);box-shadow:0 5px 14px #91554918}\n #sheet{margin:auto;border-radius:27px}\n .orchard,#app>.rows,#app>.primary{max-width:660px;margin:15px auto}\n}\n@media(max-height:520px){#dock{max-width:440px}#dock button{min-height:40px;gap:1px;font-size:.75rem}#dock svg{height:20px}#film{max-height:96dvh}#film>svg{max-height:61dvh}.mast{margin-bottom:7px}#app{padding-top:8px}}\n\n.mast h1>span{display:block;font-size:.74em;margin-bottom:3px}.mast .help-open{color:#97475b;border:1px dashed #df8da4;font:21px Jua;border-radius:50%;background:#ffebee;min-height:32px;min-width:32px;margin-left:5px}.mast-side>span{font-size:14px}.mast-side{gap:2px}@media(max-width:350px){.mast h1>span{font-size:14px}.mast .help-open{margin:0;min-width:29px;min-height:29px}.mast-side span{font-size:13px}}@media(min-width:780px){.mast h1>span{display:inline;font-size:1em}.mast-side{gap:8px}}\n\n/* One account button moves from the page heading into the pinned progress bar. */\n.mast-tools,.role-anchor,.role-badge,.day-account{display:flex;align-items:center}\n.mast-tools{flex-direction:column;align-items:flex-end;flex:none}\n.role-anchor{min-height:40px;justify-content:flex-end}\n.role-d{--badge-paper:#fff0d9;--badge-ink:#78432b;--badge-edge:#e9bb88}\n.role-s{--badge-paper:#ffe4ed;--badge-ink:#922c55;--badge-edge:#eaa5ba}\n.role-face{display:block;flex:none;width:28px;height:28px}\n.role-badge{display:inline-flex;justify-content:center;gap:5px;border:1px solid var(--badge-edge);border-radius:20px;padding:3px 8px 3px 6px;background:var(--badge-paper);color:var(--badge-ink);font:14px/1.35 Jua,sans-serif;white-space:nowrap}\n.role-badge b{font-size:1.12em;font-weight:400}\nbutton.role-badge{min-height:40px;box-shadow:0 2px 0 #94423c11}\n.role-badge .ui-icon{margin-left:-3px;stroke:currentColor}\n.profile.role-s,.profile.role-d{background:var(--badge-paper);color:var(--badge-ink)}\n.profile>.role-face{width:46px;height:46px}\n.letter>.role-badge{margin:6px auto}\n.day-account{margin:0 5px 0 auto}\n.day-account .role-badge{font-size:13px;gap:3px;padding:3px 7px}\n.day-account .role-face{width:22px;height:22px}\n#sheet>header:has(.day-account){padding:7px 10px 7px 14px;gap:4px}\n#sheet>header:has(.day-account) h2{font-size:1.18rem}\n#heading .today-tag{display:inline-block;margin-left:6px;font:14px Jua;color:var(--rose)}\n@media(max-width:430px){\n #compact>span{display:none}\n #app{padding-top:calc(6px + env(safe-area-inset-top))}\n .mast{margin-bottom:8px}\n .trust{padding-block:8px}\n .track{margin-block:8px}\n .calendar{margin-top:10px;margin-bottom:10px}\n .mast-tools .mast-side button[data-go=history]{min-height:38px}\n .role-badge{font-size:13px;gap:3px;padding-inline:5px}\n .role-face{width:25px;height:25px}\n}\n@media(max-width:370px){\n .role-badge{font-size:12px}\n .role-badge b{font-size:14px}\n .mast-side{gap:4px}\n .mast-tools .mast-side button[data-go=history]{min-height:35px}\n .mast .role-badge .ui-icon,#compact .role-badge .ui-icon{display:none}\n #compact{font-size:14px;padding-inline:7px}\n #compact .compact-trust svg{width:14px}\n .day-account .role-face{width:19px;height:19px}\n .day-account .role-badge{font-size:12px;padding-inline:4px}\n .day-account .role-badge b{font-size:13px}\n #sheet>header:has(.day-account) h2{font-size:16px}\n #heading .today-tag{display:block;margin:0}\n}\n@media(min-width:780px){\n .mast-tools{flex-direction:row;gap:14px;align-items:center}\n .role-anchor{min-width:160px}\n}\r\n\n\n/* Handwritten annotations on a restrained paper page. All controls remain native. */\n.rc {\n  --rc-paper:#fffefd;\n  --rc-sugar:#fff1f4;\n  --rc-line:#efdad9;\n  --rc-light:#785e61;\n  --rc-highlight:#a6375a;\n  --rc-accent:#c3436b;\n  --rc-shadow:0 3px 0 #ecd3cd38;\n  display:flex;\n  flex-direction:column;\n  gap:14px;\n  font:16px/1.55 'Gowun Dodum', sans-serif;\n  font-weight:600;\n  color:var(--ink,#594448);\n  text-align:left;\n  word-break:keep-all;\n  overflow-wrap:anywhere;\n  padding:12px clamp(12px,4.6vw,23px) max(22px,env(safe-area-inset-bottom));\n}\n.rc *, .rc *::after { box-sizing:border-box; min-width:0 }\n.rc [hidden] { display:none!important }\n.rc p,.rc h3,.rc form,.rc dl,.rc dt,.rc dd { margin:0 }\n.rc h3,.rc summary,.rc .rc-btn,.rc-banner,.rc-phrase,.rc-balance dd {\n  font:normal 19px/1.35 'Jua',sans-serif;\n}\n.rc h3,.rc summary,.rc-phrase,.rc-btn,.rc-banner,.rc-line,.rc-controls,.rc-tabs {\n  display:flex;\n  align-items:center;\n  gap:8px;\n}\n.rc svg { flex:none }\n.rc .rc-hint,.rc-hint {\n  font:600 14px/1.52 'Gowun Dodum',sans-serif;\n  color:var(--rc-light);\n}\n.rc .rc-chip {\n  background:#ffe8ef;\n  color:#973250;\n  font:600 14px/1.45 'Gowun Dodum',sans-serif;\n  border-radius:20px;\n  padding:3px 10px;\n  white-space:nowrap;\n}\n.rc .rc-green { background:#e2f5e7; color:#35694b }\n.rc .rc-line { justify-content:space-between }\n.rc .rc-btn,.rc summary,.rc input[type=\"checkbox\"],.rc input[type=\"radio\"],.rc-wake label,.rc-option {\n  cursor:pointer;\n  touch-action:manipulation;\n  -webkit-tap-highlight-color:transparent;\n}\n.rc .rc-btn {\n  border:1px solid #eebfca;\n  border-radius:14px;\n  background:var(--rc-paper);\n  color:var(--rc-highlight);\n  justify-content:center;\n  min-width:44px;\n  min-height:46px;\n  font-size:17px;\n  padding:10px 13px;\n  line-height:1.4;\n  gap:5px;\n  transition:background .12s,border-color .12s;\n}\n.rc .rc-primary {\n  border-color:#b83c60;\n  background:var(--rc-accent);\n  color:white;\n  box-shadow:0 3px 0 #90234224,inset 0 1px 0 #ffffff40;\n}\n.rc .rc-wide { width:100% }\n.rc .rc-small { font-size:15px; min-height:44px; padding:7px 10px }\n.rc .rc-link {\n  font:600 15px/1.4 'Gowun Dodum', sans-serif;\n  color:var(--rc-highlight);\n  min-height:44px;\n  border:0;\n  background:transparent;\n  padding:5px 1px;\n  gap:3px;\n}\n.rc .rc-btn:disabled { color:#86636b; border-color:#ecd9dd; opacity:.65; cursor:default }\n.rc[aria-busy=\"true\"] { opacity:.65; cursor:progress; pointer-events:none }\n.rc :focus-visible { outline:3px solid #9460ad; outline-offset:2px }\n@media (hover:hover) {\n  .rc .rc-btn:is(:hover,:active):not(:disabled) { background:#ffeaf0; border-color:#d87c99 }\n  .rc .rc-primary:is(:hover,:active):not(:disabled) { background:#a82d54; border-color:#a82d54 }\n  .rc summary:hover { color:var(--rc-highlight) }\n}\n.rc summary {\n  min-height:46px;\n  user-select:none;\n  list-style:none;\n  font-size:18px;\n}\n.rc summary::-webkit-details-marker { display:none }\n.rc summary::after {\n  content:\"\";\n  flex:0 0 9px;\n  height:9px;\n  border:solid currentColor;\n  border-width:0 2px 2px 0;\n  border-radius:1px;\n  margin:-4px 4px 0 auto;\n  transform:rotate(45deg);\n}\n.rc details[open]>summary::after { transform:rotate(225deg); margin-top:4px }\n.rc :is(input:not([type=radio],[type=checkbox]),select,textarea) {\n  min-height:46px;\n  font:500 16px/1.45 'Gowun Dodum',sans-serif;\n  background:#fffdfb;\n  color:var(--ink,#594448);\n  border:1px solid #e4c9cf;\n  border-radius:12px;\n  padding:10px;\n  width:100%;\n}\n.rc textarea { display:block; resize:vertical; min-height:76px }\n.rc textarea::placeholder,.rc input::placeholder { opacity:1; color:#876f72 }\n.rc input[type=\"checkbox\"] { width:20px; height:20px; margin:0; accent-color:var(--rc-accent) }\n.rc select { width:auto; max-width:66% }\n.rc select,.rc input[type=\"time\"] { padding:8px }\n.rc input[type=\"time\"]::-webkit-date-and-time-value { text-align:left }\n.rc .rc-card,.rc .rc-praise,.rc-report {\n  position:relative;\n  border-radius:19px;\n  padding:15px;\n  background:var(--rc-paper);\n  border:1px solid var(--rc-line);\n  box-shadow:var(--rc-shadow);\n}\n.rc .rc-card>h3 { margin-bottom:9px }\n.rc details.rc-card { padding-block:6px }\n.rc details.rc-card[open] { padding-bottom:15px }\n.rc .rc-intro { text-align:center;padding-block:2px 4px }\n.rc-intro h3 { justify-content:center; margin-bottom:3px }\n.rc-banner { background:#fff1dd; padding:14px; border-radius:18px; gap:12px }\n.rc-banner .rc-hint { margin-top:3px }\n.rc-success { background:#ffebf2; color:#943656 }\n.rc-blank { display:flex; align-items:center; text-align:center; flex-direction:column; gap:10px; padding:28px 10px }\n.rc .rc-blank strong { font:normal 20px/1.4 'Jua',sans-serif }\n.rc .rc-day,.rc-account,.rc-ticket-list { display:grid; gap:13px; grid-template-columns:minmax(0,1fr) }\n.rc .rc-quantity {\n  display:grid;\n  grid-template-columns:1fr auto auto;\n  gap:8px;\n  align-items:center;\n  margin-block:10px;\n}\n.rc .rc-quantity>.rc-btn[aria-pressed=\"true\"] { background:#ffe5ee; border-color:#d56b8b }\n.rc .rc-stepper { display:grid; align-items:center; grid-template-columns:44px 48px 44px; gap:2px }\n.rc .rc-stepper .rc-btn { border-radius:50%; min-height:44px; padding:0; font:500 23px/1 sans-serif; background:var(--rc-sugar) }\n.rc .rc-stepper .rc-btn:disabled { background:#faf7f5 }\n.rc .rc-stepper input[type=number] {\n  padding:4px 0; text-align:center; border-color:transparent; border-radius:0;\n  border-bottom:1px dashed #dbabb7; font:normal 20px 'Jua',sans-serif; appearance:textfield;\n}\n.rc .rc-stepper input::-webkit-inner-spin-button,\n.rc .rc-stepper input::-webkit-outer-spin-button { -webkit-appearance:none; margin:0 }\n.rc .rc-quantity>.rc-btn { padding:6px 10px; font-size:16px; min-height:44px }\n.rc output { font:normal 18px/1.4 'Jua', sans-serif; color:#a8375b; text-align:right }\n.rc .rc-wake,.rc .rc-clock { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-block:12px }\n.rc .rc-wake label { position:relative }\n.rc .rc-wake input,.rc .rc-option input { position:absolute; width:1px; height:1px; opacity:0 }\n.rc .rc-wake span {\n  display:flex; min-height:46px; align-items:center; justify-content:center; padding:7px 4px;\n  border:1px solid #e4c9cf; border-radius:13px;\n}\n.rc .rc-wake input:checked+span { background:#ffe5ee; border-color:#c75278; color:#942e50 }\n.rc .rc-wake input:focus-visible+span,.rc-option:has(:focus-visible) { outline:3px solid #9460ad; outline-offset:2px }\n.rc .rc-clock input { margin-top:4px; max-width:100% }\n.rc [data-times] { margin-bottom:12px }\n.rc [data-times]+.rc-line { margin-bottom:4px }\n.rc .rc-same { display:flex; align-items:center; gap:8px; min-height:46px; cursor:pointer }\n.rc [data-overlap] { margin-bottom:12px }\n.rc-memo,.rc-settle label { display:grid; gap:5px; margin:10px 0 15px }\n.rc .rc-memo:last-child { margin-bottom:0 }\n.rc-preview { text-align:center; font-size:15px; color:var(--rc-light) }\n.rc .rc-warn,.rc .rc-error {\n  color:#9b343f; font-size:15px; text-align:left; background:#fff0ed; border:1px solid #f4d2c6; border-radius:14px; padding:12px;\n}\n.rc-stale button { margin-top:10px }\n.rc .rc-controls { align-items:stretch; flex-wrap:wrap }\n.rc .rc-controls>.rc-primary { flex:1 }\n.rc .rc-controls:has(.rc-reopen[open]) { flex-direction:column }\n.rc .rc-reopen summary { justify-content:center; min-height:48px; padding:8px; font-size:16px; color:var(--rc-highlight) }\n.rc .rc-reopen div { margin-bottom:4px; background:#fffaf9; border-radius:12px; padding:12px; border:1px solid var(--rc-line); box-shadow:0 3px 14px #84504e22 }\n.rc-reopen button { margin-top:9px }\n.rc .rc-fact,.rc .rc-fact>div { display:flex; align-items:center; gap:10px }\n.rc .rc-fact { justify-content:space-between; padding-block:7px }\n.rc .rc-fact+.rc-fact,.rc .rc-message+.rc-message,.rc-request+.rc-request { border-top:1px dashed #efdad9 }\n.rc .rc-fact>.rc-btn { flex:none }\n.rc-note { padding:8px 12px; border-left:3px solid #ffbfd1; border-radius:2px }\n.rc-letter,.rc-entry>p,.rc-message>p { white-space:pre-wrap; word-break:normal; overflow-wrap:anywhere }\n.rc .rc-letter { font:normal 23px/1.35 'Gaegu',cursive; padding-block:5px }\n.rc-request { padding-block:8px }\n.rc .rc-tone-0 { --tone:#fff5d8 }\n.rc .rc-tone-1 { --tone:#ffe8f0 }\n.rc .rc-tone-2 { --tone:#ffe9dc }\n.rc .rc-tone-3 { --tone:#e4f4e9 }\n.rc .rc-tone-4 { --tone:#f2ebff }\n.rc .rc-sticker { width:40px; height:40px; flex:none; transform:rotate(-6deg); filter:drop-shadow(1px 2px 0 #8b53501c) }\n.rc .rc-praise { background:var(--tone); padding-bottom:11px }\n.rc .rc-praise>.rc-line:last-child { margin-top:9px }\n.rc .rc-pick fieldset { border:0; margin:12px 0; padding:0 }\n.rc-pick legend { padding:0 0 8px; font-size:15px; color:var(--rc-light) }\n.rc .rc-option {\n  display:flex; align-items:center; position:relative; padding:5px 8px;\n  gap:8px; font-size:16px; border:1px solid transparent; border-radius:12px;\n}\n.rc .rc-option>svg:last-child { visibility:hidden; margin-left:auto }\n.rc .rc-option:has(:checked) { background:var(--tone); border-color:#dd91a9 }\n.rc .rc-option:has(:checked)>svg:last-child { visibility:visible }\n\n\n/* Ledger and wallet */\n.rc .rc-tabs { border-radius:16px; background:#f7e9e9; padding:4px; gap:2px }\n.rc .rc-tabs .rc-btn { flex:1; background:transparent; color:var(--rc-light); border:0; border-radius:13px; padding:6px 3px; min-height:44px; font-size:16px }\n.rc .rc-tabs .rc-btn[aria-pressed=true] { background:#fffdfc; color:var(--rc-highlight); box-shadow:0 2px 5px #8d48511f }\n.rc .rc-groups { padding:0; gap:6px; background:transparent }\n.rc .rc-groups .rc-btn { padding:6px 1px; font:600 15px/1.3 'Gowun Dodum',sans-serif; background:#fffdfc; border:1px solid var(--rc-line) }\n.rc .rc-groups .rc-btn[aria-pressed=true] { background:#ffe5ee; border-color:#df8ba6; box-shadow:none }\n.rc .rc-ticket-list,.rc .rc-account { padding-top:4px }\n.rc .rc-ticket { background:#ffe7ef; border:1px solid #eba4b7; border-radius:20px; box-shadow:0 3px 0 #efb1c348 }\n.rc .rc-ticket-top,.rc .rc-ticket-bottom { padding:15px }\n.rc .rc-ticket-top { position:relative; border-bottom:2px dashed #e3a2b7; color:#84364f; font-size:15px }\n.rc .rc-ticket-top h3 { font-size:21px }\n.rc .rc-ticket-top .rc-chip { background:#fff9f8 }\n.rc .rc-ticket-top .rc-green { background:#e4f7e7 }\n.rc .rc-ticket-top>.rc-line+.rc-line { margin:11px 0 }\n.rc .rc-ticket-top::before,.rc .rc-ticket-top::after {\n  content:\"\"; position:absolute; width:11px; height:22px; bottom:-12px; background:var(--rc-paper);\n  border:1px solid #eba4b7; border-left:none; border-radius:0 12px 12px 0; left:-1px;\n}\n.rc .rc-ticket-top::after { transform:rotate(180deg); left:auto; right:-1px }\n.rc .rc-seal {\n  display:grid; place-items:center; border-radius:50%; width:64px; height:64px; margin-right:8px;\n  border:2px dashed #ca5479; outline:1px solid #cb5277; outline-offset:3px; transform:rotate(15deg);\n}\n.rc .rc-serial { font:12px/1.35 ui-monospace,monospace; color:#92405a; overflow-wrap:anywhere }\n.rc .rc-ticket-bottom { background:#fff5f8; border-radius:0 0 19px 19px }\n.rc .rc-ticket-bottom>.rc-hint { text-align:center }\n.rc .rc-ticket-bottom details+button { margin-top:8px }\n.rc .rc-message { padding:9px; font-size:15px; background:#fffdfc }\n.rc .rc-message .rc-line { flex-wrap:wrap; gap:4px }\n.rc .rc-confirm>summary,.rc .rc-schedule>summary,.rc .rc-settle>summary,.rc .rc-chat>summary {\n  color:#91405d; font:600 16px/1.4 'Gowun Dodum',sans-serif;\n}\n.rc .rc-confirm>summary { color:#83565a }\n.rc .rc-confirm>p { font-size:15px; margin-bottom:9px }\n.rc .rc-balance { padding:12px 14px; border-radius:18px; background:#fff2de; border:1px solid #f3dfc0 }\n.rc-balance div { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:3px 0 }\n.rc-balance div:last-child { padding-top:10px; margin-top:6px; border-top:1px dashed #d7baa1; color:#9e3052 }\n.rc .rc-balance div:last-child dd { font-size:24px }\n.rc .rc-entry { margin-top:12px; border-top:1px dashed #e8d3d5; padding-top:10px; font-size:15px }\n.rc .rc-entry .rc-line { flex-wrap:wrap; gap:4px }\n.rc .rc-entry>p { margin-block:3px }\n.rc .rc-undone strong { text-decoration:line-through; color:var(--rc-light) }\n.rc .rc-settle form { display:grid; align-items:end; grid-template-columns:1fr auto; column-gap:5px }\n.rc .rc-settle label { margin:6px 0 0 }\n.rc .rc-settle :is(label:last-of-type,.rc-primary) { grid-column:1/-1; margin-top:12px }\n.rc .rc-month h3 { font-size:21px }\n.rc .rc-month .rc-btn { padding:7px; border-radius:50% }\n.rc .rc-report { width:100%; border-spacing:0; padding:4px 12px; text-align:right; font-size:15px; font-variant-numeric:tabular-nums }\n.rc .rc-report th,.rc .rc-report td { padding:10px 2px; vertical-align:middle }\n.rc .rc-report thead { color:var(--rc-light); font-size:14px }\n.rc .rc-report th:first-child { text-align:left }\n.rc .rc-report tbody :is(th,td) { border-top:1px dashed #edd8db }\n.rc .rc-report .rc-up { color:#9d375e }\n.rc .rc-report .rc-down { color:#3f6994 }\n\n@media (max-width:359px) {\n  .rc { padding-inline:11px; font-size:15px; gap:11px }\n  .rc .rc-card,.rc .rc-praise,.rc .rc-ticket-top,.rc .rc-ticket-bottom { padding-inline:11px }\n  .rc .rc-quantity { gap:5px }\n  .rc .rc-quantity>.rc-btn { padding:5px }\n  .rc .rc-btn { font-size:16px; padding-inline:9px }\n  .rc .rc-link,.rc .rc-small { font-size:14px; padding-inline:4px }\n  .rc .rc-ticket-top h3,.rc h3 { font-size:18px }\n  .rc .rc-clock { gap:4px }\n  .rc .rc-clock input { padding-inline:2px }\n  .rc .rc-entry .rc-line { flex-wrap:wrap }\n  .rc .rc-line { gap:5px }\n  .rc .rc-option { padding-inline:2px; gap:5px; font-size:15px }\n  .rc .rc-option .rc-sticker { width:34px; height:34px }\n  .rc .rc-report { font-size:14px; padding-inline:7px }\n}\n@media (prefers-reduced-motion:reduce) { .rc .rc-btn { transition:none } }\n\n\n\n.art-svg {display: block; width: 100%; height: auto; overflow: hidden; user-select: none; -webkit-user-select: none; pointer-events: none;}\n.art-svg .art-head,.art-svg .art-blink,.art-svg .art-beat {transform-box:fill-box;transform-origin: center;}\n.art-svg .art-head {transform-origin:50% 80%; animation:ap-breathe 3s ease-in-out infinite;}\n.art-svg .art-hamster .art-head {animation-delay:-.83s;}\n.art-svg .art-blink {animation:ap-blink 5s linear infinite;}\n.art-svg .art-hamster .art-blink {animation-delay:-1.5s;}\n.art-svg .art-beat {animation:ap-beat 2.4s ease infinite;}\n@keyframes ap-breathe {0%,100%{transform:translateY(0)}50%{transform:translateY(1.6px) rotate(-1deg)}}\n@keyframes ap-blink {0%,30%,34%,100%{transform:scaleY(1)}32%{transform:scaleY(.08)}}\n@keyframes ap-beat {0%,100%{transform:translateY(0)}50%{transform:translateY(-2px) scale(1.09)}}\n\r\n\n.art-garden .art-bed {cursor:pointer;pointer-events:all;outline:none;touch-action:manipulation;}\n.art-bed:focus-visible rect:last-child {stroke:#b63860;stroke-width:6px;}\n.art-bed:active {transform:translateY(3px);}\n.art-sprout {transform-box:fill-box;transform-origin:50% 100%;animation:ap-sprout 1.2s cubic-bezier(.22,.75,.21,1.1) both;}\n@keyframes ap-sprout {0%{transform:scale(0)}70%{transform:scale(1.26) rotate(-13deg)}100%{transform:none}}\n\r\n\n/* The two-second approach hands off to an independently posed embrace. */\n.art-wash {animation:ap-wash 2.65s ease-out both;}\n.art-runner, .art-footprint {animation:ap-enter 2s linear both;}\n.art-approach {animation:ap-exit .01s 1.989s steps(1) forwards;}\n.art-arrival {animation:ap-reveal .01s 1.989s steps(1) both;}\n.art-hug .art-run, .art-waiting {animation:ap-exit .01s 1.489s steps(1) forwards;}\n.art-leap,.art-ready {animation:ap-reveal .01s 1.489s steps(1) both;}\n.art-strides {animation:ap-bounce .23s ease .47s 4;}\n.art-run .art-step-l,.art-run .art-step-r {animation:ap-step .46s ease .47s 3;}\n.art-run .art-step-r {animation-delay:.24s;}\n.art-run .art-cheek,.art-run .art-ear {animation:ap-jostle .23s ease .47s 4;}\n.art-run .art-blink {animation:ap-surprise .8s both .64s;}\n.art-run .art-right,.art-run .art-left {animation:ap-swing .47s ease-in-out .43s 2;}\n.art-run .art-left {animation-delay:.2s;animation-direction:reverse;}\n.art-waiting .art-left,.art-waiting .art-right {animation:ap-clap .54s ease-in-out infinite;}\n.art-jump .art-rise {animation:ap-hop .25s ease-out 1.5s 2;}\n.art-hug:not(.art-jump) .art-rise {animation:ap-hop .5s ease-out 1.5s;}\n.art-sway {animation:ap-sway 1.36s ease-in-out 2s 2;}\n.art-sway .art-bear .art-left {animation:ap-squeeze 1.36s ease-in-out 2s 2;}\n.art-turn {animation:ap-pivot 1.4s ease-in-out 2.14s both;}\n.art-turn .art-front {animation:ap-front 1.4s steps(1) 2.14s both;}\n.art-turn1 {animation:ap-turn-a 1.4s steps(1) 2.14s both;}\n.art-turn2 {animation:ap-turn-b 1.4s steps(1) 2.14s both;}\n.art-turn3 {animation:ap-turn-c 1.4s steps(1) 2.14s both;}\n.art-dust1 {animation:ap-dust .57s ease-out .69s both;}\n.art-dust2 {animation:ap-dust .57s ease-out .92s both;}\n.art-dust3 {animation:ap-dust .57s ease-out 1.15s both;}\n.art-hand-off {animation:ap-bunch .58s ease-out 1.49s both;}\n.art-spark {animation:ap-pop 1.49s ease-out 1.99s both;}\n.art-again .art-spark {animation-delay:2.89s;}\n.art-hug .art-thanks,.art-hug .art-reply {animation:ap-note .41s ease-out 3.42s both;}\n.art-hug .art-reply {animation-delay:3.63s;}\n@keyframes ap-wash {0%{transform:scale(.45);opacity:.25}22%{transform:scale(1);opacity:.8}100%{opacity:0}}\n@keyframes ap-enter {0%,24%{transform:translateX(-362px)}75%{transform:translateX(-122px)}100%{transform:translateX(-66px)}}\n@keyframes ap-exit {100%{opacity:0}}\n@keyframes ap-reveal {0%{opacity:0}100%{opacity:1}}\n@keyframes ap-bounce {0%,100%{transform:rotate(6deg)}45%{transform:translateY(-10px) rotate(7deg)}}\n@keyframes ap-step {0%,100%{transform:translateX(-15px)}50%{transform:translate(18px,-12px) rotate(-6deg)}}\n@keyframes ap-jostle {50%{transform:translateY(-3.5px) rotate(4deg)}}\n@keyframes ap-surprise {20%,72%{transform:scale(1.22)}}\n@keyframes ap-swing {50%{transform:rotate(33deg)}}\n@keyframes ap-clap {50%{transform:scaleY(.84)}}\n@keyframes ap-hop {0%,100%{transform:translateY(0)}45%{transform:translateY(-42px) rotate(4deg)}}\n@keyframes ap-sway {0%,100%{transform:rotate(0)}27%{transform:rotate(4deg)}76%{transform:rotate(-4deg)}}\n@keyframes ap-squeeze {0%,100%{transform:none}50%{transform:rotate(6deg)}}\n@keyframes ap-pivot {0%,100%{transform:none}25%{transform:translate(-19px,-9px) rotate(-7deg)}50%{transform:translateY(-2px)}75%{transform:translate(19px,-9px) rotate(7deg)}}\n@keyframes ap-front {0%,83%,100%{opacity:1}19%{opacity:0}}\n@keyframes ap-turn-a {0%,35%,100%{opacity:0}19%{opacity:1}}\n@keyframes ap-turn-b {0%,66%,100%{opacity:0}35%{opacity:1}}\n@keyframes ap-turn-c {0%,83%,100%{opacity:0}66%{opacity:1}}\n@keyframes ap-dust {0%{opacity:0;transform:scale(.5)}27%{opacity:.96}100%{opacity:0;transform:translate(-32px,-24px) scale(1.03)}}\n@keyframes ap-bunch {0%{transform:translate(-54px,-78px);opacity:0}2%{opacity:1}66%{transform:translate(5px,-56px);opacity:1}100%{transform:translate(23px,-43px);opacity:0}}\n@keyframes ap-pop {0%{transform:scale(.16);opacity:0}29%{opacity:1}84%{opacity:.98}100%{transform:scale(1);opacity:0}}\n@keyframes ap-note {0%{opacity:0;transform:translateY(23px) scale(.77)}72%{transform:translateY(-1px) scale(1.05)}100%{opacity:1;transform:none}}\n\n/* Planting and watering the first flower. */\n.art-first .art-sow {animation:ap-sow 1.4s ease both;}\n.art-first .art-water {animation:ap-water 2.2s ease both;}\n.art-first .art-seed {animation:ap-seed .68s .63s ease-in both;}\n.art-drop0,.art-drop1,.art-drop2 {animation:ap-fall .53s .97s ease-in 2 both;}\n.art-drop1 {animation-delay:1.09s;}\n.art-drop2 {animation-delay:1.22s;}\n.art-first .art-grow {transform-origin:321px 413px;animation:ap-sprout 1.24s 1.8s both;}\n.art-first .art-spark {animation-delay:2.14s;}\n@keyframes ap-sow {47%{transform:rotate(10deg)}}\n@keyframes ap-water {0%,32%,100%{transform:rotate(30deg)}53%,84%{transform:rotate(-9deg)}}\n@keyframes ap-seed {0%{opacity:0;transform:translate(-30px,-30px)}11%,83%{opacity:1}100%{opacity:0;transform:translate(40px,54px)}}\n@keyframes ap-fall {0%{transform:translate(12px,-23px);opacity:0}18%,68%{opacity:1}100%{transform:translate(-18px,71px);opacity:0}}\n\r\n\n/* Twelve seconds in the complete garden. */\n.art-finale .art-sprout {animation-duration:1.65s;}\n.art-finale .art-camera {animation:ap-camera 3s cubic-bezier(.41,.04,.4,1) both;}\n.art-finale .art-push {transform-origin:578px 13px;animation:ap-push 5s 2.99s ease both;}\n.art-finale .art-hanging {animation:ap-leave .37s 5.75s both;}\n.art-finale .art-place {animation:ap-place 2.6s ease 3.07s both;}\n.art-finale .art-lift {animation:ap-lift 1.23s 3.6s ease both;}\n.art-finale .art-ornament,.art-finale .art-lit {animation:ap-dawn .68s ease 4.78s both;}\n.art-finale .art-lit {animation-delay:4.99s;}\n.art-finale .art-journey {animation:ap-dawn .27s 6.11s both;}\n.art-finale .art-greet {animation:ap-exit .01s 7.34s steps(1) forwards;}\n.art-finale .art-dash {animation:ap-dash 1.23s 6.12s linear both;}\n.art-finale .art-strides {animation-delay:6.12s;animation-iteration-count:5;}\n.art-finale .art-run .art-step-l,.art-finale .art-run .art-ear,.art-finale .art-run .art-cheek,.art-finale .art-run .art-right {animation-delay:6.09s;}\n.art-finale .art-run .art-step-r,.art-finale .art-run .art-left {animation-delay:5.86s;}\n.art-finale .art-together {animation:ap-reveal .01s 7.34s steps(1) both,ap-leave .35s 8.75s forwards;}\n.art-finale .art-sway {animation-delay:7.34s;}\n.art-finale .art-star {animation:ap-note .51s 7.73s both;}\n.art-finale .art-spark {animation-delay:7.42s;}\n.art-finale .art-rest {animation:ap-dawn .45s 9s both;}\n@keyframes ap-camera {0%,28%{transform:scale(4)}100%{transform:scale(1)}}\n@keyframes ap-push {0%{transform:none}37%,100%{transform:scale(1.6)}}\n@keyframes ap-place {0%,100%{transform:none}42%,62%{transform:translateY(-22px)}}\n@keyframes ap-lift {0%,30%{transform:none;opacity:1}95%{transform:translateY(-94px);opacity:1}100%{transform:translateY(-94px);opacity:0}}\n@keyframes ap-dawn {0%{opacity:0}100%{opacity:1}}\n@keyframes ap-leave {0%{opacity:1}100%{opacity:0}}\n@keyframes ap-dash {0%{transform:translateX(-358px)}100%{transform:translateX(-112px)}}\n.art-svg.art-still *, .art-reduced .art-svg * {animation:none!important;}\n.art-reduced :is(.art-approach,.art-wash,.art-turn1,.art-turn2,.art-turn3,.art-spark,.art-hanging,.art-greet,.art-together,.art-seed,.art-drop0,.art-drop1,.art-drop2) {opacity:0;}\n@media (prefers-reduced-motion:reduce) {\n  .art-svg * {animation:none!important;}\n  .art-svg :is(.art-approach,.art-wash,.art-turn1,.art-turn2,.art-turn3,.art-spark,.art-hanging,.art-greet,.art-together,.art-seed,.art-drop0,.art-drop1,.art-drop2){opacity:0;}\n}\n\r\n\n.tour{padding:15px 18px 0;line-height:1.43;font-weight:600}\n.tour-count,.tour-count span,.tour footer,.tour-card b,.tour label,.tour-pair,.tour button{display:flex;align-items:center}\n.tour-count{gap:10px;color:#835354;font-size:.92rem;justify-content:space-between}\n.tour-count b{color:#a73055;font:18px Jua}\n.tour-count span{gap:4px;flex:1}\n.tour-count i{width:min(2.75vw,16px);height:7px;border-radius:6px;background:#f5e7e4}\n.tour-count .filled{background:#e5728c}\n.tour h3{font-size:1.54rem;margin-top:12px;outline:0}\n.tour-stage{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;padding:12px 0 14px}\n.tour button{min-height:44px;justify-content:center;gap:5px}\n.tour-art{overflow:hidden;border-radius:17px;max-width:400px;margin:auto;width:100%}\n.tour-art>svg{width:100%;display:block;height:auto}\n.tour-hug{max-width:320px}\n.tour-card{background:#fff6eb;border:1px solid #efd8bd;border-radius:18px;padding:14px;display:grid;grid-template-columns:minmax(0,1fr);gap:10px}\n.tour-card b{gap:7px;font:1.12rem Jua}\n.tour label{justify-content:space-between;gap:9px}\n.tour select{flex:1;min-width:0;max-width:68%;background:white;border:1px solid #ddbbc0;padding:7px 8px;border-radius:12px;min-height:44px;font-size:1rem;color:#583e3d}\n.tour .tour-limit select{max-width:none}\n.tour-pair{gap:8px}\n.tour-pair button,.tour-wide,.tour-grid button{border:1px solid #ecbabe;background:white;color:#973f50;border-radius:14px;padding:8px;flex:1}\n.tour-pair :disabled{color:#92777c;border-color:#d6c9bd}\n.tour-wide{width:100%}\n.tour-pair .tour-rose,.tour-pair [aria-pressed=true]{background:#ffe0e7;border-color:#e87992}\n.tour-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}\n.tour-grid button{flex-direction:column;gap:3px;color:#594448}\n.tour-grid button:first-child{background:#ffe7ec}\n.tour-grid strong{font:1.25rem Jua}\n.tour-grid button:nth-child(2) small{color:#385da0}\n.tour-grid button:last-child small{color:#ae2849}\n.tour-caption{color:#735e61;font-size:.93rem}\n.tour-msg{background:#ffebef;padding:10px 12px;border-radius:13px;color:#803848}\n.tour-result,.tour-home{text-align:center}\n.tour-result b{justify-content:center}\n.tour-letter{font:1.47rem Gaegu}\n.tour-bud svg{max-width:75px;margin:auto}\n.tour-bud .art-flower>rect:last-child{display:none}\n.tour-ticket{background:#ffeff4;border:2px dashed #ec9fb6}\n.tour-ticket .tour-msg{background:#fff}\n.tour-home{display:grid;justify-items:center;gap:7px;padding:25px;border-radius:19px;background:linear-gradient(146deg,#ffe2cb,#ffe5f1 55%,#e9e2ff)}\n.tour-home img{border-radius:21%;box-shadow:0 5px 12px #ac64562b}\n.tour-home strong{font:1.14rem Jua}\n.tour footer{gap:10px;background:#fffdfa;padding:11px 0 18px;border-top:1px solid #f6dfdd}\n.tour footer .primary{flex:1;min-height:46px;font-size:1.08rem;padding:10px}\n.tour footer .sub{min-width:27%}\n@media(max-width:355px),(max-height:615px){.tour{padding:11px 12px 0;font-size:.94rem}.tour h3{font-size:1.27rem;margin-top:9px}.tour-stage{gap:9px;padding:9px 0}.tour-card{padding:11px;gap:8px}.tour footer{padding:8px 0 11px}.tour-hug{max-width:260px}.tour-art:not(.tour-hug){max-width:300px}.tour select{padding-left:5px}}\n@media(max-height:615px){.tour-editor{gap:6px}.tour-art{max-width:265px}.tour-home{padding:14px}.tour-home img{width:58px;height:58px}}\n@media(max-height:430px){.tour-art{max-width:232px}}\n";document.head.append(link)}return appModule}
})();
function readInvite(raw){
 const invalid={reason:'incomplete'}
 const direct='https://our-365-promise.ldh7751.chatgpt.site'
 const strip=s=>s.replace(/[\u00ad\u061c\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'').trim()
 let value=strip(String(raw))
 if(!value||value.length>4096)return invalid
 try{value=strip(decodeURIComponent(value))}catch{return invalid}
 const tidy=s=>s.replace(/^[<("'「“‘]+/,'').replace(/[>)"'」”’.,。]+$/,'')
 const key=/^[A-Za-z0-9_-]{43}$/
 function credential(fragment){
   const code=tidy(fragment).replace(/^#/,'').replace(/\s/g,'')
   if(key.test(code))return {token:code}
   const compact=code.replace(/^join-/i,'').replace(/-/g,'').toUpperCase()
   return /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{12}$/.test(compact)?{token:'pair.'+compact}:invalid
 }
 const urls=value.match(/https?:\/\//ig)||[]
 const hosts=value.match(/(?:our-365-promise\.ldh7751\.chatgpt\.site|limdongha-7751\.github\.io)/ig)||[]
 if(urls.length>1||hosts.length>1)return {reason:'multiple'}
 if(!urls.length&&!hosts.length)return credential(value)
 // iOS share sheets and messengers may include a title, Markdown or surrounding text.
 if(urls.length){
   const start=value.search(/https?:\/\//i)
   value=value.slice(start)
 }else{
   const short=tidy(value)
   if(!/^(?:our-365-promise\.ldh7751\.chatgpt\.site|limdongha-7751\.github\.io)\//i.test(short))return invalid
   value='https://'+short
 }
 const mark=value.indexOf('#')
 const address=mark<0?tidy(value):value.slice(0,mark).trim()
 let target
 try{target=new URL(address)}catch{return invalid}
 if(target.username||target.password)return invalid
 const path=target.pathname.replace(/\/(?:index\.html)?$/,'')
 const role=path==='/open/bear'?'d':path==='/open/bow'?'s':''
 if(!(target.origin===direct&&(path==='/open'||role))&&
    !(target.origin==='https://limdongha-7751.github.io'&&path==='/our-diary'))return invalid
 if(mark<0||!value.slice(mark+1).trim())return {reason:'bare'}
 const fragment=value.slice(mark+1).trim()
 const prefix=fragment.match(/^(?:[A-Za-z0-9_-]{43}|(?:join-)?[a-zA-Z2-9]{4}-?[a-zA-Z2-9]{4}-?[a-zA-Z2-9]{4})(?=$|[\s)\]>"'」”’.,。#])/i)
 const result=credential(prefix?prefix[0]:fragment)
 return result.token?{...result,role}:invalid
}
// Only the revocable device session can be saved. Never save or log the original link.
const endpoint='https://our-365-promise.ldh7751.chatgpt.site/api/'
const direct=new URL(endpoint).origin
const $=s=>document.querySelector(s)
const base=new URL('./',location.href)
const paths={d:'/open/bear/',s:'/open/bow/'}
const local=location.origin===direct
const pathRole=path=>path===paths.d?'d':path===paths.s?'s':''
const fixedRole=local?pathRole(base.pathname):''
const storageName='diary-365-device-'+(local?'/open/':base.pathname)
let activeRole=fixedRole||(!local&&!location.hash&&['d','s'].includes(history.state?.role)?history.state.role:'')
const key=/^[A-Za-z0-9_-]{43}$/
const deviceKey=/^device\.[A-Za-z0-9_-]{43}$/
const shortCode=/^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{12}$/
const entry=$('#entry'),problem=$('#problem'),retry=$('#retry'),field=entry.elements.namedItem('direct')
const progress=$('#progress'),reload=$('#reload')
const incomplete='처음 받은 전용 링크 전체나 12자리 번호를 붙여 넣어 주세요.'
const bare='열린 화면의 주소에는 연결 정보가 없어요. 처음 받은 링크를 길게 눌러 복사해 주세요.'
const welcome='처음 받은 전용 링크를 붙여 넣으면 바로 열려요.'
const installed=!!navigator.standalone||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches
const roleMismatch='이 아이콘은 다른 계정 전용이에요. 처음 받은 내 링크로 열고 내 아이콘을 추가해 주세요.'
const reveal=$('#reveal')
let pending='',session='',starting=false,deferred
function parse(raw){
 const result=readInvite(raw)
 if(result.reason==='multiple')return {error:'각자의 전용 링크 중 하나만 복사해 주세요.'}
 if(result.reason)return {error:result.reason==='bare'?bare:incomplete}
 if(result.role&&fixedRole&&result.role!==fixedRole)return {error:roleMismatch}
 return result
}
const issuing=location.origin===direct&&location.hash.startsWith('#pair:')
const initial=issuing?{token:location.hash.slice(6)}:location.hash?parse(location.hash):{}
if(location.hash||location.search)history.replaceState(null,'',location.pathname)
pending=initial.token||''
if(window!==window.top){problem.textContent='휴대폰의 기본 브라우저에서 열어 주세요.';throw Error('Top-level window required')}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.addEventListener('hashchange',()=>{if(location.hash)location.reload()})
function register(scope){
 if('serviceWorker' in navigator)navigator.serviceWorker.register(scope+'sw.js',{scope,updateViaCache:'none'}).catch(()=>{})
}
function pinProfile(role){
 activeRole=role
 if(!local){history.replaceState({role},'',location.pathname);return}
 const scope=paths[role]
 if(scope!==location.pathname){
   history.replaceState(null,'',scope)
   $('link[rel="manifest"]').href=scope+'manifest.webmanifest'
   register(scope)
 }
}
register(base.pathname)

// A profile path can only restore its own server-issued session. The generic
// launcher reads the old 'current' entry once, then stores just a role pointer.
function device(value,role=activeRole,prior=''){
 return new Promise((resolve,reject)=>{
   let db,tx,finished=false
   const finish=(ok,data)=>{
     if(finished)return
     finished=true
     clearTimeout(timer)
     if(!ok&&tx)try{tx.abort()}catch{}
     db?.close()
     if(ok)resolve(data)
     else reject(Error('기기 저장을 사용할 수 없어요.'))
   }
   const timer=setTimeout(()=>finish(false),1800)
   let req
   try{req=indexedDB.open(storageName,1)}catch{return finish(false)}
   req.onupgradeneeded=()=>{if(!finished)req.result.createObjectStore('access');else req.transaction.abort()}
   req.onerror=req.onblocked=()=>finish(false)
   req.onsuccess=()=>{
     db=req.result
     if(finished)return db.close()
     try{
       tx=db.transaction('access',value===undefined?'readonly':'readwrite')
       const store=tx.objectStore('access')
       const slot=role?'profile:'+role:'current'
       let result
       if(value===undefined){
         const read=store.get(slot)
         read.onsuccess=()=>{
           const row=read.result
           if(!role&&!row?.session&&['d','s'].includes(row?.role)){
             const selected=store.get('profile:'+row.role)
             selected.onsuccess=()=>{result=selected.result}
           }else result=row
         }
       }else if(value===null){
         // A late logout from another tab must not erase a newer connection.
         const check=store.get(slot)
         check.onsuccess=()=>{if(check.result?.session===prior)store.delete(slot)}
       }else{
         store.put(value,'profile:'+value.role)
         if(!fixedRole)store.put({role:value.role},'current')
       }
       tx.oncomplete=()=>finish(true,result)
       tx.onabort=tx.onerror=()=>finish(false)
     }catch{finish(false)}
   }
 })
}
// On iOS, home-screen installation can copy a first-party cookie but not
// IndexedDB. Only an already-issued device can be restored, never a master.
async function installation(action,role,token){
 if(!local||!['d','s'].includes(role))return null
 const controller=new AbortController()
 const deadline=setTimeout(()=>controller.abort(),action==='resume'?4000:2600)
 try{
   const result=await fetch(endpoint+'install/'+role,{
     method:'POST',credentials:'include',mode:'same-origin',redirect:'error',cache:'no-store',
     referrerPolicy:'strict-origin',signal:controller.signal,body:'{}',
     headers:{'Content-Type':'application/json','X-Diary-Install':action,...(token?{'X-Diary-Access':token}:{})}
   })
   if(!result.ok)return null
   const value=await result.json()
   if(action==='resume'&&(!deviceKey.test(value?.session)||value.role!==role))return null
   return value
 }catch{return null}finally{clearTimeout(deadline)}
}
async function api(path,body,token=session){
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),path==='device'||path==='state'?12000:20000)
 try{
   const r=await fetch(endpoint+path,{
     method:body?'POST':'GET',credentials:'omit',cache:'no-store',
     referrerPolicy:location.origin===direct?'strict-origin':'no-referrer',
     mode:'cors',redirect:'error',signal:controller.signal,
     headers:{Accept:'application/json','X-Diary-Access':token,...(local?{'X-Diary-Client':'direct'}:{}),...(body?{'Content-Type':'application/json'}:{})},
     body:body?JSON.stringify(body):undefined
   })
   if(token===session&&(r.status===401||(r.ok&&path==='logout'))){
     session=''
     await Promise.all([device(null,activeRole,token).catch(()=>{}),installation('forget',activeRole,token)])
   }
   let data
   try{data=await r.json()}catch{if(r.ok)throw Error('Invalid response')}
   if(!r.ok)throw Object.assign(Error(data?.error||'연결 상태를 확인해 주세요.'),{status:r.status})
   return data
 }finally{clearTimeout(timer)}
}
function unlock(msg,again=false){
 entry.hidden=false
 progress.hidden=true
 problem.textContent=msg
 retry.hidden=!again
 reload.hidden=false
 $('#clip-open').hidden=!navigator.clipboard?.readText
 field.removeAttribute('aria-invalid')
 if(msg===bare)entry.querySelector('details').open=true
}
function busy(msg){
 problem.textContent=msg
 progress.hidden=false
 entry.hidden=retry.hidden=reload.hidden=true
}
// This separate screen is reached only from the owner's offline card. It never
// signs this browser into a different role or persists the original credential.
async function showTransfer(){
 const panel=$('#pair-panel'),number=$('#pair-number'),remaining=$('#pair-time')
 const copy=$('#copy-pair'),hide=$('#pair-hide'),notice=$('#pair-notice'),hint=$('#pair-hint')
 const copyNumber=$('#copy-number')
 busy('휴대폰 연결번호를 만들고 있어요…')
 const master=pending
 pending=''
 initial.token=''
 let result
 try{
   if(!key.test(master))throw Error()
   result=await api('pair-code',{},master)
   if(!shortCode.test(result.code)||!Number.isSafeInteger(result.expires))throw Error()
 }catch{
   progress.hidden=true
   problem.textContent='연결번호를 받지 못했어요. PC의 접속 파일에서 다시 눌러 주세요.'
   return
 }
 progress.hidden=true
 panel.hidden=false
 problem.textContent='휴대폰 연결번호'
 const grouped=result.code.match(/.{4}/g).join(' ')
 let hidden=false,timer
 const deadline=Math.min(result.expires,Date.now()+600000)
 function finish(){
   clearInterval(timer)
   number.textContent=''
   remaining.textContent=''
   notice.textContent=''
   result.code=''
   copyNumber.hidden=copy.hidden=hide.hidden=$('#pair-value').hidden=true
   problem.textContent='연결번호가 만료됐어요.'
   hint.textContent='PC의 접속 파일에서 ‘휴대폰 연결번호 받기’를 다시 눌러 주세요.'
 }
 function tick(){
   const seconds=Math.ceil((deadline-Date.now())/1000)
   if(seconds<=0)return finish()
   remaining.textContent='한 번만 사용 · '+Math.floor(seconds/60)+'분 '+String(seconds%60).padStart(2,'0')+'초 남음'
 }
 function draw(){
   number.textContent=hidden?'•••• •••• ••••':grouped
   hide.textContent=hidden?'번호 보기':'번호 숨기기'
 }
 hide.onclick=()=>{hidden=!hidden;draw()}
 copyNumber.onclick=async()=>{
   if(!result.code||Date.now()>=deadline)return finish()
   try{
     await navigator.clipboard.writeText(result.code)
     notice.textContent='복사했어요. 홈 화면의 앱으로 돌아가 붙여 넣어 주세요.'
   }catch{notice.textContent='위 12자리를 앱에 직접 입력해 주세요.'}
 }
 copy.onclick=async()=>{
   if(!result.code||Date.now()>=deadline)return finish()
   try{
     await navigator.clipboard.writeText(base.href+'#join-'+grouped.replaceAll(' ','-'))
     notice.textContent='일회용 링크를 복사했어요. 본인 기기에서만 여세요.'
   }catch{notice.textContent='복사할 수 없어요. 위 12자리를 휴대폰에 직접 입력해 주세요.'}
 }
 window.addEventListener('pagehide',finish,{once:true})
 draw()
 timer=setInterval(tick,1000)
 tick()
}
async function enter(){
 if(starting)return
 starting=true
 let stage='cache',cached,restored=false
 try{
   if(pending){
     stage='device'
     busy(pending.startsWith('pair.')?'휴대폰 연결번호를 확인하고 있어요…':'전용 링크를 확인하고 있어요…')
     if(pending.startsWith('pair.')&&location.origin!==direct){
       location.replace(direct+'/open/#join-'+pending.slice(5))
       return
     }
     const grant=await api('device',{},pending)
     if(!deviceKey.test(grant.session)||!['d','s'].includes(grant.role))throw Error('Invalid session')
     pending=''
     if(fixedRole&&grant.role!==fixedRole){
       await api('logout',{},grant.session).catch(()=>{})
       return unlock(roleMismatch)
     }
     activeRole=grant.role
     session=grant.session
   }
   if(!session){
     busy('이 기기의 연결을 확인하고 있어요…')
     cached=await device().catch(()=>null)
     // Only the server knows the updated expiration of existing device sessions.
     if(deviceKey.test(cached?.session)){
       if(!activeRole&&['d','s'].includes(cached.role))activeRole=cached.role
       session=cached.session
     }
   }
   if(!session&&local&&installed){
     busy('홈 화면 앱의 연결을 확인하고 있어요…')
     const roles=fixedRole?[fixedRole]:['d','s']
     const matches=(await Promise.all(roles.map(role=>installation('resume',role)))).filter(Boolean)
     if(matches.length===1){
       session=matches[0].session
       activeRole=matches[0].role
       restored=true
     }
   }
   if(!session)return unlock(welcome)
   stage='state'
   busy('둘만의 기록을 불러오고 있어요…')
   const state=await api('state')
   if(!state.linked||!['d','s'].includes(state.role))throw Error('No linked profile')
   if(activeRole&&state.role!==activeRole){
     await device(null,activeRole,session).catch(()=>{})
     session=''
     return unlock('이 기기의 접속 정보와 다른 계정이에요. 전용 링크를 다시 열어 주세요.')
   }
   pinProfile(state.role)
   stage='assets'
   busy('달력과 정원을 준비하고 있어요…')
   // This is a best-effort handoff. The diary can already open independently.
   if(local&&!restored)installation('remember',state.role,session)
   const saving=cached?.role===state.role&&cached.session===session&&cached.expires===state.deviceExpires?true:
     device({role:state.role,session,expires:state.deviceExpires}).then(()=>true,()=>false)
   const [app,saved]=await Promise.all([loadUI(),saving])
   app.start(state,api,()=>deferred,{remembered:saved})
 }catch(e){
   if(!document.querySelector('#problem')){
     const main=document.createElement('main')
     main.id='login'
     reload.hidden=false
     main.append('화면을 열지 못했어요. 새로 불러와 주세요.',reload)
     document.body.replaceChildren(main)
     return
   }
   if(e.status===401||e.status===403){
     const pairing=pending.startsWith('pair.')
     pending=''
     session=''
     activeRole=fixedRole
     if(pairing)return unlock('번호가 다르거나 사용 기간이 끝났어요. 새 번호나 원래 전용 링크로 열어 주세요.')
     return unlock(e.status===403?'기본 브라우저의 일반 창에서 처음 받은 전용 링크를 열어 주세요.':stage==='device'?'유효한 링크나 코드가 아니에요. 내 전용 링크를 다시 복사해 주세요.':'기기 연결이 끝났어요. 전용 링크나 코드를 다시 넣어 주세요.')
   }
   unlock(stage==='assets'?'달력 화면을 불러오지 못했어요. 다시 연결하거나 화면을 새로 불러와 주세요.':stage==='state'?'기록을 불러오지 못했어요. 연결을 확인한 뒤 다시 시도해 주세요.':'서버 응답이 늦어지고 있어요. 인터넷을 확인하고 다시 연결해 주세요.',true)
 }finally{starting=false}
}
function submit(e){
 e?.preventDefault()
 if(starting)return
 const result=parse(field.value)
 if(!result.token){
   unlock(result.error)
   field.setAttribute('aria-invalid','true')
   field.focus()
   field.select()
   return
 }
 // Redeem in this window. Replacing the URL can launch Safari instead of the
 // installed app, leaving this window in exactly the same unauthenticated state.
 pending=result.token
 field.blur()
 field.value=''
 setReveal(false)
 session=''
 enter()
}
entry.addEventListener('submit',submit)
entry.querySelector('.primary').addEventListener('click',submit)
field.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)submit(e)})
field.addEventListener('paste',e=>{
 if(starting)return
 const raw=e.clipboardData?.getData('text/plain')
 if(!raw)return
 e.preventDefault()
 field.value=raw
 submit()
})
$('#clip-open').onclick=async()=>{
 if(starting)return
 try{
   const raw=await navigator.clipboard.readText()
   if(starting)return
   if(!raw){problem.textContent='복사된 링크가 없어요. 대화에서 내 전용 링크를 길게 눌러 복사해 주세요.';return}
   field.value=raw
   submit()
 }catch{
   problem.textContent='입력칸을 길게 누른 뒤 붙여넣기를 선택해 주세요.'
   field.focus()
 }
}
function setReveal(active){
 field.type=active?'text':'password'
 reveal.setAttribute('aria-pressed',String(active))
 reveal.textContent=active?'숨기기':'보기'
}
reveal.addEventListener('click',()=>setReveal(field.type==='password'))
document.addEventListener('visibilitychange',()=>{if(document.hidden)setReveal(false)})
field.addEventListener('input',e=>{
 field.removeAttribute('aria-invalid')
 if(!field.value){problem.textContent=welcome;return}
 retry.hidden=reload.hidden=true
 const result=parse(field.value)
 const part=field.value.replace(/[\s-]/g,'')
 if(result.token&&e.inputType==='insertFromPaste')return submit()
 if(result.token)problem.textContent='입력했어요. 아래 버튼을 눌러 주세요.'
 else if(result.error===bare||result.error===roleMismatch)problem.textContent=result.error
 else if(/^[a-zA-Z0-9]{1,11}$/.test(part))problem.textContent='휴대폰 연결번호 · '+part.length+' / 12'
 else problem.textContent=incomplete
})
retry.addEventListener('click',()=>enter())
if(issuing)showTransfer()
else{
 initial.token=''
 if(initial.error)unlock(initial.error)
 else enter()
}
