
import { mountIcons } from "../../ui/icons.js";

let now = new Date();

const homeHTML = `<div class="home-feature">
  <header class="home-feature__header">
    <h1 class="home-feature__greeting">Hello, Teacher</h1>
    <p class="home-feature__subtitle">Choose a tool to get started</p>
  </header>
  <ul class="home-feature__grid">
    <li>
      <a href="#/notes" class="home-card"
        ><span class="home-card__icon" data-icon="fileText"></span
        ><span class="home-card__title">Notes</span
        ><span class="home-card__desc">Create and manage your notes</span></a
      >
    </li>
    <li>
      <a href="#/attendance" class="home-card"
        ><span class="home-card__icon" data-icon="checkSquare"></span
        ><span class="home-card__title">Attendance</span
        ><span class="home-card__desc">Track student attendance</span></a
      >
    </li>
    <li>
      <a href="#/timetable" class="home-card"
        ><span class="home-card__icon" data-icon="calendar"></span
        ><span class="home-card__title">Timetable</span
        ><span class="home-card__desc">Organize lessons</span></a
      >
    </li>
    <li>
      <a href="#/grades" class="home-card"
        ><span class="home-card__icon" data-icon="graduationcap"></span
        ><span class="home-card__title">Grades</span
        ><span class="home-card__desc">Manage student results</span></a
      >
    </li>
    <li class="home-feature__grid-item--wide">
      <a href="#/students" class="home-card"
        ><span class="home-card__icon" data-icon="users"></span
        ><span class="home-card__title">Students</span
        ><span class="home-card__desc">View student information</span></a
      >
    </li>
  </ul>

  <footer class="home-feature__footer">
  <div class="home-feature__footer-meta">
    <p class="home-feature__footer-text">
      &copy; ${now.getFullYear()} Hidda. All rights reserved.
    </p>
    <p class="home-feature__footer-version">Version 0.1.0</p>
  </div>
  <p class="home-feature__footer-text">Being built for teachers</p>
</footer>
</div>
`;

export function mountHomeFeature(container) {
  container.innerHTML = homeHTML;

  mountIcons();

  return function unmountHomeFeature() {
    container.innerHTML = "";
  };
}
