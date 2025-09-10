'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "781194321163eec651c82fd2dd139c7f",
".git/config": "1960214f92bb053fd94a327c60309d25",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/FETCH_HEAD": "8197b10c351907b66b648fffbffd98c8",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "d9d5b7ab595ff71d53f0581be77af031",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "f4ea3e364ec578853c5aec51d2d603b0",
".git/logs/refs/heads/main": "c06f3abce776e6449de708f975ea1024",
".git/logs/refs/remotes/origin/main": "c5ecc0862d949701e793ebda05bd0b21",
".git/objects/00/d2f09decd02bcbdccbe9dd8114b08c6b84d299": "7ad1b85fbcbff27aad70541040a6f7a4",
".git/objects/03/4bc4c38539e839dfc75763515911b31f7f1ea3": "e74bcabca9ee698aa2f8a8cab2f3ab74",
".git/objects/06/3eff32b2bfd2cfa0023cc823c37a283a7b7695": "3559ffa7b6edc2329516dc91b88000ac",
".git/objects/06/6d27db029a6ebcc96a1483cae8eb6ae7d7bbda": "48f306941e09530290d5cac523556b26",
".git/objects/10/831b03ff66400b3c7d5819482444a76dd8d861": "baac91a7bee8b774657dcb6220607e7c",
".git/objects/13/e294dd227e36479a81c1812723dae9df1660ab": "bddd1c38908236e2d6b9eb35ecdb86e2",
".git/objects/14/2b8b5c4fe99127802bd639a410f7cf39af42fb": "250ae941b71bdb9a6767e5be32b90217",
".git/objects/16/f814f26ac92c60ba514b2b6dc9d135841ed692": "a784a1f67b4e22ab91a1a45d1894ff54",
".git/objects/1d/468b85698a60041b450286f31b3264b3bbd6f7": "5c8c497111befde32ac151f14cf92f85",
".git/objects/23/fdf5c891f1920c174113fd2efacfca5571cea5": "7d2d71baeb9afbff4b540e6134c4b705",
".git/objects/26/a17cfca9e22b536f31c467a6741cc536bc3c41": "a9000bea5a4711165069093a9d360da8",
".git/objects/29/f5a0c95a513994e1d16e00d6ffe57e7971add3": "4278e2c3590436d38f8c45dead03f2fe",
".git/objects/2e/8bd2b6fbede484674aff59d510607ea2ffe5b6": "24c7942695f1378dfd7613157a396545",
".git/objects/33/a17469397fea4aa77b020694ac1f382ad55548": "ef3c0485b3b59eecd6008b6e2e52c17b",
".git/objects/35/96d08a5b8c249a9ff1eb36682aee2a23e61bac": "e931dda039902c600d4ba7d954ff090f",
".git/objects/36/ef82a29e6807ed79d99811fe06373dc943ce07": "ec9444f16291ae4f9e347237bd970d30",
".git/objects/3a/bf18c41c58c933308c244a875bf383856e103e": "30790d31a35e3622fd7b3849c9bf1894",
".git/objects/3f/f8c79713708685e035321f70e83d0ef6f38af0": "a6b880c6892335e2af14739d0e072a9d",
".git/objects/40/1184f2840fcfb39ffde5f2f82fe5957c37d6fa": "1ea653b99fd29cd15fcc068857a1dbb2",
".git/objects/41/b79a2e8774c4066284a6b2fd513bf7410fd65d": "ca78b6de576f705e3b585ca3aa8a4581",
".git/objects/48/156ae73a04ffffd57cdacb5cb8422e36783b98": "27a8583c596c8719ffaf0dece65a9491",
".git/objects/53/3402c75429e6feaa7b8f92878ae2313dbdf2de": "63ab067b0b447b461fa3e8f58a1f23a9",
".git/objects/57/7946daf6467a3f0a883583abfb8f1e57c86b54": "846aff8094feabe0db132052fd10f62a",
".git/objects/57/d5c6dbd1e54359829afd7950f05a9486d59279": "7d79ef77e4b3d2fd5dd00c24ec87ca63",
".git/objects/5e/a6922090c9a16531bee5a7ca9d138bfaac7ca7": "adc2dabb03ec432c727ac8ca7b2186f9",
".git/objects/5f/bf1f5ee49ba64ffa8e24e19c0231e22add1631": "f19d414bb2afb15ab9eb762fd11311d6",
".git/objects/62/58d4cd27b459b458e887c3555b6719e1582a7b": "1a6177c4f54f305bc9b468708dd451a6",
".git/objects/66/22a17db545d6896f58b4bd3e9f8f804ae29a86": "6a5b48d65ebcaacbd179e61d94b631b4",
".git/objects/67/6cefdfec5d216970aab2aa9359dad77f5ad365": "2e0ba6497a475adba3746510b37a8a96",
".git/objects/6a/6f833630363a539c18f670d20461aa203072a3": "b951618e89bdf2abf702d47d19e932ef",
".git/objects/72/3d030bc89a4250e63d16b082affe1998618c3f": "e4299c419434fc51f64a5266659918fa",
".git/objects/73/13c222903882f0431bcfec998a4310c827a7d6": "6f6686ecdc0a711067caf39d853fa1d0",
".git/objects/75/26218610585c6dc1d4abb84841ea5ae98aa31b": "979dd8dd82e9ba277794ac7514276d38",
".git/objects/79/7b3dbf721c4a51d65f1540354acdcc3556369e": "ad5b237e50a3c1e499f6138b5fdf43e3",
".git/objects/7a/a2b972823ce58fa33a64c013908825a7ad6b59": "a82ac75b8d3254498fb72a88c9141c31",
".git/objects/80/cd2d92b527314c627c2e2fe59c6fd24f099468": "28d3b0531fc0b2d61557b2c7549bfcdb",
".git/objects/85/890671043e989ff832b3fd7fa128038642f98f": "5c1543ab68441d636eea505a5e39ef94",
".git/objects/8a/51a9b155d31c44b148d7e287fc2872e0cafd42": "9f785032380d7569e69b3d17172f64e8",
".git/objects/8c/477a6876bbe8929e364e65bc6306d94409c4c0": "fb7dd424bf3e0f7eac088a302105bef7",
".git/objects/8f/c8be62f202c40e7d3e2e16242fb065cfc4e1a7": "6fda1b80da67a8d96186cf8ab8b24087",
".git/objects/91/4a40ccb508c126fa995820d01ea15c69bb95f7": "8963a99a625c47f6cd41ba314ebd2488",
".git/objects/9f/ceaabee7abc7816eb4b793776b543f35da23dd": "b02706c742621ac365d022a72819d84d",
".git/objects/a2/425b19df6553e982b7ec74f7e91405726987e0": "aaf24c2d7b2297eff54132eaae56eb98",
".git/objects/a5/de584f4d25ef8aace1c5a0c190c3b31639895b": "9fbbb0db1824af504c56e5d959e1cdff",
".git/objects/a8/8c9340e408fca6e68e2d6cd8363dccc2bd8642": "11e9d76ebfeb0c92c8dff256819c0796",
".git/objects/ac/38f16ef2a788ebaf68371d7f24abd6629d5464": "60a0d7af0fbcff9abd020e443dd56b35",
".git/objects/ae/3739aa55c3a56a778d801928736bfe8f9e85b3": "ab9d7157cac3435ae17a8d2c2ce3a081",
".git/objects/b7/009f19b4e4492de27933e2b9fc7c8a97bf5cea": "272421b54ce329c0710b734629706660",
".git/objects/b7/265157f36d15b40f3265abfe7aa2c1f3c3b2b8": "035f37f77e6b163063aed673905c1d66",
".git/objects/ba/17a75a20dd05a07f0299df4451127b1dba9eb7": "3ae00f46e22fe2ef53fa11999eae2f04",
".git/objects/bd/33526dc5e813f9feaa8fd14000211c70d2a8c0": "5f83e107920bd1df0957b4a042dd7395",
".git/objects/be/b894a41cd6ec5c3254b801f0cec5d8be417ed5": "9c47af34c46af4620fdf05899591043c",
".git/objects/c6/54ebb92cb44516ba398f7265abca130d376697": "02d94656540953c1e7c1b4c49170e8cf",
".git/objects/ca/68caade2494104cb8422ae8c446ab04409bda6": "33167f8d4cbfd585b408047d71654138",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d7/211b96fabf46dd46ef73c8d9b289c3675fb24b": "e8d1a8f38d1e5c0ab381cf81fd86dac4",
".git/objects/d7/5fe169b4d9452475e37c3db0d4d72bd123631f": "3c1ae7e6a4fadfaf8d65c0f7b1927580",
".git/objects/d8/0689d9ac31182598d3bd30076d983185c708bc": "84751a1c5c2d2cb856c95fa03bd66bc7",
".git/objects/d9/3952e90f26e65356f31c60fc394efb26313167": "1401847c6f090e48e83740a00be1c303",
".git/objects/db/64602c92ced21d7d89d79a92902f4655d228cc": "a6c9c71420b5644e72fa5707c88c9793",
".git/objects/e8/f21d7e04af0097aaa4cbdbb16204f771392569": "644b477c4b6d12002bda21bcf64c92b9",
".git/objects/e9/c5879f60ab4a382bb82db2a12620a4d2d5a1e1": "99800adca490f65371e67549b893aac6",
".git/objects/ec/c3508c884c9dc6cb72c6c2a0db812d3dbf2a35": "95f6f1b7d7d6acd0930abc379493c8b8",
".git/objects/ee/8b72f51015219cecd5478a024d9511be2fc18d": "25d1fb7a0403804df9cd7dac17f434c5",
".git/objects/ef/b875788e4094f6091d9caa43e35c77640aaf21": "27e32738aea45acd66b98d36fc9fc9e0",
".git/objects/f1/b67fbc9d5b9de157aec506db86ed18e2a83692": "e0afeef03ccd8d4a67e9babf82ab7c50",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f3/709a83aedf1f03d6e04459831b12355a9b9ef1": "538d2edfa707ca92ed0b867d6c3903d1",
".git/objects/fc/db60031a6e3220de85e108c3aa68903f807a20": "524e3a063c5a80c833fb74499f80c5e9",
".git/ORIG_HEAD": "71b70670a65e2819fb468d987d468e82",
".git/refs/heads/main": "7d52db4697a850a3f6004afc68f2427a",
".git/refs/remotes/origin/main": "7d52db4697a850a3f6004afc68f2427a",
"assets/AssetManifest.bin": "9a8ed88b3ede48a0353abba93f08a8e0",
"assets/AssetManifest.bin.json": "a363894d21f79650c0b03b6055d1d413",
"assets/AssetManifest.json": "4b53f14cc906e32a2d3d9bc896c0e7f5",
"assets/assets/icons/caduceus.png": "bf7586b4d54ea7e11d6ec5532ec6e7bf",
"assets/assets/icons/Drive.png": "78a49a8946212e7b4020807032e879a1",
"assets/assets/icons/Dropbox.png": "00b747950def5802abd1c11a54df9716",
"assets/assets/icons/education.png": "a252dac1edc002af0d0d69a0793d24e1",
"assets/assets/icons/Folder.png": "847a826c5f629200b5730d9e5de92169",
"assets/assets/icons/Online%2520shop.png": "b79db1433f8387dee9625fe68f82cb1f",
"assets/assets/icons/Sticky%2520notes.png": "3e54ee864b5957de6e7ef255ffa91ff1",
"assets/assets/images/medikcarte.jpeg": "571c9f97e2252510a28ca2c4c4f83106",
"assets/FontManifest.json": "7b2a36307916a9721811788013e65289",
"assets/fonts/MaterialIcons-Regular.otf": "e0679cc1618953bf256e0efd6e580e98",
"assets/NOTICES": "5692a3eeda6cc088e28fdfd14d86a30d",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "6cfe36b4647fbfa15683e09e7dd366bc",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "ba4a8ae1a65ff3ad81c6818fd47e348b",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "2f025d81926269999c0cec9dd11d9cef",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "676e52487fd067fb8bfff31661aa9def",
"icons/Icon-192.png": "522cdaacff9e48077067aa08e5b23ef9",
"icons/Icon-512.png": "664ec9077b434b12b33b411037011a65",
"icons/Icon-maskable-192.png": "522cdaacff9e48077067aa08e5b23ef9",
"icons/Icon-maskable-512.png": "664ec9077b434b12b33b411037011a65",
"index.html": "ee85e8a4f46806303df33e6dcaf0a07c",
"/": "ee85e8a4f46806303df33e6dcaf0a07c",
"main.dart.js": "43ea3b038c0b2f4c88687cf674f9a92d",
"manifest.json": "f4b21b07863f1cd3a70b9b34302cfb3f",
"version.json": "afd499d6000984c7617f83f976d83170",
"_headers.txt": "fafdeb43ca2520ef2273d7fae8866bf6"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
