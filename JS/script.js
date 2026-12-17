//////////////////////////////////////////
//Мобилна навигация
//////////////////////////////////////////

const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".main-header");

btnNavEl.addEventListener("click", () => {
  headerEl.classList.toggle("nav-open");
});

//////////////////////////////////////////
//Ъпдейтване на годината във footer-a
//////////////////////////////////////////

const yearEl = document.querySelector(".year");
const currentYear = new Date().getFullYear();
yearEl.textContent = currentYear;

//////////////////////////////////////////////////////////////////
// Fixing flexbox gap property missing in some Safari versions
//////////////////////////////////////////////////////////////////

function checkFlexGap() {
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);
  var isSupported = flex.scrollHeight === 1;
  flex.parentNode.removeChild(flex);
  console.log(isSupported);

  if (!isSupported) document.body.classList.add("no-flexbox-gap");
}
checkFlexGap();

//////////////////////////////////////////
//Тъмен режим
//////////////////////////////////////////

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

//////////////////////////////////////////
//Превод на сайта (BG / EN)
//////////////////////////////////////////

const translations = {
  bg: {
    htmlLang: "bg-BG",
    metaDescription:
      "Мартин Дончев е начинаещ разработчик на свободна практика, отворен за нови проекти и сътрудничество в областта на уеб разработката и C#.",
    navLinks: ["За мен", "Качества", "Услуги", "Контакти"],
    themeSwitchAria: "Смяна на темата на сайта",
    langSwitchText: "EN",
    langSwitchAria: "Превключи сайта на английски език",
    mobileNavAria: "Бутон на навигацията за мобилни устройства",

    heroHeading: "Код, който решава проблеми. <br>Дизайн, който се запомня.",
    heroDescription:
      "Аз съм програмист на свободна практика.<br> Разработвам адаптивни уебсайтове с HTML и CSS<br> и функционални софтуерни програми на C# <br> от основата до последния детайл.",
    heroBtnFull: "Свържи се с мен",
    heroBtnOutline: "Научи повече &darr;",
    heroImgAlt: "Снимка на hero секцията",
    statsText: [
      "Започнах да програмирам",
      "Сертификат",
      "Завършен проект",
      "Активни проекта",
    ],

    aboutSubheading: "За мен",
    aboutHeading: "Малко повече за мен и пътя ми в програмирането",
    csharpIconAlt: "Иконката на C#",
    profileImgAlts: [
      "профил карта на Мартин Дончев",
      "профил карта на Мартин Дончев",
    ],
    username: "Мартин Дончев",
    userinfo: "Начинаещ програмист | Студент, ТУ-София | 19 г.",
    profileSubheadings: ["Текущ стак", "В момента уча"],
    aboutTexts: [
      "Здравейте! Казвам се Мартин Дончев, на 19 години, от Плевен, България. Занимавам се с програмиране от една година и в момента уча Информатика и софтуерни науки в ТУ-София.",
      "Най-голям опит имам с разработката на адаптивни уебсайтове с HTML и CSS. В момента фокусът ми е върху разширяване на уменията ми в областта на front-end уеб разработката и програмиране на C#, както и изграждане на солидни основи на JavaScript.",
      "Мечтата ми е да стана full-stack developer и този сайт е първата ми стъпка в тази посока.",
      "Повече за работата ми може да видите в моя GitHub профил.",
    ],
    githubBtn: "Към GitHub",

    qualitiesSubheading: "Качества",
    qualitiesHeading:
      "Качества и принципи, на които базирам работната си етика",
    qualityTitles: [
      "Прецизност",
      "Инженерен подход",
      "Жажда за знания",
      "Организираност",
      "Аналитично мислене",
      "Комуникация",
    ],
    qualityTexts: [
      "Старая се всеки елемент — от подредбата на HTML/CSS кода до крайната визия на екрана — да бъде изпипан и логично структуриран.",
      "Не търся най-бързото и лесно решение, стремежът ми е към създаване на устойчив код, лесен за надграждане в бъдеще.",
      "Надграждам уменията си всеки ден, като вярвам, че усъвършенстването е най-важното качество в програмирането.",
      "Поддържам ред както в структурата на файловете, така и в работния си процес, защото ясната организация води до по-качествен код.",
      "Разбивам сложните задачи на малки стъпки и търся причината зад всеки проблем, вместо да прилагам готови решения без да разбирам замисъла зад тях.",
      "Преди да започна работа, винаги се вслушвам в изискванията, уточнявам приоритетите и изготвям план за действие. Добрите резултати са следствие от добра комуникация.",
    ],

    servicesSubheading: "Услуги",
    servicesHeading: "Какво предлагам",
    serviceTitles: [
      "Адаптивни уебсайтове",
      "Landing страници",
      "Мобилна оптимизация",
      "Поддръжка и обновяване",
    ],
    serviceTexts: [
      "Добре структурирани уебсайтове от нулата с HTML и CSS, които изглеждат и работят еднакво добре на смартфон, таблет, лаптоп и компютър.",
      "Бързи, едностранични сайтове за представяне на конкретен продукт, събитие, услуга или лично портфолио.",
      "Адаптиране на съществуващи страници за мобилни устройства (смартфони и таблети).",
      "Добавяне на нови секции, форми за контакт, текстови промени и корекции по стиловете на статични сайтове.",
    ],

    ctaSubheading: "Контакти",
    ctaHeading: "Попълнете формата или вижте социалните ми мрежи",
    ctaSecondaryHeading: "Нека започнем работа по твоя проект още днес!",
    ctaText:
      "Попълни формата и нека още днес да започнем да работим върху твоя бъдещ проект.",
    fullNameLabel: "Имена",
    fullNamePlaceholder: "Иван Тодоров",
    emailLabel: "Имейл адрес",
    messageLabel: "Съобщение",
    messagePlaceholder: "Разкажете ми повече за проекта или въпроса си...",
    formBtn: "Изпрати",
    ctaImgAria: "Анимиран аватар на Мартин Дончев",

    socialLabels: [
      "GitHub профил",
      "Изпрати имейл",
      "Instagram профил",
      "Discord профил",
    ],
    copyright: "Всички права запазени.",
    footerHeading: "Навигация",
    footerLinks: ["Начало", "За мен", "Качества", "Услуги", "Контакти"],
  },

  en: {
    htmlLang: "en",
    metaDescription:
      "Martin Donchev is a beginner freelance developer, open to work and cooperate on new projects. Every new project is a way to excel his skills and improve the overall quality of his work.",
    navLinks: ["About me", "Qualities", "Services", "Contact"],
    themeSwitchAria: "Toggle site theme",
    langSwitchText: "BG",
    langSwitchAria: "Switch site to Bulgarian",
    mobileNavAria: "Toggle mobile navigation",

    heroHeading: "Code that solves problems. <br>Design that stands out.",
    heroDescription:
      "I am a freelance developer.<br> I build responsive websites with HTML and CSS<br> and functional C# software applications<br> from the ground up to the finest detail.",
    heroBtnFull: "Contact me",
    heroBtnOutline: "Learn more &darr;",
    heroImgAlt: "Hero section illustration",
    statsText: [
      "Started coding",
      "Certificate",
      "Completed project",
      "Active projects",
    ],

    aboutSubheading: "About me",
    aboutHeading: "A bit more about me and my coding journey",
    csharpIconAlt: "C# icon",
    profileImgAlts: [
      "Martin Donchev profile avatar",
      "Martin Donchev profile card",
    ],
    username: "Martin Donchev",
    userinfo: "Beginner Developer | Student, TU-Sofia | 19 y.o.",
    profileSubheadings: ["Current stack", "Currently learning"],
    aboutTexts: [
      "Hello! My name is Martin Donchev, I'm 19 years old, from Pleven, Bulgaria. I've been programming for one year and I'm currently studying Informatics and Software Sciences at TU-Sofia.",
      "I have the most experience in developing responsive websites with HTML and CSS. Currently, my focus is on expanding my skills in front-end web development and C# programming, as well as building solid foundations in JavaScript.",
      "My dream is to become a full-stack developer, and this website is my first step in that direction.",
      "You can see more of my work on my GitHub profile.",
    ],
    githubBtn: "Go to GitHub",

    qualitiesSubheading: "Qualities",
    qualitiesHeading: "Qualities and principles my work ethic is built on",
    qualityTitles: [
      "Precision",
      "Engineering Mindset",
      "Thirst for Knowledge",
      "Organization",
      "Analytical Thinking",
      "Communication",
    ],
    qualityTexts: [
      "I strive for every element — from the structure of the HTML/CSS code to the final look on screen — to be polished and logically organized.",
      "I don't look for the fastest or easiest shortcut; my goal is to write sustainable code that is easy to scale and maintain in the future.",
      "I build on my skills every day, believing that continuous improvement is the most important quality in programming.",
      "I keep order both in my file structure and in my workflow, because clear organization leads to cleaner, higher-quality code.",
      "I break complex tasks down into small steps and look for the root cause behind every issue, rather than applying ready-made solutions without understanding them.",
      "Before starting work, I always listen carefully to the requirements, clarify priorities, and outline an action plan. Great results are the outcome of great communication.",
    ],

    servicesSubheading: "Services",
    servicesHeading: "What I offer",
    serviceTitles: [
      "Responsive Websites",
      "Landing Pages",
      "Mobile Optimization",
      "Maintenance & Updates",
    ],
    serviceTexts: [
      "Well-structured websites built from scratch with HTML and CSS that look and work equally well on smartphones, tablets, laptops, and desktops.",
      "Fast, single-page websites designed to showcase a specific product, event, service, or personal portfolio.",
      "Adapting existing web pages for mobile devices (smartphones and tablets).",
      "Adding new sections, contact forms, text updates, and style fixes for static websites.",
    ],

    ctaSubheading: "Contact",
    ctaHeading: "Fill out the form or check out my social links",
    ctaSecondaryHeading: "Let's start working on your project today!",
    ctaText:
      "Fill out the form and let's start working on your future project today.",
    fullNameLabel: "Full name",
    fullNamePlaceholder: "John Doe",
    emailLabel: "Email address",
    messageLabel: "Message",
    messagePlaceholder: "Tell me more about your project or question...",
    formBtn: "Send",
    ctaImgAria: "Animated avatar of Martin Donchev",

    socialLabels: [
      "GitHub profile",
      "Send email",
      "Instagram profile",
      "Discord profile",
    ],
    copyright: "All rights reserved.",
    footerHeading: "Navigation",
    footerLinks: ["Home", "About me", "Qualities", "Services", "Contact"],
  },
};

