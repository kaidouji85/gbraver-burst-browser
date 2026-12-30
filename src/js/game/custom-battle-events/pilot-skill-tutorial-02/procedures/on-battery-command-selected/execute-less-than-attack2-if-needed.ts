import { BatteryCommandSelectedEventProps } from "../../../../scenes/td-scenes/battle/custom-battle-event";
import { batterySelectorPushBatteryAdjustButtonsSilently } from "../../../battery-selector-animations";
import { PilotSkillTutorial02Props } from "../../props";
import { lessThanAttack2 } from "../../stories/less-than-attack2";

/**
 * 条件を満たした場合「2未満攻撃だと警告」を再生する
 * @param props イベントプロパティ
 * @returns 再生した否か、trueで再生した
 */
export async function executeLessThanAttack2IfNeeded(
  props: Readonly<BatteryCommandSelectedEventProps & PilotSkillTutorial02Props>,
): Promise<boolean> {
  const { lastState } = props;
  const player = lastState.players.find((p) => p.playerId === props.playerId);
  if (player === undefined) {
    return false;
  }

  const isPlayerTurn = lastState.activePlayerId === props.playerId;
  if (
    isPlayerTurn &&
    2 <= player.armdozer.battery &&
    props.eventState.isShouldAttack2OrMoreComplete &&
    props.battery.battery < 2
  ) {
    batterySelectorPushBatteryAdjustButtonsSilently(props, 2);
    await lessThanAttack2(props);
    return true;
  }

  return false;
}
