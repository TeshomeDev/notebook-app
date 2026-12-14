import { subscribe, stateManager } from "../state/state.js";

function renderNotesLayout(state) {
  const featureEl = document.querySelector(".notes-feature");

  if (!featureEl) return;

  if (state.activeNoteId) {
    featureEl.setAttribute("data-view", "editor");
  } else {
    featureEl.setAttribute("data-view", "list");
  }
}

export function initNotesLayoutSubscription() {
  renderNotesLayout(stateManager.getState());

  return subscribe((state) => {
    renderNotesLayout(state);
  });
}
