/* Present only the fields belonging to the selected participation method. */
(() => {
  const notes = {
    tr: 'Bu oyunu indirip doldurduktan sonra yüklemek isterseniz bu sayfaya dönüp “Kendi ifade biçiminiz” seçeneğini seçin.',
    en: 'If you would like to upload the completed game, return to this page and select “Your own way of expressing yourself”.',
    de: 'Wenn Sie das ausgefüllte Spiel hochladen möchten, kehren Sie zu dieser Seite zurück und wählen Sie „Ihre eigene Ausdrucksform“.'
  };
  const updateNotes = () => {
    document.querySelectorAll('.collection-download-note').forEach(note => {
      note.textContent = notes[document.documentElement.lang] || notes.tr;
    });
  };

  document.querySelectorAll('.collection-game').forEach(game => {
    const form = game.querySelector('.collection-form');
    const download = form?.querySelector('details[id$="Download"] .collection-downloads');
    if (!form || !download) return;
    const note = document.createElement('p');
    note.className = 'collection-download-note';
    download.after(note);
    game.querySelectorAll('.collection-method[data-open]').forEach(button => {
      button.addEventListener('click', () => {
        const method = button.dataset.open.endsWith('Write') ? 'write'
          : button.dataset.open.endsWith('Download') ? 'download' : 'creative';
        form.dataset.method = method;
        game.querySelectorAll('.collection-method').forEach(choice => {
          choice.setAttribute('aria-pressed', String(choice === button));
        });
        const target = method === 'write' ? form.querySelector('input[id$="Name"]')
          : method === 'download' ? form.querySelector('details[id$="Download"] a')
          : form.querySelector('section[id$="Attachments"] h4');
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
      button.setAttribute('aria-pressed', 'false');
    });
  });
  updateNotes();
  document.addEventListener('site-language-change', updateNotes);
})();
