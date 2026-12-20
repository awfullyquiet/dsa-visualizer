const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme") || "light";
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
lucide.createIcons();
const operationMenu = document.getElementById("operation-menu");

function toggleInputs() {
    const operation = operationMenu.value;

    const hideValue = operation.startsWith("deletion-end")||operation.startsWith("deletion-beginning")||operation.endsWith("-middle");

    const hideIndex = operation.endsWith("-beginning") ||
                      operation.endsWith("-end");

    document.querySelectorAll(
        '#value-input, label[for="value-input"], #value-input-error'
    ).forEach(el => el.hidden = hideValue);

    document.querySelectorAll(
        '#index-input, label[for="index-input"], #index-input-error'
    ).forEach(el => el.hidden = hideIndex);
}

if (operationMenu) {
    operationMenu.addEventListener("change", toggleInputs);
    toggleInputs();
}
root.setAttribute("data-theme", savedTheme);
themeToggle.addEventListener("click", function () {

    const currentTheme = root.getAttribute("data-theme") || "light";

    if (currentTheme === "dark") {
        root.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
    }
    else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }

});

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});


