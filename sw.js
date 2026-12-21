// 앱 설치용. 내용은 늘 인터넷에서 새로 받음(저장해 두지 않음)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
