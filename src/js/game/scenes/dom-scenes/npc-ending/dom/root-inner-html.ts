import Mustache from "mustache";

import { ROOT_CLASS } from "./class-name";
import { DataIDs } from "./data-ids";
import templateSource from "./root-inner-html.mustache";

/**
 * ルート要素のinnerHTML
 * @param ids data-idを集めたもの
 * @returns innerHTML
 */
export function rootInnerHTML(ids: DataIDs) {
  return Mustache.render(templateSource, {
    ids,
    ROOT_CLASS,
  });
}
