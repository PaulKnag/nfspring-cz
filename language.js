// Both pages have a complete Czech version in the HTML.
function initLanguages(english, onChange) {
  const buttons = document.querySelectorAll("[data-lang]");
  const localized = Array.from(document.querySelectorAll("[data-i18n]"), (element) => {
    const { attr, i18n } = element.dataset;
    const cs = attr ? element.getAttribute(attr) : element.textContent;
    return { element, attr, cs, en: english[i18n] ?? cs };
  });

  function applyLanguage(lang) {
    for (const item of localized) {
      if (item.attr) item.element.setAttribute(item.attr, item[lang]);
      else item.element.textContent = item[lang];
    }
    document.documentElement.lang = lang;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
    onChange?.(lang);
  }

  function savedLanguage() {
    try { return localStorage.getItem("nfspring_lang") === "en" ? "en" : "cs"; }
    catch { return "cs"; }
  }

  applyLanguage(savedLanguage());
  for (const button of buttons) {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.lang);
      try { localStorage.setItem("nfspring_lang", button.dataset.lang); } catch { /* Private browsing */ }
    });
  }
  // The other page may have changed language while this one was in the back/forward cache.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted && savedLanguage() !== document.documentElement.lang) {
      applyLanguage(savedLanguage());
    }
  });
}
