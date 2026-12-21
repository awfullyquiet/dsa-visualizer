const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme") || "light";
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
lucide.createIcons();
const operationMenu = document.getElementById("operation-menu");

//fun to display only the required input tags when <select>
function toggleInputs() {
  const operation = operationMenu.value;

const hideValue =
    operation.startsWith("deletion") ||
    operation.startsWith("dequeue") ||
    operation === "pop";
  const hideIndex =
    operation.endsWith("-beginning") || operation.endsWith("-end");

  document
    .querySelectorAll(
      '#value-input, label[for="value-input"], #value-input-error',
    )
    .forEach(function (elem) {
      elem.hidden = hideValue;
    });

  document
    .querySelectorAll(
      '#index-input, label[for="index-input"], #index-input-error',
    )
    .forEach(function (elem) {
      elem.hidden = hideIndex;
    });
}

if (operationMenu) {
  operationMenu.addEventListener("change", toggleInputs); // Update inputs with user change
  toggleInputs();// set whenevet user load
}
root.setAttribute("data-theme", savedTheme);

//theme switching fun
themeToggle.addEventListener("click", function () {
  const currentTheme = root.getAttribute("data-theme") || "light";

  if (currentTheme === "dark") {
    root.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
  } else {
    root.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
});

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});
//for the avatar
const avatarBtn = document.getElementById("avatarBtn");
const profileDropdown = document.getElementById("profileDropdown");

if (avatarBtn && profileDropdown) {
  avatarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    profileDropdown.classList.toggle("show");
  });

  document.addEventListener("click", () => {
    profileDropdown.classList.remove("show");
  });
}