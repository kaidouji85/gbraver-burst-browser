import Mustache from "mustache";

import { BLOCK } from "./class-name";
import template from "./root-inner-html.mustache?raw";

/**
 * ルート要素のinnerHTMLを生成する
 * @returns 生成結果
 */
export function rootInnerHTML(): string {
  return Mustache.render(template, {
    BLOCK,
  });
}
