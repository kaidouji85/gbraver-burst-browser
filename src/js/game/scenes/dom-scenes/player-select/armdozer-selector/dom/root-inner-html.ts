import Mustache from "mustache";

import { BLOCK } from "./class-name";
import templateSource from "./root-inner-html.mustache";

/**
 * ルート要素のinnerHTMLを生成する
 * @returns 生成結果
 */
export function rootInnerHTML(): string {
  return Mustache.render(templateSource, {
    BLOCK,
  });
}
