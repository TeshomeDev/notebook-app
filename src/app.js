import { stateManager } from "./state/state.js";
import { registerEditorEvents } from "./events/editorEvents.js";
import { registerSidebarEvents } from "./events/sidebarEvents.js";
import { registerToolbarEvents } from "./events/toolbarEvents.js";
import { registerNavEvents } from "./events/navEvents.js";
import { initTitleSubscription } from "./ui/renderTitle.js";
import { initEditorSubscription } from "./ui/renderEditor.js";
import { initSidebarSubscription } from "./ui/renderSidebar.js";
import { initNoticeSubscription } from "./ui/renderNotice.js";
import {
  initNoticeHiddenSubscription,
  initSideEffectsSubscription,
} from "./side-effects/sideEffects.js";
import { mountIcons } from "./ui/icons.js";

async function initializeApplication() {
  mountIcons();

  initTitleSubscription();
  initEditorSubscription();
  initSidebarSubscription();
  initNoticeSubscription();
  initSideEffectsSubscription();
  initNoticeHiddenSubscription();
  await stateManager.initializeAppState();

  const cleanups = [
    registerEditorEvents(),
    registerSidebarEvents(),
    registerToolbarEvents(),
    registerNavEvents(),
  ];

  window.__globalCleanup = cleanups;
}

document.addEventListener("DOMContentLoaded", initializeApplication);
