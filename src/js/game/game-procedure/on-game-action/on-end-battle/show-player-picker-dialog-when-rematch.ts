import { PlayerPickerDialog } from "../../../dialogs/player-picker";
import { EndBattle } from "../../../game-actions/end-battle";
import { GameProps } from "../../../game-props";
import { getPlayableArmdozers } from "../../../playable-amdozers";
import { getPlayablePilots } from "../../../playable-pilots";
import { switchPlayerPickerDialogWhenRematch } from "../../switch-dialog/switch-player-picker-dialog-when-rematch";

/**
 * プレイヤーピッカーダイアログを生成するヘルパー関数
 * @param props ゲームプロパティ
 * @param action 戦闘終了アクション
 * @returns プレイヤーピッカーダイアログ
 */
const createPlayerPickerDialog = (props: Readonly<GameProps>, action: Readonly<EndBattle>) =>
  new PlayerPickerDialog({
    ...props,
    initialArmdozerId: action.player.armdozerId,
    initialPilotId: action.player.pilotId,
    armdozerIds: getPlayableArmdozers(props),
    pilotIds: getPlayablePilots(props),
    confirmLabel: "🌟再戦(β)",
    closeLabel: "タイトルへ",
  });

/**
 * 通信対戦系「再戦」のためにプレイヤーピッカーダイアログを表示する
 * @param props ゲームプロパティ
 * @param action 戦闘終了アクション
 * @returns ダイアログ表示が完了したら発火するPromise
 */
export const showPlayerPickerDialogWhenRematch = async (
  props: Readonly<GameProps>,
  action: Readonly<EndBattle>,
) => {
  const dialog = createPlayerPickerDialog(props, action);
  switchPlayerPickerDialogWhenRematch(props, dialog);
  await dialog.show();
};
