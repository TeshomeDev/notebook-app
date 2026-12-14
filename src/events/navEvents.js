import { closeMobileSidebar } from "../ui/layout.js";
import { renderFeature } from "../ui/router.js";

export function registerNavEvents() {
  const nav = document.querySelector(".app-nav");

  if (!nav) {
    return () => {};
  }

  const handleNavClick = (event) => {
    const link = event.target.closest(".app-nav__link");

    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#/")) return;

    const featureName = href.replace("#/", "");

    renderFeature(featureName);
  };

  const handleLinkClick = (event) => {
    const link = event.target.closest(".app-nav__link");
    if (link) closeMobileSidebar();
  };

  const handleHashChange = () => {
    const hash = window.location.hash;
    if (hash.startsWith("#/")) {
      const featureName = hash.replace("#/", "");
      renderFeature(featureName);
    }
  };

  nav.addEventListener("click", handleNavClick);
  nav.addEventListener("click", handleLinkClick);
  window.addEventListener("hashchange", handleHashChange);

  return function unregisterNavEvents() {
    nav.removeEventListener("click", handleNavClick);
    nav.removeEventListener("click", handleLinkClick);
    window.removeEventListener("hashchange", handleHashChange);
  };
}
