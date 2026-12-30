// The permanent role link is never stored. Device sessions are short lived and revocable.
const endpoint='https://our-365-promise.ldh7751.chatgpt.site/api/'
const $=s=>document.querySelector(s)
const base=new URL('./',location.href).href
const format=/^[A-Za-z0-9_-]{43}$/
let session='',pending=location.hash.slice(1),deferred,starting=false
if(location.hash||location.search)history.replaceState(null,'',location.pathname)
if(window!==window.top)throw Error('새 창에서 열어 주세요.')
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.addEventListener('hashchange',()=>{if(location.hash)location.reload()})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{})

function device(value){
 return new Promise((resolve,reject)=>{
   const req=indexedDB.open('diary-365-device-'+new URL(base).pathname,1)
   req.onupgradeneeded=()=>req.result.createObjectStore('access')
   req.onerror=req.onblocked=()=>reject(Error('기기를 연결할 수 없어요.'))
   req.onsuccess=()=>{
     const db=req.result
     const tx=db.transaction('access',value===undefined?'readonly':'readwrite')
     const store=tx.objectStore('access')
     const action=value===undefined?store.get('current'):value===null?store.delete('current'):store.put(value,'current')
     tx.oncomplete=()=>{db.close();resolve(action.result)}
     tx.onabort=tx.onerror=()=>{db.close();reject(Error('기기 저장이 차단됐어요.'))}
   }
 })
}
async function api(path,body,token=session){
 const r=await fetch(endpoint+path,{
   method:body?'POST':'GET',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',
   mode:'cors',redirect:'error',signal:AbortSignal.timeout(20000),
   headers:{Accept:'application/json','X-Diary-Access':token,...(body?{'Content-Type':'application/json'}:{})},
   body:body?JSON.stringify(body):undefined
 })
 const data=await r.json()
 if(token===session&&(r.status===401||(r.ok&&path==='logout'))){
   session=''
   await device(null).catch(()=>{})
 }
 if(!r.ok)throw Object.assign(Error(data.error||'연결 상태를 확인해 주세요.'),{status:r.status})
 return data
}
function unlock(msg){
 $('#entry').hidden=false;$('#problem').textContent=msg
 $('#retry').hidden=true
}
async function enter(){
 if(starting)return
 starting=true
 $('#entry').hidden=true;$('#retry').hidden=true
 $('#problem').textContent='다이어리를 열고 있어요…'
 try{
   if(pending){
     if(!format.test(pending)){pending='';return unlock('받은 링크 전체를 다시 붙여 넣어 주세요.')}
     const grant=await api('device',{},pending)
     pending=''
     session=grant.session
     await device({session,expires:grant.expires}).catch(()=>{})
   }
   if(!session){
     const cached=await device().catch(()=>null)
     if(cached?.expires>Date.now())session=cached.session
   }
   if(!session)return unlock('나에게 온 전용 링크로 연결해 주세요.')
   const state=await api('state')
   const [app]=await Promise.all([import('./app.js'),...['app','records','art','guide'].map(file=>new Promise((ok,fail)=>{
     document.head.append(Object.assign(document.createElement('link'),{rel:'stylesheet',href:'./'+file+'.css',onload:ok,onerror:fail}))
   }))])
   app.start(state,api,()=>deferred)
 }catch(e){
   if(!$('#problem'))return
   if(e.status===401||e.status===403){pending='';return unlock('전용 링크를 확인해 주세요.')}
   $('#problem').textContent='연결이 원활하지 않아요. 인터넷 연결을 확인하고 다시 시도해 주세요.'
   $('#retry').hidden=false
 }finally{starting=false}
}
$('#retry').onclick=enter
$('#entry').onsubmit=e=>{
 e.preventDefault()
 const raw=e.target.direct.value.trim()
 e.target.reset()
 try{
   const target=new URL(raw)
   if(target.origin+target.pathname!==base||!format.test(target.hash.slice(1)))throw Error()
   pending=target.hash.slice(1)
   enter()
 }catch{unlock('받은 전용 링크 전체를 붙여 넣어 주세요.')}
}
enter()
