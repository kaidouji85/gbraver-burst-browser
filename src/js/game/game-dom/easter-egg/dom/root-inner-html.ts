import Mustache from "mustache";

import { ROOT_CLASS } from "./class-name";
import template from "./root-inner-html.mustache?raw";

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @returns 生成結果
 */
export const rootInnerHTML = (): string => {
  return Mustache.render(template, {
    ROOT_CLASS,
  });
};
