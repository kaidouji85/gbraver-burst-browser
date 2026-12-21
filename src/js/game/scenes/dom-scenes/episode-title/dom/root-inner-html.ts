import { ArmdozerId } from "gbraver-burst-core";
import Handlebars from "handlebars";

import { ResourcesContainer } from "../../../../../resource";
import { EpisodeNumber } from "../../../../story-mode/episode";
import { createArmdozerPictureConfig } from "./armdozer-picture-config";
import { ROOT_CLASS } from "./class-name";
import rootInnerHTMLTemplateSource from "./root-inner-html.hbs";

/** handlebarsテンプレート */
const rootInnerHTMLTemplate = Handlebars.compile(rootInnerHTMLTemplateSource);

/** ルート要素innerHTMLのパラメータ */
export type RootInnerHTMLParams = ResourcesContainer & {
  /** エピソード番号 */
  number: EpisodeNumber;
  /** タイトル */
  title: string;
  /** タイトルに表示するアームドーザのID */
  armdozerId: ArmdozerId;
};

/**
 * ルート要素のinnerHTML
 *
 * @param params パラメータ
 * @returns innerHTML
 */
export function rootInnerHtml(params: RootInnerHTMLParams): string {
  const { resources, armdozerId } = params;
  const pictureConfig = createArmdozerPictureConfig(resources, armdozerId);
  const { bustShot, stand } = pictureConfig;
  return rootInnerHTMLTemplate({
    params,
    ROOT_CLASS,
    bustShot,
    stand,
  });
}
