import Handlebars from "handlebars";

import { BLOCK, EPISODE_TYPE, EPISODE_TYPE_SELECTED } from "./class-name";
import rootInnerHTMLTemplateSource from "./root-inner-html.hbs";

/** handlebarsテンプレート */
const rootInnerHTMLTemplate = Handlebars.compile(rootInnerHTMLTemplateSource);

/**
 * ルート要素のinnerHTML
 * @returns innerHTML
 */
export function rootInnerHTML(): string {
  return rootInnerHTMLTemplate({
    BLOCK,
    EPISODE_TYPE,
    EPISODE_TYPE_SELECTED,
  });
}
