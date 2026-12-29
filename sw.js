// Guarda as telas para abrir rápido. Os DADOS nunca ficam guardados aqui.
var VERSAO = 'comccec-v1';
var ARQUIVOS = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'fonts/oswald-latin-500-normal.woff2', 'fonts/oswald-latin-600-normal.woff2', 'fonts/oswald-latin-700-normal.woff2',
  'fonts/lato-latin-400-normal.woff2', 'fonts/lato-latin-700-normal.woff2', 'icons/icon-192.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSAO).then(function (c) { return c.addAll(ARQUIVOS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSAO; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // pedidos ao Google passam direto
  // internet primeiro (sempre a versão nova); se estiver sem internet, usa a guardada
  e.respondWith(fetch(r).then(function (res) { var c = res.clone(); caches.open(VERSAO).then(function (ca) { ca.put(r, c); }); return res; }).catch(function () { return caches.match(r).then(function (m) { return m || caches.match('index.html'); }); }));
});
