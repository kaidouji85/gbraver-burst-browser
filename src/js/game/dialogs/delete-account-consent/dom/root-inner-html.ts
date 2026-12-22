import Mustache from "mustache";

import { Resources } from "../../../../resource";
import { PathIds } from "../../../../resource/path/ids";
import { ROOT_CLASS } from "./class-name";
import templateSource from "./root-inner-html.mustache";

/**
 * ルート要素のinnerHTMLを生成する
 * @param resources リソース管理オブジェクト
 * @returns 生成結果
 */
export function rootInnerHTML(resources: Resources): string {
  const closerPath =
    resources.paths.find((v) => v.id === PathIds.CLOSER)?.path ?? "";
  return Mustache.render(templateSource, {
    ROOT_CLASS,
    closerPath,
  });
}
