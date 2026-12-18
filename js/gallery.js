const galleryImage = document.querySelector("#gallery-image");
const galleryCounter = document.querySelector("#gallery-counter");
const galleryDescription = document.querySelector("#gallery-description");
const previousButton = document.querySelector("#gallery-previous");
const nextButton = document.querySelector("#gallery-next");

const processToggle = document.querySelector("#process-toggle");
const processSection = document.querySelector("#process-section");
const projectPage = document.querySelector(".project-page");

/* GALLERY DATA */

const gallerySlides = [
    {
        image: "../media/projects/gridbound/screenshots/screenshot-01.webp",
        description: "Gridbound is a game about Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
        image: "../media/projects/gridbound/screenshots/screenshot-02.webp",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam."
    },
    {
        image: "../media/projects/gridbound/screenshots/screenshot-03.webp",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum."
    },
    {
        image: "../media/projects/gridbound/screenshots/screenshot-04.webp",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc."
    },
    {
        image: "../media/projects/gridbound/screenshots/screenshot-05.webp",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec quam felis, ultricies nec, pellentesque eu, pretium quis."
    }
];

/* GALLERY */

if (
    galleryImage &&
    galleryCounter &&
    galleryDescription &&
    previousButton &&
    nextButton
) {
    let currentSlide = 0;
    let autoPlay;

    function showSlide(index) {
        currentSlide = (index + gallerySlides.length) % gallerySlides.length;

        galleryImage.classList.add("is-fading");

        setTimeout(() => {
            const slide = gallerySlides[currentSlide];

            galleryImage.src = slide.image;
            galleryImage.alt = `Gridbound screenshot ${currentSlide + 1}`;

            galleryCounter.textContent = `${currentSlide + 1}/${gallerySlides.length}`;
            galleryDescription.textContent = slide.description;

            galleryImage.classList.remove("is-fading");
        }, 250);
    }

    function startAutoPlay() {
        clearInterval(autoPlay);
        autoPlay = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    previousButton.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startAutoPlay();
    });

    nextButton.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startAutoPlay();
    });

    startAutoPlay();
}

/* PROCESS SECTION */

if (processToggle && processSection && projectPage) {
    processToggle.addEventListener("click", () => {
        const isOpen = processToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            processToggle.setAttribute("aria-expanded", "false");
            processSection.hidden = true;
            return;
        }

        processSection.hidden = false;
        processSection.style.minHeight = `${projectPage.offsetHeight}px`;

        processToggle.setAttribute("aria-expanded", "true");

        requestAnimationFrame(() => {
            processSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    const processSteps = processSection.querySelectorAll(".process-step");
    const processContent = document.querySelector("#process-content");

    function updateProcessContent(selectedStep) {
        processSteps.forEach(item => {
            const selected = item === selectedStep;
            item.classList.toggle("is-selected", selected);
            item.setAttribute("aria-pressed", String(selected));
        });

        if (processContent) {
            processContent.hidden = selectedStep.dataset.step !== "idea";
        }
    }

    processSteps.forEach(step => {
        step.addEventListener("click", () => {
            updateProcessContent(step);
        });
    });

    const initiallySelected = processSection.querySelector(".process-step.is-selected");
    if (initiallySelected) {
        updateProcessContent(initiallySelected);
    }
}
