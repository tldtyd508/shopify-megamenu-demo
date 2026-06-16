const header = document.querySelector("#header");
const logoText = document.querySelector("#logo-text");
const mobileToggle = document.querySelector("#mobile-toggle");

window.addEventListener("scroll", () => {
  const compact = window.scrollY > 80;
  header.classList.toggle("compact", compact);
  logoText.textContent = compact ? "B." : "BRAND";
});

mobileToggle.addEventListener("click", () => {
  header.classList.toggle("mobile-open");
});

