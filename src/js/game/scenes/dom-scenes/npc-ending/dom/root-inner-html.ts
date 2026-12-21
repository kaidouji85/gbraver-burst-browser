import Handlebars from "handlebars";

import { ROOT_CLASS } from "./class-name";
import { DataIDs } from "./data-ids";
import templateSource from "./root-inner-html.hbs";

/** handlebarsテンプレート */
const template = Handlebars.compile(templateSource);

/**
 * ルート要素のinnerHTML
 * @param ids data-idを集めたもの
 * @returns innerHTML
 */
export function rootInnerHTML(ids: DataIDs) {
  return template({
    ids,
    ROOT_CLASS,
  });
}
