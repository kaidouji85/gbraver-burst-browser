import Mustache from "mustache";

import { BLOCK, EPISODE_TYPE, EPISODE_TYPE_SELECTED } from "./class-name";
import template from "./root-inner-html.mustache?raw";

/**
 * ルート要素のinnerHTML
 * @returns innerHTML
 */
export function rootInnerHTML(): string {
  return Mustache.render(template, {
    BLOCK,
    EPISODE_TYPE,
    EPISODE_TYPE_SELECTED,
  });
}
