const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const { appDescription } = require("./app-description");
const { createCriticalCSS } = require("./create-critical-css");

const PROJECT_ROOT = __dirname;
const SOURCE_ROOT = path.join(PROJECT_ROOT, "src");
const OUTPUT_ROOT = path.join(PROJECT_ROOT, "build/production");
const RESOURCE_HASH = randomUUID();
const DEV_BUILD_FILES = new Set([
  "app-icon-180x180.png",
  "app-icon-192x192.png",
  "app-icon-512x512.png",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "favicon.ico",
  "sw.js",
]);
const CONTENT_TYPES = {
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
};

const ENVIRONMENT_VARIABLES = {
  GBRAVER_BURST_OWN_ROOT_URL: "OWN_ROOT_URL",
  GBRAVER_BURST_HOW_TO_PLAY_URL: "HOW_TO_PLAY_URL",
  GBRAVER_BURST_CHARACTER_DESCRIPTION_URL: "CHARACTER_DESCRIPTION_URL",
  GBRAVER_BURST_TERMS_OF_SERVICE_URL: "TERMS_OF_SERVICE_URL",
  GBRAVER_BURST_PRIVACY_POLICY_URL: "PRIVACY_POLICY_URL",
  GBRAVER_BURST_CONTACT_URL: "CONTACT_URL",
  GBRAVER_BURST_IS_SERVICE_WORKER_USED: "IS_SERVICE_WORKER_USED",
  GBRAVER_BURST_NETWORK_MODE: "NETWORK_MODE",
  GBRAVER_BURST_API_URL: "API_URL",
  GBRAVER_BURST_WEBSOCKET_API_URL: "WEBSOCKET_API_URL",
  GBRAVER_BURST_COGNITO_USER_POOL_ID: "COGNITO_USER_POOL_ID",
  GBRAVER_BURST_COGNITO_CLIENT_ID: "COGNITO_CLIENT_ID",
  GBRAVER_BURST_COGNITO_HOSTED_UI_DOMAIN: "COGNITO_HOSTED_UI_DOMAIN",
  GBRAVER_BURST_OFFLINE_API_URL: "OFFLINE_API_URL",
  GBRAVER_BURST_CAN_PLAY_EPISODE_IN_DEVELOPMENT:
    "CAN_PLAY_EPISODE_IN_DEVELOPMENT",
  GBRAVER_BURST_CAN_PLAY_DEVELOPING_ARMDOZER: "CAN_PLAY_DEVELOPING_ARMDOZER",
  GBRAVER_BURST_CAN_PLAY_DEVELOPING_PILOT: "CAN_PLAY_DEVELOPING_PILOT",
  GBRAVER_BURST_IS_TITLE_HELP_ICON_ENABLE: "IS_TITLE_HELP_ICON_ENABLE",
  GBRAVER_BURST_SIGNAL_SERVER_URL: "SIGNAL_SERVER_URL",
  GBRAVER_BURST_CAN_ONLINE_BETA: "CAN_ONLINE_BETA",
  GBRAVER_BURST_ANONYMOUS_API_URL: "ANONYMOUS_API_URL",
  GBRAVER_BURST_COTURN_DOMAIN_NAME: "COTURN_DOMAIN_NAME",
};

const escapeHTML = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const getAppIconPath = (iconType) => {
  switch (iconType) {
    case "PROD":
      return path.join(SOURCE_ROOT, "app-icon-512x512.png");
    case "OFFLINE":
      return path.join(SOURCE_ROOT, "app-icon-offline-512x512.png");
    case "DEV":
    default:
      return path.join(SOURCE_ROOT, "app-icon-dev-512x512.png");
  }
};

