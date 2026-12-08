const fragrances = {
  "frost-pine": {
    name: "FROST PINE",
    notes: "소나무 · 전나무",
  },
  verdant: {
    name: "VERDANT",
    notes: "편백 · 풀 · 시더우드",
  },
  "spiced-root": {
    name: "SPICED ROOT",
    notes: "쑥 · 흙 · 인삼",
  },
  "salt-veil": {
    name: "SALT VEIL",
    notes: "씨솔트 · 세이지",
  },
  "citron-bloom": {
    name: "CITRON BLOOM",
    notes: "유자 · 녹차",
  },
};

const scentSelect = document.querySelector("#scent-option");
const scentPicker = document.querySelector("#scent-picker");
const scentOptionsList = document.querySelector("#scent-options");
const scentPickerValue = document.querySelector("#scent-picker-value");
const scentPickerOptions = [...scentOptionsList.querySelectorAll('[role="option"]')];
const selectedScent = document.querySelector(".selected-scent");
const productImage = document.querySelector("#product-main-image");
const galleryButtons = [...document.querySelectorAll(".render-thumb")];
let activeScentIndex = 0;

function showFragranceImage(button) {
  if (!button || !productImage) return;

  productImage.src = button.dataset.image;
  productImage.alt = button.dataset.alt;
  galleryButtons.forEach((item) => {
    item.setAttribute("aria-pressed", String(item === button));
  });
}

function selectFragrance(value) {
  syncScentPicker();
  const fragrance = fragrances[value];
  if (!fragrance) {
    selectedScent.textContent = "";
    showFragranceImage(galleryButtons[0]);
  } else {
    selectedScent.textContent = fragrance.notes;
    const imageButton = galleryButtons.find((button) => button.dataset.scent === value);
    showFragranceImage(imageButton);
  }
}

function syncScentPicker() {
  scentPickerValue.textContent = scentSelect.options[scentSelect.selectedIndex].textContent;
  scentPickerValue.lang = scentSelect.selectedIndex === 0 ? "ko" : "en";
  scentPickerOptions.forEach((option, index) => {
    option.setAttribute("aria-selected", String(index === scentSelect.selectedIndex));
  });
}

function setActiveScentOption(index) {
  activeScentIndex = (index + scentPickerOptions.length) % scentPickerOptions.length;
  scentPickerOptions.forEach((option, optionIndex) => {
    option.classList.toggle("is-active", optionIndex === activeScentIndex);
  });
  scentPicker.setAttribute("aria-activedescendant", scentPickerOptions[activeScentIndex].id);
  scentPickerOptions[activeScentIndex].scrollIntoView({ block: "nearest" });
}

function openScentOptions() {
  scentOptionsList.hidden = false;
  scentPicker.setAttribute("aria-expanded", "true");
  setActiveScentOption(scentSelect.selectedIndex);
}

function closeScentOptions() {
  scentOptionsList.hidden = true;
  scentPicker.setAttribute("aria-expanded", "false");
  scentPicker.removeAttribute("aria-activedescendant");
  scentPickerOptions.forEach((option) => option.classList.remove("is-active"));
}

function chooseScentOption(index) {
  scentSelect.selectedIndex = index;
  closeScentOptions();
  scentSelect.dispatchEvent(new Event("change", { bubbles: true }));
  scentPicker.focus();
}

scentPicker.addEventListener("click", () => {
  if (scentOptionsList.hidden) {
    openScentOptions();
  } else {
    closeScentOptions();
  }
});

scentPicker.addEventListener("keydown", (event) => {
  const isExpanded = !scentOptionsList.hidden;

  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (!isExpanded) {
      openScentOptions();
    } else {
      setActiveScentOption(activeScentIndex + (event.key === "ArrowDown" ? 1 : -1));
    }
  } else if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    if (!isExpanded) openScentOptions();
    setActiveScentOption(event.key === "Home" ? 0 : scentPickerOptions.length - 1);
  } else if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    if (isExpanded) {
      chooseScentOption(activeScentIndex);
    } else {
      openScentOptions();
    }
  } else if (event.key === "Escape" && isExpanded) {
    event.preventDefault();
    closeScentOptions();
  } else if (event.key === "Tab" && isExpanded) {
    closeScentOptions();
  }
});

scentOptionsList.addEventListener("pointermove", (event) => {
  const option = event.target.closest('[role="option"]');
  if (option) setActiveScentOption(Number(option.dataset.index));
});

scentOptionsList.addEventListener("click", (event) => {
  const option = event.target.closest('[role="option"]');
  if (option) chooseScentOption(Number(option.dataset.index));
});

document.addEventListener("pointerdown", (event) => {
  if (!scentPicker.contains(event.target) && !scentOptionsList.contains(event.target)) {
    closeScentOptions();
  }
});

scentSelect.addEventListener("change", () => selectFragrance(scentSelect.value));
galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    scentSelect.value = button.dataset.scent;
    selectFragrance(scentSelect.value);
  });
});

selectFragrance(scentSelect.value);
