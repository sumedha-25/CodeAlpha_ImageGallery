const galleryItems = Array.from(document.querySelectorAll(".gallery-card"));
const imageButtons = Array.from(document.querySelectorAll(".image-button"));
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
const resultCount = document.querySelector(".result-count");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxTitle = document.querySelector(".lightbox-title");
const lightboxCategory = document.querySelector(".lightbox-category");
const closeButton = document.querySelector(".lightbox-close");
const previousButton = document.querySelector(".previous");
const nextButton = document.querySelector(".next");

let visibleItems = [...galleryItems];
let currentIndex = 0;
let lastFocusedElement = null;

function getImageDetails(card) {
  const image = card.querySelector("img");
  const title = card.querySelector(".card-overlay span").textContent;
  const category = card.dataset.category;

  return {
    src: image.src,
    alt: image.alt,
    title,
    category: category.charAt(0).toUpperCase() + category.slice(1)
  };
}

function updateResultCount(filter) {
  const count = visibleItems.length;
  const label = count === 1 ? "image" : "images";

  resultCount.textContent = filter === "all"
    ? `Showing all ${count} ${label}`
    : `Showing ${count} ${filter} ${label}`;
}

function applyFilter(filter) {
  visibleItems = galleryItems.filter((card) => {
    const shouldShow = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("hidden", !shouldShow);
    return shouldShow;
  });

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });

  updateResultCount(filter);
}

function showLightbox(index) {
  currentIndex = index;
  const details = getImageDetails(visibleItems[currentIndex]);

  lightboxImage.src = details.src;
  lightboxImage.alt = details.alt;
  lightboxTitle.textContent = details.title;
  lightboxCategory.textContent = details.category;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lightboxImage.src = "";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function moveLightbox(direction) {
  currentIndex += direction;

  if (currentIndex < 0) {
    currentIndex = visibleItems.length - 1;
  }

  if (currentIndex >= visibleItems.length) {
    currentIndex = 0;
  }

  showLightbox(currentIndex);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyFilter(button.dataset.filter);
  });
});

imageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCard = button.closest(".gallery-card");
    const selectedIndex = visibleItems.indexOf(selectedCard);

    lastFocusedElement = button;
    showLightbox(selectedIndex);
  });
});

closeButton.addEventListener("click", closeLightbox);
previousButton.addEventListener("click", () => moveLightbox(-1));
nextButton.addEventListener("click", () => moveLightbox(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  const isLightboxOpen = lightbox.classList.contains("open");

  if (!isLightboxOpen) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

applyFilter("all");