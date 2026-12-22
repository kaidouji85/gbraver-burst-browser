import Mustache from "mustache";

import { BLOCK, EPISODE_TYPE, EPISODE_TYPE_SELECTED } from "./class-name";
import rootInnerHTMLTemplateSource from "./root-inner-html.mustache";

/**
 * ルート要素のinnerHTML
 * @returns innerHTML
 */
export function rootInnerHTML(): string {
  return Mustache.render(rootInnerHTMLTemplateSource, {
    BLOCK,
    EPISODE_TYPE,
    EPISODE_TYPE_SELECTED,
  });
}
