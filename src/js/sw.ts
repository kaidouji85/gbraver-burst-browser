import { ExpirationPlugin } from "workbox-expiration";
import * as PreCaching from "workbox-precaching";
import * as Routing from "workbox-routing";
import * as Strategies from "workbox-strategies";

/** vite.sw.config.mjsで定義するビルド時定数 */
declare let GBRAVER_BURST_SW_BUILD_HASH: string;

PreCaching.precacheAndRoute([
  {
    url: "./manifest.json",
    revision: GBRAVER_BURST_SW_BUILD_HASH,
  },
  {
    url: "./favicon.ico",
    revision: GBRAVER_BURST_SW_BUILD_HASH,
  },
  {
    url: "./favicon-16x16.png",
    revision: GBRAVER_BURST_SW_BUILD_HASH,
  },
  {
    url: "./favicon-32x32.png",
    revision: GBRAVER_BURST_SW_BUILD_HASH,
  },
  {
    url: "./app-icon-180x180.png",
    revision: GBRAVER_BURST_SW_BUILD_HASH,
  },
  {
    url: "./app-icon-192x192.png",
    revision: GBRAVER_BURST_SW_BUILD_HASH,
  },
  {
    url: "./app-icon-512x512.png",
    revision: GBRAVER_BURST_SW_BUILD_HASH,
  },
  {
    url: "./pegass85.webp",
    revision: GBRAVER_BURST_SW_BUILD_HASH,
  },
]);

Routing.registerRoute(
  /\.(?:js)$/,
  new Strategies.NetworkFirst({
    cacheName: "js-cache",
    plugins: [
      new ExpirationPlugin({
        maxAgeSeconds: 3 * 24 * 60 * 60,
      }),
    ],
  }),
);

Routing.registerRoute(
  /(\/|index\.html)$/,
  new Strategies.NetworkFirst({
    cacheName: "index-html-cache",
    plugins: [
      new ExpirationPlugin({
        maxAgeSeconds: 3 * 24 * 60 * 60,
      }),
    ],
  }),
);

Routing.registerRoute(
  /(\/|config\.json)$/,
  new Strategies.NetworkFirst({
    cacheName: "config-json-cache",
    plugins: [
      new ExpirationPlugin({
        maxAgeSeconds: 3 * 24 * 60 * 60,
      }),
    ],
  }),
);

Routing.registerRoute(
  /\/resources\/.*\.(?:png|glb|mp3|svg|webp)$/,
  new Strategies.CacheFirst({
    cacheName: "resource-cache",
    plugins: [
      new ExpirationPlugin({
        maxAgeSeconds: 3 * 24 * 60 * 60,
      }),
    ],
  }),
);
