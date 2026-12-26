import { retryNPCBattleStage } from "../../../arcade-mode/retry-npc-battle-stage";
import { GameProps } from "../../../game-props";
import { InProgress } from "../../../in-progress";
import { NPCBattle, PlayingNPCBattle } from "../../../in-progress/npc-battle";
import { PlayingEpisode, Story } from "../../../in-progress/story";
import { Retry } from "../../../post-battle";
import { startEpisode } from "../../start-episode";
import { gotoNPCBattleStage } from "./goto-npc-battle-stage";

/**
 * NPCバトルをリトライする
 * @param props ゲームプロパティ
 * @returns 処理が完了したら発火するPromise
 */
async function retryNPCBattle(
  props: Readonly<GameProps & { inProgress: NPCBattle & { npcBattle: PlayingNPCBattle } }>,
  action: Readonly<Retry>,
): Promise<InProgress> {
  const { inProgress } = props;
  const { npcBattle } = inProgress;
  const { state } = npcBattle;
  const armdozerId = action.armdozerId ?? state.player.armdozer.id;
  const pilotId = action.pilotId ?? state.player.pilot.id;
  const updatedState = retryNPCBattleStage({ state, armdozerId, pilotId });
  const updatedInProgress = { ...inProgress, npcBattle: { ...npcBattle, state: updatedState } };
  await gotoNPCBattleStage({ ...props, inProgress: updatedInProgress });
  return updatedInProgress;
}

/**
 * エピソードをリトライする
 * @param props ゲームプロパティ
 * @returns 処理が完了したら発火するPromise
 */
async function retryEpisode(
  props: Readonly<GameProps & { inProgress: Story & { story: PlayingEpisode } }>,
): Promise<void> {
  const episode = props.inProgress.story.episode;
  await startEpisode({ props, episode, isRetry: true });
}

/**
 * リトライ処理
 * 本関数はprops.inProgressを変更する副作用を持つ
 * @param options オプション
 * @param options.props ゲームプロパティ
 * @param options.postAction リトライアクション
 * @returns 更新後のInProgress
 */
export async function retry(options: {
  /** ゲームプロパティ */
  props: GameProps;
  /** アクション */
  postAction: Readonly<Retry>;
}) {
  const { props, postAction } = options;
  const { inProgress } = props;
  if (inProgress.type === "NPCBattle" && inProgress.npcBattle.type === "PlayingNPCBattle") {
    const { npcBattle } = inProgress;
    const updatedInProgress = await retryNPCBattle(
      { ...props, inProgress: { ...inProgress, npcBattle } },
      postAction,
    );
    props.inProgress = updatedInProgress;
  } else if (inProgress.type === "Story" && inProgress.story.type === "PlayingEpisode") {
    const { story } = inProgress;
    await retryEpisode({ ...props, inProgress: { ...inProgress, story } });
  }
}
