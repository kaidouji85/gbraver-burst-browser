import Mustache from "mustache";

import { ROOT_CLASS } from "./class-name";
import { DataIDs } from "./data-ids";
import rootInnerHTMLTemplateSource from "./root-inner-html.mustache";

/**
 * ルートHTML要素のinnerHTML
 * @param ids data-idを集めたもの
 * @returns innerHTML
 */
export function rootInnerHTML(ids: DataIDs): string {
  return Mustache.render(rootInnerHTMLTemplateSource, {
    ROOT_CLASS,
    ids,
  });
}
