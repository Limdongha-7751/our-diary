import {scene,garden,flower,hug,firstFlower,ending} from './art.js'
import {icon} from './icons.js'
import {createRecords,phrases} from './records.js'
import {guide} from './guide.js'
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
export function start(state,api,getInstall,{remembered=true}={}){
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
