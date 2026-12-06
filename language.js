const siteLanguage = (() => {
  const root = document.documentElement;
  const select = document.getElementById('languageSelect');
  const storageKey = 'cripping-space-language';
  const originals = new Map();
  const bindings = [
    ['data-i18n', element => element.textContent, (element, value) => { element.textContent = value; }],
    ['data-i18n-html', element => element.innerHTML, (element, value) => { element.innerHTML = value; }],
    ...['aria-label', 'placeholder'].map(attribute => [
      `data-i18n-${attribute}`,
      element => element.getAttribute(attribute),
      (element, value) => element.setAttribute(attribute, value)
    ])
  ].flatMap(([attribute, read, write]) =>
    Array.from(document.querySelectorAll(`[${attribute}]`), element => {
      const key = element.getAttribute(attribute);
      originals.set(key, read(element));
      return () => write(element, translate(key));
    })
  );
  const supported = new Set(Array.from(select.options, option => option.value));
  const defaultThemes = { system: 'System', dark: 'Dark', light: 'Light' };
  let language;
  let preference;

  function browserLanguage() {
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
    return preferences
      .map(tag => tag?.toLowerCase().split('-')[0])
      .find(code => supported.has(code)) ?? 'en';
  }

  function translate(key, english = originals.get(key), ...args) {
    const message = SITE_TRANSLATIONS[language]?.text[key] ?? english;
    return args.length ? message.replace(/\{(\d+)\}/g, (_, index) => args[index]) : message;
  }

  function applyLanguage(code) {
    if (language === code) return;
    language = code;
    root.lang = code;
    select.value = code;
    bindings.forEach(update => update());
    document.dispatchEvent(new Event('site-language-change'));
  }

  try {
    const saved = localStorage.getItem(storageKey);
    if (supported.has(saved)) preference = saved;
  } catch {
    // Language selection is also available without storage.
  }

  select.addEventListener('change', () => {
    preference = select.value;
    try {
      localStorage.setItem(storageKey, preference);
    } catch {
      // Keep using the selected language on this page.
    }
    applyLanguage(preference);
  });
  window.addEventListener('languagechange', () => {
    if (!preference) applyLanguage(browserLanguage());
  });

  applyLanguage(preference ?? browserLanguage());
  document.getElementById('footerControls').hidden = false;

  return {
    text: translate,
    game(game) { return { ...game, ...SITE_TRANSLATIONS[language]?.games?.[game.id] }; },
    get themes() { return SITE_TRANSLATIONS[language]?.themes ?? defaultThemes; }
  };
})();
