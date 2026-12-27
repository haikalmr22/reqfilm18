const ADMIN_WA = "6285139472830";

const statusForm = document.getElementById("statusForm");

function openWhatsApp(message) {
  const url = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

statusForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!statusForm.reportValidity()) return;

  const code = document.getElementById("requestCode").value.trim();
  const message = [
    "Halo admin GDRIVE FILM, saya ingin menanyakan status request.",
    "",
    `Kode request: ${code}`,
    "",
    "Mohon informasikan perkembangan request saya. Terima kasih."
  ].join("\n");

  openWhatsApp(message);
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
