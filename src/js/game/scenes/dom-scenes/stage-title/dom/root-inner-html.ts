import Mustache from "mustache";

import { BLOCK } from "./class-name";
import templateSource from "./root-inner-html.mustache";

/**
 * ルート要素のinnerHTML
 * @param level ステージレベル
 * @returns ルート要素のinnerHTML
 */
export function rootInnerHTML(level: number): string {
  return Mustache.render(templateSource, {
    BLOCK,
    level,
  });
}
