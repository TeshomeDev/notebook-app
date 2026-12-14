import { putCursorAtEnd } from "./helpers.js";
import { stateManager, subscribe } from "../state/state.js";
import {
  renderEmptyEditorState,
  renderInactiveNoteEditorState,
  renderNoteEditorState,
} from "./layout.js";

export function renderEditor(state) {
  const elements = {
    emptyEditorCard: document.querySelector('[data-editor-state="welcome"]'),
    noteEditorCard: document.querySelector('[data-editor-state="note-editor"]'),
    activeNoteTitle: document.querySelector(".editable--title"),
    noteEditor: document.querySelector('[data-action="note-editor"]'),
  };
  const activeNoteId = state.activeNoteId;
  const currentNote = state.notes.find((n) => n.id === activeNoteId);
  const isEditMode = state.isEditMode;

  if (!currentNote && state.notes.length === 0) {
    renderEmptyEditorState();
    return;
  } else if (!currentNote && state.notes.length !== 0) {
    renderInactiveNoteEditorState();
    return;
  } else {
    renderNoteEditorState();
  }

  const { activeNoteTitle, noteEditor } = elements;

  const isEditing = Boolean(isEditMode);

  activeNoteTitle.contentEditable = isEditing ? "true" : "false";
  noteEditor.contentEditable = isEditing ? "true" : "false";

  if (document.activeElement !== activeNoteTitle) {
    activeNoteTitle.textContent = currentNote.title || "";
  }

  if (document.activeElement !== noteEditor) {
    noteEditor.innerHTML = currentNote.content || "";
  }

  if (elements.activeNoteTitle.textContent === "") {
    elements.activeNoteTitle.focus();
  }

  if (isEditing) {
    const isAlreadyEditing =
      document.activeElement !== activeNoteTitle ||
      document.activeElement !== noteEditor;

    if (!isAlreadyEditing) {
      if (activeNoteTitle.textContent === "") {
        activeNoteTitle.focus();
        putCursorAtEnd(activeNoteTitle);
      } else {
        noteEditor.focus();
        putCursorAtEnd(noteEditor);
      }
    }
  }
}

// Subscription
let editorPreviousActiveNoteId = null;
let editorPreviousIsEditMode = null;
let previousNotes = null;

export function initEditorSubscription() {
  renderEditor(stateManager.getState());
  return subscribe((state) => {
    const hasNoteChanged = editorPreviousActiveNoteId !== state.activeNoteId;
    const hasEditModeChanged = editorPreviousIsEditMode !== state.isEditMode;
    const hasNotesChanged = previousNotes !== state.notes.length;

    if (hasNoteChanged || hasEditModeChanged || hasNotesChanged) {
      editorPreviousActiveNoteId = state.activeNoteId;
      editorPreviousIsEditMode = state.isEditMode;
      previousNotes = state.notes.length;
      renderEditor(state);
    }
  });
}
