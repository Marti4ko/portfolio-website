// Dark mode setup
let darkmode = localStorage.getItem("darkmode");
const themeSwitch = document.querySelector(".theme-switch");
const themeImages = document.querySelectorAll("img[data-dark]");

const updateThemeImages = (isDark) => {
  themeImages.forEach((img) => {
    img.src = isDark ? img.dataset.dark : img.dataset.light;
  });
};

const enableDarkmode = () => {
  document.body.classList.add("darkmode");
  localStorage.setItem("darkmode", "active");
  updateThemeImages(true);
};

const disableDarkmode = () => {
  document.body.classList.remove("darkmode");
  localStorage.removeItem("darkmode");
  updateThemeImages(false);
};

if (darkmode === "active") enableDarkmode();

themeSwitch.addEventListener("click", () => {
  darkmode = localStorage.getItem("darkmode");
  darkmode !== "active" ? enableDarkmode() : disableDarkmode();
});
