(() => {
  const root = document.documentElement;
  const languageButtons = document.querySelectorAll('[data-set-language]');
  const images = Array.from(document.querySelectorAll('[data-alt-en]'), image => ({
    image,
    es: image.alt,
    en: image.dataset.altEn
  }));
  const themeButton = document.querySelector('#theme');

  function readPreference(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The controls also work when the browser blocks storage.
    }
  }

  function setLanguage(language) {
    root.lang = language;
    document.title = language === 'en'
      ? 'Week 06 · Electronics design, inputs and outputs · APIA'
      : 'Semana 06 · Diseño electrónico, entradas y salidas · APIA';
    for (const button of languageButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.setLanguage === language));
    }
    for (const entry of images) {
      entry.image.alt = entry[language];
    }
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  setLanguage(readPreference('apia-language') === 'en' ? 'en' : 'es');
  setTheme(readPreference('apia-theme') === 'dark' ? 'dark' : 'light');

  for (const button of languageButtons) {
    button.addEventListener('click', () => {
      const language = button.dataset.setLanguage;
      setLanguage(language);
      savePreference('apia-language', language);
    });
  }

  themeButton.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    savePreference('apia-theme', theme);
  });
})();
