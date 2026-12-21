import Handlebars from "handlebars";

import {
  ARMDOZER_UNSELECTED,
  OK_BUTTON_DISABLED,
  PILOT_UNSELECTED,
  ROOT,
} from "./class-name";
import templateSource from "./root-inner-html.hbs";

/** handlebarsテンプレート */
const template = Handlebars.compile(templateSource);

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @returns 生成結果
 */
export function rootInnerHTML(): string {
  return template({
    ROOT,
    ARMDOZER_UNSELECTED,
    PILOT_UNSELECTED,
    OK_BUTTON_DISABLED,
  });
}
