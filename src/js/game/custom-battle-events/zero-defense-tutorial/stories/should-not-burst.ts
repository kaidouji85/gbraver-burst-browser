import { wbr } from "../../../../dom/wbr";
import { CustomBattleEventProps } from "../../../scenes/td-scenes/battle/custom-battle-event";
import { activeRightMessageWindowWithFace } from "../../active-message-window";
import {
  invisibleAllMessageWindows,
  refreshConversation,
} from "../../invisible-all-message-windows";
import { scrollRightMessages } from "../../scroll-messages";

/**
 * バーストするべきではない
 * @param props イベントプロパティ
 * @returns ストーリーが完了したら発火するPromise
 */
export async function shouldNotBurst(
  props: Readonly<CustomBattleEventProps>,
): Promise<void> {
  activeRightMessageWindowWithFace(props, "Tsubasa");
  await scrollRightMessages(props, [
    [
      "ツバサ",
      `「待てシンヤ いまは${wbr}バースト${wbr}するべき${wbr}時ではない」`,
    ],
  ]);

  await refreshConversation(props, 100);
  activeRightMessageWindowWithFace(props, "Shinya");
  await scrollRightMessages(props, [["シンヤ", "「どうしてッスか？」"]]);

  await refreshConversation(props, 100);
  activeRightMessageWindowWithFace(props, "Tsubasa");
  await scrollRightMessages(props, [
    ["ツバサ", `「バーストすれば${wbr}バッテリーが${wbr}回復できる`],
    [`だから 満タンの${wbr}時に${wbr}使っても${wbr}意味が${wbr}ないんだ」`],
  ]);

  await refreshConversation(props, 100);
  activeRightMessageWindowWithFace(props, "Shinya");
  await scrollRightMessages(props, [["シンヤ", `「了解ッス」`]]);
  invisibleAllMessageWindows(props);
}
