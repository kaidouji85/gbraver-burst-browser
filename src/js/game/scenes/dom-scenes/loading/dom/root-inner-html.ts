import Mustache from "mustache";

import { DataIDs } from "./data-ids";
import rootInnerHTMLTemplateSource from "./root-inner-html.mustache";

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @param ids data-idをあつめたもの
 * @returns 生成結果
 */
export function rootInnerHTML(ids: DataIDs): string {
  return Mustache.render(rootInnerHTMLTemplateSource, { ids });
}
