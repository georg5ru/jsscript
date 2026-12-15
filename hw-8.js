const toggleHeadingButton = document.querySelector("[data-toggle-heading]");
const toggleHeading = document.querySelector("#toggle-heading");

toggleHeadingButton.addEventListener("click", () => {
  toggleHeading.hidden = !toggleHeading.hidden;
  toggleHeadingButton.textContent = toggleHeading.hidden ? "Показать" : "Скрыть";
  toggleHeadingButton.setAttribute("aria-expanded", String(!toggleHeading.hidden));
});

const colorButton = document.querySelector("[data-change-color]");
const colorText = document.querySelector("[data-color-text]");

colorButton.addEventListener("click", () => {
  colorText.style.color = "blue";
});

const changeTextButton = document.querySelector("[data-change-text]");
const changeTextHeading = document.querySelector("[data-change-heading]");

changeTextButton.addEventListener("click", () => {
  changeTextHeading.textContent = "Привет, мир!";
});

document.querySelectorAll("[data-task-four] .description").forEach((element) => {
  element.textContent = "Измененный текст";
});

document.querySelectorAll("[data-task-five] .description").forEach((element) => {
  element.textContent = "Новый текст";
});

const addParagraphButton = document.querySelector("[data-add-paragraph]");

addParagraphButton.addEventListener("click", () => {
  const paragraph = document.createElement("p");
  paragraph.className = "play-game";
  paragraph.textContent = "Новый абзац";
  document.body.appendChild(paragraph);
});

const removeParagraphButton = document.querySelector("[data-remove-paragraph]");

removeParagraphButton.addEventListener("click", () => {
  const description = document.querySelector("[data-task-seven] .description");

  if (description) {
    description.remove();
  }
});
