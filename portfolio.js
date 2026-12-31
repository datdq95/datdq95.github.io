(() => {
  "use strict";

  const root = document.documentElement;
  const languageButtons = [...document.querySelectorAll("[data-lang]")];
  const translatable = [...document.querySelectorAll("[data-vi]")];
  const english = new Map(translatable.map(element => [element, element.textContent]));
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const navLinks = [...nav.querySelectorAll("a")];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute("href")));
  const descriptions = {
    en: "Dao Quang Dat is a Senior Unity Developer specializing in game architecture, reusable systems, rapid prototyping and AI-assisted development.",
    vi: "Hồ sơ Dao Quang Dat, Senior Unity Developer chuyên về kiến trúc game, hệ thống tái sử dụng, tạo mẫu nhanh và phát triển có AI hỗ trợ."
  };
  const cvFiles = { en: "Dao_Quang_Dat_CV_EN.pdf", vi: "Dao_Quang_Dat_CV_VI.pdf" };

  function setLanguage(language) {
    const lang = language === "vi" ? "vi" : "en";
    root.lang = lang;
    translatable.forEach(element => {
      element.textContent = lang === "vi" ? element.dataset.vi : english.get(element);
    });
    languageButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    document.querySelectorAll("[data-cv]").forEach(link => {
      link.href = cvFiles[lang];
      link.download = cvFiles[lang];
    });
    document.querySelector('meta[name="description"]').content = descriptions[lang];
    document.querySelector('meta[property="og:description"]').content = descriptions[lang];
    nav.setAttribute("aria-label", lang === "vi" ? "Điều hướng chính" : "Main navigation");
  }

  function closeMenu() {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  let saved = "en";
  try { saved = localStorage.getItem("portfolio-lang") || "en"; } catch (_) { /* Storage may be unavailable. */ }
  setLanguage(saved);
  root.classList.add("js");

  languageButtons.forEach(button => button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem("portfolio-lang", button.dataset.lang); } catch (_) { /* Storage may be unavailable. */ }
  }));
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      menuButton.focus();
    }
  });
  window.matchMedia("(min-width: 801px)").addEventListener("change", closeMenu);

  function updateCurrentSection() {
    const offset = document.querySelector(".site-header").offsetHeight + 35;
    let current = -1;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= offset) current = index;
    });
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections.length - 1;
    }
    navLinks.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  let scheduled = false;
  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(() => { updateCurrentSection(); scheduled = false; });
    }
  }, { passive: true });
  window.addEventListener("resize", updateCurrentSection);
  updateCurrentSection();
})();
