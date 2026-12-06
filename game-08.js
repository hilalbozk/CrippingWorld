/* Turkish Game 08. Shares the existing upload endpoint and file rules. */
(() => {
  const c = GameI18n.content(CHANGING_CONTENT);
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
  const questionMarkup = (questions, offset) => questions.map(([label, hint], i) => `<div class="collection-field"><label for="changing-answer-${i+offset}">${escape(label)}</label><small id="changing-hint-${i+offset}">${escape(hint)}</small><textarea id="changing-answer-${i+offset}" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="changing-hint-${i+offset}"></textarea></div>`).join('');
  const article = document.createElement('article');
  article.id = 'changingGame'; article.className = 'collection-game changing-game'; article.hidden = true;
  article.setAttribute('aria-labelledby','changingTitle');
  article.innerHTML = `
    <header class="collection-hero"><a class="collection-back" href="#explore">← Tüm oyunlar</a>
      <div class="collection-hero-grid"><div><p class="collection-number">OYUN 08 / 08</p><h2 id="changingTitle" tabindex="-1">${escape(c.title)}</h2><p class="collection-question">${escape(c.q)}</p></div></div>
    </header>
    <div class="collection-body">
      <div class="collection-intro">
        <div><h3>Bu oyun ne hakkında?</h3>${paragraphs(c.about)}
          <div class="changing-note"><h4>Neler dikkatinizi çekebilir?</h4>${paragraphs(c.more)}<p><em>${escape(c.note)}</em></p></div>
        </div>
        <div><h3>Nasıl oynanır?</h3><ol class="collection-steps">${c.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
          <div class="collection-pace">${icon('clock')}<h4>Kendi ritminizde</h4>${paragraphs(c.pace)}</div>
        </div>
      </div>
      <section class="changing-examples collection-divider" aria-labelledby="changingExamplesTitle"><h3 id="changingExamplesTitle">Aynı mekân, iki farklı an...</h3>
        <div><small>Hayalî bir örnek</small>${c.example.map(([label,body],i)=>`<p${i===c.example.length-1?' class="changing-example-result"':''}>${label?`<strong>${escape(label)}</strong><br>`:''}${escape(body)}</p>`).join('')}<small>Bu yalnızca hayalî bir örnektir. Deneyimleriniz daha olumlu, daha zorlayıcı, karmaşık veya belirsiz olabilir.</small></div>
      </section>
      <section class="collection-divider" aria-labelledby="changingMethodsTitle"><h3 id="changingMethodsTitle">Kendi yönteminizle katılın.</h3>
        <p>Katılmanın tek bir yolu yok. Aşağıdaki yöntemlerden birini veya birkaçını kullanabilirsiniz.</p>
        <div class="collection-methods">
          <button type="button" class="collection-method" data-open="changingWrite">${icon('pen')}<span>01</span><strong>Burada yanıtlayın</strong><span>Değişen mekânsal deneyimlerinizi anlatın.</span></button>
          <button type="button" class="collection-method" data-open="changingDownload">${icon('download')}<span>02</span><strong>İndirin ve tamamlayın</strong><span>Kâğıt üzerinde veya dijital ortamda çalışın.</span></button>
          <button type="button" class="collection-method" data-open="changingCreative">${icon('shapes')}<span>03</span><strong>Kendi ifade biçiminiz</strong><span>Görsel, işitsel veya yaratıcı katkılar paylaşın.</span></button>
        </div>
      </section>
      <form class="collection-form" id="changingForm">
        <div class="collection-box">
          <div class="collection-pad"><label for="changingName">Adınız veya seçtiğiniz rumuz</label><small>İsteğe bağlı</small>
            <input id="changingName" maxlength="200" autocomplete="off" placeholder="Adınız veya rumuzunuz..." aria-describedby="changingNameHint">
            <small id="changingNameHint">Gerçek adınızı paylaşmanız gerekmez; bir rumuz kullanabilirsiniz.</small>
          </div>
          <details id="changingWrite" open><summary>${icon('pen')}<span><small>01 / Katılım yöntemi</small>Burada yanıtlayın</span></summary>
            <div class="collection-pad"><p class="collection-hint">Aşağıdaki sorular aynı mekândaki farklı anları düşünmenize yardımcı olabilir. Sorular isteğe bağlıdır.</p>
              <h4>Mekânı tanıyalım.</h4>${questionMarkup(c.firstQuestions,0)}
              <div class="changing-moments" aria-labelledby="changingMomentsTitle">
                <h4 id="changingMomentsTitle">${icon('shapes')} Mekân kesitleri</h4>
                <p>Aynı mekânda farklı zamanlarda yaşadığınız anları bir araya getirin.</p>
                <p>Her an, bedeniniz, zihniniz ve mekânla kurduğunuz ilişkinin başka bir hâlini gösterebilir. Deneyimlerinizin birbirinden çok farklı olması gerekmiyor.</p>
                <div id="changingMoments"></div>
                <button type="button" class="collection-button collection-wide" id="changingAdd">+ Başka bir mekân kesiti ekleyin</button>
                <small>İki anı karşılaştırabilir veya yalnızca bir anı paylaşabilirsiniz. Küçük değişimler de anlamlıdır.</small>
              </div>
              <div class="collection-divider"><h4>Deneyimleriniz üzerine düşünün.</h4>${questionMarkup(c.closingQuestions,c.firstQuestions.length)}</div>
            </div>
          </details>
          <details id="changingDownload"><summary>${icon('download')}<span><small>02 / Katılım yöntemi</small>İndirin ve kendi ritminizde tamamlayın</span></summary>
            <div class="collection-pad"><p>Oyun yönergelerini veya mekân kesitleri yanıt sayfasını indirin. Kâğıt üzerinde ya da dijital ortamda çalışabilir, tamamladığınız dosyayı veya sayfanın fotoğrafını aşağıdan ekleyebilirsiniz.</p>
              <div class="collection-downloads">
                <a class="collection-link" href="downloads/turkish/game-08-instructions.pdf" download="Ayni-Mekan-Degisen-Beden-Yonergeler.pdf">${icon('download')} Oyun yönergelerini indir (PDF)</a>
                <a class="collection-link" href="downloads/turkish/game-08-response-sheet.pdf" download="Ayni-Mekan-Degisen-Beden-Yanit-Sayfasi.pdf">${icon('download')} Mekân kesitleri yanıt sayfasını indir (PDF)</a>
              </div>
            </div>
          </details>
          <details id="changingCreative"><summary>${icon('shapes')}<span><small>03 / Katılım yöntemi</small>Kendi ifade biçiminizi kullanın</span></summary>
            <div class="collection-pad"><p>Değişen deneyimlerinizi sözcüklerle anlatmak zorunda değilsiniz. Aynı mekânı farklı zamanlarda nasıl algıladığınızı gösteren iki çizim, bir fotoğraf dizisi, farklı ses kayıtları veya renklerden oluşan bir kolaj hazırlayabilirsiniz. Dilerseniz aynı mekânın üzerine farklı deneyim katmanları ekleyebilir veya zaman içinde değişen ihtiyaçlarınızı kendi yönteminizle ifade edebilirsiniz. Yukarıdaki soruları tek tek yanıtlamadan da katkıda bulunabilirsiniz. Tüm ifade biçimleri eşit derecede değerlidir.</p>
              <button type="button" class="collection-button collection-wide" id="changingJumpFiles">Katkınıza dosya ekleyin</button>
            </div>
          </details>
        </div>
        <section class="collection-box collection-pad" id="changingAttachments" aria-labelledby="changingFilesTitle">
          <h4 id="changingFilesTitle" tabindex="-1">Mekânsal deneyimlerinizi ekleyin.</h4><p>Yalnızca dosya yükleyerek de katılabilirsiniz.</p>
          <small>İsteğe bağlı · Birden fazla dosya ekleyebilirsiniz.</small>
          <div class="collection-file-types">
            <button type="button" class="collection-button" data-file="image/*,.heic,.heif">${icon('photo')}Fotoğraf ekleyin</button>
            <button type="button" class="collection-button" data-file="image/*,.pdf">${icon('shapes')}Çizim veya kolaj ekleyin</button>
            <button type="button" class="collection-button" id="changingRecord">${icon('mic')}Ses kaydı oluşturun</button>
            <button type="button" class="collection-button" data-file="audio/*,.webm,.opus,.flac">${icon('sound')}Ses dosyası ekleyin</button>
            <button type="button" class="collection-button" data-file="video/mp4,video/quicktime,video/webm,.m4v">${icon('video')}Video ekleyin</button>
            <button type="button" class="collection-button" data-file=".pdf,image/*,.doc,.docx,.txt">${icon('upload')}Doldurulmuş yanıt sayfası ekleyin</button>
          </div>
          <div class="collection-recording" id="changingRecording" hidden><p id="changingRecordingInfo" role="status">Ses kaydı sürüyor.</p><button type="button" id="changingRecordStop" class="collection-button">Kaydı bitir ve ekle</button></div>
          <div class="collection-drop" id="changingDrop">${icon('upload')}<p>Dosyalarınızı buraya sürükleyin</p><small>veya cihazınızdan seçin</small><button type="button" class="collection-button" id="changingBrowse">Dosya seçin</button><small>Fotoğraf · PDF · Çizim · Ses · Video · Diğer</small></div>
          <input type="file" id="changingFilePicker" multiple hidden><small>En fazla 5 dosya; her dosya en fazla 10 MB, toplam en fazla 20 MB.</small>
          <ul class="collection-files" id="changingFiles" aria-label="Eklenen dosyalar"></ul><p id="changingFileStatus" class="collection-status" role="status"></p>
          <p class="collection-hint">Bedeninizin fotoğrafını, tıbbi belgelerinizi veya kişisel sağlık bilgilerinizi paylaşmanız gerekmiyor. Başkalarına ait kişisel bilgileri, görüntüleri ve ses kayıtlarını izinleri olmadan paylaşmayın.</p>
          <div class="collection-field"><label for="changingFileContext">Eklediğiniz dosyalar hakkında paylaşmak istediğiniz bir şey var mı?</label>
            <small id="changingContextHint">Dosyalarınızın hangi mekâna, zamana veya deneyime ait olduğunu ve aralarındaki ilişkiyi dilerseniz açıklayabilirsiniz.</small>
            <textarea id="changingFileContext" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="changingContextHint"></textarea>
          </div>
        </section>
        <section class="collection-box collection-pad" aria-labelledby="changingShareTitle"><h4 id="changingShareTitle">Katkınızı paylaşın.</h4>
          <p>Katkınızın tamamlanmış olması gerekmiyor. Tek bir an, küçük bir değişim, yarım kalmış bir çizim veya kısa bir düşünce de değerlidir.</p><p>Deneyimleriniz değişmeye devam edebilir. Bugün paylaştığınız bir deneyim, yarın sizin için başka bir anlam taşıyabilir.</p>
          <p><strong>Ne kadarını paylaşmak istediğinize siz karar verirsiniz.</strong></p>
          <div class="collection-divider"><h4>Katkılarınız ve araştırma</h4><p class="collection-hint">Yanıtlarınızı gönderdiğinizde, yanıtlarınız ve varsa eklediğiniz dosyalar araştırma ekibinin sciebo depolama alanına aktarılır.</p>
            <label class="collection-check"><input type="checkbox" id="changingConsent" required><span>Katılımın gönüllü olduğunu ve katkılarımın araştırmada kullanılabilmesi için bilgilendirilmiş onamımın gerektiğini anlıyorum.</span></label>
            <label class="collection-check"><input type="checkbox" id="changingReproduce"><span>Özgün katkılarımın tezde yayımlanmasına izin vermeyi değerlendirebilirim.</span></label>
          </div>
          <p class="collection-count" id="changingCount"></p>
          <div class="collection-actions"><button type="button" class="collection-button" id="changingSave">${icon('save')} Taslak olarak kaydet</button><button type="submit" class="collection-button collection-primary" id="changingSubmit">Katkımı gönder</button></div>
          <button type="button" class="collection-button collection-wide" id="changingCopy">Prototipteki yanıtları ve mekân kesitlerini kopyala</button>
          <small>Taslak, dosyalarınızla birlikte yalnızca bu tarayıcıda saklanır. Kaydetmek araştırma ekibine göndermez.</small>
          <p id="changingStatus" class="collection-status" role="status" aria-live="polite"></p>
        </section>
      </form>
      <div class="collection-end"><strong>Kendi ritminizde, kendi yöntemlerinizle.</strong><p>Sekiz oyunun tamamını oynamanız gerekmiyor. Dilediğiniz zaman herhangi bir oyuna geri dönebilir veya yeni bir deneyim paylaşabilirsiniz.</p><nav aria-label="Oyunlar arasında gezinme"><button type="button" id="changingPrevious">← Önceki oyun</button><a href="#explore">Tüm oyunlara dön →</a></nav></div>
    </div>`;
  document.querySelector('#explore > .container').append(article);
  GameI18n.register(c.id, article);
  const $ = id => document.getElementById(id);
  const form = $('changingForm');
  let files = [], momentId = 0, recorder = null, stream = null, timer = null, recordingPending = false, interacted = false, submissionBusy = false, savePending = false;
  const previewUrls = [];
  function status(message,error=false,id='changingStatus') { $(id).textContent=message;$(id).classList.toggle('collection-error',error); }
  function renumberMoments(){[...$('changingMoments').children].forEach((el,i)=>{el.querySelector('legend span').textContent=`Mekân kesiti ${String(i+1).padStart(2,'0')}`;el.querySelector('.changing-remove').setAttribute('aria-label',`Mekân kesiti ${i+1} kaldır`);});$('changingAdd').disabled=$('changingMoments').children.length>=12;}
  function addMoment(data=[],focus=false) {
    const index=$('changingMoments').children.length;
    if(index>=12){status('En fazla 12 mekân kesiti ekleyebilirsiniz. Dilerseniz ikinci bir katkı gönderebilirsiniz.',true);return;}
    const unique=++momentId,fieldset=document.createElement('fieldset');
    fieldset.className='changing-moment';
    fieldset.innerHTML=`<legend><span>Mekân kesiti ${String(index+1).padStart(2,'0')}</span><button type="button" class="changing-remove" aria-label="Mekân kesiti ${index+1} kaldır">Kaldır</button></legend>
      ${c.momentQuestions.map(([label,hint],i)=>`<div class="collection-field"><label for="changing-moment-${unique}-${i}">${escape(label)}</label><small id="changing-moment-hint-${unique}-${i}">${escape(hint)}</small><textarea id="changing-moment-${unique}-${i}" maxlength="3000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="changing-moment-hint-${unique}-${i}"></textarea></div>`).join('')}`;
    fieldset.querySelectorAll('textarea').forEach((input,i)=>{input.value=typeof data[i]==='string'?data[i]:'';});
    fieldset.querySelector('.changing-remove').addEventListener('click',()=>{interacted=true;fieldset.remove();renumberMoments();updateCount();$('changingAdd').focus();});
    $('changingMoments').append(fieldset);renumberMoments();
    if(focus)fieldset.querySelector('textarea').focus();
  }
  addMoment();addMoment();
  function snapshot(){return {version:2,chosen:$('changingName').value,
    first:c.firstQuestions.map((_,i)=>$('changing-answer-'+i).value),
    moments:[...$('changingMoments').children].map(el=>[...el.querySelectorAll('textarea')].map(input=>input.value)),
    closing:c.closingQuestions.map((_,i)=>$('changing-answer-'+(i+c.firstQuestions.length)).value),
    fileContext:$('changingFileContext').value,files};}
  const response=()=>ChangingCore.reflection(snapshot());
  function updateCount(){const count=[...response()].length;$('changingCount').textContent=`Yazılı yanıtlar: ${count.toLocaleString('tr-TR')} / 10.000 karakter`;$('changingCount').classList.toggle('collection-error',count>10000);}
  form.addEventListener('input',()=>{interacted=true;updateCount();});
  form.addEventListener('change',()=>{interacted=true;updateCount();});
  $('changingAdd').addEventListener('click',()=>{interacted=true;addMoment([],true);updateCount();});
  article.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{const section=$(button.dataset.open);section.open=true;section.querySelector('summary').focus();section.scrollIntoView({block:'start',behavior:'smooth'});}));
  $('changingJumpFiles').addEventListener('click',()=>{$('changingFilesTitle').focus();$('changingAttachments').scrollIntoView({block:'start'});});
  function renderFiles(){previewUrls.splice(0).forEach(url=>URL.revokeObjectURL(url));$('changingFiles').replaceChildren();files.forEach((file,index)=>{
    const li=document.createElement('li'),label=document.createElement('span'),remove=document.createElement('button');
    label.className='collection-file-name';label.textContent=`${file.name} · ${(file.size/1024/1024).toLocaleString('tr-TR',{maximumFractionDigits:2})} MB`;
    remove.type='button';remove.className='collection-button';remove.textContent='Kaldır';remove.setAttribute('aria-label',`${file.name} dosyasını kaldır`);
    remove.addEventListener('click',()=>{interacted=true;files.splice(index,1);renderFiles();status('Dosya kaldırıldı.',false,'changingFileStatus');$('changingBrowse').focus();});
    li.append(label,remove);
    if(file.type.startsWith('audio/')){const audio=document.createElement('audio');audio.controls=true;audio.preload='metadata';audio.setAttribute('aria-label',`${file.name} ses kaydını dinle`);audio.src=URL.createObjectURL(file);previewUrls.push(audio.src);li.append(audio);}
    $('changingFiles').append(li);
  });}
  function addFiles(incoming){if(submissionBusy)return;const additions=Array.from(incoming).filter(file=>!files.some(old=>old.name===file.name&&old.size===file.size&&old.lastModified===file.lastModified));
    const next=[...files,...additions],error=CollectionCore.validateFiles(next);
    if(error){status(error,true,'changingFileStatus');return;}
    interacted=true;files=next;renderFiles();status(`${files.length} dosya eklendi.`,false,'changingFileStatus');updateCount();}
  const accepted='image/*,audio/*,video/mp4,video/quicktime,video/webm,.m4v,.pdf,.txt,.doc,.docx,.heic,.heif';
  function pickFiles(accept=accepted){$('changingFilePicker').accept=accept;$('changingFilePicker').click();}
  article.querySelectorAll('[data-file]').forEach(button=>button.addEventListener('click',()=>pickFiles(button.dataset.file)));
  $('changingBrowse').addEventListener('click',()=>pickFiles());
  $('changingFilePicker').addEventListener('change',event=>{addFiles(event.target.files);event.target.value='';});
  for(const event of ['dragenter','dragover'])$('changingDrop').addEventListener(event,e=>{e.preventDefault();$('changingDrop').classList.add('is-dragging');});
  $('changingDrop').addEventListener('dragleave',()=>{$('changingDrop').classList.remove('is-dragging');});
  $('changingDrop').addEventListener('drop',e=>{e.preventDefault();$('changingDrop').classList.remove('is-dragging');addFiles(e.dataTransfer.files);});
  article.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  article.addEventListener('drop',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  function stopRecording(){if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(track=>track.stop());}
  $('changingRecordStop').addEventListener('click',stopRecording);
  $('changingRecord').addEventListener('click',async()=>{
    if(recordingPending||recorder?.state==='recording')return;
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){status('Bu tarayıcıda ses kaydı kullanılamıyor. Cihazınızda kaydettiğiniz bir ses dosyasını ekleyebilirsiniz.',true,'changingFileStatus');return;}
    if(files.length>=5){status('Yeni bir kayıt eklemek için önce bir dosyayı kaldırın.',true,'changingFileStatus');return;}
    recordingPending=true;$('changingRecord').disabled=true;
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(article.hidden||submissionBusy){stream.getTracks().forEach(track=>track.stop());return;}
      const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(value=>MediaRecorder.isTypeSupported(value));
      recorder=new MediaRecorder(stream,type?{mimeType:type}:undefined);const chunks=[];let size=0;
      recorder.addEventListener('dataavailable',event=>{if(event.data.size){chunks.push(event.data);size+=event.data.size;if(size>=9*1024**2)stopRecording();}});
      recorder.addEventListener('stop',()=>{clearInterval(timer);stream?.getTracks().forEach(track=>track.stop());const mime=recorder.mimeType||chunks[0]?.type||'audio/webm';
        const extension=mime.includes('mp4')?'m4a':mime.includes('ogg')?'ogg':'webm';const blob=new Blob(chunks,{type:mime});
        if(blob.size)addFiles([new File([blob],`ses-kaydi-${Date.now()}.${extension}`,{type:mime})]);
        $('changingRecording').hidden=true;$('changingRecord').disabled=false;recorder=null;},{once:true});
      recorder.addEventListener('error',()=>{stopRecording();status('Ses kaydı tamamlanamadı. Cihazınızdan bir ses dosyası ekleyebilirsiniz.',true,'changingFileStatus');});
      recorder.start(1000);$('changingRecording').hidden=false;let seconds=0;$('changingRecordingInfo').textContent='Ses kaydı sürüyor · 0:00';
      timer=setInterval(()=>{seconds++;$('changingRecordingInfo').textContent=`Ses kaydı sürüyor · ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;},1000);$('changingRecordStop').focus();
    }catch{stream?.getTracks().forEach(track=>track.stop());status('Mikrofona erişilemedi. İzin ayarlarını kontrol edebilir veya bir ses dosyası ekleyebilirsiniz.',true,'changingFileStatus');}
    finally{recordingPending=false;$('changingRecord').disabled=recorder?.state==='recording';}
  });
  function draftStore(mode,action){return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(new Error('Draft storage unavailable'));return;}
    const request=indexedDB.open('cripping-space-drafts',1);request.onupgradeneeded=()=>request.result.createObjectStore('drafts');request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{const db=request.result;let operation;try{const tx=db.transaction('drafts',mode);operation=action(tx.objectStore('drafts'));
      tx.oncomplete=()=>{db.close();resolve(operation.result);};tx.onerror=tx.onabort=()=>{db.close();reject(tx.error);};}catch(error){db.close();reject(error);}};});}
  $('changingSave').addEventListener('click',async()=>{if(recorder?.state==='recording'||recordingPending){status('Taslağı kaydetmeden önce ses kaydını bitirin.',true);return;}
    savePending=true;$('changingSave').disabled=true;try{await draftStore('readwrite',store=>store.put(snapshot(),'game-08-tr'));status('Taslağınız dosyalarınızla birlikte bu tarayıcıya kaydedildi. Bu cihazda geri döndüğünüzde kaldığınız yerden devam edebilirsiniz.');}
    catch{status('Taslak kaydedilemedi. Tarayıcı depolama alanı dolu veya kapalı olabilir. Yazılı yanıtlarınızı kopyalayarak saklayabilirsiniz.',true);}
    finally{savePending=false;$('changingSave').disabled=false;}});
  draftStore('readonly',store=>store.get('game-08-tr')).then(data=>{
    data=QuestionMigration.migrate('08',data);
    if(!data||interacted||data.version!==2||!Array.isArray(data.first)||!Array.isArray(data.moments)||!Array.isArray(data.closing)||!Array.isArray(data.files))return;
    $('changingName').value=typeof data.chosen==='string'?data.chosen:'';
    data.first.slice(0,c.firstQuestions.length).forEach((value,i)=>{$('changing-answer-'+i).value=typeof value==='string'?value:'';});
    data.closing.slice(0,c.closingQuestions.length).forEach((value,i)=>{$('changing-answer-'+(i+c.firstQuestions.length)).value=typeof value==='string'?value:'';});
    $('changingFileContext').value=typeof data.fileContext==='string'?data.fileContext:'';
    $('changingMoments').replaceChildren();data.moments.slice(0,12).forEach(moment=>addMoment(Array.isArray(moment)?moment:[]));
    if(!$('changingMoments').children.length)addMoment();
    files=data.files.filter(file=>file instanceof Blob&&typeof file.name==='string');renderFiles();updateCount();
    status('Kaydettiğiniz taslak yüklendi. Göndermeden önce katılım izinlerinizi yeniden seçin.');
  }).catch(()=>{});
  $('changingCopy').addEventListener('click',async()=>{const value=response();if(!value){status('Kopyalanacak yazılı bir yanıt veya mekân kesiti henüz yok.');return;}
    try{await navigator.clipboard.writeText(`${c.title}\n${$('changingName').value.trim()}\n\n${value}`);status('Yazılı yanıtlarınız ve mekân kesitleriniz kopyalandı.');}
    catch{status('Panoya kopyalanamadı. Yanıtlarınızı metin alanlarından seçip kopyalayabilirsiniz.',true);}});
  form.addEventListener('submit',async event=>{event.preventDefault();if(submissionBusy)return;
    if(savePending||recordingPending||recorder?.state==='recording'){status('Göndermeden önce devam eden kaydı bitirin.',true);return;}
    const data=snapshot(),reflection=response();
    if(!ChangingCore.hasContribution(data)){status('Göndermeden önce bir yanıt, mekân kesiti veya dosya ekleyin.',true);return;}
    if([...reflection].length>10000){status('Yazılı yanıtların toplamı 10.000 karakteri aşıyor. Bir bölümünü dosya olarak ekleyebilir veya ayrı bir katkı gönderebilirsiniz.',true);return;}
    const error=CollectionCore.validateFiles(files);if(error){status(error,true);return;}
    if(!submissionEndpoint){status('Şu anda çevrimiçi gönderim yapılamıyor. Taslağınızı kaydedebilirsiniz.',true);return;}
    if(!$('changingConsent').checked){$('changingConsent').reportValidity();return;}
    submissionBusy=true;status('Katkınız gönderiliyor…');
    const success=await sendSubmission({form,status:$('changingStatus'),endpoint:submissionEndpoint,
      submission:{chosen:data.chosen.trim(),game:['08'],reflection,consentAcknowledged:true,considerThesisReproduction:$('changingReproduce').checked},
      files:[...files],maxFiles:CollectionCore.maxFiles,limitKey:'uploadLimit'});
    submissionBusy=false;
    if(success){files=[];renderFiles();$('changingMoments').replaceChildren();addMoment();addMoment();updateCount();$('changingFileStatus').textContent='';
      try{await draftStore('readwrite',store=>store.delete('game-08-tr'));}catch{status('Katkınız alındı. Bu tarayıcıdaki eski taslak silinemedi; tekrar açarsanız aynı katkıyı yeniden göndermeniz gerekmez.');}}
  });
  function sync(game){const visible=game?.id==='08'&&detail.classList.contains('show');article.hidden=!visible;if(!visible)stopRecording();}
  window.changingGame={sync,element:article};
  $('changingPrevious').addEventListener('click',()=>openGame(GAMES[6]));

  window.addEventListener('pagehide',()=>{stopRecording();previewUrls.forEach(url=>URL.revokeObjectURL(url));});
  updateCount();
})();
