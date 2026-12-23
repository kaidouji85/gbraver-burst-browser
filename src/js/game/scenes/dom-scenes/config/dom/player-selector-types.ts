import Mustache from "mustache";

import {
  PlayerSelectorType,
  PlayerSelectorTypes,
} from "../../../../config/browser-config";
import { ROOT_CLASS } from "./class-name";
import OpenPlayerSelectorDetailTemplate from "./open-player-selector-detail.mustache?raw";
import PlayerSelectorTypeTemplate from "./player-selector-type.mustache?raw";
import SecretPlayerSelectorDetailTemplate from "./secret-player-selector-detail.mustache?raw";

/** ボタン設定 */
type ButtonConfig = {
  /** ラベル */
  label: string;
  /** 詳細説明 */
  detail: string;
};

/** ボタン設定をあつめたもの */
export const configs: { [key in PlayerSelectorType]: ButtonConfig } = {
  open: {
    label: "オープン",
    detail: Mustache.render(OpenPlayerSelectorDetailTemplate, {
      ROOT_CLASS,
    }),
  },
  secret: {
    label: "シークレット",
    detail: Mustache.render(SecretPlayerSelectorDetailTemplate, {
      ROOT_CLASS,
    }),
  },
};

/**
 * ロボ、パイロット選択タイプの要素HTMLを生成する
 * @param selected 選択中の戦闘画面コントローラー
 * @returns 生成結果
 */
export const playerSelectorTypeItems = (selected: PlayerSelectorType) =>
  PlayerSelectorTypes.map((value) => {
    const config = configs[value] ?? configs.open;
    const { label, detail } = config;
    const checked = selected === value ? "checked" : "";
    return Mustache.render(PlayerSelectorTypeTemplate, {
      ROOT_CLASS,
      label,
      detail,
      value,
      checked,
    });
  }).reduce((a, b) => a + b);
