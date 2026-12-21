import Handlebars from "handlebars";

import { BLOCK } from "./class-name";
import templateSource from "./root-inner-html.hbs";

/** handlebarsテンプレート */
const template = Handlebars.compile(templateSource);

/**
 * ルート要素のinnerHTML
 * @param level ステージレベル
 * @returns ルート要素のinnerHTML
 */
export function rootInnerHTML(level: number): string {
  return template({
    BLOCK,
    level,
  });
}
