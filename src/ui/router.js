import { mountHomeFeature } from "../features/home/mountHomeFeature.js";
import { mountNotesFeature } from "../features/notes/mountNotesFeature.js";
import { mountAttendanceFeature } from "../features/attendance/mountAttendanceFeature.js";
import { mountTimetableFeature } from "../features/timetable/mount-timetable-feature.js";
import { mountGradesFeature } from "../features/grades/mountGradesFeature.js";
import { mountStudentsFeature } from "../features/students/mountStudentsFeature.js";

let currentUnmount = null;

export function renderFeature(featureName) {
  const container = document.getElementById("main-panel");

  if (!container) {
    console.error("Router: #main-panel container not found");

    return;
  }

  if (currentUnmount) {
    currentUnmount();
    currentUnmount = null;
  }

  switch (featureName) {
    case "home":
      currentUnmount = mountHomeFeature(container);
      break;

    case "notes":
      currentUnmount = mountNotesFeature(container);
      break;

    case "attendance":
      currentUnmount = mountAttendanceFeature(container);
      break;

    case "timetable":
      currentUnmount = mountTimetableFeature(container);
      break;

    case "grades":
      currentUnmount = mountGradesFeature(container);
      break;

    case "students":
      currentUnmount = mountStudentsFeature(container);
      break;

    default:
      currentUnmount = mountHomeFeature(container);
      console.warn(`Router: no feature found for "${featureName}"`);
  }

  updateActiveNavlink(featureName);
}

function updateActiveNavlink(featureName) {
  document.querySelectorAll(".app-nav__link").forEach((link) => {
    link.removeAttribute("aria-current");
  });

  const activeLink = document.querySelector(
    `.app-nav__link[href="#/${featureName}"]`,
  );
  if (activeLink) {
    activeLink.setAttribute("aria-current", "page");
  }
}
