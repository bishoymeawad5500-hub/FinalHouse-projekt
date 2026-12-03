
// ==================================
// MOBILMENY
// ==================================

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  menuButton.textContent = isOpen ? "×" : "☰";

  menuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});

nav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");

    menuButton.textContent = "☰";

    menuButton.setAttribute("aria-expanded", "false");

  });

});


// ==================================
// BILDSPEL
// ==================================

const galleryItems = [
  ...document.querySelectorAll(".gallery-item")
];

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const caption = lightbox.querySelector(".lightbox-caption");

let currentImage = 0;


// VISA BILD

function showImage(index) {

  currentImage =
    (index + galleryItems.length) % galleryItems.length;

  const item = galleryItems[currentImage];

  lightboxImage.src = item.dataset.full;

  lightboxImage.alt =
    item.querySelector("img").alt;

  caption.textContent =
    item.querySelector("b").textContent;

}


// ÖPPNA BILD

function openLightbox(index) {

  showImage(index);

  lightbox.classList.add("open");

  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

}


// STÄNG BILD

function closeLightbox() {

  lightbox.classList.remove("open");

  lightbox.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}


// KLICKA PÅ GALLERI

galleryItems.forEach((item, index) => {

  item.addEventListener("click", () => {

    openLightbox(index);

  });

});


// STÄNGKNAPP

lightbox.querySelector(".lightbox-close")
  .addEventListener("click", closeLightbox);


// FÖREGÅENDE BILD

lightbox.querySelector(".lightbox-prev")
  .addEventListener("click", () => {

    showImage(currentImage - 1);

  });


// NÄSTA BILD

lightbox.querySelector(".lightbox-next")
  .addEventListener("click", () => {

    showImage(currentImage + 1);

  });


// KLICKA UTANFÖR BILDEN

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {

    closeLightbox();

  }

});


// TANGENTBORD

document.addEventListener("keydown", event => {

  if (!lightbox.classList.contains("open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showImage(currentImage - 1);
  }

  if (event.key === "ArrowRight") {
    showImage(currentImage + 1);
  }

});


// ==================================
// SMOOTH SCROLL
// ==================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

});
