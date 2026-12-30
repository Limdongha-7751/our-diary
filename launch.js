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
const incomplete='12자리 연결번호를 입력하거나 처음 받은 전용 링크를 붙여 넣어 주세요.'
const bare='공통 주소를 붙여 넣었어요. PC에서 ‘휴대폰 연결번호 받기’를 눌러 12자리를 입력해 주세요.'
const welcome='PC에서 받은 12자리를 입력하거나 전용 링크를 붙여 넣어 주세요.'
const reveal=$('#reveal')
let pending='',session='',starting=false,deferred,loadAttempt=0
function transfer(raw){
 const compact=raw.replace(/^#?(?:join-)?/i,'').replace(/-/g,'').toUpperCase()
 if(!shortCode.test(compact))return null
 return {token:'pair.'+compact}
}
function parse(raw){
 let value=String(raw).replace(/[\s\u200b-\u200f\u2060\ufeff]/g,'')
 if(value.length>1024)return {error:incomplete}
 try{value=decodeURIComponent(value)}catch{return {error:incomplete}}
 value=value.replace(/[\s\u200b-\u200f\u2060\ufeff]/g,'').replace(/^[<("'「“‘]+/,'').replace(/[>)"'」”’.,。]+$/,'')
 if(key.test(value))return {token:value}
 if(value.startsWith('#')&&key.test(value.slice(1)))return {token:value.slice(1)}
 const temporary=transfer(value)
 if(temporary)return temporary
 let url
 try{url=new URL(value)}catch{return {error:incomplete}}
 if(url.username||url.password)return {error:incomplete}
 const path=url.pathname.replace(/\/(?:index\.html)?$/,'')
 const role=url.origin===direct?pathRole(path+'/'):''
 if(!((url.origin===direct&&(path==='/open'||role))||(url.origin==='https://limdongha-7751.github.io'&&path==='/our-diary')))return {error:incomplete}
 const token=url.hash.slice(1)
 return key.test(token)?{token,role}:transfer(token)||{error:token?incomplete:bare}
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
async function api(path,body,token=session){
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),path==='device'||path==='state'?12000:20000)
 try{
   const r=await fetch(endpoint+path,{
     method:body?'POST':'GET',credentials:'omit',cache:'no-store',
     referrerPolicy:location.origin===direct?'strict-origin':'no-referrer',
     mode:'cors',redirect:'error',signal:controller.signal,
     headers:{Accept:'application/json','X-Diary-Access':token,...(body?{'Content-Type':'application/json'}:{})},
     body:body?JSON.stringify(body):undefined
   })
   if(token===session&&(r.status===401||(r.ok&&path==='logout'))){
     session=''
     await device(null,activeRole,token).catch(()=>{})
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
 reload.hidden=!again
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
   copy.hidden=hide.hidden=$('#pair-value').hidden=true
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
async function loadUI(){
 const suffix=loadAttempt?'?retry='+loadAttempt:''
 loadAttempt++
 const links=[]
 const styles=['app','records','art','guide'].map(file=>new Promise((ok,fail)=>{
   const link=Object.assign(document.createElement('link'),{rel:'stylesheet',href:'./'+file+'.css'+suffix,onload:ok,onerror:fail})
   links.push(link)
   document.head.append(link)
 }))
 const ui=Promise.all([import('./app.js'+suffix),...styles])
 let timer
 try{
   const deadline=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Load timeout')),12000)})
   const [app]=await Promise.race([ui,deadline])
   return app
 }catch(e){for(const link of links)link.remove();throw e}
 finally{clearTimeout(timer)}
}
async function enter(){
 if(starting)return
 starting=true
 let stage='cache',cached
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
       return unlock('이 주소와 연결 코드의 주인이 달라요. 본인의 전용 링크를 열어 주세요.')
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
     if(pairing)return unlock('번호가 다르거나 사용 기간이 끝났어요. PC에서 새 번호를 받아 주세요.')
     return unlock(e.status===403?'기본 브라우저의 일반 창에서 처음 받은 전용 링크를 열어 주세요.':stage==='device'?'유효한 링크나 코드가 아니에요. 내 전용 링크를 다시 복사해 주세요.':'기기 연결이 끝났어요. 전용 링크나 코드를 다시 넣어 주세요.')
   }
   unlock(stage==='assets'?'달력 화면을 불러오지 못했어요. 다시 연결하거나 화면을 새로 불러와 주세요.':stage==='state'?'기록을 불러오지 못했어요. 연결을 확인한 뒤 다시 시도해 주세요.':'서버 응답이 늦어지고 있어요. 인터넷을 확인하고 다시 연결해 주세요.',true)
 }finally{starting=false}
}
function submit(e){
 e.preventDefault()
 if(starting)return
 const result=parse(field.value)
 if(!result.token){
   unlock(result.error)
   field.setAttribute('aria-invalid','true')
   field.focus()
   field.select()
   return
 }
 if(result.role&&result.role!==fixedRole){
   location.replace(direct+paths[result.role]+'#'+result.token)
   return
 }
 pending=result.token
 field.value=''
 setReveal(false)
 session=''
 enter()
}
entry.addEventListener('submit',submit)
entry.querySelector('.primary').addEventListener('click',submit)
function setReveal(active){
 field.type=active?'text':'password'
 reveal.setAttribute('aria-pressed',String(active))
 reveal.textContent=active?'숨기기':'보기'
}
reveal.addEventListener('click',()=>setReveal(field.type==='password'))
document.addEventListener('visibilitychange',()=>{if(document.hidden)setReveal(false)})
field.addEventListener('input',()=>{
 field.removeAttribute('aria-invalid')
 if(!field.value){problem.textContent=welcome;return}
 retry.hidden=reload.hidden=true
 const result=parse(field.value)
 const part=field.value.replace(/[\s-]/g,'')
 if(result.token)problem.textContent='입력했어요. 아래 버튼을 눌러 주세요.'
 else if(result.error===bare)problem.textContent=bare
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
