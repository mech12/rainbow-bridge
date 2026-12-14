/**
 * 서비스 워커(17단계) — 한 번 열어 본 뒤에는 인터넷이 끊겨도 게임이 열리게 한다.
 *
 * - 페이지(index.html): 네트워크 먼저, 안 되면 저장해 둔 것 — 새로 배포하면 바로 새 판이 열린다.
 * - 그 밖의 파일(스크립트 · 스타일 · 모델 · 아이콘): 저장해 둔 것 먼저, 없으면 받아서 저장.
 *   스크립트 · 스타일 이름에는 빌드마다 바뀌는 해시가 붙어 있어 오래된 것이 섞이지 않는다.
 * - 처음 설치할 때는 페이지 · 보리 · 동작 · 아이콘만 받는다. 스크립트 · 스타일 · 첫 장면과 이웃 장면 배역은 페이지가 알려 줄 때 저장한다(187단계).
 * - CACHE 이름을 바꾸면 이전 저장분은 지운다.
 * - 꺼낼 때 Vary 머리글은 무시한다(19단계): 서버가 "Vary: Origin"을 붙이면, Origin을 달고 오는 스크립트(crossorigin)와
 *   Origin 없이 저장한 것이 서로 다른 요청으로 여겨져 오프라인에서 못 꺼냈다.
 */
const CACHE = 'lba-web-v48'; // 206단계: 배경 · 소품 · 이펙트 디테일, 저사양 모델(cast-lo), 판 번호 0.2 · 옛 판 v0.1/. 204단계: 볼 털을 둥근 털 뭉치로. 203단계: 그림책 판 배역(큰 머리 · 큰 눈 · 웃는 입). 197단계: 배역의 겹치는 몸을 공용 파일로. 190단계: 가족 목소리 파일 빼기(소리를 직접 만든다). 187단계: 나누어 받기 · 동작 파일 줄이기. 176단계: 잿빛 갈매기 · 고슴도치(gull_ash · hedgehog_ash). 114단계: 펠리컨(pelican). 112단계: 토끼(rabbit). 111단계: 북극여우(arcticfox). 109단계: 생쥐(mouse). 106단계: 다람쥐(squirrel). 103단계: 살루키(saluki). 101단계: 오징어(squid). 99단계: 치와와(chihuahua). 98단계: 두더지(mole). 97단계: 코끼리(elephant). 96단계: 유니콘(unicorn). 95단계: 달마시안(dalmatian). 94단계: 닥스훈트(dachshund). 93단계: 용 · 불사조(dragon · phoenix). 91단계: 해태(haetae). 90단계: 블러드하운드(bloodhound). 89단계: 비글 · 너구리(beagle · raccoon). 88단계: 웰시코기(corgi). 87단계: 꿀벌 · 암탉(bee · hen). 86단계: 뉴펀들랜드 · 수달(newfie · otter). 85단계: 거북 · 문어(turtle · octopus). 84단계: 두루미 · 그레이트 데인(crane · dane). 82단계: 양 · 보더콜리(sheep · collie). 79단계: 아이콘 · manifest(세로 화면 허용). 77단계: 가족(mom · dad · famkid). 76단계: 갈매기(gull). 73단계: 낙타(camel). 72단계: 사슴 어미 · 부엉이(doe · owl). 58단계: 검은 고양이 모리(cat). 48단계: 앱 이름(manifest) · 첫 화면.  39단계: 가족 목소리. 38단계: 구름 목장 배역 추가. 36단계: 눈 덮인 산 배역 추가. 35단계: 숲 배역 추가. 33단계: 사막 배역 추가. 30단계: hamster_ash 추가. 22단계: 동물 배역 모델(models/cast/) — src/cast.ts와 맞춘다. 23단계: wolf 추가
const CAST = ['anims', 'retriever', 'wolf_ash', 'wolf', 'bulldog', 'hamster', 'hamster_ash', 'lion_king', 'lion', 'lion_ash', 'fennec', 'meerkat', 'wolf_silver', 'fox', 'fawn', 'bear', 'bear_ash', 'st_bernard', 'penguin', 'tiger', 'husky', 'husky_ash', 'samoyed', 'jae', 'jae_ash', 'hedgehog', 'shepherd', 'tabby', 'child', 'granny', 'shrimp', 'jindo', 'cat', 'doe', 'owl', 'camel', 'gull', 'mom', 'dad', 'famkid', 'sheep', 'collie', 'crane', 'dane', 'turtle', 'octopus', 'newfie', 'otter', 'bee', 'hen', 'corgi', 'beagle', 'raccoon', 'bloodhound', 'haetae', 'dragon', 'phoenix', 'dachshund', 'dalmatian', 'unicorn', 'elephant', 'mole', 'chihuahua', 'squid', 'saluki', 'squirrel', 'mouse', 'arcticfox', 'rabbit', 'pelican', 'gull_ash', 'hedgehog_ash'];
// 197단계: 여러 배역이 함께 쓰는 몸 · 뼈대 · 그림(tools/share-models.mjs가 적는다). 배역을 받을 때 그 배역이 쓰는 것을 함께 받는다(keep)
const BODIES = ['body-6811f62a.bin', 'body-f240c20a.bin', 'body-7b7926de.bin', 'body-824801af.bin', 'body-01d3868a.bin', 'body-20c67ef7.bin'];
// 187단계: 설치할 때는 게임을 여는 데 꼭 필요한 것만. 첫 장면 · 이웃 장면 배역은 페이지가 알려 주고(precache),
// 나머지 전부는 페이지가 받아도 된다고 할 때(all — 컴퓨터 · 와이파이 · 메뉴의 "오프라인 준비")만 받는다(src/offline.ts).
const CORE = ['./', './index.html', './models/cast/anims.glb', './models/cast/retriever.glb', './icon.svg', './manifest.webmanifest'];
const ALL = [...CORE, ...CAST.map((n) => `./models/cast/${n}.glb`), ...BODIES.map((n) => `./models/cast/${n}`)].filter((u, i, l) => l.indexOf(u) === i);

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(CORE))
      .then(() => Promise.all(CORE.map(keep))) // 보리의 몸
      .then(() => self.skipWaiting()),
  );
});

