import {
  BatteryCommandSelectedEventProps,
  CommandCanceled,
} from "../../../../scenes/td-scenes/battle/custom-battle-event";
import { PilotSkillTutorial02Props } from "../../props";
import { PilotSkillTutorial02State } from "../../state";
import { executeLessThanAttack2IfNeeded } from "./execute-less-than-attack2-if-needed";
import { executeNoZeroDefenseIfNeeded } from "./execute-no-zero-defense-if-needed";

/** イベント終了情報 */
type Ret = {
  /** イベントステート更新結果 */
  eventState: PilotSkillTutorial02State;
  /** コマンドキャンセル情報 */
  cancel: CommandCanceled;
};

/**
 * バッテリーコマンド選択イベント
 * @param props イベントプロパティ
 * @returns イベント終了情報
 */
export async function onBatteryCommandSelected(
  props: Readonly<BatteryCommandSelectedEventProps & PilotSkillTutorial02Props>,
): Promise<Ret> {
  const isNoZeroDefenseExecuted = await executeNoZeroDefenseIfNeeded(props);
  if (isNoZeroDefenseExecuted) {
    return {
      eventState: props.eventState,
      cancel: {
        isCommandCanceled: true,
      },
    };
  }

  const isLessThanAttack2Executed = await executeLessThanAttack2IfNeeded(props);
  if (isLessThanAttack2Executed) {
    return {
      eventState: props.eventState,
      cancel: {
        isCommandCanceled: true,
      },
    };
  }

  return {
    eventState: props.eventState,
    cancel: {
      isCommandCanceled: false,
    },
  };
}
