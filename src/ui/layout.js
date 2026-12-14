import { showEditorState, syncHamburgerMenuState } from "./helpers.js";

export function toggleMobileMenu() {
  const menu = document.querySelector(".hamburger-menu");
  const appSidebar = document.querySelector(".app-sidebar");
  const isOpen = appSidebar.classList.toggle("is-menu-open");

  syncHamburgerMenuState();
  menu.setAttribute("aria-expanded", String(isOpen));
}

export function closeMobileSidebar() {
  const appSidebar = document.querySelector(".app-sidebar");
  appSidebar.classList.remove("is-menu-open");
  syncHamburgerMenuState();
}

export function openDeleteBanner(noteContainer) {
  const noteList = document.querySelector(".notes-feature__list");
  if (!noteContainer) return;

  const openBanner = noteList.querySelector(
    ".delete-banner-hidden:not(.hidden)",
  );
  if (openBanner) {
    openBanner.classList.add("hidden");
  }

  const deleteMessage = noteContainer.querySelector(".delete-message");
  const bannerToOpen = noteContainer.querySelector(".delete-banner-hidden");
  bannerToOpen?.classList.remove("hidden");
  deleteMessage.textContent = "Delete this note?";
  deleteMessage.setAttribute("tabindex", "-1");
  deleteMessage.focus();
}

export function hideAllDeleteBanners() {
  const deleteBanners = document.querySelectorAll(".delete-banner-hidden");

  deleteBanners.forEach((banner) => {
    banner.classList.add("hidden");
  });
}

export function cancelDeletion(noteContainer) {
  if (!noteContainer) return;

  const banner = noteContainer.querySelector(".delete-banner-hidden");
  banner?.classList.add("hidden");
}

export function renderEmptyEditorState() {
  showEditorState("welcome");
}

export function renderInactiveNoteEditorState() {
  showEditorState("emptyNote");
}

export function renderNoteEditorState() {
  showEditorState("editor");
}

// export function renderEditorMode(isEditMode) {
//   const noteEditor = document.querySelector('[data-action="note-editor"]');
//   noteEditor.contenteditable = isEditMode ? "true" : "false";
// }

export function toggleAppsidebarCollapse() {
  const appShell = document.querySelector(".js-app-shell");
  const toggleBtn = document.querySelector(".js-appSidebar-toggle-btn");

  if (!appShell) return;

  const isCollapsed = appShell.getAttribute("data-collapsed") === "true";
  if (isCollapsed) {
    appShell.setAttribute("data-collapsed", "false");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
  } else {
    appShell.setAttribute("data-collapsed", "true");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
  }
}
