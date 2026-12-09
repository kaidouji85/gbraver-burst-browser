import { AnonymousBattleSDK } from "@gbraver-burst-network/anonymous-browser-sdk";
import { BattleSDK } from "@gbraver-burst-network/browser-sdk";
import { OfflineBattleSDK } from "@gbraver-burst-network/offline-browser-sdk";
import { Player } from "gbraver-burst-core";

import { isAbortError } from "../../event/abort-controller/abort-error";
import { waitAnimationFrame } from "../../event/wait/wait-animation-frame";
import { waitTime } from "../../event/wait/wait-time";
import {
  preloadBattleSceneImages,
  preloadImages,
} from "../../resource/preload-images";
import { SOUND_IDS } from "../../resource/sound/ids";
import { updateBattleSceneResources } from "../../resource/update-battle-scene-resources";
import { fadeOut, stop } from "../../sounds/bgm/bgm-operators";
import { loadBrowserConfig } from "../config/repository/local-storage";
import { createSeriousMatchEvent } from "../custom-battle-events/serious-match-event";
import { NetworkErrorDialog } from "../dialogs/network-error";
import { ENEMY_THINKING } from "../dialogs/waiting/captions";
import { WaitingDialog } from "../dialogs/waiting/waiting-dialog";
import { GameProps } from "../game-props";
import { MAX_LOADING_TIME } from "../scenes/dom-scenes/dom-scene-binder/max-loading-time";
import { MatchCard } from "../scenes/dom-scenes/match-card";
import { BattleScene } from "../scenes/td-scenes/battle";
import { BattleProgress } from "../scenes/td-scenes/battle/battle-progress";
import { bindBattleScene } from "./bind-scene/bind-battle-scene";
import { switchNetworkErrorDialog } from "./switch-dialog/switch-network-error-dialog";
import { switchWaitingDialog } from "./switch-dialog/switch-waiting-dialog";
import { switchMatchCard } from "./switch-scene/switch-match-card";

/**
 * BattleProgressを生成するヘルパー関数
 * @param props ゲームプロパティ
 * @param battle バトルSDK
 * @returns 生成結果
 */
function createBattleProgress(
  props: Readonly<GameProps>,
  battle: BattleSDK | OfflineBattleSDK,
): BattleProgress {
  return {
    progress: async (v) => {
      try {
        const dialog = new WaitingDialog(ENEMY_THINKING);
        switchWaitingDialog(props, dialog);
        const update = await battle.progress(v);
        props.domDialogBinder.hidden();
        return update;
      } catch (e) {
        if (isAbortError(e)) {
          throw e;
        }

        const dialog = new NetworkErrorDialog({
          ...props,
          postNetworkError: { type: "GotoTitle" },
        });
        switchNetworkErrorDialog(props, dialog);
        throw e;
      }
    },
  };
}

/**
 * 通信対戦を開始する
 * ネット対戦、あいことば対戦、オフラインLAN対戦が対象となる
 * @param props ゲームプロパティ
 * @param battle バトルSDK
 * @param caption 対戦カードのキャプション
 */
export async function startNetworkBattle(
  props: GameProps,
  battle: BattleSDK | AnonymousBattleSDK | OfflineBattleSDK,
  caption: string,
): Promise<void> {
  props.suddenlyBattleEnd.bind(battle);
  await Promise.all([
    props.fader.fadeOut(),
    (async () => {
      await props.bgm.do(fadeOut);
      await props.bgm.do(stop);
    })(),
  ]);
  props.domDialogBinder.hidden();
  const scene = new MatchCard({
    resources: props.resources,
    player: battle.player.armdozer.id,
    enemy: battle.enemy.armdozer.id,
    caption,
  });
  switchMatchCard(props, scene);
  await Promise.race([scene.waitUntilLoaded(), waitTime(MAX_LOADING_TIME)]);
  await props.fader.fadeIn();
  const battleProgress = createBattleProgress(props, battle);
  const config = loadBrowserConfig();
  props.renderer.setPixelRatio(config.webGLPixelRatio);
  const players: [Player, Player] = [battle.player, battle.enemy];
  props.resources = await updateBattleSceneResources({
    resources: props.resources,
    players,
  });
  const customBattleEvent = createSeriousMatchEvent();
  await Promise.all([
    preloadBattleSceneImages(props.resources, players),
    preloadImages(props.resources, customBattleEvent.preloadImagePathIds),
  ]);
  const battleScene = new BattleScene({
    ...props,
    playingBGM: SOUND_IDS.BATTLE_BGM_01,
    initialAnimationTimeScale: config.battleAnimationTimeScale,
    battleProgress,
    player: battle.player,
    enemy: battle.enemy,
    initialState: battle.initialState,
    controllerType: config.battleControllerType,
    playerPilotVisibility: config.playerPilotVisibility,
    emergencyStop: battle.suddenlyBattleEndNotifier(),
    customBattleEvent,
    canRetry: false,
  });
  bindBattleScene(props, battleScene);
  await waitAnimationFrame();
  await props.fader.fadeOut();
  props.domSceneBinder.dispose();
  await props.fader.fadeIn();
  await battleScene.start();
}
