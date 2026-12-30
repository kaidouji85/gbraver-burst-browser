import Mustache from "mustache";

import { BLOCK } from "./class-name";
import template from "./root-inner-html.mustache?raw";

/**
 * ルート要素のinnerHTML
 * @param level ステージレベル
 * @returns ルート要素のinnerHTML
 */
export function rootInnerHTML(level: number): string {
  return Mustache.render(template, {
    BLOCK,
    level,
  });
}
