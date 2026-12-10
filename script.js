const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

const languageButton = document.querySelector(".language-toggle");
let language = "pt";
languageButton?.addEventListener("click", () => {
  language = language === "pt" ? "en" : "pt";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-pt][data-en]").forEach(element => {
    element.innerHTML = element.dataset[language];
  });
  languageButton.textContent = language === "pt" ? "EN" : "PT";
});

document.querySelector("#year").textContent = new Date().getFullYear();
