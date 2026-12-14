import { mountIcons } from "../../ui/icons.js";

const studentsHTML = `
<div class="placeholder-feature">
  <div class="placeholder-card">
    <div class="placeholder-card__top">
      <span class="placeholder-card__icon" data-icon="users"></span>
      <h2 class="placeholder-card__title">Students</h2>
    </div>
    <p class="placeholder-card__desc">Coming 2030</p>
  </div>
</div>
`;

export function mountStudentsFeature(container) {
  container.innerHTML = studentsHTML;
  mountIcons();

  return function unmountStudentsFeature() {
    container.innerHTML = "";
  };
}
