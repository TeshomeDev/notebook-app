import { stateManager, subscribe } from "../state/state.js";

let lastRenderedTitle = null;

export function renderTitle(state) {
  const activeNoteTitle = document.querySelector(".editable--title");
  const activeNote = state.notes.find((note) => note.id === state.activeNoteId);
  if (!activeNote) {
    lastRenderedTitle = null;
    activeNoteTitle.textContent = "";
    return;
  }

  if (activeNote) {
    activeNoteTitle.dataset.id = activeNote.id;
  }

  if (lastRenderedTitle !== activeNote.title) {
    lastRenderedTitle = activeNote.title;
  }

  if (document.activeElement !== activeNoteTitle) {
    activeNoteTitle.innerHTML = activeNote.title;
  }
}

export function initTitleSubscription() {
  renderTitle(stateManager.getState());
  return subscribe((state) => renderTitle(state));
}