/** 아직 없는 것만 받아 넣는다. 배역이면 그것이 가리키는 공용 파일까지 — 둘 중 하나만 있으면 오프라인에서 모습이 안 나온다 */
async function keep(url) {
  const c = await caches.open(CACHE);
  const find = () => c.match(url, { ignoreVary: true });
  let hit = await find();
  if (!hit) {
    await c.add(url).catch(() => {});
    hit = await find();
  }
  if (hit && String(url).endsWith('.glb')) {
    const glb = new DataView(await hit.arrayBuffer());
    const json = JSON.parse(new TextDecoder().decode(new Uint8Array(glb.buffer, 20, glb.getUint32(12, true))));
    await Promise.all((json.buffers ?? []).filter((b) => b.uri).map((b) => keep(new URL(b.uri, new URL(url, self.location.href)).href)));
  }
}
/** 얼마나 받았는지 페이지에 알린다(메뉴의 "오프라인 준비") */
async function tell(busy) {
  const c = await caches.open(CACHE);
  const got = await Promise.all(ALL.map((u) => c.match(u, { ignoreVary: true })));
  const msg = { offline: { have: got.filter(Boolean).length, total: ALL.length, busy } };
  for (const p of await self.clients.matchAll()) p.postMessage(msg);
}
let running = null;
async function fetchAll() {
  // 게임이 쓰는 대역폭을 남겨 두려고 넷씩만
  for (let i = 0; i < ALL.length; i += 4) {
    await Promise.all(ALL.slice(i, i + 4).map(keep));
    await tell(true);
  }
  await tell(false);
}

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lba-web-') && k !== CACHE).map((k) => caches.delete(k)))) // 206단계: 옛 판(v0.1/)의 캐시는 건드리지 않는다
      .then(() => self.clients.claim()),
  );
});

// 48단계: 페이지가 이미 받은(또는 곧 쓸) 파일 주소를 보내 오면 이 캐시에 넣는다(캐시 이름을 한곳에서만 관리)
self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (Array.isArray(d.precache)) e.waitUntil(Promise.all(d.precache.map(keep)).then(() => tell(!!running)));
  if (d.all) e.waitUntil((running ??= fetchAll().finally(() => (running = null))));
  if (d.status) e.waitUntil(tell(!!running));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (/\/v\d+\.\d+\//.test(new URL(req.url).pathname)) return; // 206단계: 옛 판 폴더는 그 판의 서비스 워커가 맡는다

  if (req.mode === 'navigate') {
    // 페이지: 네트워크 먼저. 190단계: 소개 화면(about.html)이 게임 페이지 자리에 저장되지 않게 따로 둔다
    const page = new URL(req.url).pathname.endsWith('/about.html') ? './about.html' : './index.html';
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(page, copy));
          return res;
        })
        .catch(() => caches.match(page, { ignoreVary: true }).then((hit) => hit || caches.match('./index.html', { ignoreVary: true }))),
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
