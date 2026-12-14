import type {
  BurstSelectedEventProps,
  CommandCanceled,
} from "../../../scenes/td-scenes/battle/custom-battle-event";
import { focusOutBurstButton, isBurstButtonFocused } from "../../focus";
import { ZeroDefenseTutorialProps } from "../props";
import type { ZeroDefenseTutorialState } from "../state";
import { shouldNotBurst } from "../stories/should-not-burst";

/** イベント終了情報 */
type Ret = {
  /** イベントステート更新結果 */
  eventState: ZeroDefenseTutorialState;
  /** コマンドキャンセル情報 */
  cancel: CommandCanceled;
};

/**
 * バーストコマンド選択イベント
 * @param props イベントプロパティ
 * @returns コマンドキャンセル情報
 */
export async function onBurstCommandSelected(
  props: Readonly<BurstSelectedEventProps & ZeroDefenseTutorialProps>,
): Promise<Ret> {
  if (isBurstButtonFocused(props)) {
    focusOutBurstButton(props);
    return {
      eventState: props.eventState,
      cancel: {
        isCommandCanceled: false,
      },
    };
  }

  const isPlayerFullBattery =
    props.player.armdozer.battery === props.player.armdozer.maxBattery;
  if (isPlayerFullBattery) {
    await shouldNotBurst(props);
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
