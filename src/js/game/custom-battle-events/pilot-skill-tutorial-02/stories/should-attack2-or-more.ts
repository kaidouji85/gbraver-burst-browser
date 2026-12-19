import { CustomBattleEventProps } from "../../../scenes/td-scenes/battle/custom-battle-event";
import { activeLeftMessageWindowWithFace } from "../../active-message-window";
import { invisibleAllMessageWindows } from "../../invisible-all-message-windows";
import { scrollLeftMessages } from "../../scroll-messages";

/**
 * 2以上で攻撃する
 * @param props イベントプロパティ
 * @returns ストーリーが完了したら発火するPromise
 */
export async function shouldAttack2OrMore(
  props: Readonly<CustomBattleEventProps>,
): Promise<void> {
  activeLeftMessageWindowWithFace(props, "Tsubasa");
  await scrollLeftMessages(props, [["ツバサ", "「よし 次は2以上で攻撃だ」"]]);
  invisibleAllMessageWindows(props);
}
