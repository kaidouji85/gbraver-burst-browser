import Mustache from "mustache";

import { BLOCK } from "./class-name";
import template from "./root-inner-html.mustache?raw";

/**
 * ルート要素のinnerHTML
 * @param ids data-idを集めたもの
 * @returns 生成結果
 */
export function rootInnerHTML() {
  return Mustache.render(template, {
    BLOCK,
  });
}
