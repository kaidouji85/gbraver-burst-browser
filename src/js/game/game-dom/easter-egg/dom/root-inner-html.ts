import Handlebars from "handlebars";

import { ROOT_CLASS } from "./class-name";
import templateSource from "./root-inner-html.hbs";

/** handlebarsテンプレート */
const template = Handlebars.compile(templateSource);

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @returns 生成結果
 */
export const rootInnerHTML = (): string => {
  return template({
    ROOT_CLASS,
  });
};
