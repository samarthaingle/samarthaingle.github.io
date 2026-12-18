
const projectLibrary = document.querySelector(".project-library");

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

let backgroundIndex = 0;

document.addEventListener("click", event => {
    const button = event.target.closest(".background-button");
    if (!button) return;

    backgroundIndex = (backgroundIndex + 1) % backgroundPalette.length;
    const colors = backgroundPalette[backgroundIndex];

    document.body.style.setProperty("--checker-light", colors.light);
    document.body.style.setProperty("--checker-dark", colors.dark);

    button.classList.remove("is-pressed");
    void button.offsetWidth;
    button.classList.add("is-pressed");
    button.addEventListener("animationend", () => {
        button.classList.remove("is-pressed");
    }, { once: true });
});



/* CARTRIDGE RANDOMIZATION */

function randomRotation() {
    return `${(Math.random() * 8 - 4).toFixed(2)}deg`;
}

function randomYOffset() {
    return `${(Math.random() * 10 - 5).toFixed(2)}px`;
}

function randomizeCartridge(cartridge) {
    cartridge.style.setProperty("--rotation", randomRotation());
    cartridge.style.setProperty("--y-offset", randomYOffset());
}

/* CREATE CARTRIDGES */

if (projectLibrary) {
    projects.forEach(project => {
        const cartridge = document.createElement(project.page ? "a" : "div");

        cartridge.className = `cartridge${project.style ? ` cartridge--${project.style}` : ""}`;
        cartridge.dataset.category = (project.category || "").toLowerCase();

        randomizeCartridge(cartridge);

        if (project.page) {
            cartridge.href = project.page;
        }

        cartridge.innerHTML = `
            <div class="cartridge-label">
                <div class="cartridge-category">
                    ${project.category || ""}
                </div>

                <div class="cartridge-art">
                    <img src="${project.image}" alt="${project.title}">
                </div>
            </div>
        `;

        cartridge.addEventListener("mouseenter", () => {
            cartridge.classList.add("is-hovered");
        });

        cartridge.addEventListener("mousemove", event => {
            const bounds = cartridge.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width;
            const y = (event.clientY - bounds.top) / bounds.height;

            cartridge.style.setProperty("--tilt-x", `${((x - 0.5) * 18).toFixed(2)}deg`);
            cartridge.style.setProperty("--tilt-y", `${((0.5 - y) * 18).toFixed(2)}deg`);

            cartridge.style.setProperty("--shadow-x", `${((0.5 - x) * 18).toFixed(1)}px`);
            cartridge.style.setProperty("--shadow-y", `${((y - 0.5) * 14).toFixed(1)}px`);
        });

        cartridge.addEventListener("mouseleave", () => {
            cartridge.style.setProperty("--tilt-x", "0deg");
            cartridge.style.setProperty("--tilt-y", "0deg");
            cartridge.style.setProperty("--shadow-x", "0px");
            cartridge.style.setProperty("--shadow-y", "0px");
            randomizeCartridge(cartridge);
            cartridge.classList.remove("is-hovered");
        });

        projectLibrary.appendChild(cartridge);
    });
}

/* PROJECT FILTERING */

const activeFilters = new Set();

function updateProjectFilters() {
    document.querySelectorAll(".filter-button").forEach(button => {
        button.setAttribute(
            "aria-pressed",
            activeFilters.has(button.dataset.filter)
        );
    });

    const resetButton = document.querySelector(".filter-reset");

    if (resetButton) {
        resetButton.hidden = activeFilters.size === 0;
    }

    document.querySelectorAll(".cartridge").forEach(cartridge => {
        const category = cartridge.dataset.category;

        const visible =
            activeFilters.size === 0 ||
            activeFilters.has(category);

        cartridge.style.display = visible ? "" : "none";
    });
}

/* DELEGATED EVENTS - WORKS WITH DYNAMIC HEADER */

document.addEventListener("click", event => {
    const filterButton = event.target.closest(".filter-button");

    if (filterButton) {
        const filter = filterButton.dataset.filter;

        if (activeFilters.has(filter)) {
            activeFilters.delete(filter);
        } else {
            activeFilters.add(filter);
        }

        updateProjectFilters();
        return;
    }

    const resetButton = event.target.closest(".filter-reset");

    if (resetButton) {
        activeFilters.clear();
        updateProjectFilters();
    }
});
