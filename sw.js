// Service Worker — يتيح عمل التطبيق دون إنترنت + الرفع في الخلفية
// عند أي تعديل على ملفات التطبيق: غيّر رقم الإصدار ليصل التحديث لكل الهواتف
const CACHE = 'hasr-v19';
const ASSETS = ['./', './index.html', './config.js', './manifest.json', './icon-192.png', './icon-512.png', './dashboard.html'];
importScripts('config.js');

self.addEventListener('install', e => {
  // cache:'reload' يتجاوز ذاكرة المتصفح المؤقتة لضمان تخزين أحدث نسخة من الملفات
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // طلبات الرفع والمتابعة تمر مباشرة
  e.respondWith(caches.open(CACHE).then(async c => {
    const cached = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => cached);
    return cached || net;
  }));
});

/* ---------- الرفع في الخلفية (Background Sync) ---------- */
self.addEventListener('sync', e => { if (e.tag === 'hasr-sync') e.waitUntil(uploadPending()); });

function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('hasr_db', 1);
    r.onupgradeneeded = () => { const s = r.result.createObjectStore('records', { keyPath: 'id' }); s.createIndex('sid', 'sid'); s.createIndex('synced', 'synced'); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
function getPending(db) {
  return new Promise(res => { const q = db.transaction('records').objectStore('records').index('synced').getAll(0); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); });
}
function markSynced(db, sent) {
  return new Promise(res => {
    const t = db.transaction('records', 'readwrite'), s = t.objectStore('records');
    sent.forEach(r => { const g = s.get(r.id); g.onsuccess = () => { const cur = g.result; if (cur && cur.status === r.status) { cur.synced = 1; s.put(cur); } }; });
    t.oncomplete = () => res(); t.onerror = () => res();
  });
}
async function uploadPending() {
  const db = await idb();
  const pending = await getPending(db);
  for (let i = 0; i < pending.length; i += 300) {
    const chunk = pending.slice(i, i + 300);
    const resp = await fetch(CONFIG.SCRIPT_URL, {
      method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ key: CONFIG.API_KEY, device: (chunk[0] && chunk[0].device) || 'SW', clientTime: new Date().toISOString(),
        records: chunk.map(({ synced, ...r }) => r) })
    });
    const data = await resp.json();          // أي خطأ هنا يجعل المتصفح يعيد المحاولة لاحقاً تلقائياً
    if (!data.ok) throw new Error(data.error || 'rejected');
    const acc = new Set(data.accepted || []);
    await markSynced(db, chunk.filter(r => acc.has(r.id)));
  }
}
