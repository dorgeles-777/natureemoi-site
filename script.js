(() => {
  const preview = document.querySelector("#plant-preview");
  if (!preview) return;

  const cards = [...document.querySelectorAll(".plant-card")];
  const image = preview.querySelector("#preview-image");
  const name = preview.querySelector("#preview-name");
  const price = preview.querySelector("#preview-price");
  let activeIndex = 0;

  function displayPlant(index) {
    activeIndex = (index + cards.length) % cards.length;
    const card = cards[activeIndex];
    image.src = card.dataset.image;
    image.alt = card.dataset.name;
    name.textContent = card.dataset.name;
    price.textContent = card.dataset.price;
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      displayPlant(index);
      preview.showModal();
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        displayPlant(index);
        preview.showModal();
      }
    });
  });

  preview.querySelector(".preview-close").addEventListener("click", () => preview.close());
  preview.querySelector(".preview-prev").addEventListener("click", () => displayPlant(activeIndex - 1));
  preview.querySelector(".preview-next").addEventListener("click", () => displayPlant(activeIndex + 1));

  preview.addEventListener("click", (event) => {
    if (event.target === preview) preview.close();
  });

  preview.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") displayPlant(activeIndex - 1);
    if (event.key === "ArrowRight") displayPlant(activeIndex + 1);
  });
})();