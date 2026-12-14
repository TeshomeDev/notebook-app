import { useCases } from "../use-cases/use-cases.js";
import { putCursorAtEnd } from "../ui/helpers.js";
import {
  closeMobileSidebar,
  openDeleteBanner,
  hideAllDeleteBanners,
  cancelDeletion,
} from "../ui/layout.js";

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
      openDeleteBanner(noteContainer);
      return;
    }

    const clickedCancelDelete = e.target.closest(".cancel-delete-btn");
    if (clickedCancelDelete) {
      e.stopPropagation();

      cancelDeletion(noteContainer);
      closeMobileSidebar();
      hideAllDeleteBanners();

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
        hideAllDeleteBanners();
      }

      hideAllDeleteBanners();
      return;
    }

    const clickedButton = e.target.closest(".note");
    if (!clickedButton) return;

    useCases.selectNote(clickedButton.dataset.id);
    closeMobileSidebar();
    return;
  };

  const handleDocumentClick = (e) => {
    e.stopPropagation();
    const isdeleteBannerClicked = e.target.closest(".delete-banner-hidden");
    const isMenuButtonClicked = e.target.closest(".menu-button");

    if (!isdeleteBannerClicked && !isMenuButtonClicked) {
      hideAllDeleteBanners();
    }

    const clickedInsideSidebar = e.target.closest(".sidebar");
    const clickedInsideHamburgerMenu = e.target.closest(".hamburger-menu");

    if (!clickedInsideSidebar && !clickedInsideHamburgerMenu) {
      closeMobileSidebar();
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
