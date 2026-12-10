const imageViewer = document.getElementById("image-viewer");
const fullSizeImage = imageViewer.querySelector("img");
const closeImageViewer = document.getElementById("image-viewer-close");

document.querySelectorAll("img").forEach((image) => {
  image.classList.add("image-viewer-trigger");
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", `View full-size image: ${image.alt}`);
});

function openImageViewer(image) {
  fullSizeImage.src = image.currentSrc || image.src;
  fullSizeImage.alt = image.alt;
  imageViewer.showModal();
}

document.addEventListener("click", (event) => {
  const image = event.target.closest("img.image-viewer-trigger");
  if (image) {
    openImageViewer(image);
  }
});

document.addEventListener("keydown", (event) => {
  const image = event.target.closest("img.image-viewer-trigger");
  if (image && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openImageViewer(image);
  }
});

closeImageViewer.addEventListener("click", () => imageViewer.close());

imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) {
    imageViewer.close();
  }
});
