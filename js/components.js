const backgroundPalette = [
    { light: "#29263A", dark: "#242231" },
    { light: "#392633", dark: "#30212B" },
    { light: "#25343A", dark: "#202D33" },
    { light: "#3A2D25", dark: "#30261F" },
    { light: "#28334A", dark: "#222B3D" },
    { light: "#26372F", dark: "#202F29" },
    { light: "#3A282B", dark: "#302225" },
    { light: "#393323", dark: "#302B1F" },
    { light: "#243737", dark: "#202E2E" },
    { light: "#33283D", dark: "#2B2234" }
];

const backgroundStorageKey = "portfolio-background-index";
let backgroundIndex = 0;

try {
    const savedIndex = Number(localStorage.getItem(backgroundStorageKey));
    if (Number.isInteger(savedIndex) && savedIndex >= 0 && savedIndex < backgroundPalette.length) {
        backgroundIndex = savedIndex;
    }
} catch (error) {
    console.warn("Background preference could not be loaded:", error);
}

function applyBackground() {
    const colors = backgroundPalette[backgroundIndex];
    document.body.style.setProperty("--checker-light", colors.light);
    document.body.style.setProperty("--checker-dark", colors.dark);
}

applyBackground();

document.addEventListener("click", event => {
    const button = event.target.closest(".background-button");
    if (!button) return;

    backgroundIndex = (backgroundIndex + 1) % backgroundPalette.length;
    applyBackground();

    try {
        localStorage.setItem(backgroundStorageKey, String(backgroundIndex));
    } catch (error) {
        console.warn("Background preference could not be saved:", error);
    }

    button.classList.remove("is-pressed");
    void button.offsetWidth;
    button.classList.add("is-pressed");
    button.addEventListener("animationend", () => {
        button.classList.remove("is-pressed");
    }, { once: true });
});

async function loadComponents() {
    const headerContainer = document.querySelector("#site-header");

    if (!headerContainer) return;

    try {
        const response = await fetch(headerContainer.dataset.component);

        if (!response.ok) {
            throw new Error(`Header loading failed: ${response.status}`);
        }

        headerContainer.innerHTML = await response.text();

    } catch (error) {
        console.error("Component loading error:", error);
    }
}

loadComponents();
