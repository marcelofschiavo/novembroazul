/**
 * Service Worker — mantém o /palco abrindo mesmo se a internet da sala cair.
 *
 * Estratégia: CacheFirst para asset estático, NetworkFirst com fallback em
 * cache para navegação. Precache é resiliente de propósito: um item que
 * falhe não pode derrubar a instalação inteira.
 */
const VERSAO = "na26-v4";
const CACHE_ESTATICO = `${VERSAO}-estatico`;
const CACHE_PAGINAS = `${VERSAO}-paginas`;

const PRECACHE = [
  "/",
  "/palco",
  "/palcocurto",
  "/palcoprobem",
  "/palcoprobemonline",
  "/palco/aguardando",
  "/trilha",
  "/ajuda",
  "/trilha/roda",
  "/manifest.webmanifest",
  "/icon-192.png",
  "/icon-512.png",
];

function cachearCadaUm(nomeCache, urls) {
  return caches.open(nomeCache).then((cache) => Promise.allSettled(urls.map((url) => cache.add(url))));
}

self.addEventListener("install", (evento) => {
  evento.waitUntil(cachearCadaUm(CACHE_ESTATICO, PRECACHE).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((chaves) =>
        Promise.all(
          chaves.filter((chave) => chave.startsWith("na26-") && !chave.startsWith(VERSAO)).map((chave) => caches.delete(chave))
        )
      )
      .then(() => self.clients.claim())
  );
});

// A primeira visita carrega JS/CSS/fontes antes de o SW existir. A página
// manda a lista do que já baixou, e o SW guarda — basta abrir o palco uma
// vez com internet (no ensaio) para ele funcionar offline no dia.
self.addEventListener("message", (evento) => {
  if (evento.data && evento.data.tipo === "cachear" && Array.isArray(evento.data.urls)) {
    evento.waitUntil(cachearCadaUm(CACHE_ESTATICO, evento.data.urls));
  }
});

/** Imutável (o nome muda quando o conteúdo muda): pode ir direto do cache. */
function ehImutavel(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/fontes/") ||
    url.pathname.startsWith("/logo/") ||
    /\.(woff2?|ttf)$/.test(url.pathname)
  );
}

/** Imagens e afins: rede primeiro (sempre a versão nova, online), cache só como reserva offline. */
function ehImagem(url) {
  return (
    url.pathname.startsWith("/_next/image") ||
    url.pathname.startsWith("/palestrante/") ||
    /\.(png|jpg|jpeg|webp|avif|svg)$/.test(url.pathname)
  );
}

self.addEventListener("fetch", (evento) => {
  if (evento.request.method !== "GET") return;
  const url = new URL(evento.request.url);
  if (url.origin !== self.location.origin) return;

  if (ehImagem(url)) {
    evento.respondWith(
      fetch(evento.request)
        .then((resposta) => {
          if (resposta.ok) {
            const clone = resposta.clone();
            caches.open(CACHE_ESTATICO).then((cache) => cache.put(evento.request, clone));
          }
          return resposta;
        })
        .catch(() => caches.match(evento.request))
    );
    return;
  }

  if (ehImutavel(url)) {
    evento.respondWith(
      caches.match(evento.request).then(
        (cacheado) =>
          cacheado ||
          fetch(evento.request).then((resposta) => {
            if (resposta.ok) {
              const clone = resposta.clone();
              caches.open(CACHE_ESTATICO).then((cache) => cache.put(evento.request, clone));
            }
            return resposta;
          })
      )
    );
    return;
  }

  if (evento.request.mode === "navigate") {
    evento.respondWith(
      fetch(evento.request)
        .then((resposta) => {
          if (resposta.ok) {
            const clone = resposta.clone();
            caches.open(CACHE_PAGINAS).then((cache) => cache.put(evento.request, clone));
          }
          return resposta;
        })
        .catch(() => caches.match(evento.request, { ignoreSearch: true }).then((r) => r || caches.match("/")))
    );
  }
});
