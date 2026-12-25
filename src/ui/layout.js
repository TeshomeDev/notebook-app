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

export function renderEmptyEditorState() {
  showEditorState("welcome");
}

export function renderInactiveNoteEditorState() {
  showEditorState("emptyNote");
}

export function renderNoteEditorState() {
  showEditorState("editor");
}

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
