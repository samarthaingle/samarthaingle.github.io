
const projectLibrary = document.querySelector(".project-library");

if (projectLibrary) {
    projects.forEach(project => {
        const cartridge = document.createElement("a");

        cartridge.className = "cartridge";
        cartridge.href = project.page;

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

        projectLibrary.appendChild(cartridge);
    });
}
