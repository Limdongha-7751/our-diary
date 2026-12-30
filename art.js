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
export function flower(day) {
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
export function scene(score,{mini=true,dates=[],milestone=false}={}) {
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
export function garden(dates,{newDay='',ending=false,reduced=false}={}) {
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
export function ending(dates,reduced=false,day='') {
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
export function hug(index,reduced=false) {
  const mode=['jump','bouquet','red','tears','turn'][index]||'jump';
  const effect=mode==='bouquet'?at(-145,-22,bouquet,.83,-64):'';
  const free=at(320,392,shadow(0,0,180)+snug(mode)+effect,1.2);
  const motion=g(c(325,315,460,'url(#@warm)'),'wash')+at(320,392,
    g(runner(mode),'approach')+sparks(-3,-101,12,217)+(mode==='turn'?g(sparks(28,-105,9,181),'again'):'')+
    g(shadow(0,1,156)+cuddle(mode),'arrival'),1.2);
  return frame(640,474,pastel()+(reduced?free:motion)+
    bubble(156,69,true)+bubble(481,116,false),'고마운 마음을 담은 포옹','hug art-'+(mode==='turn'?'spin':mode)+(reduced?' art-still':''));
}
export function firstFlower(reduced=false,day='2027-01-01') {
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

