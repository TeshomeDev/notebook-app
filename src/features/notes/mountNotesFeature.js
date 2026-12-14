const notesHTML = `
      <div class="notes-feature">
          <aside class="notes-feature__sidebar">
            <header class="nf-sidebar__header">
              <div class="nf-sidebar__header-title">
                <span class="notes-feature__icon" data-icon="fileText"></span>
                <h2 id="sidebar-title">Notes</h2>
              </div>

              <button
                class="button add-note-button button--primary"
                role="button"
                data-action="add-note"
              >
                <span class="notes-feature__icon" data-icon="plus"></span>
              </button>
            </header>

            <ul class="notes-feature__list"></ul>
          </aside>
          <div class="notice-banner">
                  <div class="notice-banner-message">
                    <span
                      class="notice-text-content"
                      id="notice"
                      aria-atomic="true"
                      >Notice</span
                    >
                  </div>
                </div>
          <section class="active-note notes-feature__editor">
            <article
              class="empty-editor-state hidden"
              data-editor-state="welcome"
            >
              <div class="empty-editor-sub-container">
                <h3 class="empty-editor--title" data-editor-state="title">
                  Welcome!
                </h3>
                <p class="empty-editor--desc" data-editor-state="description">
                  You can start creating your notes...
                </p>
              </div>

              <p class="empty-editor--wish" data-editor-state="wish">
                Your feedback helps me grow faster!
              </p>
            </article>
            <article class="empty-note-editor-state hidden" data-state="empty-note">
              <div class="empty-note-editor-state__card">
                <p class="empty-note-state__desc">Select a note</p>
              </div>
            </article>

            <article
              class="note-card notes-feature__editor-content"
              data-editor-state="note-editor"
            >
              <div class="editor-group">
                <div class="editor-group__title js-title-group">
                  <button class="button editor-group__btn" id="editor-group__back-btn">
                    <span
                    class="notes-feature__icon"
                    data-icon="arrowLeft"
                  ></span>
                  </button>

                  <div class="editor-group__title-content">
                    <h3
                      class="editable editable--title"
                      role="textbox"
                      aria-label="Note title"
                    ></h3>
                    <p class="note-cards__content-timestamp">Edited at</p>
                  </div>
                  <div class="editor-group__title-left">
                    <button class="button editor-group__btn js-more-options__btn" aria-controls="editor-popover">&#8942</button>
                    <div class="editor-group__popover js-more-options__popover" id="editor-popover">
                      <button class="rename-title js-rename-title">
                        <span class="icon icon-black" data-icon="pencil"></span>
                        <span>Rename</span>
                      </button>
                      <button class="delete-note js-delete-note">
                        <span class="icon icon-red" data-icon="delete"></span>
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  class="editable editable--content"
                  role="textbox"
                  aria-multiline="true"
                  aria-label="Note content"
                  aria-describedby="notice"
                  data-action="note-editor"
                ></div>

                <footer class="note-card__footer hide-footer-card">
                  <button
                    class="button button--secondary edit-button"
                    data-action="edit-button"
                  >
                    Edit
                  </button>

                  <button
                    class="button button--secondary read-button"
                    data-action="lock-button"
                  >
                    Lock
                  </button>
                </footer>
              </div>
            </article>
          </section>
        </div>
  `;

import { registerEditorEvents } from "../../events/editorEvents.js";
import { registerSidebarEvents } from "../../events/sidebarEvents.js";
import { registerToolbarEvents } from "../../events/toolbarEvents.js";
import { registerPopoverEvents } from "./events/popoverEvents.js";

import { initTitleSubscription } from "../../ui/renderTitle.js";
import { initEditorSubscription } from "../../ui/renderEditor.js";
import { initSidebarSubscription } from "../../ui/renderSidebar.js";
import { initNoticeSubscription } from "../../ui/renderNotice.js";
import { initNotesLayoutSubscription } from "../../ui/renderNotesLayout.js";
import { mountIcons } from "../../ui/icons.js";

export function mountNotesFeature(container) {
  container.innerHTML = notesHTML;

  mountIcons();

  const cleanups = [];

  cleanups.push(initTitleSubscription());
  cleanups.push(initEditorSubscription());
  cleanups.push(initSidebarSubscription());
  cleanups.push(initNoticeSubscription());
  cleanups.push(initNotesLayoutSubscription());
  cleanups.push(registerEditorEvents());
  cleanups.push(registerSidebarEvents());
  cleanups.push(registerToolbarEvents());
  cleanups.push(registerPopoverEvents());

  // const unsubscribeTitle = initTitleSubscription();
  // if (unsubscribeTitle) cleanups.push(unsubscribeTitle);

  // const unsubscribeEditor = initEditorSubscription();
  // if (unsubscribeEditor) cleanups.push(unsubscribeEditor);

  // const unsubscribeSidebar = initSidebarSubscription();
  // if (unsubscribeSidebar) cleanups.push(unsubscribeSidebar);

  // const unsubscribeNotice = initNoticeSubscription();
  // if (unsubscribeNotice) cleanups.push(unsubscribeNotice);

  // const unsubscribeNotesLayout = initNotesLayoutSubscription();
  // if (unsubscribeNotesLayout) cleanups.push(unsubscribeNotesLayout);

  // const unregisterEditorEvents = registerEditorEvents();
  // if (unregisterEditorEvents) cleanups.push(unregisterEditorEvents);

  // const unregisterSidebarEvents = registerSidebarEvents();
  // if (unregisterSidebarEvents) cleanups.push(unregisterSidebarEvents);

  // const unregisterToolbarEvents = registerToolbarEvents();
  // if (unregisterToolbarEvents) cleanups.push(unregisterToolbarEvents);

  return function unmountNotesFeature() {
    cleanups.forEach((cleanup) => cleanup());
    container.innerHTML = "";
  };
}
