// Only the revocable device session can be saved. Never save or log the original link.
const endpoint='https://our-365-promise.ldh7751.chatgpt.site/api/'
const direct=new URL(endpoint).origin
const $=s=>document.querySelector(s)
const base=new URL('./',location.href)
const key=/^[A-Za-z0-9_-]{43}$/
const deviceKey=/^device\.[A-Za-z0-9_-]{43}$/
const entry=$('#entry'),problem=$('#problem'),retry=$('#retry'),field=entry.elements.namedItem('direct')
const progress=$('#progress'),reload=$('#reload')
const incomplete='처음 받은 전용 링크 전체나 연결 코드를 붙여 넣어 주세요.'
const bare='이 주소에는 연결 코드가 없어요. 접속 파일에서 내 링크나 코드를 다시 복사해 주세요.'
let pending='',session='',starting=false,deferred,loadAttempt=0
function parse(raw){
 let value=String(raw).replace(/[\s\u200b-\u200f\u2060\ufeff]/g,'')
 if(value.length>1024)return {error:incomplete}
 try{value=decodeURIComponent(value)}catch{return {error:incomplete}}
 value=value.replace(/[\s\u200b-\u200f\u2060\ufeff]/g,'').replace(/^[<("'「“‘]+/,'').replace(/[>)"'」”’.,。]+$/,'')
 if(key.test(value))return {token:value}
 if(value.startsWith('#')&&key.test(value.slice(1)))return {token:value.slice(1)}
 let url
 try{url=new URL(value)}catch{return {error:incomplete}}
 if(url.username||url.password)return {error:incomplete}
 const path=url.pathname.replace(/\/(?:index\.html)?$/,'')
 if(!((url.origin===direct&&path==='/open')||(url.origin==='https://limdongha-7751.github.io'&&path==='/our-diary')))return {error:incomplete}
 const token=url.hash.slice(1)
 return key.test(token)?{token}:{error:token?incomplete:bare}
}
const initial=location.hash?parse(location.hash):{}
if(location.hash||location.search)history.replaceState(null,'',location.pathname)
pending=initial.token||''
if(window!==window.top){problem.textContent='휴대폰의 기본 브라우저에서 열어 주세요.';throw Error('Top-level window required')}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.addEventListener('hashchange',()=>{if(location.hash)location.reload()})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{})

function device(value){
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
   try{req=indexedDB.open('diary-365-device-'+base.pathname,1)}catch{return finish(false)}
   req.onupgradeneeded=()=>{if(!finished)req.result.createObjectStore('access');else req.transaction.abort()}
   req.onerror=req.onblocked=()=>finish(false)
   req.onsuccess=()=>{
     db=req.result
     if(finished)return db.close()
     try{
       tx=db.transaction('access',value===undefined?'readonly':'readwrite')
       const store=tx.objectStore('access')
       const action=value===undefined?store.get('current'):value===null?store.delete('current'):store.put(value,'current')
       tx.oncomplete=()=>finish(true,action.result)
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
     await device(null).catch(()=>{})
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
}
function busy(msg){
 problem.textContent=msg
 progress.hidden=false
 entry.hidden=retry.hidden=reload.hidden=true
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
     busy('전용 링크를 확인하고 있어요…')
     const grant=await api('device',{},pending)
     if(!deviceKey.test(grant.session))throw Error('Invalid session')
     pending=''
     session=grant.session
   }
   if(!session){
     busy('이 기기의 연결을 확인하고 있어요…')
     cached=await device().catch(()=>null)
     // Only the server knows the updated expiration of existing device sessions.
     if(deviceKey.test(cached?.session))session=cached.session
   }
   if(!session)return unlock('처음 받은 링크나 코드를 붙여 넣어 주세요.')
   stage='state'
   busy('둘만의 기록을 불러오고 있어요…')
   const state=await api('state')
   if(!state.linked||!['d','s'].includes(state.role))throw Error('No linked profile')
   stage='assets'
   busy('달력과 정원을 준비하고 있어요…')
   const saving=cached?.session===session&&cached.expires===state.deviceExpires?true:
     device({session,expires:state.deviceExpires}).then(()=>true,()=>false)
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
     pending=''
     session=''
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
 pending=result.token
 field.value=''
 session=''
 enter()
}
entry.addEventListener('submit',submit)
entry.querySelector('.primary').addEventListener('click',submit)
field.addEventListener('input',()=>{
 field.removeAttribute('aria-invalid')
 if(field.value){retry.hidden=reload.hidden=true;problem.textContent=parse(field.value).token?'입력했어요. 아래 버튼을 눌러 주세요.':'링크나 코드 전체가 필요해요.'}
})
retry.addEventListener('click',()=>enter())
if(initial.error)unlock(initial.error)
else enter()
