/* eslint-disable @typescript-eslint/no-explicit-any */
export const isEnvBrowser = (): boolean => !(window as any).invokeNative;

export const noop = () => {};

/** Website demo: browser build inside an iframe (`?embed`). No dev menu or HUD mocks. */
export const isEmbed = (): boolean =>
  isEnvBrowser() && new URLSearchParams(window.location.search).has("embed");

/** Tell the embedding page what happened (embed mode only). */
export function notifyParent(message: Record<string, unknown>) {
  if (!isEmbed() || window.parent === window) return;
  window.parent.postMessage({ source: "at-lib", ...message }, "*");
}
