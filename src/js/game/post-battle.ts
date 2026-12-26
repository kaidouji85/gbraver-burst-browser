import { ArmdozerId, PilotId } from "gbraver-burst-core";

/** 戦闘終了後の挙動の一覧 */
export type PostBattle = GotoTitle | NextStage | GotoEpisodeSelect | Retry | Rematch | GotoEnding;

/** タイトルへ */
export type GotoTitle = {
  type: "GotoTitle";
};

/** 次のステージ */
export type NextStage = {
  type: "NextStage";
};

/** エピソード選択画面へ */
export type GotoEpisodeSelect = {
  type: "GotoEpisodeSelect";
};

/**
 * リトライ
 * 主にシングルプレイで使用される
 */
export type Retry = {
  type: "Retry";
  /** 再選択したアームドーザID */
  armdozerId?: ArmdozerId;
  /** 再選択したパイロットID */
  pilotId?: PilotId;
};

/**
 * 再戦
 * 主に通信対戦で利用される
 */
export type Rematch = {
  type: "Rematch";
  /** 選択したアームドーザID */
  armdozerId: ArmdozerId;
  /** 選択したパイロットID */
  pilotId: PilotId;
};

/** エンディングへ */
export type GotoEnding = {
  type: "GotoEnding";
};
