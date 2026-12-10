const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme") || "light";
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
lucide.createIcons();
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


