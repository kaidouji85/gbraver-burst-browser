import Mustache from "mustache";

import { ROOT_CLASS } from "./class-name";
import templateSource from "./root-inner-html.mustache";

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @returns 生成結果
 */
export const rootInnerHTML = (): string => {
  return Mustache.render(templateSource, {
    ROOT_CLASS,
  });
};
