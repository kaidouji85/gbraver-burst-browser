import Mustache from "mustache";

import { DataIDs } from "./data-ids";
import template from "./root-inner-html.mustache?raw";

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @param ids data-idをあつめたもの
 * @param caption キャプション
 * @returns 生成結果
 */
export function rootInnerHTML(ids: DataIDs, caption: string): string {
  return Mustache.render(template, {
    ids,
    caption,
  });
}
