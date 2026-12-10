const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function closeMenu() {
  nav?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}

menuButton?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("open") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

const languageButton = document.querySelector(".language-toggle");
let language = "pt";

languageButton?.addEventListener("click", () => {
  language = language === "pt" ? "en" : "pt";
  document.documentElement.lang = language;

  document.querySelectorAll("[data-pt][data-en]").forEach(element => {
    element.innerHTML = element.dataset[language];
  });

  languageButton.textContent = language === "pt" ? "EN" : "PT";
  languageButton.setAttribute(
    "aria-label",
    language === "pt" ? "Switch language to English" : "Mudar idioma para português"
  );
});

const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
