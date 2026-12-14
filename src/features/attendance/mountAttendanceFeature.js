import { mountIcons } from "../../ui/icons.js";

const attendanceHTML = `
<div class="placeholder-feature">
  <div class="placeholder-card">
    <div class="placeholder-card__top">
      <span class="placeholder-card__icon" data-icon="checkSquare"></span>
      <h2 class="placeholder-card__title">Attendance</h2>
    </div>
    <p class="placeholder-card__desc">Coming 2027</p>
  </div>
</div>
`;

export function mountAttendanceFeature(container) {
  container.innerHTML = attendanceHTML;

  mountIcons();

  return function unmountAttendanceFeature() {
    container.innerHTML = "";
  };
}
