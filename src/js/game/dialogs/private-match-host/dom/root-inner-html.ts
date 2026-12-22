import Mustache from "mustache";

import { Resources } from "../../../../resource";
import { PathIds } from "../../../../resource/path/ids";
import { ROOT_CLASS } from "./class-name";
import template from "./root-inner-html.mustache?raw";

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @param resources リソース管理オブジェクト
 * @param roomID 表示するルームID
 * @returns 生成結果
 */
export function rootInnerHTML(resources: Resources, roomID: string): string {
  const closerPath =
    resources.paths.find((v) => v.id === PathIds.CLOSER)?.path ?? "";
  return Mustache.render(template, {
    ROOT_CLASS,
    closerPath,
    roomID,
  });
}
