import Handlebars from "handlebars";

import { BLOCK } from "./class-name";
import templateSource from "./root-inner-html.hbs";

/** handlebarsテンプレート */
const template = Handlebars.compile(templateSource);

/**
 * ルート要素のinnerHTML
 * @param ids data-idを集めたもの
 * @returns 生成結果
 */
export function rootInnerHTML() {
  return template({
    BLOCK,
  });
}
