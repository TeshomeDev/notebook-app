import { closeAllPopovers, togglePopoverState } from "../../../ui/helpers.js";
import { useCases } from "../../../use-cases/use-cases.js";

export function registerPopoverEvents() {
  const moreOptionBtn = document.querySelector(".js-more-options__btn");
  const popover = document.querySelector(".js-more-options__popover");
  const renameBtn = document.querySelector(".js-rename-title");
  const deleteBtn = document.querySelector(".js-delete-note");

  if (!moreOptionBtn || !popover) return () => {};

  const togglePopover = (isOpen) => {
    togglePopoverState(popover, moreOptionBtn, isOpen);
  };

  const handleMoreOptionsBtnClick = () => {


    closeAllPopovers(popover);
    const isOpen = popover.getAttribute("data-open") === "true";
console.log(isOpen);

    togglePopover(!isOpen);
  };

  const handleRenameBtnClick = () => {
    togglePopover(false);

    useCases.startEditing();

    const titleEl = document.querySelector(".editable--title");
    if (titleEl) {
      titleEl.focus();
      document.execCommand("selectAll", false, null);
    }
  };

  const handleDeleteClick = () => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this note?",
    );
    if (!isConfirmed) {
      togglePopover(false);
      return;
    }

    togglePopover(false);

    const titleEl = document.querySelector(".editable--title");
    const noteId = titleEl?.dataset.id;

    if (noteId) {
      useCases.deleteNote(noteId);
    }
  };

  const handleDocumentClick = (e) => {
    const clickedInsidePopover = e.target.closest(".js-more-options__popover");
    const clickedMoreOptionsBtn = e.target.closest(".js-more-options__btn");

    if (!clickedInsidePopover && !clickedMoreOptionsBtn) {
      togglePopover(false);
    }
  };

  moreOptionBtn.addEventListener("click", handleMoreOptionsBtnClick);
  renameBtn.addEventListener("click", handleRenameBtnClick);
  deleteBtn.addEventListener("click", handleDeleteClick);
  document.addEventListener("click", handleDocumentClick);

  return function unregisterPopoverEvents() {
    moreOptionBtn.removeEventListener("click", handleMoreOptionsBtnClick);
    renameBtn.removeEventListener("click", handleRenameBtnClick);
    deleteBtn.removeEventListener("click", handleDeleteClick);
    document.removeEventListener("click", handleDocumentClick);
  };
}
