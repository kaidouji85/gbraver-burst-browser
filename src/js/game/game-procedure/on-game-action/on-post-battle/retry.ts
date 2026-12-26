import { retryNPCBattleStage } from "../../../arcade-mode/retry-npc-battle-stage";
import { GameProps } from "../../../game-props";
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
): Promise<void> {
  const { inProgress } = props;
  const { npcBattle } = props.inProgress;
  const { armdozerId, pilotId } = action;
  const updatedState = retryNPCBattleStage({
    state: npcBattle.state,
    armdozerId,
    pilotId,
  });
  await gotoNPCBattleStage({
    ...props,
    inProgress: { ...inProgress, npcBattle: { ...npcBattle, state: updatedState } },
  });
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
 * リトライ
 * @param options オプション
 * @param options.props ゲームプロパティ
 * @param options.postAction リトライアクション
 * @returns 更新後のInProgress
 */
export async function retry(options: {
  /** ゲームプロパティ */
  props: Readonly<GameProps>;
  /** アクション */
  postAction: Readonly<Retry>;
}) {
  const { props, postAction } = options;
  const { inProgress } = props;
  if (inProgress.type === "NPCBattle" && inProgress.npcBattle.type === "PlayingNPCBattle") {
    const { npcBattle } = inProgress;
    await retryNPCBattle({ ...props, inProgress: { ...inProgress, npcBattle } }, postAction);
  } else if (inProgress.type === "Story" && inProgress.story.type === "PlayingEpisode") {
    const { story } = inProgress;
    await retryEpisode({ ...props, inProgress: { ...inProgress, story } });
  }
}
