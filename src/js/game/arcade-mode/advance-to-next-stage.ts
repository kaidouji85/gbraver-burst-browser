import { NPCBattleState } from "./npc-battle-state";

/**
 * NPCバトルステートを次のステージに進める
 * @param origin 更新前のステート
 * @param npcBattleResult NPCバトル結果
 * @returns 更新後のステート
 */
export function advanceToNextStage(origin: Readonly<NPCBattleState>): NPCBattleState {
  const nextStageIndex = Math.min(origin.stageIndex + 1, origin.stages.length - 1);
  return { ...origin, stageIndex: nextStageIndex };
}
