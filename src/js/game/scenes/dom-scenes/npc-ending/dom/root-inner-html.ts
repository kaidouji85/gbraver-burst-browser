import Mustache from "mustache";

import { ROOT_CLASS } from "./class-name";
import { DataIDs } from "./data-ids";
import template from "./root-inner-html.mustache?raw";

/**
 * ルート要素のinnerHTML
 * @param ids data-idを集めたもの
 * @returns innerHTML
 */
export function rootInnerHTML(ids: DataIDs) {
  return Mustache.render(template, {
    ids,
    ROOT_CLASS,
  });
}
