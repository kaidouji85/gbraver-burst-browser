import "../css/style.css";

import * as THREE from "three";

import { ConfigJSON, fetchConfigJSON } from "./config-json";
import { isMobile } from "./dom/device-ditect/is-mobile";
import { Game } from "./game";
import { GBraverBurstBrowserConfig } from "./game/config/browser-config";
import { loadBrowserConfig } from "./game/config/repository/local-storage";
import { NetworkContext } from "./game/network-context";
import { createOfflineLanContext } from "./game/network-context/offline-lan";
import { createOnlineContext } from "./game/network-context/online";
import { createStandAloneContext } from "./game/network-context/stand-alone";

/** webpack.config.js Webpack Define Pluginで定義したグローバル変数 */
declare let GBRAVER_BURST_DESKTOP_RESOURCE_ROOT: string;
declare let GBRAVER_BURST_MOBILE_RESOURCE_ROOT: string;
declare let GBRAVER_BURST_OWN_ROOT_URL: string;
declare let GBRAVER_BURST_HOW_TO_PLAY_URL: string;
declare let GBRAVER_BURST_CHARACTER_DESCRIPTION_URL: string;
declare let GBRAVER_BURST_TERMS_OF_SERVICE_URL: string;
declare let GBRAVER_BURST_PRIVACY_POLICY_URL: string;
declare let GBRAVER_BURST_CONTACT_URL: string;
declare let GBRAVER_BURST_WEBSOCKET_API_URL: string;
declare let GBRAVER_BURST_IS_SERVICE_WORKER_USED: string;
declare let GBRAVER_BURST_NETWORK_MODE: string;
declare let GBRAVER_BURST_COGNITO_USER_POOL_ID: string;
declare let GBRAVER_BURST_COGNITO_CLIENT_ID: string;
declare let GBRAVER_BURST_COGNITO_HOSTED_UI_DOMAIN: string;
declare let GBRAVER_BURST_OFFLINE_API_URL: string;
declare let GBRAVER_BURST_CAN_PLAY_EPISODE_IN_DEVELOPMENT: string;
declare let GBRAVER_BURST_CAN_PLAY_DEVELOPING_ARMDOZER: string;
declare let GBRAVER_BURST_CAN_PLAY_DEVELOPING_PILOT: string;
declare let GBRAVER_BURST_IS_TITLE_HELP_ICON_ENABLE: string;
declare let GBRAVER_BURST_SIGNAL_SERVER_URL: string;
declare let GBRAVER_BURST_CAN_ONLINE_BETA: string;
declare let GBRAVER_BURST_ANONYMOUS_API_URL: string;
declare let GBRAVER_BURST_COTURN_DOMAIN_NAME: string;

/** モバイル用リソースルート */
const mobileResourceRoot = { get: () => GBRAVER_BURST_MOBILE_RESOURCE_ROOT };

/** デスクトップ用リソースルート */
const desktopResourceRoot = { get: () => GBRAVER_BURST_DESKTOP_RESOURCE_ROOT };

THREE.ColorManagement.enabled = false;

/**
 * ネットワークコンテキストを作成する
 * @param configJSON config.jsonの内容
 * @returns ネットワークコンテキスト
 */
async function createNetworkContext(
  configJSON: ConfigJSON,
): Promise<NetworkContext> {
  const networkMode = configJSON.isBackendServerAvailable
    ? GBRAVER_BURST_NETWORK_MODE
    : "STANDALONE";
  switch (networkMode) {
    case "ONLINE":
      return await createOnlineContext({
        canBeta: GBRAVER_BURST_CAN_ONLINE_BETA === "true",
        userPoolId: GBRAVER_BURST_COGNITO_USER_POOL_ID,
        userPoolClientId: GBRAVER_BURST_COGNITO_CLIENT_ID,
        hostedUIDomain: GBRAVER_BURST_COGNITO_HOSTED_UI_DOMAIN,
        ownURL: GBRAVER_BURST_OWN_ROOT_URL,
        webSocketAPIURL: GBRAVER_BURST_WEBSOCKET_API_URL,
        wsSignalUrl: GBRAVER_BURST_SIGNAL_SERVER_URL,
        anonymousBackendApiURL: GBRAVER_BURST_ANONYMOUS_API_URL,
        coturnDomainName: GBRAVER_BURST_COTURN_DOMAIN_NAME,
      });
    case "OFFLINE_LAN":
      return createOfflineLanContext(GBRAVER_BURST_OFFLINE_API_URL);
    default:
      return createStandAloneContext();
  }
}

/**
 * 状況に応じたリソースルートを取得する
 * @param browserConfig ブラウザ設定
 * @param isMobileDevice モバイル環境かどうか
 * @returns 取得結果
 */
const getResourceRoot = (
  browserConfig: GBraverBurstBrowserConfig,
  isMobileDevice: boolean,
) => {
  switch (browserConfig.imageResolution) {
    case "auto":
      return isMobileDevice ? mobileResourceRoot : desktopResourceRoot;
    case "high":
      return desktopResourceRoot;
    case "low":
      return mobileResourceRoot;
  }
};

/**
 * 状況に応じたwebglPowerPreferenceを取得する
 * @param browserConfig ブラウザ設定
 * @param isMobileDevice モバイル環境かどうか
 * @returns 取得結果
 */
const getWebglPowerPreference = (
  browserConfig: GBraverBurstBrowserConfig,
  isMobileDevice: boolean,
) => {
  switch (browserConfig.imageResolution) {
    case "auto":
      return isMobileDevice ? "low-power" : "high-performance";
    case "high":
      return "high-performance";
    case "low":
      return "low-power";
  }
};

/**
 * Gブレイバーバーストのエントリポイント
 */
export async function main(): Promise<void> {
  const configJSON = await fetchConfigJSON();
  const networkContext = await createNetworkContext(configJSON);
  const browserConfig = loadBrowserConfig();
  const isMobileDevice = isMobile();
  const resourceRoot = getResourceRoot(browserConfig, isMobileDevice);
  const webglPowerPreference = getWebglPowerPreference(
    browserConfig,
    isMobileDevice,
  );
  const game = new Game({
    resourceRoot,
    webglPowerPreference,
    networkContext,
    howToPlayURL: GBRAVER_BURST_HOW_TO_PLAY_URL,
    characterDescriptionURL: GBRAVER_BURST_CHARACTER_DESCRIPTION_URL,
    termsOfServiceURL: GBRAVER_BURST_TERMS_OF_SERVICE_URL,
    privacyPolicyURL: GBRAVER_BURST_PRIVACY_POLICY_URL,
    contactURL: GBRAVER_BURST_CONTACT_URL,
    isServiceWorkerUsed: GBRAVER_BURST_IS_SERVICE_WORKER_USED === "true",
    canPlayEpisodeInDevelopment:
      GBRAVER_BURST_CAN_PLAY_EPISODE_IN_DEVELOPMENT === "true",
    canPlayDevelopingArmdozer:
      GBRAVER_BURST_CAN_PLAY_DEVELOPING_ARMDOZER === "true",
    canPlayDevelopingPilot: GBRAVER_BURST_CAN_PLAY_DEVELOPING_PILOT === "true",
    isTitleHelpIconEnable: GBRAVER_BURST_IS_TITLE_HELP_ICON_ENABLE === "true",
  });
  await game.initialize();
}
