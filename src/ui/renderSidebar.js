import { stateManager, subscribe } from "../state/state.js";

export function renderSidebar(state) {
  const elements = {
    sidebar: document.querySelector(".notes-feature__sidebar"),
    noteList: document.querySelector(".notes-feature__list"),
  };
  const notes = state.notes;
  const activeNoteId = state.activeNoteId;

  const { noteList } = elements;

  if (!notes || !noteList) return;

  const existingElements = Array.from(
    noteList.querySelectorAll(".note-container-wrapper"),
  );
  const currentIds = notes.map((note) => note.id);

  existingElements.forEach((el) => {
    if (!currentIds.includes(el.dataset.id)) {
      el.remove();
    }
  });

  notes.forEach((note) => {
    let container = noteList.querySelector(
      `.note-container-wrapper[data-id="${note.id}"]`,
    );

    if (!container) {
      container = document.createElement("li");
      container.className = "note-container-wrapper";
      container.dataset.id = note.id;

      container.innerHTML = `
      <div class="note note-cards" data-id="${note.id}">
          <div class="note-title__group">
            <span class="notes-feature__icon" data-icon="noteFile">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-text preview-icon"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
            </span>
            <div class="note-cards__content">
              <button class="button note-title note-title--button" >
              </button>
              <p class="note-cards__content-timestamp">Edited at</p>
            </div>

          </div>

          <button class="menu-button" aria-label="More options for ${note.title}">
            &#8942
          </button>
      </div>

      <div class="delete-banner-hidden data-open="false">
        <p aria-live="polite" class="delete-message">Delete this note?</p>
        <div class="delete-buttons">
          <button class="confirm-delete-btn yes">Delete</button>
          <button class="cancel-delete-btn no">Cancel</button>
        </div>
      </div>`;

      noteList.appendChild(container);
    }

    const noteTitle = container.querySelector(".note-title");
    if (noteTitle.textContent !== note.title) {
      noteTitle.textContent = note.title;
    }

    const noteButton = container.querySelector(".note");
    const isActive = note.id === activeNoteId;

    if (isActive && !noteButton.classList.contains("note-cards--active")) {
      noteButton.classList.add("note-cards--active");
    } else if (
      !isActive &&
      noteButton.classList.contains("note-cards--active")
    ) {
      noteButton.classList.remove("note-cards--active");
    }
  });
}

// Subscription
let sidebarPreviousNotes = null;
let sidebarPreviousActiveNoteId = null;

export function initSidebarSubscription() {
  renderSidebar(stateManager.getState());
  return subscribe((state) => {
    if (
      state.notes !== sidebarPreviousNotes ||
      state.activeNoteId !== sidebarPreviousActiveNoteId
    ) {
      sidebarPreviousNotes = state.notes;
      sidebarPreviousActiveNoteId = state.activeNoteId;
      renderSidebar(state);
    }
  });
}