const setText = (selector, value) => {
  const el = document.querySelector(selector);
  if (el) el.textContent = value;
};

const setHTML = (selector, value) => {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = value;
};

const setTextList = (selector, values) => {
  const elements = document.querySelectorAll(selector);
  elements.forEach((el, index) => {
    if (values[index] !== undefined) el.textContent = values[index];
  });
};

const setAttr = (selector, attr, value) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

const setAttrList = (selector, attr, values) => {
  const elements = document.querySelectorAll(selector);
  elements.forEach((el, index) => {
    if (values[index] !== undefined) el.setAttribute(attr, values[index]);
  });
};

const langSwitch = document.querySelector(".lang-switch");
let currentLang = localStorage.getItem("lang") === "en" ? "en" : "bg";

const applyLanguage = (lang) => {
  const t = translations[lang];
  if (!t) return;

  document.documentElement.lang = t.htmlLang;
  setAttr('meta[name="description"]', "content", t.metaDescription);

  // Header & navigation
  setTextList(".main-nav-link", t.navLinks);
  setAttr(".theme-switch", "aria-label", t.themeSwitchAria);
  setText(".lang-switch", t.langSwitchText);
  setAttr(".lang-switch", "aria-label", t.langSwitchAria);
  setAttr(".btn-mobile-nav", "aria-label", t.mobileNavAria);

  // Hero section
  setHTML(".heading-primary", t.heroHeading);
  setHTML(".hero-description", t.heroDescription);
  setText(".hero-text-box .btn--full", t.heroBtnFull);
  setHTML(".hero-text-box .btn--outline", t.heroBtnOutline);
  setAttr(".hero-img", "alt", t.heroImgAlt);
  setTextList(".stats-text", t.statsText);

  // About me section
  setText("#about-me .subheading", t.aboutSubheading);
  setText("#about-me .secondary-heading", t.aboutHeading);
  setAttr(".my-icon", "alt", t.csharpIconAlt);
  setAttrList(".profile-card-img", "alt", t.profileImgAlts);
  setText(".username", t.username);
  setText(".userinfo", t.userinfo);
  setTextList(".profile-card-subheading", t.profileSubheadings);
  setTextList(".about-me-text", t.aboutTexts);

  // Обновява само текста в бутона, без да изтрива <ion-icon>
  const githubBtn = document.querySelector(".about-me-description .btn--full");
  if (githubBtn) {
    const textNode = Array.from(githubBtn.childNodes).find(
      (node) =>
        node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0,
    );
    if (textNode) {
      textNode.textContent = `${t.githubBtn} `;
    } else {
      githubBtn.innerHTML = `${t.githubBtn} <ion-icon name="arrow-up-right-box-outline"></ion-icon>`;
    }
  }

  // Qualities section
  setText("#qualities .subheading", t.qualitiesSubheading);
  setText("#qualities .secondary-heading", t.qualitiesHeading);
  setTextList(".quality-title", t.qualityTitles);
  setTextList(".quality-text", t.qualityTexts);

  // Services section
  setText("#services .subheading", t.servicesSubheading);
  setText("#services .secondary-heading", t.servicesHeading);
  setTextList(".service-title", t.serviceTitles);
  setTextList(".service-text", t.serviceTexts);

  // CTA section
  setText("#cta .subheading", t.ctaSubheading);
  setText("#cta .secondary-heading", t.ctaHeading);
  setText(".cta .heading-secondary", t.ctaSecondaryHeading);
  setText(".cta-text", t.ctaText);
  setText('label[for="full-name"]', t.fullNameLabel);
  setAttr("#full-name", "placeholder", t.fullNamePlaceholder);
  setText('label[for="email"]', t.emailLabel);
  setText('label[for="message"]', t.messageLabel);
  setAttr("#message", "placeholder", t.messagePlaceholder);
  setText(".btn--form", t.formBtn);
  setAttr(".cta-img-box", "aria-label", t.ctaImgAria);

  // Footer
  setAttrList(".social-link", "aria-label", t.socialLabels);
  setHTML(
    ".copyright",
    `&copy; <span class="year">${currentYear}</span> Martin Donchev. ${t.copyright}`,
  );
  setText(".footer-heading", t.footerHeading);
  setTextList(".footer-links", t.footerLinks);

  currentLang = lang;
  localStorage.setItem("lang", lang);
};

applyLanguage(currentLang);

if (langSwitch) {
  langSwitch.addEventListener("click", () => {
    const nextLang = currentLang === "bg" ? "en" : "bg";
    applyLanguage(nextLang);
  });
}

//////////////////////////////////////////
//Плавно скролване
//////////////////////////////////////////

const allLinks = document.querySelectorAll("a:link");

allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    e.preventDefault();

    //Връща в началото на страницата
    if (href === "#") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    //Скролва до другите линкове
    if (href !== "#") {
      const sectionEl = document.querySelector(href);
      if (sectionEl) sectionEl.scrollIntoView({ behavior: "smooth" });
    }

    //Затваряне на мобилната навигация
    if (link.classList.contains("main-nav-link")) {
      headerEl.classList.remove("nav-open");
    }
  });
});
