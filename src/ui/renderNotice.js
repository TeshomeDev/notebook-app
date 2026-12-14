import { stateManager, subscribe } from "../state/state.js";

export function renderNotice(state) {
  const elements = {
    noticeBanner: document.querySelector(".notice-banner"),
    noticeBannerMessage: document.querySelector(".notice-banner-message"),
    noticeTextContent: document.querySelector(".notice-text-content"),
  };
  const { noticeBanner, noticeTextContent, noticeBannerMessage } = elements;

  if (!noticeBanner || !noticeTextContent || !noticeBannerMessage) return;

  const noticeMessage = state.noticeMessage;

  announce(noticeMessage, noticeTextContent);

  noticeBannerMessage.classList.remove(
    "notice-banner-message-notice",
    "notice-banner-message-success",
    "notice-banner-message-danger",
  );

  switch (noticeMessage) {
    case "Note Saved": {
      noticeBanner.classList.add("is-visible");
      noticeBannerMessage.classList.add("notice-banner-message-success");

      return;
    }

    case "Empty note exists": {
      noticeBanner.classList.add("is-visible");
      noticeBannerMessage.classList.add("notice-banner-message-notice");

      noticeTextContent.removeAttribute("aria-invalid");
      noticeTextContent.setAttribute("aria-invalid", "true");
      return;
    }

    case "Note Deleted": {
      noticeBanner.classList.add("is-visible");
      noticeBannerMessage.classList.add("notice-banner-message-danger");

      return;
    }

    case "": {
      noticeBanner.classList.remove("is-visible");

      return;
    }
  }
}

function announce(msg, el) {
  el.removeAttribute("aria-live");
  el.textContent = msg;
  el.setAttribute("aria-live", "polite");
}

// Subscription
export function initNoticeSubscription() {
  renderNotice(stateManager.getState());
  return subscribe((state) => {
    renderNotice(state);
  });
}
