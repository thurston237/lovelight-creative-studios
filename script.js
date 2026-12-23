
const menuButton = document.querySelector(".menu");
const nav = document.querySelector(".header nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// LOVELIGHT BUSINESS WHATSAPP
const LOVELIGHT_WHATSAPP_NUMBER = "27763080619";

// PHOTOGRAPHY GALLERY FILTERS
const filterButtons = document.querySelectorAll(".gallery-filter");
const galleryTiles = document.querySelectorAll(".photo-tile");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.toggle("active", item === button);
    });

    galleryTiles.forEach(tile => {
      tile.hidden =
        filter !== "all" &&
        tile.dataset.category !== filter;
    });
  });
});

// PHOTOGRAPHY BOOKING FORM
const bookingForm = document.getElementById("booking-form");
const feedback = document.getElementById("form-feedback");

if (bookingForm) {
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);

    const lines = [
      "Hello Lovelight Creative Studios!",
      "I would like to enquire about photography.",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Preferred date: ${data.get("date") || "Flexible"}`,
      `Details: ${data.get("message") || "To be discussed"}`,
      "",
      "Please let me know about availability and booking."
    ];

    const url =
      `https://wa.me/${LOVELIGHT_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

    window.open(url, "_blank", "noopener,noreferrer");

    feedback.textContent =
      "Your enquiry has been prepared in WhatsApp. Please press Send in WhatsApp to submit it. Your booking is not confirmed until Lovelight responds.";
  });
}

// FILM / MOTION VIDEO ENQUIRY FORM
const filmForm = document.getElementById("film-form");
const filmFeedback = document.getElementById("film-form-feedback");

if (filmForm) {
  filmForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!filmForm.reportValidity()) return;

    const data = new FormData(filmForm);

    const lines = [
      "Hello Lovelight Creative Studios!",
      "I would like to request a video production quote.",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone")}`,
      `Project type: ${data.get("project")}`,
      `Preferred filming date: ${data.get("date") || "Flexible / to be discussed"}`,
      `Project location: ${data.get("location") || "To be discussed"}`,
      `Estimated video length: ${data.get("length") || "Not sure yet"}`,
      `Project details: ${data.get("details") || "To be discussed"}`,
      "",
      "Please contact me to discuss availability and pricing."
    ];

    const url =
      `https://wa.me/${LOVELIGHT_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

    window.open(url, "_blank", "noopener,noreferrer");

    filmFeedback.textContent =
      "Your video enquiry has been prepared in WhatsApp. Please press Send to submit it. Lovelight will contact you to discuss the project and pricing.";
  });
}
