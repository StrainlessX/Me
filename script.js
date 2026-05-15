const accordionItems = document.querySelectorAll(".accordion-item");
const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

accordionItems.forEach((item) => {
  const header = item.querySelector(".accordion-header");

  header.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "cn" : "en";

  const translatableElements = document.querySelectorAll("[data-en][data-cn]");

  translatableElements.forEach((element) => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageToggle.textContent = currentLanguage === "en" ? "中文" : "English";

  document.documentElement.lang = currentLanguage === "en" ? "en" : "zh-CN";
});