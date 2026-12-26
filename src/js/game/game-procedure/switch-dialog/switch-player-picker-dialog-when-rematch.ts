import { map } from "rxjs";

import { PlayerPickerDialog } from "../../dialogs/player-picker";
import { GameProps } from "../../game-props";

/**
 * 通信対戦系「再戦」のためにプレイヤーピッカーダイアログに切り替える
 * @param props プロパティ
 * @param dialog ダイアログ
 */
export const switchPlayerPickerDialogWhenRematch = (props: GameProps, dialog: PlayerPickerDialog) =>
  props.domDialogBinder.bind(
    dialog,
    props.gameAction.connect([
      dialog.notifyConfirm().pipe(
        map(({ armdozerId, pilotId }) => ({
          type: "PostBattleAction",
          postAction: { type: "Rematch", armdozerId, pilotId },
        })),
      ),
      dialog.notifyClose().pipe(
        map(() => ({
          type: "PostBattleAction",
          postAction: { type: "GotoTitle" },
        })),
      ),
    ]),
  );
