import { waitTime } from "../../../event/wait/wait-time";
import { loadBrowserConfig } from "../../config/repository/local-storage";
import { PrivateMatchHostStart } from "../../game-actions/private-match-host-start";
import { GameProps } from "../../game-props";
import { MAX_LOADING_TIME } from "../../scenes/dom-scenes/dom-scene-binder/max-loading-time";
import { bindPlayerSelectAccordingToConfig } from "../bind-player-select-according-to-config";
import { waitUntilSharedResourcesLoaded } from "../wait-until-shared-resources-loaded";

/** オプション */
type Options = {
  /** ゲームプロパティ */
  props: GameProps;
  /** アクション */
  action: PrivateMatchHostStart;
};

/**
 * プライベートマッチ（ホスト）スタート
 * 本関数にはpropsを変更する副作用がある
 * @param options オプション
 * @returns 処理が完了したら発火するPromise
 */
export async function onPrivateMatchHostStart(options: Options): Promise<void> {
  const { props } = options;
  props.domDialogBinder.hidden();
  await waitUntilSharedResourcesLoaded(props);

  props.inProgress = {
    type: "PrivateMatchHost",
    privateMatchHost: { type: "PlayerSelect" },
  };
  await props.fader.fadeOut();
  const config = loadBrowserConfig();
  await Promise.race([
    bindPlayerSelectAccordingToConfig(
      props,
      config.playerSelectorType,
      "👑ルーム作成",
    ),
    waitTime(MAX_LOADING_TIME),
  ]);
  await props.fader.fadeIn();
}
