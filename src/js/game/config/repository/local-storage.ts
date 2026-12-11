import type { GBraverBurstBrowserConfig } from "../browser-config";
import { parseBrowserConfig } from "../parser/browser-config";

/** 設定項目名とLocalStorageキーのマッピング */
const Keys = {
  /** ロボ、パイロット選択タイプ */
  PlayerSelectorType: "PlayerSelectorType",
  /** WebGLのピクセルレート */
  WebGLPixelRatio: "WebGLPixelRatio",
  /** 画像解像度 */
  ImageResolution: "ImageResolution",
  /** 戦闘アニメタイムスケール */
  BattleAnimationTimeScale: "BattleAnimationTimeScale",
  /** 戦闘画面コントローラータイプ */
  BattleControllerType: "BattleControllerType",
  /** プレイヤーパイロットの表示設定 */
  PlayerPilotVisibility: "PlayerPilotVisibility",
  /** 戦闘ウインドウのフォントサイズ */
  BattleWindowFontSize: "BattleWindowFontSize",
  /** BGM音量 */
  BGMVolume: "BGMVolume",
  /** SE音量 */
  SEVolume: "SEVolume",
  /** パフォーマンス統計表示設定 */
  PerformanceStatsVisibility: "PerformanceStatsVisibility",
};

/**
 * ブラウザ設定をローカルストレージに保存する
 * @param config 設定内容
 */
export const saveBrowserConfig = (config: GBraverBurstBrowserConfig): void => {
  localStorage.setItem(Keys.PlayerSelectorType, config.playerSelectorType);
  localStorage.setItem(Keys.WebGLPixelRatio, `${config.webGLPixelRatio}`);
  localStorage.setItem(Keys.ImageResolution, config.imageResolution);
  localStorage.setItem(
    Keys.BattleAnimationTimeScale,
    `${config.battleAnimationTimeScale}`,
  );
  localStorage.setItem(Keys.BattleControllerType, config.battleControllerType);
  localStorage.setItem(
    Keys.PlayerPilotVisibility,
    config.playerPilotVisibility,
  );
  localStorage.setItem(Keys.BattleWindowFontSize, config.battleWindowFontSize);
  localStorage.setItem(Keys.BGMVolume, `${config.bgmVolume}`);
  localStorage.setItem(Keys.SEVolume, `${config.seVolume}`);
  localStorage.setItem(
    Keys.PerformanceStatsVisibility,
    config.performanceStatsVisibility,
  );
};

/**
 * ローカルストレージからブラウザ設定を読み込む
 * @returns 読み込んだブラウザ設定
 */
export const loadBrowserConfig = (): GBraverBurstBrowserConfig =>
  parseBrowserConfig({
    playerSelectorType: localStorage.getItem(Keys.PlayerSelectorType),
    webGLPixelRatio: localStorage.getItem(Keys.WebGLPixelRatio),
    imageResolution: localStorage.getItem(Keys.ImageResolution),
    battleAnimationTimeScale: localStorage.getItem(
      Keys.BattleAnimationTimeScale,
    ),
    battleControllerType: localStorage.getItem(Keys.BattleControllerType),
    playerPilotVisibility: localStorage.getItem(Keys.PlayerPilotVisibility),
    battleWindowFontSize: localStorage.getItem(Keys.BattleWindowFontSize),
    bgmVolume: localStorage.getItem(Keys.BGMVolume),
    seVolume: localStorage.getItem(Keys.SEVolume),
    performanceStatsVisibility: localStorage.getItem(
      Keys.PerformanceStatsVisibility,
    ),
  });
