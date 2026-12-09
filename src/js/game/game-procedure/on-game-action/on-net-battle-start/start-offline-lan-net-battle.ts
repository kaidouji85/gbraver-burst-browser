import { waitTime } from "../../../../event/wait/wait-time";
import { loadBrowserConfig } from "../../../config/repository/local-storage";
import { GameProps } from "../../../game-props";
import { MAX_LOADING_TIME } from "../../../scenes/dom-scenes/dom-scene-binder/max-loading-time";
import { bindPlayerSelectAccordingToConfig } from "../../bind-player-select-according-to-config";
import { waitUntilSharedResourcesLoaded } from "../../wait-until-shared-resources-loaded";

/**
 * ネット対戦開始（オフラインLAN）
 * @param props ゲームプロパティ
 */
export async function startOfflineLANNetBattle(
  props: GameProps,
): Promise<void> {
  props.domDialogBinder.hidden();
  await waitUntilSharedResourcesLoaded(props);

  props.inProgress = {
    type: "OfflineLANCasualMatch",
    offlineLANCasualMatch: { type: "PlayerSelect" },
  };
  await props.fader.fadeOut();
  const config = loadBrowserConfig();
  await Promise.race([
    bindPlayerSelectAccordingToConfig(
      props,
      config.playerSelectorType,
      "ネット対戦",
    ),
    waitTime(MAX_LOADING_TIME),
  ]);
  await props.fader.fadeIn();
}
