import { useCases } from "../use-cases/use-cases.js";
import { putCursorAtEnd } from "../ui/helpers.js";

export function registerToolbarEvents() {
  const elements = {
    noteEditor: document.querySelector('[data-action="note-editor"]'),
    editButton: document.querySelector('[data-action="edit-button"]'),
    lock: document.querySelector('[data-action="lock-button"]'),
  };
  const handleEditClick = () => {
    useCases.startEditing();
    elements.noteEditor.focus();
    putCursorAtEnd(elements.noteEditor);
  };

  const handleLockClick = () => {
    useCases.stopEditing();
  };

  elements.editButton.addEventListener("click", handleEditClick);
  elements.lock.addEventListener("click", handleLockClick);

  return function unregisterToolbarEvents() {
    elements.editButton.removeEventListener("click", handleEditClick);
    elements.lock.removeEventListener("click", handleLockClick);
  };
}
