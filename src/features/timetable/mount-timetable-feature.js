import { mountIcons } from "../../ui/icons.js";

const timetableHTML = `
      <div class="placeholder-feature">
        <div class="placeholder-card">
          <div class="placeholder-card__top">
            <span class="placeholder-card__icon" data-icon="calendar"></span>
            <h2 class="placeholder-card__title">Timetable</h2>
          </div>
          <p class="placeholder-card__desc">Coming 2028</p>
        </div>
      </div>
      `;
export function mountTimetableFeature(container) {
  container.innerHTML = timetableHTML;
  mountIcons();

  return function unmountTimetableFeature() {
    container.innerHTML = "";
  }
}