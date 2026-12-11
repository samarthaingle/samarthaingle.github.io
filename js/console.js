
const powerButton = document.querySelector(".power-button");
const powerLight = document.querySelector(".power-light");

powerButton.addEventListener("click", () => {
    const isOn = powerLight.classList.toggle("is-on");
    powerButton.setAttribute("aria-pressed", isOn);
});
