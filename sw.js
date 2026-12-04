/**
 * 서비스 워커(17단계) — 한 번 열어 본 뒤에는 인터넷이 끊겨도 게임이 열리게 한다.
 *
 * - 페이지(index.html): 네트워크 먼저, 안 되면 저장해 둔 것 — 새로 배포하면 바로 새 판이 열린다.
 * - 그 밖의 파일(스크립트 · 스타일 · 모델 · 아이콘): 저장해 둔 것 먼저, 없으면 받아서 저장.
 *   스크립트 · 스타일 이름에는 빌드마다 바뀌는 해시가 붙어 있어 오래된 것이 섞이지 않는다.
 * - 처음 설치할 때 페이지 · 모델 · 아이콘을 미리 받아 둔다. 스크립트 · 스타일은 첫 실행 때 저장된다.
 * - CACHE 이름을 바꾸면 이전 저장분은 지운다.
 * - 꺼낼 때 Vary 머리글은 무시한다(19단계): 서버가 "Vary: Origin"을 붙이면, Origin을 달고 오는 스크립트(crossorigin)와
 *   Origin 없이 저장한 것이 서로 다른 요청으로 여겨져 오프라인에서 못 꺼냈다.
 */
const CACHE = 'lba-web-v18'; // 79단계: 아이콘 · manifest(세로 화면 허용). 77단계: 가족(mom · dad · famkid). 76단계: 갈매기(gull). 73단계: 낙타(camel). 72단계: 사슴 어미 · 부엉이(doe · owl). 58단계: 검은 고양이 모리(cat). 48단계: 앱 이름(manifest) · 첫 화면.  39단계: 가족 목소리. 38단계: 구름 목장 배역 추가. 36단계: 눈 덮인 산 배역 추가. 35단계: 숲 배역 추가. 33단계: 사막 배역 추가. 30단계: hamster_ash 추가. 22단계: 동물 배역 모델(models/cast/) — src/cast.ts와 맞춘다. 23단계: wolf 추가
const CAST = ['anims', 'retriever', 'wolf_ash', 'wolf', 'bulldog', 'hamster', 'hamster_ash', 'lion_king', 'lion', 'lion_ash', 'fennec', 'meerkat', 'wolf_silver', 'fox', 'fawn', 'bear', 'bear_ash', 'st_bernard', 'penguin', 'tiger', 'husky', 'husky_ash', 'samoyed', 'jae', 'jae_ash', 'hedgehog', 'shepherd', 'tabby', 'child', 'granny', 'shrimp', 'jindo', 'cat', 'doe', 'owl', 'camel', 'gull', 'mom', 'dad', 'famkid'];
// 39단계: 마지막 장면의 보리 가족 목소리
const SOUNDS = ['family-mom', 'family-child', 'family-dad'];
const PRECACHE = ['./', './index.html', ...CAST.map((n) => `./models/cast/${n}.glb`), ...SOUNDS.map((n) => `./sounds/${n}.mp3`), './icon.svg', './manifest.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// 48단계: 페이지가 처음 열릴 때 이미 받은 파일 주소를 보내 오면 이 캐시에 넣는다(캐시 이름을 한곳에서만 관리)
self.addEventListener('message', (e) => {
  const urls = e.data && e.data.precache;
  if (!Array.isArray(urls)) return;
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(urls.map((u) => c.add(u).catch(() => {})))));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    // 페이지: 네트워크 먼저
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreVary: true })),
    );
    return;
  }

  // 나머지: 저장해 둔 것 먼저
  e.respondWith(
    caches.match(req, { ignoreVary: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
