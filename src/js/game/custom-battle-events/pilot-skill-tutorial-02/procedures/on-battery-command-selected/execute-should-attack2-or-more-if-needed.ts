import { totalCorrectPower } from "gbraver-burst-core";

import { LastStateEventProps } from "../../../../scenes/td-scenes/battle/custom-battle-event";
import { turnCount } from "../../../turn-count";
import { PilotSkillTutorial02Props } from "../../props";
import { shouldAttack2OrMore } from "../../stories/should-attack2-or-more";

/**
 * 条件を満たせば「2以上で攻撃する」を再生する
 * @param props イベントプロパティ
 * @returns ストーリーを再生したか否か、trueで再生した
 */
export async function executeShouldAttack2OrMoreIfNeeded(
  props: Readonly<LastStateEventProps & PilotSkillTutorial02Props>,
): Promise<boolean> {
  const { lastState } = props;
  const player = lastState.players.find((v) => v.playerId === props.playerId);
  if (player === undefined) {
    return false;
  }

  const correctPower = totalCorrectPower(player.armdozer.effects);
  const turn = turnCount(props.stateHistory);
  if (
    0 < correctPower &&
    turn === 2 &&
    !props.eventState.isShouldAttack2OrMoreComplete
  ) {
    await shouldAttack2OrMore(props);
    return true;
  }

  return false;
}
