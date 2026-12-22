import { randomUUID } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { loadEnv } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

import { appDescription } from "./app-description.mjs";
import { createCriticalCSS } from "./create-critical-css.mjs";

const PROJECT_ROOT = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = path.join(PROJECT_ROOT, "src");
const OUTPUT_ROOT = path.join(PROJECT_ROOT, "build/production");
const RESOURCE_HASH = randomUUID();

/**
 * 環境変数から値を取得する
 * @param {string} envName
 * @returns {string} 取得結果、存在しない場合は空文字を返す
 */
const getEnvVariable = (envName) => JSON.stringify(process.env[envName] ?? "");

const escapeHTML = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const getAppIconFilename = (iconType) => {
  switch (iconType) {
    case "PROD":
      return "app-icon-512x512.png";
    case "OFFLINE":
      return "app-icon-offline-512x512.png";
    case "DEV":
    default:
      return "app-icon-dev-512x512.png";
  }
};

export default async ({ mode }) => {
  const env = loadEnv(mode, PROJECT_ROOT, "");
  const desktopResourceRoot = `resources/${RESOURCE_HASH}/desktop`;
  const mobileResourceRoot = `resources/${RESOURCE_HASH}/mobile`;

  return {
    root: SOURCE_ROOT,
    envDir: PROJECT_ROOT,
    base: "./",
    define: {
      GBRAVER_BURST_OWN_ROOT_URL: getEnvVariable("OWN_ROOT_URL"),
      GBRAVER_BURST_HOW_TO_PLAY_URL: getEnvVariable("HOW_TO_PLAY_URL"),
      GBRAVER_BURST_CHARACTER_DESCRIPTION_URL: getEnvVariable(
        "CHARACTER_DESCRIPTION_URL",
      ),
      GBRAVER_BURST_TERMS_OF_SERVICE_URL: getEnvVariable(
        "TERMS_OF_SERVICE_URL",
      ),
      GBRAVER_BURST_PRIVACY_POLICY_URL: getEnvVariable("PRIVACY_POLICY_URL"),
      GBRAVER_BURST_CONTACT_URL: getEnvVariable("CONTACT_URL"),
      GBRAVER_BURST_IS_SERVICE_WORKER_USED: getEnvVariable(
        "IS_SERVICE_WORKER_USED",
      ),
      GBRAVER_BURST_NETWORK_MODE: getEnvVariable("NETWORK_MODE"),
      GBRAVER_BURST_API_URL: getEnvVariable("API_URL"),
      GBRAVER_BURST_WEBSOCKET_API_URL: getEnvVariable("WEBSOCKET_API_URL"),
      GBRAVER_BURST_COGNITO_USER_POOL_ID: getEnvVariable(
        "COGNITO_USER_POOL_ID",
      ),
      GBRAVER_BURST_COGNITO_CLIENT_ID: getEnvVariable("COGNITO_CLIENT_ID"),
      GBRAVER_BURST_COGNITO_HOSTED_UI_DOMAIN: getEnvVariable(
        "COGNITO_HOSTED_UI_DOMAIN",
      ),
      GBRAVER_BURST_OFFLINE_API_URL: getEnvVariable("OFFLINE_API_URL"),
      GBRAVER_BURST_CAN_PLAY_EPISODE_IN_DEVELOPMENT: getEnvVariable(
        "CAN_PLAY_EPISODE_IN_DEVELOPMENT",
      ),
      GBRAVER_BURST_CAN_PLAY_DEVELOPING_ARMDOZER: getEnvVariable(
        "CAN_PLAY_DEVELOPING_ARMDOZER",
      ),
      GBRAVER_BURST_CAN_PLAY_DEVELOPING_PILOT: getEnvVariable(
        "CAN_PLAY_DEVELOPING_PILOT",
      ),
      GBRAVER_BURST_IS_TITLE_HELP_ICON_ENABLE: getEnvVariable(
        "IS_TITLE_HELP_ICON_ENABLE",
      ),
      GBRAVER_BURST_SIGNAL_SERVER_URL: getEnvVariable("SIGNAL_SERVER_URL"),
      GBRAVER_BURST_CAN_ONLINE_BETA: getEnvVariable("CAN_ONLINE_BETA"),
      GBRAVER_BURST_ANONYMOUS_API_URL: getEnvVariable("ANONYMOUS_API_URL"),
      GBRAVER_BURST_COTURN_DOMAIN_NAME: getEnvVariable("COTURN_DOMAIN_NAME"),
      GBRAVER_BURST_DESKTOP_RESOURCE_ROOT: JSON.stringify(desktopResourceRoot),
      GBRAVER_BURST_MOBILE_RESOURCE_ROOT: JSON.stringify(mobileResourceRoot),
    },
    plugins: [
      viteStaticCopy({
        targets: [
          ...[desktopResourceRoot, mobileResourceRoot].map((dest) => ({
            src: "resources/**/*",
            dest,
            rename: { stripBase: 1 },
          })),
          {
            src: getAppIconFilename(env.APP_ICON_TYPE),
            dest: ".",
            rename: "app-icon-512x512.png",
          },
        ],
      }),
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
