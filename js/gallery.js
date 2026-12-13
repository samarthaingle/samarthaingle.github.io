
const galleryImage = document.querySelector("#gallery-image");
const galleryCounter = document.querySelector("#gallery-counter");
const previousButton = document.querySelector(".gallery-arrow--previous");
const nextButton = document.querySelector(".gallery-arrow--next");

const screenshots = [
    "screenshot-01.webp",
    "screenshot-02.webp",
    "screenshot-03.webp",
    "screenshot-04.webp",
    "screenshot-05.webp"
];

let currentScreenshot = 0;

function updateGallery() {
    const number = currentScreenshot + 1;

    galleryImage.src = `../media/projects/gridbound/screenshots/${screenshots[currentScreenshot]}`;
    galleryImage.alt = `Gridbound gameplay screenshot ${number}`;
    galleryCounter.textContent =
        `${String(number).padStart(2, "0")} / ${String(screenshots.length).padStart(2, "0")}`;
}

previousButton.addEventListener("click", () => {
    currentScreenshot =
        (currentScreenshot - 1 + screenshots.length) % screenshots.length;

    updateGallery();
});

nextButton.addEventListener("click", () => {
    currentScreenshot = (currentScreenshot + 1) % screenshots.length;

    updateGallery();
});
