/* Shared language layer for the eight interactive game pages. */
const GameI18n = (() => {
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const registered = new Map();
  const contentText = { en: new Map(), de: new Map() };
  const uiText = { en: new Map(), de: new Map() };
  const reverseText = new Map();
  const language = () => document.documentElement.lang;

  function pair(source, target, map) {
    if (typeof source === 'string' && typeof target === 'string') {
      map.set(source, target);
      reverseText.set(target, source);
    } else if (Array.isArray(source) && Array.isArray(target)) {
      source.forEach((value, index) => pair(value, target[index], map));
    } else if (source && target && typeof source === 'object' && typeof target === 'object') {
      Object.keys(source).forEach(key => pair(source[key], target[key], map));
    }
  }

  function content(source) {
    const id = source.id;
    for (const code of ['en', 'de']) pair(source, GAME_CONTENT_TRANSLATIONS[code][id], contentText[code]);
    return new Proxy(source, {
      get(target, key) {
        return (GAME_CONTENT_TRANSLATIONS[language()]?.[id]?.[key] ?? target[key]);
      }
    });
  }

  function translate(value, code = language()) {
    const source = reverseText.get(value) ?? value;
    if (code === 'tr') return source;
    const direct = contentText[code]?.get(source) ?? uiText[code]?.get(source);
    if (direct) return direct;
    const number = source.match(/^OYUN (\d{2}) \/ 08$/);
    if (number) return `${code === 'de' ? 'SPIEL' : 'GAME'} ${number[1]} / 08`;
    const count = source.match(/^Yazılı yanıtlar: ([\d.,]+) \/ 10\.000 karakter$/);
    if (count) return code === 'de' ? `Geschriebene Antworten: ${count[1]} / 10.000 Zeichen` : `Written answers: ${count[1]} / 10,000 characters`;
    const files = source.match(/^(\d+) dosya eklendi\.$/);
    if (files) return code === 'de' ? `${files[1]} Datei(en) hinzugefügt.` : `${files[1]} file(s) added.`;
    const fileAction = source.match(/^(.+) (dosyasını kaldır|ses kaydını dinle)$/);
    if (fileAction) {
      const action = fileAction[2] === 'dosyasını kaldır'
        ? (code === 'de' ? 'entfernen' : 'Remove')
        : (code === 'de' ? 'Audioaufnahme abspielen' : 'Play audio recording');
      return code === 'de' ? `${fileAction[1]} ${action}` : `${action} ${fileAction[1]}`;
    }
    const recording = source.match(/^Ses kaydı sürüyor · (\d+:\d{2})$/);
    if (recording) return code === 'de' ? `Aufnahme läuft · ${recording[1]}` : `Recording · ${recording[1]}`;
    const numbered = source.match(/^(Koleksiyon parçası|Keşfedilen iz|Mekânsal aktarım|Mekânsal an|Mekân kesiti|Yönerge|Kaşık fişi anı|Harita sembolü) (\d+)( kaldır)?$/);
    if (numbered) {
      const names = {
        'Koleksiyon parçası': ['Collection piece', 'Sammlungsstück'],
        'Keşfedilen iz': ['Discovered trace', 'Entdeckte Spur'],
        'Mekânsal aktarım': ['Spatial transfer', 'Räumliche Übertragung'],
        'Mekânsal an': ['Moment in a place', 'Moment an einem Ort'],
        'Mekân kesiti': ['Moment in this place', 'Moment an diesem Ort'],
        'Yönerge': ['Directive', 'Anweisung'],
        'Kaşık fişi anı': ['Spoon receipt moment', 'Löffelbon-Moment'],
        'Harita sembolü': ['Map symbol', 'Kartensymbol']
      };
      const name = names[numbered[1]][code === 'de' ? 1 : 0];
      return `${name} ${numbered[2]}${numbered[3] ? code === 'de' ? ' entfernen' : ' remove' : ''}`;
    }
    return value;
  }

  function updateText(node) {
    if (!originals.has(node)) originals.set(node, node.textContent);
    const raw = originals.get(node);
    const match = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const next = match[1] + translate(match[2]) + match[3];
    if (node.textContent !== next) node.textContent = next;
  }

  function updateElement(element) {
    if (!attributes.has(element)) {
      const saved = {};
      for (const name of ['placeholder', 'aria-label', 'title']) {
        if (element.hasAttribute(name)) saved[name] = element.getAttribute(name);
      }
      if (element.matches('a[href^="downloads/turkish/"]')) saved.href = element.getAttribute('href');
      if (element.matches('option[value], input[type="radio"][value]') &&
          (reverseText.has(element.value) || contentText.en.has(element.value))) saved.value = element.value;
      attributes.set(element, saved);
    }
    for (const [name, raw] of Object.entries(attributes.get(element))) {
      let next = translate(raw);
      if (name === 'href') next = raw.replace('/turkish/', `/${{ tr: 'turkish', en: 'english', de: 'german' }[language()]}/`);
      if (element.getAttribute(name) !== next) element.setAttribute(name, next);
    }
    if (attributes.get(element).href) {
      element.hreflang = language();
      const file = attributes.get(element).href.split('/').pop().replace('.pdf', '');
      element.download = `Cripping-Space-${file}-${language().toUpperCase()}.pdf`;
    }
  }

  function localize(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    updateElement(root);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeType === Node.TEXT_NODE) updateText(node);
      else updateElement(node);
    }
  }

  function register(id, root) {
    registered.set(id, root);
    localize(root);
    new MutationObserver(() => localize(root)).observe(root, { subtree: true, childList: true, characterData: true });
  }

  function addUi(source, en, de) {
    uiText.en.set(source, en);
    uiText.de.set(source, de);
    reverseText.set(en, source);
    reverseText.set(de, source);
  }

  document.addEventListener('site-language-change', () => {
    for (const root of registered.values()) localize(root);
  });
  return { content, translate, register, addUi };
})();
