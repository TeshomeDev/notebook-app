import { stateManager } from "../state/state.js";
import { useCases } from "../use-cases/use-cases.js";
import { insertClipboardData } from "../ui/helpers.js";

export function registerEditorEvents() {
  const elements = {
    emptyEditorCard: document.querySelector('[data-editor-state="welcome"]'),
    noteEditorCard: document.querySelector('[data-editor-state="note-editor"]'),
    activeNoteTitle: document.querySelector(".editable--title"),
    noteEditor: document.querySelector('[data-action="note-editor"]'),
    backBtn: document.querySelector("#editor-group__back-btn"),

  };
  const handleTitleInput = () => {
    stateManager.dispatch({
      type: "TITLE_UPDATED",
      payload: { title: elements.activeNoteTitle.textContent },
    });
  };

  const handleTitleBlur = (e) => {
    e.target.scrollLeft = 0;
  };

  const handleTitleKeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      elements.activeNoteTitle.blur();
      elements.noteEditor.focus();
    }
  };

  const handleContentInput = () => {
    stateManager.dispatch({
      type: "CONTENT_UPDATED",
      payload: { content: elements.noteEditor.innerHTML },
    });
  };

  const handleContentPaste = (e) => {
    e.preventDefault();

    insertClipboardData(e.clipboardData);
    stateManager.dispatch({
      type: "CONTENT_UPDATED",
      payload: { content: elements.noteEditor.innerHTML },
    });
  };

  const handleDocumentClick = (e) => {
    e.stopPropagation();
    if (!stateManager.getState().isEditMode) return;

    const isInsideTarget = e.target.closest(`
      .editor-group,
      .add-note-button

      `);
    if (isInsideTarget) return;

    useCases.stopEditing();
  };

  const handleDeselectedNote = () => {
    stateManager.dispatch({ type: "NOTE_DESELECTED" });
  };

  elements.activeNoteTitle.addEventListener("input", handleTitleInput);
  elements.activeNoteTitle.addEventListener("blur", handleTitleBlur);
  elements.activeNoteTitle.addEventListener("keydown", handleTitleKeydown);
  elements.noteEditor.addEventListener("input", handleContentInput);
  elements.noteEditor.addEventListener("paste", handleContentPaste);
  elements.backBtn.addEventListener("click", handleDeselectedNote);
  document.addEventListener("click", handleDocumentClick);

  return function unregisterEditorEvents() {
    elements.activeNoteTitle.removeEventListener("input", handleTitleInput);
    elements.activeNoteTitle.removeEventListener("blur", handleTitleBlur);
    elements.activeNoteTitle.removeEventListener("keydown", handleTitleKeydown);
    elements.noteEditor.removeEventListener("input", handleContentInput);
    elements.noteEditor.removeEventListener("paste", handleContentPaste);
    elements.backBtn.removeEventListener("click", handleDeselectedNote);
    document.removeEventListener("click", handleDocumentClick);
  };
}
