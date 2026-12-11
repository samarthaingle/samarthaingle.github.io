
const powerButton = document.querySelector(".power-button");
const powerLight = document.querySelector(".power-light");

powerButton.addEventListener("click", () => {
    const isLight = document.body.dataset.theme === "light";
    const nextTheme = isLight ? "dark" : "light";

    document.body.dataset.theme = nextTheme;
    powerLight.classList.toggle("is-on", nextTheme === "light");
    powerButton.setAttribute("aria-pressed", nextTheme === "light");
});
