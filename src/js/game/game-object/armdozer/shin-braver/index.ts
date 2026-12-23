import { Observable } from "rxjs";

import type { ResourcesContainer } from "../../../../resource";
import type { GameObjectAction } from "../../action/game-object-action";

import { SEPlayerContainer } from "../../../../sounds/se/se-player";
import { ShinBraver } from "./shin-braver";
import { EnemyShinBraverView } from "./view/enemy-shin-braver-view";
import { PlayerShinBraverView } from "./view/player-shin-braver-view";

/** シンブレイバー生成関数パラメータ */
type ShinBraverCreatorParams = ResourcesContainer &
  SEPlayerContainer & {
    /** ゲームオブジェクトアクション */
    gameObjectAction: Observable<GameObjectAction>;
  };

/**
 * プレイヤー側シンブレイバー
 * @param params 生成パラメータ
 * @returns シンブレイバー
 */
export function PlayerShinBraver(params: ShinBraverCreatorParams): ShinBraver {
  const { resources } = params;
  const view = new PlayerShinBraverView(resources);
  return new ShinBraver({ ...params, view });
}

/**
 * 敵側シンブレイバー
 * @param params 生成パラメータ
 * @returns シンブレイバー
 */
export function EnemyShinBraver(params: ShinBraverCreatorParams): ShinBraver {
  const { resources } = params;
  const view = new EnemyShinBraverView(resources);
  return new ShinBraver({ ...params, view });
}
