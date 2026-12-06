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

function selectFragrance(value) {
  const fragrance = fragrances[value];
  if (!fragrance) {
    selectedScent.textContent = "";
  } else {
    selectedScent.textContent = fragrance.notes;
  }

}

scentSelect.addEventListener("change", () => selectFragrance(scentSelect.value));

selectFragrance(scentSelect.value);
