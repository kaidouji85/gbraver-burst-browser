import { load } from "cheerio";

import { GBraverBurstBrowserConfig } from "../../../../../../../src/js/game/config/browser-config";
import { rootInnerHTML } from "../../../../../../../src/js/game/scenes/dom-scenes/config/dom/root-inner-html";

test("設定画面の子テンプレートがHTMLとして埋め込まれる", () => {
  const config: GBraverBurstBrowserConfig = {
    playerSelectorType: "open",
    webGLPixelRatio: 2,
    imageResolution: "auto",
    battleAnimationTimeScale: 1,
    battleControllerType: "MiniController",
    playerPilotVisibility: "visible",
    battleWindowFontSize: "normal",
    bgmVolume: 1,
    seVolume: 1,
    performanceStatsVisibility: "hidden",
  };
  const $ = load(rootInnerHTML(config), null, false);

  expect($('[data-id="playerSelectorTypeSelector"] input')).toHaveLength(2);
  expect(
    $('[data-id="playerSelectorTypeSelector"] input[value="open"]').attr(
      "checked",
    ),
  ).toBeDefined();
  expect($(".config__open-player-selector-detail")).toHaveLength(1);
  expect(
    $('[data-id="battleControllerTypeSelector"] kbd').length,
  ).toBeGreaterThan(0);
  expect(
    $(
      '[data-id="battleControllerTypeSelector"] input[value="MiniController"]',
    ).attr("checked"),
  ).toBeDefined();
});
