import { ArmdozerId, Armdozers, PilotId, Pilots } from "gbraver-burst-core";

import { NPCBattleState } from "./npc-battle-state";

/**
 * NPCバトルのリトラリ
 * @param options オプション
 * @param options.state NPCバトルの状態
 * @param options.armdozerId 選択するアームドーザID
 * @param options.pilotId 選択するパイロットID
 * @returns 更新後のNPCバトルの状態
 */
export const retryNPCBattleStage = (options: {
  state: NPCBattleState;
  armdozerId?: ArmdozerId;
  pilotId?: PilotId;
}) => {
  const { state, armdozerId, pilotId } = options;
  const armdozer = Armdozers.find((v) => v.id === armdozerId) ?? state.player.armdozer;
  const pilot = Pilots.find((v) => v.id === pilotId) ?? state.player.pilot;
  return { ...state, player: { ...state.player, armdozer, pilot } };
};
