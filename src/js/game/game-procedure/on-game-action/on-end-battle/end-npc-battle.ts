import { advanceToNextStage } from "../../../arcade-mode/advance-to-next-stage";
import { getNPCBattleResult } from "../../../arcade-mode/npc-battle-result";
import { EndBattle } from "../../../game-actions/end-battle";
import { GameProps } from "../../../game-props";
import { InProgress } from "../../../in-progress";
import { NPCBattleX, PlayingNPCBattle } from "../../../in-progress/npc-battle";
import { NPCBattle } from "../../../in-progress/npc-battle";
import {
  PostNPCBattleComplete,
  PostNPCBattleLoseButtons,
  PostNPCBattleWinButtons,
} from "../../../post-battle-buttons";
import { showPlayerPickerDialogWhenRetry } from "./show-player-picker-dialog-when-retry";

/**
 * 完全クリア時の処理
 * @param props プロパティ
 * @returns 更新後のステート
 */
const onNPCBattleComplete = async (
  props: Readonly<GameProps & { inProgress: NPCBattle }>,
): Promise<InProgress> => {
  const { postBattle, inProgress } = props;
  await postBattle.show({ ...props, buttons: PostNPCBattleComplete });
  return inProgress;
};

/**
 * ステージクリア時の処理
 * @param props プロパティ
 * @returns 更新後のステート
 */
const onStageClear = async (
  props: Readonly<GameProps & { inProgress: NPCBattleX<PlayingNPCBattle> }>,
): Promise<InProgress> => {
  const { inProgress, postBattle } = props;
  const updatedNpcBattle = advanceToNextStage(inProgress.npcBattle.state);
  await postBattle.show({ ...props, buttons: PostNPCBattleWinButtons });
  return {
    ...inProgress,
    npcBattle: { ...inProgress.npcBattle, state: updatedNpcBattle },
  };
};

/**
 * ステージ失敗時の処理
 * @param props プロパティ
 * @returns 更新後のステート
 */
const onStageMiss = async (
  props: Readonly<GameProps & { inProgress: NPCBattle }>,
  action: Readonly<EndBattle>,
): Promise<InProgress> => {
  const { postBattle, inProgress } = props;
  await postBattle.show({ ...props, buttons: PostNPCBattleLoseButtons });
  await showPlayerPickerDialogWhenRetry(props, action);
  return inProgress;
};

/**
 * NPCバトルを終了する
 * @param props ゲームプロパティ
 * @param action アクション
 * @returns inProgress更新結果
 */
export async function endNPCBattle(
  props: Readonly<GameProps & { inProgress: NPCBattle }>,
  action: Readonly<EndBattle>,
): Promise<InProgress> {
  const { inProgress } = props;
  const { gameEnd } = action;
  if (inProgress.npcBattle.type !== "PlayingNPCBattle") {
    return inProgress;
  }

  const { npcBattle } = inProgress;
  const npcBattleResult = getNPCBattleResult(npcBattle.state, gameEnd.result);
  switch (npcBattleResult) {
    case "NPCBattleComplete":
      return onNPCBattleComplete(props);
    case "StageClear":
      return onStageClear({
        ...props,
        inProgress: { ...inProgress, npcBattle },
      });
    case "StageMiss":
    default:
      return onStageMiss(props, action);
  }
}
