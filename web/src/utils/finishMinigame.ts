import { fetchNui } from "./fetchNui";
import { isEnvBrowser, notifyParent } from "./misc";
import { game, stopGame } from "../stores/minigame.svelte";

const RESULT_HOLD_MS = 1400;

export type MinigameResultPayload = {
  success: boolean;
  items?: {
    id: string;
    count: number;
    metadata?: Record<string, unknown>;
    slot?: number;
    sourceIndex?: number;
  }[];
};

/** Show result overlay briefly, then report to Lua / close browser preview. */
export async function finishMinigame(
  success: boolean,
  showResult: (success: boolean) => void,
  extra?: Omit<MinigameResultPayload, "success">
) {
  const session = game.session;
  showResult(success);
  notifyParent({ type: "result", success });
  await new Promise((r) => window.setTimeout(r, RESULT_HOLD_MS));
  await fetchNui(
    "minigameResult",
    { success, ...(extra || {}) },
    { data: true, delay: 0 }
  );
  // In the browser a new game may have started during the hold; leave it running.
  if (isEnvBrowser() && game.session === session) stopGame();
}
