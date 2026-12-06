/* Turkish Game 01. Other games keep their existing detail view until revised. */
(() => {
  const c = GameI18n.content(COLLECTION_CONTENT);
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const paths = {
    pen: '<path d="m4 16 12-12 4 4L8 20l-5 1Z M14 6l4 4 M3 23h18"/>',
    download: '<path d="M6 3h8l5 5v15H6Z M14 3v6h5 M12 11v8m-3-3 3 3 3-3"/>',
    shapes: '<circle cx="6" cy="19" r="4"/><rect x="15" y="15" width="8" height="8" rx="2"/><path d="m12 2 5 8H7Z"/>',
    photo: '<rect x="3" y="4" width="18" height="18" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 19 6-5 4 3 6-6 M19 1v6m-3-3h6"/>',
    mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M6 11a6 6 0 0 0 12 0 M12 17v5m-4 0h8"/>',
    sound: '<path d="M4 10v4m4-8v12m4-16v20m4-16v12m4-8v4"/>',
    video: '<rect x="2" y="5" width="14" height="15" rx="3"/><path d="m16 10 6-4v13l-6-4"/>',
    upload: '<path d="M6 17a6 6 0 0 1-1-12 8 8 0 0 1 15 3 5 5 0 0 1 0 10 M12 23V10m-5 5 5-5 5 5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 5v7l-4 4"/>',
    save: '<path d="M5 3h14v20l-7-5-7 5Z"/>'
  };
  const icon = key => `<svg class="collection-icon" aria-hidden="true" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`;
  const paragraphs = text => text.split('\n\n').map(p => `<p>${escape(p)}</p>`).join('');
  const article = document.createElement('article');
  article.id = 'collectionGame';
  article.className = 'collection-game';
  article.hidden = true;
  article.setAttribute('aria-labelledby', 'collectionTitle');
  article.innerHTML = `
    <header class="collection-hero">
      <a class="collection-back" href="#explore">← Tüm oyunlar</a>
      <div class="collection-hero-grid"><div>
        <p class="collection-number">OYUN 01 / 08</p>
        <h2 id="collectionTitle" tabindex="-1">${escape(c.title)}</h2>
        <p class="collection-question">${escape(c.q)}</p>
      </div></div>
    </header>
    <div class="collection-body">
      <div class="collection-intro">
        <div><h3>Bu oyun ne hakkında?</h3>${paragraphs(c.about)}
          <div class="collection-divider"><h3>Neler dikkatinizi çekebilir?</h3>${paragraphs(c.more)}<p><em>${escape(c.note)}</em></p></div>
        </div>
        <div><h3>Nasıl oynanır?</h3><ol class="collection-steps">${c.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
          <div class="collection-pace">${icon('clock')}<h4>Kendi ritminizde</h4><p>${escape(c.pace)}</p></div>
        </div>
      </div>
      <section class="collection-divider" aria-labelledby="collectionMethodsTitle">
        <h3 id="collectionMethodsTitle">Kendi yönteminizle katılın.</h3>
        <p>Katılmanın tek bir yolu yok. Aşağıdaki yöntemlerden birini veya birkaçını kullanabilirsiniz.</p>
        <div class="collection-methods">
          <button type="button" class="collection-method" data-open="collectionWrite">${icon('pen')}<span>01</span><strong>Burada yanıtlayın</strong><span>Doğrudan sayfa üzerinde yazın.</span></button>
          <button type="button" class="collection-method" data-open="collectionDownload">${icon('download')}<span>02</span><strong>İndirin ve tamamlayın</strong><span>Kâğıt üzerinde veya dijital ortamda çalışın.</span></button>
          <button type="button" class="collection-method" data-open="collectionCreative">${icon('shapes')}<span>03</span><strong>Kendi ifade biçiminiz</strong><span>Görsel, işitsel veya yaratıcı katkılar paylaşın.</span></button>
        </div>
      </section>
      <form class="collection-form" id="collectionForm" hidden>
        <div class="collection-box">
          <div class="collection-pad"><label for="collectionName">Adınız veya seçtiğiniz rumuz</label><small>İsteğe bağlı</small>
            <input id="collectionName" maxlength="200" autocomplete="off" placeholder="Adınız veya rumuzunuz..." aria-describedby="collectionNameHint">
            <small id="collectionNameHint">Gerçek adınızı paylaşmanız gerekmez; bir rumuz kullanabilirsiniz.</small>
          </div>
          <details id="collectionWrite"><summary>${icon('pen')}<span><small>01 / Katılım yöntemi</small>Burada yanıtlayın</span></summary>
            <div class="collection-pad"><p class="collection-hint">Aşağıdaki sorular deneyiminizi keşfetmenize yardımcı olabilir. Sorular isteğe bağlıdır.</p>
              <div id="collectionPieces"></div>
              <button type="button" id="collectionAdd" class="collection-button collection-wide">+ Koleksiyonunuza başka bir ayrıntı ekleyin</button>
            </div>
          </details>
          <details id="collectionDownload"><summary>${icon('download')}<span><small>02 / Katılım yöntemi</small>İndirin ve kendi ritminizde tamamlayın</span></summary>
            <div class="collection-pad"><p>Yönergeleri veya yanıt sayfasını indirin. Kâğıt üzerinde ya da dijital ortamda çalışabilir, tamamladığınız dosyayı veya sayfanın fotoğrafını aşağıdan ekleyebilirsiniz.</p>
              <div class="collection-downloads">
                <a class="collection-link" href="downloads/turkish/game-01-instructions.pdf" download="Gorunmez-Mekan-Koleksiyonu-Yonergeler.pdf">${icon('download')} Oyun yönergelerini indir (PDF)</a>
                <a class="collection-link" href="downloads/turkish/game-01-response-sheet.pdf" download="Gorunmez-Mekan-Koleksiyonu-Yanit-Sayfasi.pdf">${icon('download')} Yanıt sayfasını indir (PDF)</a>
              </div>
            </div>
          </details>
          <details id="collectionCreative"><summary>${icon('shapes')}<span><small>03 / Katılım yöntemi</small>Kendi ifade biçiminizi kullanın</span></summary>
            <div class="collection-pad"><p>Fotoğraf, çizim, kolaj, ses, video veya size uygun başka bir ifade biçimi kullanabilirsiniz.</p>
              <button type="button" class="collection-button collection-wide" id="collectionJumpFiles">Koleksiyonunuza dosya ekleyin</button>
            </div>
          </details>
        </div>
        <section class="collection-box collection-pad" id="collectionAttachments" aria-labelledby="collectionFilesTitle">
          <h4 id="collectionFilesTitle" tabindex="-1">Koleksiyonunuza dosya ekleyin.</h4>
          <p>Yalnızca dosya yükleyerek de katılabilirsiniz.</p>
          <small>İsteğe bağlı · Birden fazla dosya ekleyebilirsiniz.</small>
          <div class="collection-file-types">
            <button type="button" class="collection-button" data-file="image/*,.heic,.heif">${icon('photo')}Fotoğraf ekleyin</button>
            <button type="button" class="collection-button" data-file="image/*,.pdf">${icon('shapes')}Çizim veya kolaj ekleyin</button>
            <button type="button" class="collection-button" id="collectionRecord">${icon('mic')}Ses kaydı oluşturun</button>
            <button type="button" class="collection-button" data-file="audio/*,.webm,.opus,.flac">${icon('sound')}Ses dosyası ekleyin</button>
            <button type="button" class="collection-button" data-file="video/mp4,video/quicktime,video/webm,.m4v">${icon('video')}Video ekleyin</button>
            <button type="button" class="collection-button" data-file=".pdf,image/*,.doc,.docx,.txt">${icon('upload')}Doldurulmuş yanıt sayfası ekleyin</button>
          </div>
          <div class="collection-recording" id="collectionRecording" hidden><p id="collectionRecordingInfo" role="status">Ses kaydı sürüyor.</p><button type="button" id="collectionRecordStop" class="collection-button">Kaydı bitir ve ekle</button></div>
          <div class="collection-drop" id="collectionDrop">${icon('upload')}<p>Dosyalarınızı buraya sürükleyin</p><small>veya cihazınızdan seçin</small><button type="button" class="collection-button" id="collectionBrowse">Dosya seçin</button><small>Fotoğraf · PDF · Çizim · Ses · Video · Diğer</small></div>
          <input type="file" id="collectionFilePicker" multiple hidden>
          <small>En fazla 5 dosya; her dosya en fazla 10 MB, toplam en fazla 20 MB.</small>
          <ul class="collection-files" id="collectionFiles" aria-label="Eklenen dosyalar"></ul>
          <p id="collectionFileStatus" class="collection-status" role="status"></p>
          <p class="collection-hint">Paylaştığınız dosyalarda başkalarına ait kişisel bilgilerin veya izinsiz görüntülerin bulunmamasına dikkat edin.</p>
          <div class="collection-field"><label for="collectionFileContext">Eklediğiniz dosyalar hakkında paylaşmak istediğiniz bir şey var mı?</label>
            <small id="collectionContextHint">Dosyalarınızın hangi mekâna, ana veya deneyime ait olduğunu dilerseniz açıklayabilirsiniz.</small>
            <textarea id="collectionFileContext" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="collectionContextHint"></textarea>
          </div>
        </section>
        <section class="collection-box collection-pad" aria-labelledby="collectionShareTitle">
          <h4 id="collectionShareTitle">Katkınızı paylaşın.</h4>
          <p>Katkınızın tamamlanmış olması gerekmiyor. Tek bir gözlem, yarım kalmış bir çizim, kısa bir ses kaydı veya bir düşünce de değerlidir.</p>
          <p><strong>Ne kadarını paylaşmak istediğinize siz karar verirsiniz.</strong></p>
          <div class="collection-divider"><h4>Katkılarınız ve araştırma</h4><p class="collection-hint">Yanıtlarınızı gönderdiğinizde, yanıtlarınız ve varsa eklediğiniz dosyalar araştırma ekibinin sciebo depolama alanına aktarılır.</p>
            <label class="collection-check"><input type="checkbox" id="collectionConsent" required><span>Katılımın gönüllü olduğunu ve katkılarımın araştırmada kullanılabilmesi için bilgilendirilmiş onamımın gerektiğini anlıyorum.</span></label>
            <label class="collection-check"><input type="checkbox" id="collectionReproduce"><span>Özgün katkılarımın tezde yayımlanmasına onay veriyorum.</span></label>
          </div>
          <p class="collection-count" id="collectionCount"></p>
          <div class="collection-actions"><button type="button" class="collection-button" id="collectionSave">${icon('save')} Taslak olarak kaydet</button><button type="submit" class="collection-button collection-primary" id="collectionSubmit">Katkımı gönder</button></div>
          <button type="button" class="collection-button collection-wide" id="collectionCopy">Yazılı yanıtları kopyala</button>
          <small>Taslak, dosyalarınızla birlikte yalnızca bu tarayıcıda saklanır. Kaydetmek araştırma ekibine göndermez.</small>
          <p id="collectionStatus" class="collection-status" role="status" aria-live="polite"></p>
        </section>
      </form>
      <div class="collection-end"><strong>Kendi ritminizde, kendi yöntemlerinizle.</strong><nav aria-label="Oyunlar arasında gezinme"><a class="collection-back" href="#explore">← Tüm oyunlar</a><button type="button" id="collectionNext">Sonraki oyun →</button></nav></div>
    </div>`;
  document.querySelector('#explore > .container').append(article);
  GameI18n.register(c.id, article);
  const $ = id => document.getElementById(id);
  const form = $('collectionForm');
  let files = [], pieceId = 0, recorder = null, stream = null, recordingTimer = null, recordingPending = false, interacted = false;
  let submissionBusy = false, savePending = false;
  const previewUrls = [];
  function status(message, error = false, id = 'collectionStatus') {
    $(id).textContent = message;
    $(id).classList.toggle('collection-error', error);
  }
  function addPiece(answers = [], focus = false) {
    const index = $('collectionPieces').children.length;
    if (index >= 20) { status('Bu koleksiyona en fazla 20 parça ekleyebilirsiniz. Dilerseniz daha sonra yeni bir katkı gönderebilirsiniz.', true); return; }
    const unique = ++pieceId;
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'collection-piece';
    fieldset.innerHTML = `<legend>Koleksiyon parçası ${String(index + 1).padStart(2, '0')}</legend>` + c.questions.map(([label, hint], i) => `
      <div class="collection-field"><label for="collection-${unique}-${i}">${escape(label)}</label><small id="collection-hint-${unique}-${i}">${escape(hint)}</small><textarea id="collection-${unique}-${i}" data-question="${i}" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="collection-hint-${unique}-${i}"></textarea></div>`).join('');
    fieldset.querySelectorAll('textarea').forEach((input, i) => { input.value = typeof answers[i] === 'string' ? answers[i] : ''; });
    $('collectionPieces').append(fieldset);
    $('collectionAdd').disabled = index + 1 >= 20;
    if (focus) fieldset.querySelector('textarea').focus();
  }
  addPiece();
  function snapshot() {
    return { version: 2, chosen: $('collectionName').value, fileContext: $('collectionFileContext').value,
      pieces: [...$('collectionPieces').children].map(piece => [...piece.querySelectorAll('textarea')].map(input => input.value)), files };
  }
  function textResponse() { return CollectionCore.reflection(snapshot(), c.questions); }
  function updateCount() {
    const count = [...textResponse()].length;
    $('collectionCount').textContent = `Yazılı yanıtlar: ${count.toLocaleString('tr-TR')} / 10.000 karakter`;
    $('collectionCount').classList.toggle('collection-error', count > 10000);
  }
  form.addEventListener('input', () => { interacted = true; updateCount(); });
  form.addEventListener('change', () => { interacted = true; });
  $('collectionAdd').addEventListener('click', () => { interacted = true; addPiece([], true); updateCount(); });
  function openMethod(id) {
    const section = $(id); form.hidden = false; form.querySelectorAll('details').forEach(item => { if (item !== section) item.open = false; }); section.open = true;
    section.querySelector('summary').focus(); section.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  article.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openMethod(button.dataset.open)));
  $('collectionJumpFiles').addEventListener('click', () => { $('collectionFilesTitle').focus(); $('collectionAttachments').scrollIntoView({block:'start'}); });
  function renderFiles() {
    previewUrls.splice(0).forEach(url => URL.revokeObjectURL(url));
    $('collectionFiles').replaceChildren();
    files.forEach((file, index) => {
      const item = document.createElement('li');
      const label = document.createElement('span'); label.className = 'collection-file-name';
      label.textContent = `${file.name} · ${(file.size / 1024 / 1024).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} MB`;
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'collection-button';
      remove.textContent = 'Kaldır'; remove.setAttribute('aria-label', GameI18n.translate(`${file.name} dosyasını kaldır`));
      remove.addEventListener('click', () => { interacted = true; files.splice(index, 1); renderFiles(); status('Dosya kaldırıldı.', false, 'collectionFileStatus'); $('collectionBrowse').focus(); });
      item.append(label, remove);
      if (file.type.startsWith('audio/')) {
        const audio = document.createElement('audio'); audio.controls = true; audio.preload = 'metadata';
        audio.setAttribute('aria-label', GameI18n.translate(`${file.name} ses kaydını dinle`));
        audio.src = URL.createObjectURL(file); previewUrls.push(audio.src); item.append(audio);
      }
      $('collectionFiles').append(item);
    });
  }
  function addFiles(incoming) {
    if (submissionBusy) return;
    const additions = Array.from(incoming).filter(file => !files.some(old => old.name === file.name && old.size === file.size && old.lastModified === file.lastModified));
    const next = [...files, ...additions];
    const error = CollectionCore.validateFiles(next);
    if (error) { status(error, true, 'collectionFileStatus'); return; }
    interacted = true; files = next; renderFiles();
    status(`${files.length} dosya eklendi.`, false, 'collectionFileStatus');
  }
  const accepted = 'image/*,audio/*,video/mp4,video/quicktime,video/webm,.m4v,.pdf,.txt,.doc,.docx,.heic,.heif';
  function pickFiles(accept = accepted) { $('collectionFilePicker').accept = accept; $('collectionFilePicker').click(); }
  article.querySelectorAll('[data-file]').forEach(button => button.addEventListener('click', () => pickFiles(button.dataset.file)));
  $('collectionBrowse').addEventListener('click', () => pickFiles());
  $('collectionFilePicker').addEventListener('change', event => { addFiles(event.target.files); event.target.value = ''; });
  for (const event of ['dragenter', 'dragover']) $('collectionDrop').addEventListener(event, e => { e.preventDefault(); $('collectionDrop').classList.add('is-dragging'); });
  $('collectionDrop').addEventListener('dragleave', () => $('collectionDrop').classList.remove('is-dragging'));
  $('collectionDrop').addEventListener('drop', e => { e.preventDefault(); $('collectionDrop').classList.remove('is-dragging'); addFiles(e.dataTransfer.files); });
  // Avoid navigating away from an unfinished collection when a file misses the drop zone.
  article.addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); });
  article.addEventListener('drop', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); });
  function stopRecording() { if (recorder?.state === 'recording') recorder.stop(); stream?.getTracks().forEach(track => track.stop()); }
  $('collectionRecordStop').addEventListener('click', stopRecording);
  $('collectionRecord').addEventListener('click', async () => {
    if (recordingPending || recorder?.state === 'recording') return;
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { status('Bu tarayıcıda ses kaydı kullanılamıyor. Cihazınızda kaydettiğiniz bir ses dosyasını ekleyebilirsiniz.', true, 'collectionFileStatus'); return; }
    if (files.length >= 5) { status('Yeni bir kayıt eklemek için önce bir dosyayı kaldırın.', true, 'collectionFileStatus'); return; }
    recordingPending = true; $('collectionRecord').disabled = true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (article.hidden || submissionBusy) { stream.getTracks().forEach(track => track.stop()); return; }
      const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find(type => MediaRecorder.isTypeSupported(type));
      recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      const chunks = []; let size = 0;
      recorder.addEventListener('dataavailable', event => { if (event.data.size) { chunks.push(event.data); size += event.data.size; if (size >= 9 * 1024 ** 2) stopRecording(); } });
      recorder.addEventListener('stop', () => {
        clearInterval(recordingTimer); stream?.getTracks().forEach(track => track.stop());
        const type = recorder.mimeType || chunks[0]?.type || 'audio/webm';
        const extension = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm';
        const blob = new Blob(chunks, { type });
        if (blob.size) addFiles([new File([blob], `ses-kaydi-${Date.now()}.${extension}`, { type })]);
        $('collectionRecording').hidden = true; $('collectionRecord').disabled = false; recorder = null;
      }, { once: true });
      recorder.addEventListener('error', () => { stopRecording(); status('Ses kaydı tamamlanamadı. Cihazınızdan bir ses dosyası ekleyebilirsiniz.', true, 'collectionFileStatus'); });
      recorder.start(1000); $('collectionRecording').hidden = false;
      let seconds = 0; $('collectionRecordingInfo').textContent = 'Ses kaydı sürüyor · 0:00';
      recordingTimer = setInterval(() => { seconds++; $('collectionRecordingInfo').textContent = `Ses kaydı sürüyor · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2,'0')}`; }, 1000);
      $('collectionRecordStop').focus();
    } catch { stream?.getTracks().forEach(track => track.stop()); status('Mikrofona erişilemedi. İzin ayarlarını kontrol edebilir veya bir ses dosyası ekleyebilirsiniz.', true, 'collectionFileStatus'); }
    finally { recordingPending = false; $('collectionRecord').disabled = recorder?.state === 'recording'; }
  });
  function draftStore(mode, action) {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error('Draft storage unavailable')); return; }
      const request = indexedDB.open('cripping-space-drafts', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('drafts');
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        let operation;
        try {
          const tx = db.transaction('drafts', mode);
          operation = action(tx.objectStore('drafts'));
          tx.oncomplete = () => { db.close(); resolve(operation.result); };
          tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
        } catch (error) { db.close(); reject(error); }
      };
    });
  }
  $('collectionSave').addEventListener('click', async () => {
    if (recorder?.state === 'recording' || recordingPending) { status('Taslağı kaydetmeden önce ses kaydını bitirin.', true); return; }
    savePending = true; $('collectionSave').disabled = true;
    try { await draftStore('readwrite', store => store.put(snapshot(), 'game-01-tr')); status('Taslağınız dosyalarınızla birlikte bu tarayıcıya kaydedildi. Bu cihazda geri döndüğünüzde kaldığınız yerden devam edebilirsiniz.'); }
    catch { status('Taslak kaydedilemedi. Tarayıcı depolama alanı dolu veya kapalı olabilir. Yazılı yanıtlarınızı kopyalayarak saklayabilirsiniz.', true); }
    finally { savePending = false; $('collectionSave').disabled = false; }
  });
  draftStore('readonly', store => store.get('game-01-tr')).then(data => {
    data = QuestionMigration.migrate('01', data);
    if (!data || interacted || data.version !== 2 || !Array.isArray(data.pieces) || !Array.isArray(data.files)) return;
    $('collectionName').value = typeof data.chosen === 'string' ? data.chosen : '';
    $('collectionFileContext').value = typeof data.fileContext === 'string' ? data.fileContext : '';
    $('collectionPieces').replaceChildren();
    data.pieces.slice(0,20).forEach(piece => addPiece(Array.isArray(piece) ? piece : []));
    if (!$('collectionPieces').children.length) addPiece();
    files = data.files.filter(file => file instanceof Blob && typeof file.name === 'string');
    renderFiles(); updateCount(); window.CompactAnswers?.sync('01'); status('Kaydettiğiniz taslak yüklendi. Göndermeden önce katılım izinlerinizi yeniden seçin.');
  }).catch(() => { /* An unavailable draft store never blocks participation. */ });
  $('collectionCopy').addEventListener('click', async () => {
    const response = textResponse();
    if (!response) { status('Kopyalanacak yazılı bir yanıt henüz yok.'); return; }
    try { await navigator.clipboard.writeText(`${c.title}\n${$('collectionName').value.trim()}\n\n${response}`); status('Yazılı yanıtlarınız kopyalandı.'); }
    catch { status('Panoya kopyalanamadı. Yanıtlarınızı metin alanlarından seçip kopyalayabilirsiniz.', true); }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submissionBusy) return;
    if (savePending || recordingPending || recorder?.state === 'recording') { status('Göndermeden önce devam eden kaydı bitirin.', true); return; }
    const data = snapshot(), reflection = textResponse();
    if (!CollectionCore.hasContribution(data)) { status('Göndermeden önce bir yanıt yazın veya bir dosya ekleyin.', true); return; }
    if ([...reflection].length > 10000) { status('Yazılı yanıtlarınızın toplamı 10.000 karakteri aşıyor. Metnin bir bölümünü dosya olarak ekleyebilir veya ayrı bir katkı gönderebilirsiniz.', true); return; }
    const error = CollectionCore.validateFiles(files);
    if (error) { status(error, true); return; }
    if (!submissionEndpoint) { status('Şu anda çevrimiçi gönderim yapılamıyor. Taslağınızı kaydedebilirsiniz.', true); return; }
    if (!$('collectionConsent').checked) { $('collectionConsent').reportValidity(); return; }
    submissionBusy = true;
    status('Katkınız gönderiliyor…');
    const success = await sendSubmission({ form, status: $('collectionStatus'), endpoint: submissionEndpoint,
      submission: { chosen: data.chosen.trim(), contactEmail: window.CompactAnswers.email('01'), game: ['01'], reflection, consentAcknowledged: true, considerThesisReproduction: $('collectionReproduce').checked },
      files: [...files], maxFiles: CollectionCore.maxFiles, limitKey: 'uploadLimit' });
    submissionBusy = false;
    if (success) {
      files = []; renderFiles(); $('collectionPieces').replaceChildren(); addPiece(); updateCount();
      $('collectionFileStatus').textContent = '';
      try { await draftStore('readwrite', store => store.delete('game-01-tr')); } catch { status('Katkınız alındı. Bu tarayıcıdaki eski taslak silinemedi; tekrar açarsanız aynı katkıyı yeniden göndermeniz gerekmez.'); }
    }
  });
  function sync(game) {
    const visible = game?.id === '01' && detail.classList.contains('show');
    article.hidden = !visible;
    if (!visible) stopRecording();
  }
  window.collectionGame = { sync, element: article };
  $('collectionNext').addEventListener('click', () => openGame(GAMES[1]));
})();
