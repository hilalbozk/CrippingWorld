/* Keep the online written response to three prompts per game. The original fields
   remain in the DOM for existing draft and submission code. */
(() => {
  const choices = {
    '01': ['textarea[id^="collection-"][id$="-0"]', 'textarea[id^="collection-"][id$="-2"]', 'textarea[id^="collection-"][id$="-4"]'],
    '02': ['#spoon-answer-0', '#spoon-answer-2', '#spoon-answer-4'],
    '03': ['#map-answer-0', '#map-answer-2', '#map-answer-6'],
    '04': ['#wait-answer-0', '#wait-answer-4', '#wait-answer-7'],
    '05': ['#companion-answer-0', '#companion-answer-2', '#companion-answer-4'],
    '06': ['#directive-answer-0', '#directive-answer-2', '#directive-answer-3'],
    '07': ['#transfer-answer-0', '#transfer-answer-1', '#transfer-answer-2'],
    '08': ['#changing-answer-0', '#changing-answer-2', '#changing-answer-4']
  };
  const labels = {
    tr: ['Size ulaşabilmem için e-posta adresiniz', 'İsteğe bağlı', 'E-posta adresinizi yalnızca sizinle iletişime geçmemi isterseniz paylaşın.'],
    en: ['Email address so I can contact you', 'Optional', 'Share your email only if you would like me to contact you.'],
    de: ['E-Mail-Adresse, damit ich dich erreichen kann', 'Optional', 'Teile deine E-Mail-Adresse nur, wenn du möchtest, dass ich dich kontaktiere.']
  };
  const lang = () => labels[document.documentElement.lang] || labels.tr;
  const syncers = new Map();
  for (const [id, selectors] of Object.entries(choices)) {
    const game = document.getElementById(({ '01':'collectionGame', '02':'spoonGame', '03':'mapGame', '04':'waitGame', '05':'companionGame', '06':'directiveGame', '07':'transferGame', '08':'changingGame' })[id]);
    if (!game) continue;
    const write = game.querySelector('details[id$="Write"]');
    const old = write?.querySelector(':scope > .collection-pad');
    const source = selectors.map(selector => old?.querySelector(selector));
    if (!old || source.some(field => !field)) continue;
    old.hidden = true;
    const compact = document.createElement('div');
    compact.className = 'collection-pad compact-answers';
    const intro = document.createElement('p');
    intro.className = 'collection-hint';
    intro.textContent = 'Tek bir soruyu yanıtlamanız yeterli. Soruların hepsini doldurmanız veya dosya eklemeniz gerekmez.';
    compact.append(intro);
    source.forEach((field, index) => {
      const original = field.closest('.collection-field');
      const wrapper = document.createElement('div');
      wrapper.className = 'collection-field';
      const label = document.createElement('label');
      const hint = document.createElement('small');
      const answer = document.createElement('textarea');
      answer.id = `short-answer-${id}-${index}`;
      label.htmlFor = answer.id;
      label.textContent = original.querySelector('label').textContent;
      hint.id = `${answer.id}-hint`;
      hint.textContent = original.querySelector('small')?.textContent || '';
      answer.setAttribute('aria-describedby', hint.id);
      answer.maxLength = 4000;
      answer.placeholder = 'Dilerseniz buraya yazabilirsiniz...';
      answer.addEventListener('input', () => { field.value = answer.value; });
      wrapper.append(label, hint, answer);
      compact.append(wrapper);
    });
    old.before(compact);
    const name = game.querySelector('input[id$="Name"]');
    const email = document.createElement('div');
    email.className = 'collection-pad compact-email';
    email.innerHTML = `<label for="contact-email-${id}"></label><small></small><input type="email" id="contact-email-${id}" maxlength="254" autocomplete="email" aria-describedby="email-hint-${id}"><small id="email-hint-${id}"></small>`;
    name.closest('.collection-pad').after(email);
    const localize = () => {
      const copy = lang();
      email.querySelector('label').textContent = copy[0];
      email.querySelector('small').textContent = copy[1];
      email.querySelector('small:last-child').textContent = copy[2];
      source.forEach((field, index) => {
        const original = field.closest('.collection-field');
        const wrapper = compact.querySelectorAll('.collection-field')[index];
        wrapper.querySelector('label').textContent = original.querySelector('label').textContent;
        wrapper.querySelector('small').textContent = original.querySelector('small')?.textContent || '';
      });
      intro.textContent = ({tr:'Tek bir soruyu yanıtlamanız yeterli. Soruların hepsini doldurmanız veya dosya eklemeniz gerekmez.',en:'Answering just one question is enough. You do not need to answer them all or attach a file.',de:'Es genügt, eine Frage zu beantworten. Sie müssen nicht alle Fragen beantworten oder eine Datei anhängen.'})[document.documentElement.lang] || 'Tek bir soruyu yanıtlamanız yeterli. Soruların hepsini doldurmanız veya dosya eklemeniz gerekmez.';
      compact.querySelectorAll('textarea').forEach(answer => answer.placeholder = ({tr:'Dilerseniz buraya yazabilirsiniz...',en:'You can write here if you wish...',de:'Wenn du möchtest, kannst du hier schreiben...'})[document.documentElement.lang] || 'Dilerseniz buraya yazabilirsiniz...');
    };
    localize();
    document.addEventListener('site-language-change', localize);
    const sync = () => compact.querySelectorAll('textarea').forEach((answer, index) => { answer.value = source[index].value; });
    syncers.set(id, sync);
    game.addEventListener('focusin', sync, { once: true });
    const clean = () => {
      old.querySelectorAll('textarea,input:not([type="file"])').forEach(field => {
        if (!source.includes(field)) field.value = '';
      });
      source.forEach((field, index) => { field.value = compact.querySelectorAll('textarea')[index].value; });
    };
    game.querySelector('form')?.addEventListener('submit', clean, true);
    game.querySelectorAll('[id$="Save"],[id$="Copy"]').forEach(button => button.addEventListener('click', clean, true));
    game.dataset.compactEmail = email.querySelector('input').id;
  }
  window.CompactAnswers = { email: id => document.querySelector(`#contact-email-${id}`)?.value.trim() || '', sync: id => syncers.get(id)?.() };
})();
