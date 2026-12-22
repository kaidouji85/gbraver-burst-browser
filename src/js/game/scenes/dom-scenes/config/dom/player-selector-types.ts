import Mustache from "mustache";

import {
  PlayerSelectorType,
  PlayerSelectorTypes,
} from "../../../../config/browser-config";
import { ROOT_CLASS } from "./class-name";
import OpenPlayerSelectorDetailTemplateSource from "./open-player-selector-detail.mustache";
import PlayerSelectorTypeTemplateSource from "./player-selector-type.mustache";
import SecretPlayerSelectorDetailTemplateSource from "./secret-player-selector-detail.mustache";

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
    detail: Mustache.render(OpenPlayerSelectorDetailTemplateSource, {
      ROOT_CLASS,
    }),
  },
  secret: {
    label: "シークレット",
    detail: Mustache.render(SecretPlayerSelectorDetailTemplateSource, {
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
    return Mustache.render(PlayerSelectorTypeTemplateSource, {
      ROOT_CLASS,
      label,
      detail,
      value,
      checked,
    });
  }).reduce((a, b) => a + b);
