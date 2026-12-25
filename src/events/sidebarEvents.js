import { useCases } from "../use-cases/use-cases.js";
import {
  closeAllPopovers,
  putCursorAtEnd,
  togglePopoverState,
} from "../ui/helpers.js";
import { closeMobileSidebar } from "../ui/layout.js";

export function registerSidebarEvents() {
  const elements = {
    sidebar: document.querySelector(".notes-feature__sidebar"),
    noteList: document.querySelector(".notes-feature__list"),
    createNoteButton: document.querySelector(".add-note-button"),
    noteEditor: document.querySelector('[data-action="note-editor"]'),
    sidebarCloseBtn: document.querySelector(".js-sidebar-close-btn"),
  };

  const handleCreateNote = () => {
    useCases.addNote();
    elements.noteEditor.focus();
    putCursorAtEnd(elements.noteEditor);
    closeMobileSidebar();
  };

  const handleNoteListClick = (e) => {
    const noteContainer = e.target.closest(".note-container-wrapper");
    if (!noteContainer) return;

    const clickedMenuButton = e.target.closest(".menu-button");

    if (clickedMenuButton) {
      const popover = noteContainer.querySelector(".delete-banner-hidden");
      const isOpen = popover.getAttribute("data-open") === "true";
      closeAllPopovers(popover);
      togglePopoverState(popover, clickedMenuButton, !isOpen);
      return;
    }

    const clickedCancelDelete = e.target.closest(".cancel-delete-btn");
    if (clickedCancelDelete) {
      e.stopPropagation();

      closeMobileSidebar();

      const popover = noteContainer.querySelector(".delete-banner-hidden");
      const menuBtn = noteContainer.querySelector(".menu-button");

      togglePopoverState(popover, menuBtn, false);

      return;
    }

    const clickedConfirmDelete = e.target.closest(".confirm-delete-btn");
    if (clickedConfirmDelete) {
      e.stopPropagation();
      const isConfirmed = window.confirm(
        "Are you sure you want to delete this note?",
      );

      if (isConfirmed) {
        useCases.deleteNote(noteContainer.dataset.id);
        closeMobileSidebar();

        const popover = noteContainer.querySelector(".delete-banner-hidden");
        togglePopoverState(
          popover,
          noteContainer.querySelector(".menu-button"),
          false,
        );
      }

      const popover = noteContainer.querySelector(".delete-banner-hidden");
      togglePopoverState(
        popover,
        noteContainer.querySelector(".delete-banner-hidden"),
        false,
      );
      return;
    }

    const clickedButton = e.target.closest(".note");

    if (clickedButton) {
      useCases.selectNote(clickedButton.dataset.id);
      closeMobileSidebar();
    }

    return;
  };

  const handleDocumentClick = (e) => {
    e.stopPropagation();

    const menuBtn = e.target.closest(".menu-button");
    const popover = e.target.closest(".delete-banner-hidden");

    if (!menuBtn && !popover) {
      document
        .querySelectorAll('.delete-banner-hidden[data-open="true"]')
        .forEach((popover) => {
          const wrapper = popover.closest(".note-container-wrapper");

          const menuBtn = wrapper?.querySelector(".menu-button");
          if (menuBtn) togglePopoverState(popover, menuBtn, false);
        });
    }
  };

  elements.createNoteButton.addEventListener("click", handleCreateNote);
  elements.noteList.addEventListener("click", handleNoteListClick);
  document.addEventListener("click", handleDocumentClick);

  return function unregisterSidebarEvents() {
    elements.createNoteButton.removeEventListener("click", handleCreateNote);
    elements.noteList.removeEventListener("click", handleNoteListClick);
    document.removeEventListener("click", handleDocumentClick);
  };
}
