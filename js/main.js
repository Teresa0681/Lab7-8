
// AI use: ChatGPT helped draft and check the code using the Week 10 and Week 11 walkthroughs.

// Part B: Change the heading.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Favorites";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Hide or show the welcome note.
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});

const themeBtn = document.querySelector("#themeBtn");

// Switch between light and dark mode.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";

  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});
