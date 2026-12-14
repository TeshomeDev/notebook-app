import {
  toggleMobileMenu,
  closeMobileSidebar,
  toggleAppsidebarCollapse,
} from "../ui/layout.js";

export function registerAppSidebarEvents() {
  const menu = document.querySelector(".hamburger-menu");
  const closeBtn = document.querySelector(".js-sidebar-close-btn");
  const appSidebarToggleBtn = document.querySelector(
    ".js-app-sidebar__toggle-btn",
  );

  const handleMenuClick = () => {
    toggleMobileMenu();
  };

  const handleSidebarClose = () => {
    closeMobileSidebar();
  };

  const handleAppSidebarToggle = () => {
    toggleAppsidebarCollapse();
  };

  menu.addEventListener("click", handleMenuClick);
  closeBtn.addEventListener("click", handleSidebarClose);
  appSidebarToggleBtn.addEventListener("click", handleAppSidebarToggle);

  return function unregisterAppSidebarEvents() {
    menu.removeEventListener("click", handleMenuClick);
    closeBtn.removeEventListener("click", handleSidebarClose);
  };
}
