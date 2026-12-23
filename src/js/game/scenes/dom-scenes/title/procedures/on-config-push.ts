import type { TitleProps } from "../props";

import { pop } from "../../../../../dom/pop";
import { PushDOM } from "../../../../../dom/push-dom";

/**
 * 設定が押された時の処理
 *
 * @param props 画面プロパティ
 * @param action アクション
 */
export function onConfigPush(props: TitleProps, action: Readonly<PushDOM>): void {
  props.exclusive.execute(async (): Promise<void> => {
    action.event.preventDefault();
    props.se.play(props.changeValue);
    await pop(props.config);
    props.pushConfig.next();
  });
}
