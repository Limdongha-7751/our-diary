// Never put authenticated responses, HTML, or personal details in Cache Storage.
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#fff8f5;color:#594448;padding:10vw;text-align:center"><h2>연결을 기다리고 있어요</h2><p>인터넷에 연결한 뒤 다시 열어 주세요.</p><a href="./">다시 연결하기</a></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})))})
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('우리의 365일 약속',{body:'다이어리에 새 소식이 있어요.',icon:new URL('icon192.png',self.registration.scope).href,tag:'diary-update'})))
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(views=>views.filter(w=>w.url.startsWith(self.registration.scope))).then(w=>w[0]?w[0].focus():self.clients.openWindow(self.registration.scope)))})
