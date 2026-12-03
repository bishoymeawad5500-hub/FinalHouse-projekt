
// MOBILE MENU

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});


// IMAGE GALLERY

const items = [...document.querySelectorAll(".gallery-item")];

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const caption = lightbox.querySelector(".lightbox-caption");

let current = 0;


// SHOW IMAGE

function showImage(index) {
  current = (index + items.length) % items.length;

  const item = items[current];

  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector("img").alt;

  caption.textContent =
    item.querySelector("b").textContent;
}


// OPEN IMAGE

function openLightbox(index) {
  showImage(index);

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  lightbox.querySelector(".lightbox-close").focus();
}


// CLOSE IMAGE

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}


// CLICK ON GALLERY IMAGES

items.forEach((item, index) => {
  item.addEventListener("click", () => {
    openLightbox(index);
  });
});


// CLOSE BUTTON

lightbox.querySelector(".lightbox-close")
  .addEventListener("click", closeLightbox);


// PREVIOUS IMAGE

lightbox.querySelector(".lightbox-prev")
  .addEventListener("click", () => {
    showImage(current - 1);
  });


// NEXT IMAGE

lightbox.querySelector(".lightbox-next")
  .addEventListener("click", () => {
    showImage(current + 1);
  });


// CLICK OUTSIDE IMAGE TO CLOSE

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});


// KEYBOARD CONTROLS

document.addEventListener("keydown", event => {

  if (!lightbox.classList.contains("open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showImage(current - 1);
  }

  if (event.key === "ArrowRight") {
    showImage(current + 1);
  }

});
