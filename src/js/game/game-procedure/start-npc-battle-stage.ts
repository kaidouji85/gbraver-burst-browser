import { Command, Player } from "gbraver-burst-core";

import { waitAnimationFrame } from "../../event/wait/wait-animation-frame";
import { waitTime } from "../../event/wait/wait-time";
import { waitUntilWindowPushWithStream } from "../../event/wait/wait-until-window-push-with-stream";
import {
  preloadBattleSceneImages,
  preloadImages,
} from "../../resource/preload-images";
import { updateBattleSceneResources } from "../../resource/update-battle-scene-resources";
import { fadeOut, stop } from "../../sounds/bgm/bgm-operators";
import { NPCBattleStage } from "../arcade-mode/stages/npc-battle-stage";
import { loadBrowserConfig } from "../config/repository/local-storage";
import { createSeriousMatchEvent } from "../custom-battle-events/serious-match-event";
import { GameProps } from "../game-props";
import { NPCBattleRoom } from "../npc/npc-battle-room";
import { MAX_LOADING_TIME } from "../scenes/dom-scenes/dom-scene-binder/max-loading-time";
import { StageTitle } from "../scenes/dom-scenes/stage-title";
import { BattleScene } from "../scenes/td-scenes/battle";
import { bindBattleScene } from "./bind-scene/bind-battle-scene";
import { switchStageTitle } from "./switch-scene/switch-stage-title";

/**
 * NPCバトルのステージを開始するヘルパー関数
 * 本関数ではフェードアウト、フェードインを行う
 * @param props ゲームプロパティ
 * @param player プレイヤー
 * @param stage NPCバトルステージ
 * @param level ステージレベル
 */
export async function startNPCBattleStage(
  props: GameProps,
  player: Player,
  stage: NPCBattleStage,
  level: number,
) {
  const npcBattle = new NPCBattleRoom(player, stage.npc);
  await Promise.all([
    props.fader.fadeOut(),
    (async () => {
      await props.bgm.do(fadeOut);
      await props.bgm.do(stop);
    })(),
  ]);
  props.domDialogBinder.hidden();
  const scene = new StageTitle({
    resources: props.resources,
    level,
    caption: stage.caption,
    armdozerId: npcBattle.enemy.armdozer.id,
  });
  switchStageTitle(props, scene);
  await Promise.race([scene.waitUntilLoaded(), waitTime(MAX_LOADING_TIME)]);
  await props.fader.fadeIn();
  const startNPCStageTitleTime = Date.now();
  const battleProgress = {
    progress: (v: Command) => Promise.resolve(npcBattle.progress(v)),
  };
  const config = loadBrowserConfig();
  props.renderer.setPixelRatio(config.webGLPixelRatio);
  const players: [Player, Player] = [npcBattle.player, npcBattle.enemy];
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
    playingBGM: stage.bgm,
    initialAnimationTimeScale: config.battleAnimationTimeScale,
    battleProgress,
    player: npcBattle.player,
    enemy: npcBattle.enemy,
    initialState: npcBattle.stateHistory(),
    controllerType: config.battleControllerType,
    playerPilotVisibility: config.playerPilotVisibility,
    customBattleEvent,
    canRetry: true,
  });
  bindBattleScene(props, battleScene);
  await waitAnimationFrame();
  const latency = Date.now() - startNPCStageTitleTime;
  await Promise.race([
    waitTime(3000 - latency),
    waitUntilWindowPushWithStream(props.pushWindow),
  ]);
  await props.fader.fadeOut();
  props.domSceneBinder.dispose();
  await props.fader.fadeIn();
  await battleScene.start();
}
