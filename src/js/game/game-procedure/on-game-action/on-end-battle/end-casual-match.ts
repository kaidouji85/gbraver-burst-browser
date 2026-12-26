import { EndBattle } from "../../../game-actions/end-battle";
import { GameProps } from "../../../game-props";
import { InProgress } from "../../../in-progress";
import { CasualMatch } from "../../../in-progress/casual-match";
import { showPlayerPickerDialogForRematch } from "./show-player-picker-dialog-for-rematch";

/**
 * カジュアルマッチを終了する
 * @param props ゲームプロパティ
 * @param action 戦闘終了アクション
 * @returns inProgress更新結果
 */
export async function endCasualMatch(
  props: Readonly<GameProps & { inProgress: CasualMatch }>,
  action: Readonly<EndBattle>,
): Promise<InProgress> {
  const { inProgress } = props;
  if (inProgress.casualMatch.type !== "Battle") {
    return inProgress;
  }

  const { battle } = inProgress.casualMatch;
  const rematchRoom = battle.getRematchRoom();
  if (!rematchRoom) {
    return inProgress;
  }

  props.suddenlyBattleEnd.unbind();
  props.rematchCancelled.bind(rematchRoom);
  await showPlayerPickerDialogForRematch(props, action);
  return { ...inProgress, casualMatch: { type: "Rematch", rematchRoom } };
}
