const elements = {
  menu: document.querySelector(".hamburger-menu"),
  appSidebar: document.querySelector(".app-sidebar"),
};

export function insertClipboardData(clipboardData) {
  const html = clipboardData.getData("text/html");
  if (html) {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;
    selection.getRangeAt(0).deleteContents();

    const div = document.createElement("div");
    div.innerHTML = html.replace(/<--[\s\S]*?-->/g, "");

    const fragment = document.createDocumentFragment();
    while (div.firstChild) {
      fragment.appendChild(div.firstChild);
    }
    selection.getRangeAt(0).insertNode(fragment);

    selection.collapseToEnd();
  } else {
    const text = clipboardData.getData("text/plain");
    const textNode = document.createTextNode(text);
    const selection = window.getSelection();
    if (selection.rangeCount) {
      selection.getRangeAt(0).insertNode(textNode);
    }
  }
}

export function putCursorAtEnd(element) {
  if (!element) return;

  const range = document.createRange();
  range.selectNodeContents(element);
  range.collapse(false);

  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

export function syncHamburgerMenuState() {
  const hamburgerMenuBars = elements.menu.querySelectorAll(
    ".hamburger-menu__bar",
  );

  if (elements.appSidebar.classList.contains("is-menu-open")) {
    hamburgerMenuBars.forEach((bar) => {
      bar.classList.add("menu-open");
    });
    elements.appSidebar.scrollTop = 0;
  } else {
    hamburgerMenuBars.forEach((bar) => {
      bar.classList.remove("menu-open");
    });
  }
}

export function showEditorState(activeState) {
  const states = {
    welcome: document.querySelector('[data-editor-state="welcome"]'),
    emptyNote: document.querySelector('[data-state="empty-note"]'),
    editor: document.querySelector('[data-editor-state="note-editor"]'),
  };

  if (!states.welcome || !states.emptyNote || !states.editor) return;

  Object.values(states).forEach((el) => el.classList.add("hidden"));

  if (states[activeState]) {
    states[activeState].classList.remove("hidden");
  }
}

export function togglePopoverState(popoverEl, triggerBtn, isOpen) {
  if (!popoverEl || !triggerBtn) return;

  popoverEl.setAttribute("data-open", isOpen ? "true" : "false");
  triggerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

export function closeAllPopovers(exceptPopover = null) {
  document.querySelectorAll('[data-open="true"]').forEach((popover) => {
    if (popover === exceptPopover) return;

    popover.setAttribute("data-open", "false");

    const triggerId = popover.id;

    if (triggerId) {
      const triggerBtn = document.querySelector(
        `[aria-controls="${triggerId}"]`,
      );
      if (triggerBtn) triggerBtn.setAttribute("aria-expanded", "false");
    }
  });
}
