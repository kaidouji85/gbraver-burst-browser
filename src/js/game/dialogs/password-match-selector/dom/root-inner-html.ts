import Mustache from "mustache";

import { ResourcesContainer } from "../../../../resource";
import { PathIds } from "../../../../resource/path/ids";
import { ROOT_CLASS } from "./class-name";
import templateSource from "./root-inner-html.mustache";

/** ルート要素のinnerHTML生成オプション */
export type RootInnerHTMLOptions = ResourcesContainer;

/**
 * ルート要素のinnerHTML
 * @param options 生成オプション
 * @returns 生成したinnerHTML
 */
export const rootInnerHTML = (options: RootInnerHTMLOptions) => {
  const { resources } = options;
  const closerPath =
    resources.paths.find((p) => p.id === PathIds.CLOSER)?.path ?? "";
  return Mustache.render(templateSource, {
    ROOT_CLASS,
    closerPath,
  });
};
