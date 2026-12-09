import { waitTime } from "../../../event/wait/wait-time";
import { loadBrowserConfig } from "../../config/repository/local-storage";
import { PasswordMatchHostStart } from "../../game-actions/password-match-host-start";
import { GameProps } from "../../game-props";
import { MAX_LOADING_TIME } from "../../scenes/dom-scenes/dom-scene-binder/max-loading-time";
import { bindPlayerSelectAccordingToConfig } from "../bind-player-select-according-to-config";
import { waitUntilSharedResourcesLoaded } from "../wait-until-shared-resources-loaded";

/**
 * あいことば対戦（ホスト）スタート
 * @param options オプション
 * @param options.props プロパティ
 * @param options.action アクション
 */
export const onPasswordMatchHostStart = async (options: {
  props: GameProps;
  action: PasswordMatchHostStart;
}) => {
  const { props } = options;
  props.domDialogBinder.hidden();
  await waitUntilSharedResourcesLoaded(props);

  props.inProgress = {
    type: "PasswordMatchHost",
    passwordMatchHost: {
      type: "PlayerSelect",
    },
  };
  await props.fader.fadeOut();
  const config = loadBrowserConfig();
  await Promise.race([
    bindPlayerSelectAccordingToConfig(
      props,
      config.playerSelectorType,
      "🔑あいことばを作る",
    ),
    waitTime(MAX_LOADING_TIME),
  ]);
  await props.fader.fadeIn();
};
