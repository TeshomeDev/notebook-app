import { useCases } from "../use-cases/use-cases.js";
import { putCursorAtEnd } from "../ui/helpers.js";
import {
  closeToolbar,
  toggleToolbar,
  addInert,
  updateInertAttributeOnDesktop,
} from "../ui/layout.js";

const elements = {
  editButton: document.querySelector('[data-action="edit-button"]'),
  lock: document.querySelector('[data-action="lock-button"]'),
  noteEditor: document.querySelector('[data-action="note-editor"]'),
  noteCardFooter: document.querySelector(".note-card__footer"),
  toggleCardButton: document.querySelector(
    '[data-action="toggle-card-button"]',
  ),
  hideShowFooterButtons: document.querySelector(".hide-show-footer-buttons"),
  arrowLeft: document.querySelector('[data-icon="arrowLeft"]'),
  arrowRight: document.querySelector('[data-icon="arrowRight"]'),
};

const desktopQuery = window.matchMedia("(min-width: 768px)");

export function registerToolbarEvents() {
  const handleEditClick = () => {
    useCases.startEditing();
    putCursorAtEnd(elements.noteEditor);

    if (desktopQuery.matches) return;

    elements.editButton.setAttribute("inert", "");
    elements.lock.setAttribute("inert", "");

    elements.arrowLeft.style.display = "block";
    elements.arrowRight.style.display = "none";
  };

  const handleLockClick = () => {
    useCases.stopEditing();

    if (desktopQuery.matches) return;

    elements.lock.setAttribute("inert", "");
    elements.editButton.setAttribute("inert", "");

    elements.arrowLeft.style.display = "none";
    elements.arrowRight.style.display = "block";
  };

  const handleToolbarToggle = (e) => {
    e.stopPropagation();
    toggleToolbar();
  };

  const handleNoteFooterClick = (e) => {
    const clickedEditButton = e.target.closest('[data-action="edit-button"]');
    const clickedReadButton = e.target.closest('[data-action="lock-button"]');

    if (clickedEditButton || clickedReadButton) {
      if (desktopQuery.matches) {
        elements.editButton.removeAttribute("inert");
        elements.lock.removeAttribute("inert");
      } else {
        elements.editButton.setAttribute("inert", "");
        elements.lock.setAttribute("inert", "");
      }

      elements.arrowLeft.style.display = "block";
      elements.arrowRight.style.display = "none";

      closeToolbar();
    }
  };

  const handleMediaChange = () => {
    updateInertAttributeOnDesktop(desktopQuery);
  };

  const handleDomContentLoad = () => {
    if (!desktopQuery.matches) {
      addInert();
    }
  };

  elements.editButton.addEventListener("click", handleEditClick);
  elements.lock.addEventListener("click", handleLockClick);
  elements.toggleCardButton.addEventListener("click", handleToolbarToggle);
  elements.noteCardFooter.addEventListener("click", handleNoteFooterClick);
  desktopQuery.addEventListener("change", handleMediaChange);
  window.addEventListener("DOMContentLoaded", handleDomContentLoad);

  return function unregisterToolbarEvents() {
    elements.editButton.removeEventListener("click", handleEditClick);
    elements.lock.removeEventListener("click", handleLockClick);
    elements.toggleCardButton.removeEventListener("click", handleToolbarToggle);
    elements.noteCardFooter.removeEventListener("click", handleNoteFooterClick);
    desktopQuery.removeEventListener("change", handleMediaChange);
    window.removeEventListener("DOMContentLoaded", handleDomContentLoad);
  };
}
