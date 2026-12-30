import Mustache from "mustache";

import {
  BattleControllerType,
  BattleControllerTypes,
} from "../../../td-scenes/battle/controller-type";
import battleControllerTemplate from "./battle-controller-type.mustache?raw";
import bigButtonDetailTemplate from "./big-button-detail.mustache?raw";
import { ROOT_CLASS } from "./class-name";
import miniControllerDetailTemplate from "./mini-controller-detail.mustache?raw";

/** accesskey参考文献URL */
const accesskeyReference =
  "https://developer.mozilla.org/ja/docs/Web/HTML/Global_attributes/accesskey";

/** ボタン設定 */
type ButtonConfig = {
  /** ラベル文言 */
  label: string;
  /** 詳細欄に表示するHTML */
  detail: string;
};

/** ボタン設定をあつめたもの */
const configs: { [key in BattleControllerType]: ButtonConfig } = {
  MiniController: {
    label: "ミニコントローラー",
    detail: Mustache.render(miniControllerDetailTemplate, {
      ROOT_CLASS,
      accesskeyReference,
    }),
  },
  BigButton: {
    label: "おおきいボタン",
    detail: Mustache.render(bigButtonDetailTemplate, { ROOT_CLASS }),
  },
};

/**
 * 戦闘画面コントローラーのラジオボタン要素HTMLを生成する
 * @param selected 選択中の戦闘画面コントローラー
 * @returns 生成結果
 */
export const battleControllerTypeItems = (selected: BattleControllerType) =>
  BattleControllerTypes.map((value) => {
    const config = configs[value] ?? configs.BigButton;
    const { label, detail } = config;
    const checked = value === selected ? "checked" : "";
    return Mustache.render(battleControllerTemplate, {
      ROOT_CLASS,
      value,
      label,
      detail,
      checked,
    });
  }).reduce((a, b) => a + b);
