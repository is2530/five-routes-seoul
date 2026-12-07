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
const selectedScent = document.querySelector(".selected-scent");
const productImage = document.querySelector("#product-main-image");
const galleryButtons = [...document.querySelectorAll(".render-thumb")];

function showFragranceImage(button) {
  if (!button || !productImage) return;

  productImage.src = button.dataset.image;
  productImage.alt = button.dataset.alt;
  galleryButtons.forEach((item) => {
    item.setAttribute("aria-pressed", String(item === button));
  });
}

function selectFragrance(value) {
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

scentSelect.addEventListener("change", () => selectFragrance(scentSelect.value));
galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    scentSelect.value = button.dataset.scent;
    selectFragrance(scentSelect.value);
  });
});

selectFragrance(scentSelect.value);
