import { waitTime } from "../../../event/wait/wait-time";
import { PathIds } from "../../../resource/path/ids";
import { preloadImages } from "../../../resource/preload-images";
import { loadBrowserConfig } from "../../config/repository/local-storage";
import { PrivateMatchGuestStart } from "../../game-actions/private-match-guest-start";
import { GameProps } from "../../game-props";
import { MAX_LOADING_TIME } from "../../scenes/dom-scenes/dom-scene-binder/max-loading-time";
import { bindPlayerSelectAccordingToConfig } from "../bind-player-select-according-to-config";
import { waitUntilSharedResourcesLoaded } from "../wait-until-shared-resources-loaded";

/** オプション */
type Options = {
  /** ゲームプロパティ */
  props: GameProps;
  /** アクション */
  action: PrivateMatchGuestStart;
};

/**
 * プライベートマッチ（ゲスト）スタート
 * 本関数にはpropsを変更する副作用がある
 * @param options オプション
 * @returns 処理が完了したら発火するPromise
 */
export async function onPrivateMatchGuestStart(
  options: Options,
): Promise<void> {
  const { props } = options;
  props.domDialogBinder.hidden();
  await waitUntilSharedResourcesLoaded(props);

  props.inProgress = {
    type: "PrivateMatchGuest",
    privateMatchGuest: {
      type: "PlayerSelect",
    },
  };
  await props.fader.fadeOut();
  const config = loadBrowserConfig();
  await Promise.race([
    Promise.all([
      bindPlayerSelectAccordingToConfig(
        props,
        config.playerSelectorType,
        "🙋ルーム参加",
      ),
      preloadImages(props.resources, [PathIds.CAMERA_ICON]),
    ]),
    waitTime(MAX_LOADING_TIME),
  ]);
  await props.fader.fadeIn();
}
