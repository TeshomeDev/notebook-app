import { useCases } from "../use-cases/use-cases.js";
import { putCursorAtEnd } from "../ui/helpers.js";
import {
  toggleMobileMenu,
  closeMobileSidebar,
  openDeleteBanner,
  hideAllDeleteBanners,
  cancelDeletion,
} from "../ui/layout.js";

const elements = {
  sidebar: document.querySelector(".sidebar"),
  notePreview: document.querySelector(".note-preview"),
  menu: document.querySelector(".hamburger-menu"),
  noteList: document.querySelector(".note-list"),
  createNoteButton: document.querySelector(".add-note-button"),
  noteEditor: document.querySelector('[data-action="note-editor"]'),
  sidebarCloseBtn: document.querySelector(".js-sidebar-close-btn"),
};

export function registerSidebarEvents() {
  const handleMenuClick = () => {
    toggleMobileMenu();
  };

  const handleSidebarClose = () => {
    closeMobileSidebar();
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
      e.stopPropagation();

      openDeleteBanner(noteContainer);
      return;
    }

    const clickedCancelDelete = e.target.closest(".cancel-delete-btn");
    if (clickedCancelDelete) {
      e.stopPropagation();

      cancelDeletion(noteContainer);
      return;
    }

    const clickedConfirmDelete = e.target.closest(".confirm-delete-btn");
    if (clickedConfirmDelete) {
      e.stopPropagation();

      useCases.deleteNote(noteContainer.dataset.id);
      closeMobileSidebar();
      return;
    }

    const clickedButton = e.target.closest(".note");
    if (!clickedButton) return;

    useCases.selectNote(clickedButton.dataset.id);
    closeMobileSidebar();
    return;
  };

  const handleDocumentClick = (e) => {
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

  elements.menu.addEventListener("click", handleMenuClick);
  elements.sidebarCloseBtn.addEventListener("click", handleSidebarClose);
  elements.createNoteButton.addEventListener("click", handleCreateNote);
  elements.noteList.addEventListener("click", handleNoteListClick);
  document.addEventListener("click", handleDocumentClick);

  return function unregisterSidebarEvents() {
    elements.menu.removeEventListener("click", handleMenuClick);
    elements.sidebarCloseBtn.removeEventListener("click", handleSidebarClose);
    elements.createNoteButton.removeEventListener("click", handleCreateNote);
    elements.noteList.removeEventListener("click", handleNoteListClick);
    document.removeEventListener("click", handleDocumentClick);
  };
}
