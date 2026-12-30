import Mustache from "mustache";

import { ROOT_CLASS } from "./class-name";
import { DataIDs } from "./data-ids";
import template from "./root-inner-html.mustache?raw";

/**
 * ルートHTML要素のinnerHTML
 * @param ids data-idを集めたもの
 * @returns innerHTML
 */
export function rootInnerHTML(ids: DataIDs): string {
  return Mustache.render(template, {
    ROOT_CLASS,
    ids,
  });
}