const copyStaticResourcesPlugin = (
  env,
  desktopResourceRoot,
  mobileResourceRoot,
) => {
  let outputRoot;
  return {
    name: "copy-static-resources",
    apply: "build",
    configResolved(config) {
      outputRoot = path.resolve(config.root, config.build.outDir);
    },
    async writeBundle() {
      await Promise.all([
        fs.cp(
          path.join(SOURCE_ROOT, "resources"),
          path.join(outputRoot, desktopResourceRoot),
          { recursive: true },
        ),
        fs.cp(
          path.join(SOURCE_ROOT, "resources"),
          path.join(outputRoot, mobileResourceRoot),
          { recursive: true },
        ),
        fs.copyFile(
          getAppIconPath(env.APP_ICON_TYPE),
          path.join(outputRoot, "app-icon-512x512.png"),
        ),
      ]);
    },
  };
};

const createResourceDevMiddleware = () => ({
  name: "resource-dev-middleware",
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      let pathname;
      try {
        pathname = decodeURIComponent(
          new URL(request.url, "http://localhost").pathname,
        );
      } catch (error) {
        next(error);
        return;
      }

      const generatedFile = pathname.slice(1);
      if (DEV_BUILD_FILES.has(generatedFile)) {
        fs.readFile(path.join(OUTPUT_ROOT, generatedFile))
          .then((contents) => {
            response.setHeader(
              "Content-Type",
              CONTENT_TYPES[path.extname(generatedFile)] ??
                "application/octet-stream",
            );
            response.end(contents);
          })
          .catch((error) => {
            if (error.code === "ENOENT") {
              next();
              return;
            }
            next(error);
          });
        return;
      }

      next();
    });
  },
});

module.exports = async ({ command, mode }) => {
  const { loadEnv } = await import("vite");
  const env = loadEnv(mode, PROJECT_ROOT, "");
  const desktopResourceRoot =
    command === "serve" ? "resources" : `resources/${RESOURCE_HASH}/desktop`;
  const mobileResourceRoot =
    command === "serve" ? "resources" : `resources/${RESOURCE_HASH}/mobile`;
  const define = Object.fromEntries(
    Object.entries(ENVIRONMENT_VARIABLES).map(([defineName, envName]) => [
      defineName,
      JSON.stringify(env[envName] ?? ""),
    ]),
  );
  define.GBRAVER_BURST_DESKTOP_RESOURCE_ROOT =
    JSON.stringify(desktopResourceRoot);
  define.GBRAVER_BURST_MOBILE_RESOURCE_ROOT =
    JSON.stringify(mobileResourceRoot);

  return {
    root: SOURCE_ROOT,
    envDir: PROJECT_ROOT,
    base: "./",
    define,
    plugins: [
      createResourceDevMiddleware(),
      copyStaticResourcesPlugin(env, desktopResourceRoot, mobileResourceRoot),
      {
        name: "index-html-template",
        enforce: "pre",
        transformIndexHtml: {
          order: "pre",
          async handler(html) {
            const ownRootUrl = env.OWN_ROOT_URL ?? "";
            const twitterSite = env.TWITTER_SITE ?? "";
            const firstViewCSS = await createCriticalCSS(
              path.join(SOURCE_ROOT, "first-view.css"),
            );
            return html
              .replaceAll("__APP_DESCRIPTION__", escapeHTML(appDescription))
              .replaceAll("__OWN_ROOT_URL__", escapeHTML(ownRootUrl))
              .replaceAll("__TWITTER_SITE__", escapeHTML(twitterSite))
              .replaceAll("__FIRST_VIEW_CSS__", firstViewCSS)
              .replace(
                "<!-- SEARCH_ENGINE_NO_INDEX -->",
                env.IS_SEARCH_ENGINE_NO_INDEX === "true"
                  ? '<meta name="robots" content="noindex" />'
                  : "",
              );
          },
        },
      },
    ],
    server: {
      host: "0.0.0.0",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    build: {
      target: "es2018",
      outDir: OUTPUT_ROOT,
      emptyOutDir: true,
      rollupOptions: {
        input: path.join(SOURCE_ROOT, "index.html"),
        output: {
          entryFileNames: "[name].js",
          chunkFileNames: "chunks/[name]-[hash].js",
          assetFileNames: "assets/[name]-[hash][extname]",
        },
      },
    },
  };
};
