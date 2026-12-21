import Handlebars from "handlebars";

import { ResourcesContainer } from "../../../../resource";
import { PathIds } from "../../../../resource/path/ids";
import { ROOT_CLASS } from "./class-name";
import templateSource from "./root-inner-html.hbs";

/** handlebarsテンプレート */
const template = Handlebars.compile(templateSource);

/** ルートHTML要素の生成オプション */
export type RootHTMLOptions = ResourcesContainer & {
  /** ルームIDの初期値 */
  initialRoomID?: string;
};

/**
 * ルートHTML要素のinnerHTMLを生成する
 * @param options 生成オプション
 * @returns 生成結果
 */
export function rootInnerHtml(options: RootHTMLOptions): string {
  const { resources } = options;
  const initialRoomID = options.initialRoomID ?? "";
  const closerPath =
    resources.paths.find((v) => v.id === PathIds.CLOSER)?.path ?? "";
  const cameraIconPath =
    resources.paths.find((v) => v.id === PathIds.CAMERA_ICON)?.path ?? "";
  return template({
    ROOT_CLASS,
    closerPath,
    cameraIconPath,
    initialRoomID,
  });
}
