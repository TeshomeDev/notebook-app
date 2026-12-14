import { stateManager } from "./state/state.js";
import { registerNavEvents } from "./events/navEvents.js";
import { registerAppSidebarEvents } from "./events/appSidebarEvents.js";
import { mountIcons } from "./ui/icons.js";
import {
  initSideEffectsSubscription,
  initNoticeHiddenSubscription,
} from "./side-effects/sideEffects.js";
import { renderFeature } from "./ui/router.js";

async function initializeApplication() {
  mountIcons();

  initSideEffectsSubscription();
  initNoticeHiddenSubscription();
  await stateManager.initializeAppState();

  const cleanups = [registerNavEvents(), registerAppSidebarEvents()];

  const currentHash = window.location.hash;

  if (!currentHash) {
    window.location.hash = "#/home";
  } else {
    const featureName = currentHash.replace("#/", "");

    renderFeature(featureName);
  }
  window.__globalCleanup = cleanups;
}
document.addEventListener("DOMContentLoaded", initializeApplication);
