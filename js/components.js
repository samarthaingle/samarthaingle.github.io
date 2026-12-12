
async function loadComponents() {
    const headerContainer = document.querySelector("#site-header");

    if (!headerContainer) return;

    try {
        const response = await fetch(headerContainer.dataset.component);

        if (!response.ok) {
            throw new Error(`Header loading failed: ${response.status}`);
        }

        headerContainer.innerHTML = await response.text();

        updateThemeControls();

    } catch (error) {
        console.error("Component loading error:", error);
    }
}

loadComponents();
