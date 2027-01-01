const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const shots = [...document.querySelectorAll("[data-full]")];
let activeIndex = 0;
function showImage(index) {
  activeIndex = (index + shots.length) % shots.length;
  lightboxImage.src = shots[activeIndex].dataset.full;
  lightboxImage.alt = shots[activeIndex].querySelector("img").alt;
}
function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}
shots.forEach((shot, index) => shot.addEventListener("click", () => {
  showImage(index);
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}));
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(activeIndex - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(activeIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(activeIndex - 1);
  if (event.key === "ArrowRight") showImage(activeIndex + 1);
});
