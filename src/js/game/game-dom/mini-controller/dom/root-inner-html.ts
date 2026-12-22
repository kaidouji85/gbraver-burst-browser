import Mustache from "mustache";

import { ROOT } from "./class-name";
import { DataIDs } from "./data-ids";
import templateSource from "./root-inner-html.mustache";

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @param ids data-idをあつめたもの
 * @returns 生成結果
 */
export function rootInnerHTML(ids: DataIDs): string {
  return Mustache.render(templateSource, { ids, ROOT });
}
