const WHATSAPP_NUMBER = "917404627016";

document.documentElement.classList.add("js");

// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

// Forms open WhatsApp with the visitor's details already typed in.
// The visitor still has to press Send in WhatsApp.
document.querySelectorAll("form[data-whatsapp]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const lines = [form.dataset.whatsapp];
    new FormData(form).forEach((value, name) => {
      if (value.trim()) lines.push(`${name}: ${value.trim()}`);
    });
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  });
});

// Keep the home banner still for visitors who ask for less motion.
const video = document.querySelector(".hero video");
if (video && matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.removeAttribute("autoplay");
  video.pause();
}
