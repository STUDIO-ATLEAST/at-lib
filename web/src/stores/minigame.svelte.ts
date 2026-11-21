import { isEmbed, isEnvBrowser, notifyParent } from "../utils/misc";
import type { MinigameConfig, MinigameId } from "../types/minigame";

export const game = $state({
  active: false,
  id: null as MinigameId | null,
  config: null as MinigameConfig | null,
  /** Bumped on every start, so late callbacks can tell their game is gone. */
  session: 0,
  showDevTools: isEnvBrowser() && !isEmbed(),
});

export function startGame(id: MinigameId, config: MinigameConfig) {
  game.active = true;
  game.session += 1;
  game.id = id;
  game.config = config;
  game.showDevTools = false;
  notifyParent({ type: "started", id });
}

export function stopGame() {
  game.active = false;
  game.id = null;
  game.config = null;
  game.showDevTools = isEnvBrowser() && !isEmbed();
  notifyParent({ type: "stopped" });
}

export function openDevTools() {
  game.showDevTools = true;
}

export function closeDevTools() {
  game.showDevTools = false;
}
