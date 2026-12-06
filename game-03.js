/* Turkish Game 03. Shares the existing upload endpoint and file rules. */
(() => {
  const c = GameI18n.content(MAP_CONTENT);
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const icon = key => {
    const paths = {
      pen:'<path d="m4 16 12-12 4 4L8 20l-5 1Z M14 6l4 4 M3 23h18"/>',
      download:'<path d="M6 3h8l5 5v15H6Z M14 3v6h5 M12 11v8m-3-3 3 3 3-3"/>',
      shapes:'<circle cx="6" cy="19" r="4"/><rect x="15" y="15" width="8" height="8" rx="2"/><path d="m12 2 5 8H7Z"/>',
      photo:'<rect x="3" y="4" width="18" height="18" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 19 6-5 4 3 6-6 M19 1v6m-3-3h6"/>',
      mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M6 11a6 6 0 0 0 12 0 M12 17v5m-4 0h8"/>',
      sound:'<path d="M4 10v4m4-8v12m4-16v20m4-16v12m4-8v4"/>',
      video:'<rect x="2" y="5" width="14" height="15" rx="3"/><path d="m16 10 6-4v13l-6-4"/>',
      upload:'<path d="M6 17a6 6 0 0 1-1-12 8 8 0 0 1 15 3 5 5 0 0 1 0 10 M12 23V10m-5 5 5-5 5 5"/>',
      clock:'<circle cx="12" cy="12" r="10"/><path d="M12 5v7l-4 4"/>',
      save:'<path d="M5 3h14v20l-7-5-7 5Z"/>',
      receipt:'<path d="M5 2h16v21l-3-2-3 2-3-2-3 2-4-2Z M9 7h8m-8 4h8m-8 4h5"/>'
    };
    return `<svg class="collection-icon" aria-hidden="true" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`;
  };
  const paragraphs = value => value.split('\n\n').map(part => `<p>${escape(part)}</p>`).join('');
  const questionMarkup = (questions, offset) => questions.map(([label, hint], i) => `<div class="collection-field"><label for="map-answer-${i+offset}">${escape(label)}</label><small id="map-hint-${i+offset}">${escape(hint)}</small><textarea id="map-answer-${i+offset}" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="map-hint-${i+offset}"></textarea></div>`).join('');
  const article = document.createElement('article');
  article.id = 'mapGame'; article.className = 'collection-game map-game'; article.hidden = true;
  article.setAttribute('aria-labelledby','mapTitle');
  article.innerHTML = `
    <header class="collection-hero"><a class="collection-back" href="#explore">← Tüm oyunlar</a>
      <div class="collection-hero-grid"><div><p class="collection-number">OYUN 03 / 08</p><h2 id="mapTitle" tabindex="-1">${escape(c.title)}</h2><p class="collection-question">${escape(c.q)}</p></div></div>
    </header>
    <div class="collection-body">
      <div class="collection-intro">
        <div><h3>Bu oyun ne hakkında?</h3>${paragraphs(c.about)}
          <div class="map-note"><h4>Neler dikkatinizi çekebilir?</h4>${paragraphs(c.more)}<p><em>${escape(c.note)}</em></p></div>
        </div>
        <div><h3>Nasıl oynanır?</h3><ol class="collection-steps">${c.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
          <div class="collection-pace">${icon('clock')}<h4>Kendi ritminizde</h4><p>${escape(c.pace)}</p></div>
        </div>
      </div>
      <section class="collection-divider" aria-labelledby="mapMethodsTitle"><h3 id="mapMethodsTitle">Kendi yönteminizle katılın.</h3>
        <p>Katılmanın tek bir yolu yok. Aşağıdaki yöntemlerden birini veya birkaçını kullanabilirsiniz.</p>
        <div class="collection-methods">
          <button type="button" class="collection-method" data-open="mapWrite">${icon('pen')}<span>01</span><strong>Burada yanıtlayın</strong><span>Kendi deneyim haritanızı tarif edin.</span></button>
          <button type="button" class="collection-method" data-open="mapDownload">${icon('download')}<span>02</span><strong>İndirin ve tamamlayın</strong><span>Kâğıt üzerinde veya dijital ortamda çalışın.</span></button>
          <button type="button" class="collection-method" data-open="mapCreative">${icon('shapes')}<span>03</span><strong>Kendi ifade biçiminiz</strong><span>Çizim, kolaj, fotoğraf veya sesle haritalandırın.</span></button>
        </div>
      </section>
      <form class="collection-form" id="mapForm">
        <div class="collection-box">
          <div class="collection-pad"><label for="mapName">Adınız veya seçtiğiniz rumuz</label><small>İsteğe bağlı</small>
            <input id="mapName" maxlength="200" autocomplete="off" placeholder="Adınız veya rumuzunuz..." aria-describedby="mapNameHint">
            <small id="mapNameHint">Gerçek adınızı paylaşmanız gerekmez; bir rumuz kullanabilirsiniz.</small>
          </div>
          <details id="mapWrite" open><summary>${icon('pen')}<span><small>01 / Katılım yöntemi</small>Burada yanıtlayın</span></summary>
            <div class="collection-pad"><p class="collection-hint">Aşağıdaki sorular kendi deneyim haritanızı oluşturmanıza yardımcı olabilir. Sorular isteğe bağlıdır. Harita çizmeden yalnızca yazarak da katılabilirsiniz.</p>
              ${questionMarkup(c.firstQuestions,0)}
              <div class="map-symbols" aria-labelledby="mapSymbolsTitle">
                <h4 id="mapSymbolsTitle">${icon('shapes')} Kendi harita dilinizi oluşturun.</h4>
                <p>Geleneksel haritaların kendilerine ait sembolleri vardır. Sizin haritanızın sembolleri nasıl olurdu?</p>
                <p>Bir renk, çizgi, sözcük, doku veya şekil seçerek ona kendi deneyiminizden gelen bir anlam verebilirsiniz.</p>
                <small>İlham alabileceğiniz birkaç örnek</small>
                <ul class="map-examples">${c.examples.map(([symbol,label])=>`<li><span aria-hidden="true">${escape(symbol)}</span>${escape(label)}</li>`).join('')}</ul>
                <h5>Sizin sembolleriniz ve anlamları</h5><div id="mapSymbols"></div>
                <button type="button" class="collection-button collection-wide" id="mapAdd">+ Başka bir sembol ekleyin</button>
                <small>Hazır sembolleri kullanmak zorunda değilsiniz. Haritanızın dilini siz belirleyebilirsiniz.</small>
              </div>
              <div class="collection-divider"><h4>Haritanız üzerine düşünün</h4>${questionMarkup(c.closingQuestions,c.firstQuestions.length)}</div>
            </div>
          </details>
          <details id="mapDownload"><summary>${icon('download')}<span><small>02 / Katılım yöntemi</small>İndirin ve kendi ritminizde tamamlayın</span></summary>
            <div class="collection-pad"><p>Yönergeleri veya harita yanıt sayfasını indirin. Kâğıt üzerinde ya da dijital ortamda çalışabilir, tamamladığınız dosyayı veya sayfanın fotoğrafını aşağıdan ekleyebilirsiniz.</p>
              <div class="collection-downloads">
                <a class="collection-link" href="downloads/turkish/game-03-instructions.pdf" download="Baska-Turlu-Harita-Yonergeler.pdf">${icon('download')} Oyun yönergelerini indir (PDF)</a>
                <a class="collection-link" href="downloads/turkish/game-03-response-sheet.pdf" download="Baska-Turlu-Harita-Yanit-Sayfasi.pdf">${icon('download')} Harita yanıt sayfasını indir (PDF)</a>
              </div>
            </div>
          </details>
          <details id="mapCreative"><summary>${icon('shapes')}<span><small>03 / Katılım yöntemi</small>Kendi ifade biçiminizi kullanın</span></summary>
            <div class="collection-pad"><p>Fotoğraf, çizim, kolaj, ses, video veya size uygun başka bir ifade biçimi kullanabilirsiniz.</p>
              <button type="button" class="collection-button collection-wide" id="mapJumpFiles">Katkınıza dosya ekleyin</button>
            </div>
          </details>
        </div>
        <section class="collection-box collection-pad" id="mapAttachments" aria-labelledby="mapFilesTitle">
          <h4 id="mapFilesTitle" tabindex="-1">Haritanıza dosya ekleyin.</h4><p>Yalnızca dosya yükleyerek de katılabilirsiniz.</p>
          <small>İsteğe bağlı · Birden fazla dosya ekleyebilirsiniz.</small>
          <div class="collection-file-types">
            <button type="button" class="collection-button" data-file="image/*,.heic,.heif">${icon('photo')}Fotoğraf ekleyin</button>
            <button type="button" class="collection-button" data-file="image/*,.pdf">${icon('shapes')}Harita veya çizim ekleyin</button>
            <button type="button" class="collection-button" id="mapRecord">${icon('mic')}Ses kaydı oluşturun</button>
            <button type="button" class="collection-button" data-file="audio/*,.webm,.opus,.flac">${icon('sound')}Ses dosyası ekleyin</button>
            <button type="button" class="collection-button" data-file="video/mp4,video/quicktime,video/webm,.m4v">${icon('video')}Video ekleyin</button>
            <button type="button" class="collection-button" data-file=".pdf,image/*,.doc,.docx,.txt">${icon('upload')}Doldurulmuş yanıt sayfası ekleyin</button>
          </div>
          <div class="collection-recording" id="mapRecording" hidden><p id="mapRecordingInfo" role="status">Ses kaydı sürüyor.</p><button type="button" id="mapRecordStop" class="collection-button">Kaydı bitir ve ekle</button></div>
          <div class="collection-drop" id="mapDrop">${icon('upload')}<p>Dosyalarınızı buraya sürükleyin</p><small>veya cihazınızdan seçin</small><button type="button" class="collection-button" id="mapBrowse">Dosya seçin</button><small>Fotoğraf · PDF · Çizim · Ses · Video · Diğer</small></div>
          <input type="file" id="mapFilePicker" multiple hidden><small>En fazla 5 dosya; her dosya en fazla 10 MB, toplam en fazla 20 MB.</small>
          <ul class="collection-files" id="mapFiles" aria-label="Eklenen dosyalar"></ul><p id="mapFileStatus" class="collection-status" role="status"></p>
          <p class="collection-hint">Paylaştığınız dosyalarda başkalarına ait kişisel bilgilerin veya izinsiz görüntülerin bulunmamasına dikkat edin.</p>
          <div class="collection-field"><label for="mapFileContext">Eklediğiniz dosyalar hakkında paylaşmak istediğiniz bir şey var mı?</label>
            <small id="mapContextHint">Haritanızın nasıl okunabileceğini, sembollerinizin anlamını veya haritanızın ortaya çıkış hikâyesini dilerseniz anlatabilirsiniz.</small>
            <textarea id="mapFileContext" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="mapContextHint"></textarea>
          </div>
        </section>
        <section class="collection-box collection-pad" aria-labelledby="mapShareTitle"><h4 id="mapShareTitle">Katkınızı paylaşın.</h4>
          <p>Katkınızın tamamlanmış olması gerekmiyor. Tek bir çizgi, bir sembol, yarım kalmış bir harita, kısa bir ses kaydı veya bir düşünce de değerlidir.</p>
          <p><strong>Ne kadarını paylaşmak istediğinize siz karar verirsiniz.</strong></p>
          <div class="collection-divider"><h4>Katkılarınız ve araştırma</h4><p class="collection-hint">Yanıtlarınızı gönderdiğinizde, yanıtlarınız ve varsa eklediğiniz dosyalar araştırma ekibinin sciebo depolama alanına aktarılır.</p>
            <label class="collection-check"><input type="checkbox" id="mapConsent" required><span>Katılımın gönüllü olduğunu ve katkılarımın araştırmada kullanılabilmesi için bilgilendirilmiş onamımın gerektiğini anlıyorum.</span></label>
            <label class="collection-check"><input type="checkbox" id="mapReproduce"><span>Özgün katkılarımın tezde yayımlanmasına izin vermeyi değerlendirebilirim.</span></label>
          </div>
          <p class="collection-count" id="mapCount"></p>
          <div class="collection-actions"><button type="button" class="collection-button" id="mapSave">${icon('save')} Taslak olarak kaydet</button><button type="submit" class="collection-button collection-primary" id="mapSubmit">Katkımı gönder</button></div>
          <button type="button" class="collection-button collection-wide" id="mapCopy">Yazılı yanıtları ve harita sembollerini kopyala</button>
          <small>Taslak, dosyalarınızla birlikte yalnızca bu tarayıcıda saklanır. Kaydetmek araştırma ekibine göndermez.</small>
          <p id="mapStatus" class="collection-status" role="status" aria-live="polite"></p>
        </section>
      </form>
      <div class="collection-end"><strong>Kendi ritminizde, kendi yöntemlerinizle.</strong><nav aria-label="Oyunlar arasında gezinme"><button type="button" id="mapPrevious">← Önceki oyun</button><button type="button" id="mapNext">Sonraki oyun →</button></nav></div>
    </div>`;
  document.querySelector('#explore > .container').append(article);
  GameI18n.register(c.id, article);
  const $ = id => document.getElementById(id);
  const form = $('mapForm');
  let files = [], symbolId = 0, recorder = null, stream = null, timer = null, recordingPending = false, interacted = false, submissionBusy = false, savePending = false;
  const previewUrls = [];
  function status(message,error=false,id='mapStatus') { $(id).textContent=message;$(id).classList.toggle('collection-error',error); }
  function addSymbol(data={},focus=false) {
    const index=$('mapSymbols').children.length;
    if(index>=20){status('En fazla 20 sembol ekleyebilirsiniz. Dilerseniz ikinci bir katkı gönderebilirsiniz.',true);return;}
    const unique=++symbolId,fieldset=document.createElement('fieldset');
    fieldset.className='map-symbol';
    fieldset.innerHTML=`<legend>Sembol ${index+1}</legend>
      <div class="collection-field"><label for="mapSymbol-${unique}">Sembolünüz</label><input id="mapSymbol-${unique}" class="symbol-mark" maxlength="500" placeholder="Bir renk, şekil, çizgi veya sözcük..."></div>
      <div class="collection-field"><label for="mapMeaning-${unique}">Sizin için ne ifade ediyor?</label><textarea id="mapMeaning-${unique}" class="symbol-meaning" maxlength="1500" placeholder="Sembolünüzün anlamını tarif edebilirsiniz..."></textarea></div>`;
    fieldset.querySelector('.symbol-mark').value=typeof data.mark==='string'?data.mark:'';
    fieldset.querySelector('.symbol-meaning').value=typeof data.meaning==='string'?data.meaning:'';
    $('mapSymbols').append(fieldset);$('mapAdd').disabled=index+1>=20;
    if(focus)fieldset.querySelector('.symbol-mark').focus();
  }
  addSymbol();
  function snapshot(){return {version:2,chosen:$('mapName').value,answers:MapCore.fieldLabels.map((_,i)=>$('map-answer-'+i).value),
    symbols:[...$('mapSymbols').children].map(el=>({mark:el.querySelector('.symbol-mark').value,meaning:el.querySelector('.symbol-meaning').value})),
    fileContext:$('mapFileContext').value,files};}
  const response=()=>MapCore.reflection(snapshot());
  function updateCount(){const count=[...response()].length;$('mapCount').textContent=`Yazılı yanıtlar: ${count.toLocaleString('tr-TR')} / 10.000 karakter`;$('mapCount').classList.toggle('collection-error',count>10000);}
  form.addEventListener('input',()=>{interacted=true;updateCount();});
  form.addEventListener('change',()=>{interacted=true;updateCount();});
  $('mapAdd').addEventListener('click',()=>{interacted=true;addSymbol({},true);updateCount();});
  article.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{const section=$(button.dataset.open);section.open=true;section.querySelector('summary').focus();section.scrollIntoView({block:'start',behavior:'smooth'});}));
  $('mapJumpFiles').addEventListener('click',()=>{$('mapFilesTitle').focus();$('mapAttachments').scrollIntoView({block:'start'});});
  function renderFiles(){previewUrls.splice(0).forEach(url=>URL.revokeObjectURL(url));$('mapFiles').replaceChildren();files.forEach((file,index)=>{
    const li=document.createElement('li'),label=document.createElement('span'),remove=document.createElement('button');
    label.className='collection-file-name';label.textContent=`${file.name} · ${(file.size/1024/1024).toLocaleString('tr-TR',{maximumFractionDigits:2})} MB`;
    remove.type='button';remove.className='collection-button';remove.textContent='Kaldır';remove.setAttribute('aria-label',`${file.name} dosyasını kaldır`);
    remove.addEventListener('click',()=>{interacted=true;files.splice(index,1);renderFiles();status('Dosya kaldırıldı.',false,'mapFileStatus');$('mapBrowse').focus();});
    li.append(label,remove);
    if(file.type.startsWith('audio/')){const audio=document.createElement('audio');audio.controls=true;audio.preload='metadata';audio.setAttribute('aria-label',`${file.name} ses kaydını dinle`);audio.src=URL.createObjectURL(file);previewUrls.push(audio.src);li.append(audio);}
    $('mapFiles').append(li);
  });}
  function addFiles(incoming){if(submissionBusy)return;const additions=Array.from(incoming).filter(file=>!files.some(old=>old.name===file.name&&old.size===file.size&&old.lastModified===file.lastModified));
    const next=[...files,...additions],error=CollectionCore.validateFiles(next);
    if(error){status(error,true,'mapFileStatus');return;}
    interacted=true;files=next;renderFiles();status(`${files.length} dosya eklendi.`,false,'mapFileStatus');updateCount();}
  const accepted='image/*,audio/*,video/mp4,video/quicktime,video/webm,.m4v,.pdf,.txt,.doc,.docx,.heic,.heif';
  function pickFiles(accept=accepted){$('mapFilePicker').accept=accept;$('mapFilePicker').click();}
  article.querySelectorAll('[data-file]').forEach(button=>button.addEventListener('click',()=>pickFiles(button.dataset.file)));
  $('mapBrowse').addEventListener('click',()=>pickFiles());
  $('mapFilePicker').addEventListener('change',event=>{addFiles(event.target.files);event.target.value='';});
  for(const event of ['dragenter','dragover'])$('mapDrop').addEventListener(event,e=>{e.preventDefault();$('mapDrop').classList.add('is-dragging');});
  $('mapDrop').addEventListener('dragleave',()=>{$('mapDrop').classList.remove('is-dragging');});
  $('mapDrop').addEventListener('drop',e=>{e.preventDefault();$('mapDrop').classList.remove('is-dragging');addFiles(e.dataTransfer.files);});
  article.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  article.addEventListener('drop',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  function stopRecording(){if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(track=>track.stop());}
  $('mapRecordStop').addEventListener('click',stopRecording);
  $('mapRecord').addEventListener('click',async()=>{
    if(recordingPending||recorder?.state==='recording')return;
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){status('Bu tarayıcıda ses kaydı kullanılamıyor. Cihazınızda kaydettiğiniz bir ses dosyasını ekleyebilirsiniz.',true,'mapFileStatus');return;}
    if(files.length>=5){status('Yeni bir kayıt eklemek için önce bir dosyayı kaldırın.',true,'mapFileStatus');return;}
    recordingPending=true;$('mapRecord').disabled=true;
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(article.hidden||submissionBusy){stream.getTracks().forEach(track=>track.stop());return;}
      const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(value=>MediaRecorder.isTypeSupported(value));
      recorder=new MediaRecorder(stream,type?{mimeType:type}:undefined);const chunks=[];let size=0;
      recorder.addEventListener('dataavailable',event=>{if(event.data.size){chunks.push(event.data);size+=event.data.size;if(size>=9*1024**2)stopRecording();}});
      recorder.addEventListener('stop',()=>{clearInterval(timer);stream?.getTracks().forEach(track=>track.stop());const mime=recorder.mimeType||chunks[0]?.type||'audio/webm';
        const extension=mime.includes('mp4')?'m4a':mime.includes('ogg')?'ogg':'webm';const blob=new Blob(chunks,{type:mime});
        if(blob.size)addFiles([new File([blob],`ses-kaydi-${Date.now()}.${extension}`,{type:mime})]);
        $('mapRecording').hidden=true;$('mapRecord').disabled=false;recorder=null;},{once:true});
      recorder.addEventListener('error',()=>{stopRecording();status('Ses kaydı tamamlanamadı. Cihazınızdan bir ses dosyası ekleyebilirsiniz.',true,'mapFileStatus');});
      recorder.start(1000);$('mapRecording').hidden=false;let seconds=0;$('mapRecordingInfo').textContent='Ses kaydı sürüyor · 0:00';
      timer=setInterval(()=>{seconds++;$('mapRecordingInfo').textContent=`Ses kaydı sürüyor · ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;},1000);$('mapRecordStop').focus();
    }catch{stream?.getTracks().forEach(track=>track.stop());status('Mikrofona erişilemedi. İzin ayarlarını kontrol edebilir veya bir ses dosyası ekleyebilirsiniz.',true,'mapFileStatus');}
    finally{recordingPending=false;$('mapRecord').disabled=recorder?.state==='recording';}
  });
  function draftStore(mode,action){return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(new Error('Draft storage unavailable'));return;}
    const request=indexedDB.open('cripping-space-drafts',1);request.onupgradeneeded=()=>request.result.createObjectStore('drafts');request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{const db=request.result;let operation;try{const tx=db.transaction('drafts',mode);operation=action(tx.objectStore('drafts'));
      tx.oncomplete=()=>{db.close();resolve(operation.result);};tx.onerror=tx.onabort=()=>{db.close();reject(tx.error);};}catch(error){db.close();reject(error);}};});}
  $('mapSave').addEventListener('click',async()=>{if(recorder?.state==='recording'||recordingPending){status('Taslağı kaydetmeden önce ses kaydını bitirin.',true);return;}
    savePending=true;$('mapSave').disabled=true;try{await draftStore('readwrite',store=>store.put(snapshot(),'game-03-tr'));status('Taslağınız dosyalarınızla birlikte bu tarayıcıya kaydedildi. Bu cihazda geri döndüğünüzde kaldığınız yerden devam edebilirsiniz.');}
    catch{status('Taslak kaydedilemedi. Tarayıcı depolama alanı dolu veya kapalı olabilir. Yazılı yanıtlarınızı kopyalayarak saklayabilirsiniz.',true);}
    finally{savePending=false;$('mapSave').disabled=false;}});
  draftStore('readonly',store=>store.get('game-03-tr')).then(data=>{
    data=QuestionMigration.migrate('03',data);
    if(!data||interacted||data.version!==2||!Array.isArray(data.answers)||!Array.isArray(data.symbols)||!Array.isArray(data.files))return;
    $('mapName').value=typeof data.chosen==='string'?data.chosen:'';
    data.answers.slice(0,MapCore.fieldLabels.length).forEach((value,i)=>{$('map-answer-'+i).value=typeof value==='string'?value:'';});
    $('mapFileContext').value=typeof data.fileContext==='string'?data.fileContext:'';
    $('mapSymbols').replaceChildren();data.symbols.slice(0,20).forEach(symbol=>addSymbol(symbol&&typeof symbol==='object'?symbol:{}));
    if(!$('mapSymbols').children.length)addSymbol();
    files=data.files.filter(file=>file instanceof Blob&&typeof file.name==='string');renderFiles();updateCount();
    status('Kaydettiğiniz taslak yüklendi. Göndermeden önce katılım izinlerinizi yeniden seçin.');
  }).catch(()=>{});
  $('mapCopy').addEventListener('click',async()=>{const value=response();if(!value){status('Kopyalanacak yazılı bir yanıt veya harita sembolü henüz yok.');return;}
    try{await navigator.clipboard.writeText(`${c.title}\n${$('mapName').value.trim()}\n\n${value}`);status('Yazılı yanıtlarınız ve harita sembolleriniz kopyalandı.');}
    catch{status('Panoya kopyalanamadı. Yanıtlarınızı metin alanlarından seçip kopyalayabilirsiniz.',true);}});
  form.addEventListener('submit',async event=>{event.preventDefault();if(submissionBusy)return;
    if(savePending||recordingPending||recorder?.state==='recording'){status('Göndermeden önce devam eden kaydı bitirin.',true);return;}
    const data=snapshot(),reflection=response();
    if(!MapCore.hasContribution(data)){status('Göndermeden önce bir yanıt, harita sembolü veya dosya ekleyin.',true);return;}
    if([...reflection].length>10000){status('Yazılı yanıtların toplamı 10.000 karakteri aşıyor. Bir bölümünü dosya olarak ekleyebilir veya ayrı bir katkı gönderebilirsiniz.',true);return;}
    const error=CollectionCore.validateFiles(files);if(error){status(error,true);return;}
    if(!submissionEndpoint){status('Şu anda çevrimiçi gönderim yapılamıyor. Taslağınızı kaydedebilirsiniz.',true);return;}
    if(!$('mapConsent').checked){$('mapConsent').reportValidity();return;}
    submissionBusy=true;status('Katkınız gönderiliyor…');
    const success=await sendSubmission({form,status:$('mapStatus'),endpoint:submissionEndpoint,
      submission:{chosen:data.chosen.trim(),game:['03'],reflection,consentAcknowledged:true,considerThesisReproduction:$('mapReproduce').checked},
      files:[...files],maxFiles:CollectionCore.maxFiles,limitKey:'uploadLimit'});
    submissionBusy=false;
    if(success){files=[];renderFiles();$('mapSymbols').replaceChildren();addSymbol();updateCount();$('mapFileStatus').textContent='';
      try{await draftStore('readwrite',store=>store.delete('game-03-tr'));}catch{status('Katkınız alındı. Bu tarayıcıdaki eski taslak silinemedi; tekrar açarsanız aynı katkıyı yeniden göndermeniz gerekmez.');}}
  });
  function sync(game){const visible=game?.id==='03'&&detail.classList.contains('show');article.hidden=!visible;if(!visible)stopRecording();}
  window.mapGame={sync,element:article};
  $('mapPrevious').addEventListener('click',()=>openGame(GAMES[1]));
  $('mapNext').addEventListener('click',()=>openGame(GAMES[3]));
  window.addEventListener('pagehide',()=>{stopRecording();previewUrls.forEach(url=>URL.revokeObjectURL(url));});
  updateCount();
})();
