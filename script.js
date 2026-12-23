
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
