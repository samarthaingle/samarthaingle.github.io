
const savedTheme = localStorage.getItem("site-theme") || "light";

document.body.dataset.theme = savedTheme;

function updateThemeControls() {
    const isLight = document.body.dataset.theme === "light";

    document.querySelector(".power-light")?.classList.toggle("is-on", isLight);
    document.querySelector(".power-button")?.setAttribute("aria-pressed", isLight);
}

function toggleTheme() {
    const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";

    document.body.dataset.theme = nextTheme;
    localStorage.setItem("site-theme", nextTheme);

    updateThemeControls();
}

document.addEventListener("click", (event) => {
    if (event.target.closest(".power-button")) {
        toggleTheme();
    }
});
