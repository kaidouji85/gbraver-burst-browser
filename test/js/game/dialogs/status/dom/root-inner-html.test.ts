import { load } from "cheerio";
import {
  ArmdozerEffect,
  EMPTY_PLAYER_STATE,
  PlayerState,
} from "gbraver-burst-core";

import { rootInnerHTML } from "../../../../../../src/js/game/dialogs/status/dom/root-inner-html";
import { Resources } from "../../../../../../src/js/resource";

const resources: Resources = {
  rootPath: { get: () => "" },
  paths: [],
  gltfs: [],
  textures: [],
  cubeTextures: [],
  canvasImages: [],
  sounds: [],
};

test.each([
  { isEnemy: false, isPilotHidden: false, enabled: true },
  { isEnemy: true, isPilotHidden: false, enabled: false },
  { isEnemy: true, isPilotHidden: true, enabled: true },
])(
  "ステータスの敵味方、パイロット表示、使用可能状態を反映する: %o",
  ({ isEnemy, isPilotHidden, enabled }) => {
    const state: PlayerState = {
      ...EMPTY_PLAYER_STATE,
      armdozer: {
        ...EMPTY_PLAYER_STATE.armdozer,
        name: '<script>alert("x")</script>',
        enableBurst: enabled,
      },
      pilot: {
        ...EMPTY_PLAYER_STATE.pilot,
        name: "パイロット",
        enableSkill: enabled,
      },
    };
    const html = rootInnerHTML({ state, resources, isEnemy, isPilotHidden });
    const $ = load(html, null, false);

    expect($(".status__armdozer-name").text()).toBe(state.armdozer.name);
    expect($("script")).toHaveLength(0);
    expect(
      $(
        isEnemy
          ? ".status__armdozer-icon-img--enemy"
          : ".status__armdozer-icon-img",
      ),
    ).toHaveLength(1);
    expect($(".status__unknown-pilot")).toHaveLength(isPilotHidden ? 1 : 0);
    expect($(".status__pilot-name").text().trim()).toBe(
      isPilotHidden ? "???" : "パイロット",
    );
    expect(
      $(isEnemy ? ".status__pilot-icon-img--enemy" : ".status__pilot-icon-img"),
    ).toHaveLength(isPilotHidden ? 0 : 1);
    expect($(".status__burst-available-caption")).toHaveLength(enabled ? 1 : 0);
    expect($(".status__burst-disabled-caption")).toHaveLength(enabled ? 0 : 1);
    expect($(".status__pilot-skill-available-caption")).toHaveLength(
      enabled ? 1 : 0,
    );
    expect($(".status__pilot-skill-disabled-caption")).toHaveLength(
      enabled ? 0 : 1,
    );
    expect($(".status__no-effects").text()).toBe("なし");
  },
);

test.each([1, 2])("%i件の効果を区切り付きで表示する", (count) => {
  const effects: ArmdozerEffect[] = [
    {
      type: "CorrectPower",
      power: 1000,
      period: { type: "TurnLimit", remainingTurn: 2 },
    },
    {
      type: "BatteryCorrection",
      batteryCorrection: 2,
      period: { type: "SpecialPeriod" },
    },
  ];
  const state: PlayerState = {
    ...EMPTY_PLAYER_STATE,
    armdozer: {
      ...EMPTY_PLAYER_STATE.armdozer,
      effects: effects.slice(0, count),
    },
  };
  const $ = load(rootInnerHTML({ state, resources }), null, false);
  const effectsElement = $(".status__effects");

  expect(effectsElement.find(".status__effect")).toHaveLength(count);
  expect(effectsElement.find(".status__no-effects")).toHaveLength(0);
  expect(effectsElement.text().match(/、/g) ?? []).toHaveLength(count - 1);
  expect(effectsElement.text()).toContain("攻撃+1000");
  expect(effectsElement.text().includes("バッテリー+2")).toBe(count === 2);
});
