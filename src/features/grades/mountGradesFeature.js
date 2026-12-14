import { mountIcons } from "../../ui/icons.js";

const gradesHTML = `
<div class="placeholder-feature">
  <div class="placeholder-card">
    <div class="placeholder-card__top">
      <span class="placeholder-card__icon" data-icon="graduationcap"></span>
      <h2 class="placeholder-card__title">Grades</h2>
    </div>
    <p class="placeholder-card__desc">Coming 2029</p>
  </div>
</div>
`;

export function mountGradesFeature(container) {
  container.innerHTML = gradesHTML;
  mountIcons();

  return function unmountGradesFeature() {
    container.innerHTML = "";
  };
}
