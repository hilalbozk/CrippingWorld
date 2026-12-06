/* Turkish Game 05. Shares the existing upload endpoint and file rules. */
(() => {
  const c = GameI18n.content(DIRECTIVE_CONTENT);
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
  const questionMarkup = (questions, offset) => questions.map(([label, hint], i) => `<div class="collection-field"><label for="directive-answer-${i+offset}">${escape(label)}</label><small id="directive-hint-${i+offset}">${escape(hint)}</small><textarea id="directive-answer-${i+offset}" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="directive-hint-${i+offset}"></textarea></div>`).join('');
  const article = document.createElement('article');
  article.id = 'directiveGame'; article.className = 'collection-game directive-game'; article.hidden = true;
  article.setAttribute('aria-labelledby','directiveTitle');
  article.innerHTML = `
    <header class="collection-hero"><a class="collection-back" href="#explore">← Tüm oyunlar</a>
      <div class="collection-hero-grid"><div><p class="collection-number">OYUN 06 / 08</p><h2 id="directiveTitle" tabindex="-1">${escape(c.title)}</h2><p class="collection-question">${escape(c.q)}</p></div></div>
    </header>
    <div class="collection-body">
      <div class="collection-intro">
        <div><h3>Bu oyun ne hakkında?</h3>${paragraphs(c.about)}
          <div class="directive-note"><h4>Neler dikkatinizi çekebilir?</h4>${paragraphs(c.more)}<p><em>${escape(c.note)}</em></p></div>
        </div>
        <div><h3>Nasıl oynanır?</h3><ol class="collection-steps">${c.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
          <div class="collection-pace">${icon('clock')}<h4>Kendi ritminizde</h4><p>${escape(c.pace)}</p></div>
        </div>
      </div>
      <section class="directive-examples collection-divider" aria-labelledby="directiveExamplesTitle"><h3 id="directiveExamplesTitle">Mekânlar başka türlü davransaydı...</h3>
        <div><small>Hayalî yönerge örnekleri</small>${c.examples.map(example=>`<p><em>${escape(example)}</em></p>`).join('')}<small>Bunlar yalnızca hayalî örneklerdir. Yönergeniz bambaşka bir düşünceden doğabilir.</small></div>
      </section>
      <section class="collection-divider" aria-labelledby="directiveMethodsTitle"><h3 id="directiveMethodsTitle">Kendi yönteminizle katılın.</h3>
        <p>Katılmanın tek bir yolu yok. Aşağıdaki yöntemlerden birini veya birkaçını kullanabilirsiniz.</p>
        <div class="collection-methods">
          <button type="button" class="collection-method" data-open="directiveWrite">${icon('pen')}<span>01</span><strong>Burada yanıtlayın</strong><span>Kendi mekân kurallarınızı oluşturun.</span></button>
          <button type="button" class="collection-method" data-open="directiveDownload">${icon('download')}<span>02</span><strong>İndirin ve tamamlayın</strong><span>Kâğıt üzerinde veya dijital ortamda çalışın.</span></button>
          <button type="button" class="collection-method" data-open="directiveCreative">${icon('shapes')}<span>03</span><strong>Kendi ifade biçiminiz</strong><span>Görsel, işitsel veya yaratıcı katkılar paylaşın.</span></button>
        </div>
      </section>
      <form class="collection-form" id="directiveForm">
        <div class="collection-box">
          <div class="collection-pad"><label for="directiveName">Adınız veya seçtiğiniz rumuz</label><small>İsteğe bağlı</small>
            <input id="directiveName" maxlength="200" autocomplete="off" placeholder="Adınız veya rumuzunuz..." aria-describedby="directiveNameHint">
            <small id="directiveNameHint">Gerçek adınızı paylaşmanız gerekmez; bir rumuz kullanabilirsiniz.</small>
          </div>
          <details id="directiveWrite" open><summary>${icon('pen')}<span><small>01 / Katılım yöntemi</small>Burada yanıtlayın</span></summary>
            <div class="collection-pad"><p class="collection-hint">Aşağıdaki sorular kendi mekânsal yönergelerinizi oluşturmanıza yardımcı olabilir. Sorular isteğe bağlıdır. Dilerseniz doğrudan kendi yönergenizi yazabilirsiniz.</p>
              <h4>Mevcut mekânı düşünün.</h4>${questionMarkup(c.firstQuestions,0)}
              <div class="directive-rules" aria-labelledby="directiveRulesTitle">
                <h4 id="directiveRulesTitle">${icon('pen')} Başka Türlü Mekân Kuralları</h4>
                <p>Şimdi kuralları siz belirleyin. Mekânın sizin ihtiyaçlarınıza, ritimlerinize veya hayallerinize göre davranabileceğini düşünün.</p>
                <p>Yönergenizi aşağıdaki ifadelerden biriyle başlatabilir veya tamamen kendi cümlenizi kurabilirsiniz.</p>
                <div class="directive-starters">${c.starters.map(start=>`<div><em>${escape(start)}</em></div>`).join('')}</div>
                <div id="directiveRules"></div>
                <button type="button" class="collection-button collection-wide" id="directiveAdd">+ Başka bir yönerge ekleyin</button>
                <small>Yönergeleriniz birbiriyle çelişebilir, zamanla değişebilir veya tamamlanmamış kalabilir. Tek bir yönerge yeterlidir.</small>
              </div>
              <div class="collection-divider"><h4>Hayal ettiğiniz mekân üzerine düşünün.</h4>${questionMarkup(c.closingQuestions,c.firstQuestions.length)}</div>
            </div>
          </details>
          <details id="directiveDownload"><summary>${icon('download')}<span><small>02 / Katılım yöntemi</small>İndirin ve kendi ritminizde tamamlayın</span></summary>
            <div class="collection-pad"><p>Oyun yönergelerini veya yanıt sayfasını indirin. Kâğıt üzerinde ya da dijital ortamda çalışabilir, tamamladığınız dosyayı veya sayfanın fotoğrafını aşağıdan ekleyebilirsiniz.</p>
              <div class="collection-downloads">
                <a class="collection-link" href="downloads/turkish/game-06-instructions.pdf" download="Imkansiz-Yonerge-Yonergeler.pdf">${icon('download')} Oyun yönergelerini indir (PDF)</a>
                <a class="collection-link" href="downloads/turkish/game-06-response-sheet.pdf" download="Imkansiz-Yonerge-Yanit-Sayfasi.pdf">${icon('download')} Yönerge yanıt sayfasını indir (PDF)</a>
              </div>
            </div>
          </details>
          <details id="directiveCreative"><summary>${icon('shapes')}<span><small>03 / Katılım yöntemi</small>Kendi ifade biçiminizi kullanın</span></summary>
            <div class="collection-pad"><p>Yönergenizi çizim, kolaj, fotoğraf, ses, video veya size uygun başka bir ifade biçimiyle paylaşabilirsiniz.</p>
              <button type="button" class="collection-button collection-wide" id="directiveJumpFiles">Katkınıza dosya ekleyin</button>
            </div>
          </details>
        </div>
        <section class="collection-box collection-pad" id="directiveAttachments" aria-labelledby="directiveFilesTitle">
          <h4 id="directiveFilesTitle" tabindex="-1">Yönergelerinizi ekleyin.</h4><p>Yalnızca dosya yükleyerek de katılabilirsiniz.</p>
          <small>İsteğe bağlı · Birden fazla dosya ekleyebilirsiniz.</small>
          <div class="collection-file-types">
            <button type="button" class="collection-button" data-file="image/*,.heic,.heif">${icon('photo')}Fotoğraf ekleyin</button>
            <button type="button" class="collection-button" data-file="image/*,.pdf">${icon('shapes')}Çizim veya kolaj ekleyin</button>
            <button type="button" class="collection-button" id="directiveRecord">${icon('mic')}Ses kaydı oluşturun</button>
            <button type="button" class="collection-button" data-file="audio/*,.webm,.opus,.flac">${icon('sound')}Ses dosyası ekleyin</button>
            <button type="button" class="collection-button" data-file="video/mp4,video/quicktime,video/webm,.m4v">${icon('video')}Video ekleyin</button>
            <button type="button" class="collection-button" data-file=".pdf,image/*,.doc,.docx,.txt">${icon('upload')}Doldurulmuş yanıt sayfası ekleyin</button>
          </div>
          <div class="collection-recording" id="directiveRecording" hidden><p id="directiveRecordingInfo" role="status">Ses kaydı sürüyor.</p><button type="button" id="directiveRecordStop" class="collection-button">Kaydı bitir ve ekle</button></div>
          <div class="collection-drop" id="directiveDrop">${icon('upload')}<p>Dosyalarınızı buraya sürükleyin</p><small>veya cihazınızdan seçin</small><button type="button" class="collection-button" id="directiveBrowse">Dosya seçin</button><small>Fotoğraf · PDF · Çizim · Ses · Video · Diğer</small></div>
          <input type="file" id="directiveFilePicker" multiple hidden><small>En fazla 5 dosya; her dosya en fazla 10 MB, toplam en fazla 20 MB.</small>
          <ul class="collection-files" id="directiveFiles" aria-label="Eklenen dosyalar"></ul><p id="directiveFileStatus" class="collection-status" role="status"></p>
          <p class="collection-hint">Paylaştığınız dosyalarda başkalarına ait kişisel bilgilerin veya izinsiz görüntü ve ses kayıtlarının bulunmamasına dikkat edin.</p>
          <div class="collection-field"><label for="directiveFileContext">Eklediğiniz dosyalar hakkında paylaşmak istediğiniz bir şey var mı?</label>
            <small id="directiveContextHint">Yönergenizin nasıl ortaya çıktığını, hangi deneyimden ilham aldığını veya hayal ettiğiniz mekânın nasıl çalıştığını dilerseniz açıklayabilirsiniz.</small>
            <textarea id="directiveFileContext" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="directiveContextHint"></textarea>
          </div>
        </section>
        <section class="collection-box collection-pad" aria-labelledby="directiveShareTitle"><h4 id="directiveShareTitle">Katkınızı paylaşın.</h4>
          <p>Katkınızın tamamlanmış, gerçekçi veya uygulanabilir olması gerekmiyor. Tek bir cümle, imkânsız bir fikir, yarım kalmış bir çizim veya kısa bir ses kaydı da değerlidir.</p>
          <p><strong>Ne kadarını paylaşmak istediğinize siz karar verirsiniz.</strong></p>
          <div class="collection-divider"><h4>Katkılarınız ve araştırma</h4><p class="collection-hint">Yanıtlarınızı gönderdiğinizde, yanıtlarınız ve varsa eklediğiniz dosyalar araştırma ekibinin sciebo depolama alanına aktarılır.</p>
            <label class="collection-check"><input type="checkbox" id="directiveConsent" required><span>Katılımın gönüllü olduğunu ve katkılarımın araştırmada kullanılabilmesi için bilgilendirilmiş onamımın gerektiğini anlıyorum.</span></label>
            <label class="collection-check"><input type="checkbox" id="directiveReproduce"><span>Özgün katkılarımın tezde yayımlanmasına izin vermeyi değerlendirebilirim.</span></label>
          </div>
          <p class="collection-count" id="directiveCount"></p>
          <div class="collection-actions"><button type="button" class="collection-button" id="directiveSave">${icon('save')} Taslak olarak kaydet</button><button type="submit" class="collection-button collection-primary" id="directiveSubmit">Katkımı gönder</button></div>
          <button type="button" class="collection-button collection-wide" id="directiveCopy">Prototipteki yanıtları ve yönergeleri kopyala</button>
          <small>Taslak, dosyalarınızla birlikte yalnızca bu tarayıcıda saklanır. Kaydetmek araştırma ekibine göndermez.</small>
          <p id="directiveStatus" class="collection-status" role="status" aria-live="polite"></p>
        </section>
      </form>
      <div class="collection-end"><strong>Kendi ritminizde, kendi yöntemlerinizle.</strong><nav aria-label="Oyunlar arasında gezinme"><button type="button" id="directivePrevious">← Önceki oyun</button><button type="button" id="directiveNext">Sonraki oyun →</button></nav></div>
    </div>`;
  document.querySelector('#explore > .container').append(article);
  GameI18n.register(c.id, article);
  const $ = id => document.getElementById(id);
  const form = $('directiveForm');
  let files = [], ruleId = 0, recorder = null, stream = null, timer = null, recordingPending = false, interacted = false, submissionBusy = false, savePending = false;
  const previewUrls = [];
  function status(message,error=false,id='directiveStatus') { $(id).textContent=message;$(id).classList.toggle('collection-error',error); }
  function renumberRules(){[...$('directiveRules').children].forEach((el,i)=>{el.querySelector('legend span').textContent=`Yönerge ${String(i+1).padStart(2,'0')}`;el.querySelector('.directive-remove').setAttribute('aria-label',`Yönerge ${i+1} kaldır`);});$('directiveAdd').disabled=$('directiveRules').children.length>=12;}
  function addRule(data=[],focus=false) {
    const index=$('directiveRules').children.length;
    if(index>=12){status('En fazla 12 yönerge ekleyebilirsiniz. Dilerseniz ikinci bir katkı gönderebilirsiniz.',true);return;}
    const unique=++ruleId,fieldset=document.createElement('fieldset');
    fieldset.className='directive-rule';
    fieldset.innerHTML=`<legend><span>Yönerge ${String(index+1).padStart(2,'0')}</span><button type="button" class="directive-remove" aria-label="Yönerge ${index+1} kaldır">Kaldır</button></legend>
      ${c.directiveQuestions.map(([label,hint],i)=>`<div class="collection-field"><label for="directive-rule-${unique}-${i}">${escape(label)}</label><small id="directive-rule-hint-${unique}-${i}">${escape(hint)}</small><textarea id="directive-rule-${unique}-${i}" maxlength="3000" placeholder="${i===0?'Kendi mekân kurallarınızı buraya yazabilirsiniz...':'Dilerseniz buraya yazabilirsiniz...'}" aria-describedby="directive-rule-hint-${unique}-${i}"></textarea></div>`).join('')}`;
    fieldset.querySelectorAll('textarea').forEach((input,i)=>{input.value=typeof data[i]==='string'?data[i]:'';});
    fieldset.querySelector('.directive-remove').addEventListener('click',()=>{interacted=true;fieldset.remove();if(!$('directiveRules').children.length)addRule();renumberRules();updateCount();$('directiveAdd').focus();});
    $('directiveRules').append(fieldset);renumberRules();
    if(focus)fieldset.querySelector('textarea').focus();
  }
  addRule();
  function snapshot(){return {version:2,chosen:$('directiveName').value,
    first:c.firstQuestions.map((_,i)=>$('directive-answer-'+i).value),
    directives:[...$('directiveRules').children].map(el=>[...el.querySelectorAll('textarea')].map(input=>input.value)),
    closing:c.closingQuestions.map((_,i)=>$('directive-answer-'+(i+c.firstQuestions.length)).value),
    fileContext:$('directiveFileContext').value,files};}
  const response=()=>DirectiveCore.reflection(snapshot());
  function updateCount(){const count=[...response()].length;$('directiveCount').textContent=`Yazılı yanıtlar: ${count.toLocaleString('tr-TR')} / 10.000 karakter`;$('directiveCount').classList.toggle('collection-error',count>10000);}
  form.addEventListener('input',()=>{interacted=true;updateCount();});
  form.addEventListener('change',()=>{interacted=true;updateCount();});
  $('directiveAdd').addEventListener('click',()=>{interacted=true;addRule([],true);updateCount();});
  article.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{const section=$(button.dataset.open);section.open=true;section.querySelector('summary').focus();section.scrollIntoView({block:'start',behavior:'smooth'});}));
  $('directiveJumpFiles').addEventListener('click',()=>{$('directiveFilesTitle').focus();$('directiveAttachments').scrollIntoView({block:'start'});});
  function renderFiles(){previewUrls.splice(0).forEach(url=>URL.revokeObjectURL(url));$('directiveFiles').replaceChildren();files.forEach((file,index)=>{
    const li=document.createElement('li'),label=document.createElement('span'),remove=document.createElement('button');
    label.className='collection-file-name';label.textContent=`${file.name} · ${(file.size/1024/1024).toLocaleString('tr-TR',{maximumFractionDigits:2})} MB`;
    remove.type='button';remove.className='collection-button';remove.textContent='Kaldır';remove.setAttribute('aria-label',`${file.name} dosyasını kaldır`);
    remove.addEventListener('click',()=>{interacted=true;files.splice(index,1);renderFiles();status('Dosya kaldırıldı.',false,'directiveFileStatus');$('directiveBrowse').focus();});
    li.append(label,remove);
    if(file.type.startsWith('audio/')){const audio=document.createElement('audio');audio.controls=true;audio.preload='metadata';audio.setAttribute('aria-label',`${file.name} ses kaydını dinle`);audio.src=URL.createObjectURL(file);previewUrls.push(audio.src);li.append(audio);}
    $('directiveFiles').append(li);
  });}
  function addFiles(incoming){if(submissionBusy)return;const additions=Array.from(incoming).filter(file=>!files.some(old=>old.name===file.name&&old.size===file.size&&old.lastModified===file.lastModified));
    const next=[...files,...additions],error=CollectionCore.validateFiles(next);
    if(error){status(error,true,'directiveFileStatus');return;}
    interacted=true;files=next;renderFiles();status(`${files.length} dosya eklendi.`,false,'directiveFileStatus');updateCount();}
  const accepted='image/*,audio/*,video/mp4,video/quicktime,video/webm,.m4v,.pdf,.txt,.doc,.docx,.heic,.heif';
  function pickFiles(accept=accepted){$('directiveFilePicker').accept=accept;$('directiveFilePicker').click();}
  article.querySelectorAll('[data-file]').forEach(button=>button.addEventListener('click',()=>pickFiles(button.dataset.file)));
  $('directiveBrowse').addEventListener('click',()=>pickFiles());
  $('directiveFilePicker').addEventListener('change',event=>{addFiles(event.target.files);event.target.value='';});
  for(const event of ['dragenter','dragover'])$('directiveDrop').addEventListener(event,e=>{e.preventDefault();$('directiveDrop').classList.add('is-dragging');});
  $('directiveDrop').addEventListener('dragleave',()=>{$('directiveDrop').classList.remove('is-dragging');});
  $('directiveDrop').addEventListener('drop',e=>{e.preventDefault();$('directiveDrop').classList.remove('is-dragging');addFiles(e.dataTransfer.files);});
  article.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  article.addEventListener('drop',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  function stopRecording(){if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(track=>track.stop());}
  $('directiveRecordStop').addEventListener('click',stopRecording);
  $('directiveRecord').addEventListener('click',async()=>{
    if(recordingPending||recorder?.state==='recording')return;
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){status('Bu tarayıcıda ses kaydı kullanılamıyor. Cihazınızda kaydettiğiniz bir ses dosyasını ekleyebilirsiniz.',true,'directiveFileStatus');return;}
    if(files.length>=5){status('Yeni bir kayıt eklemek için önce bir dosyayı kaldırın.',true,'directiveFileStatus');return;}
    recordingPending=true;$('directiveRecord').disabled=true;
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(article.hidden||submissionBusy){stream.getTracks().forEach(track=>track.stop());return;}
      const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(value=>MediaRecorder.isTypeSupported(value));
      recorder=new MediaRecorder(stream,type?{mimeType:type}:undefined);const chunks=[];let size=0;
      recorder.addEventListener('dataavailable',event=>{if(event.data.size){chunks.push(event.data);size+=event.data.size;if(size>=9*1024**2)stopRecording();}});
      recorder.addEventListener('stop',()=>{clearInterval(timer);stream?.getTracks().forEach(track=>track.stop());const mime=recorder.mimeType||chunks[0]?.type||'audio/webm';
        const extension=mime.includes('mp4')?'m4a':mime.includes('ogg')?'ogg':'webm';const blob=new Blob(chunks,{type:mime});
        if(blob.size)addFiles([new File([blob],`ses-kaydi-${Date.now()}.${extension}`,{type:mime})]);
        $('directiveRecording').hidden=true;$('directiveRecord').disabled=false;recorder=null;},{once:true});
      recorder.addEventListener('error',()=>{stopRecording();status('Ses kaydı tamamlanamadı. Cihazınızdan bir ses dosyası ekleyebilirsiniz.',true,'directiveFileStatus');});
      recorder.start(1000);$('directiveRecording').hidden=false;let seconds=0;$('directiveRecordingInfo').textContent='Ses kaydı sürüyor · 0:00';
      timer=setInterval(()=>{seconds++;$('directiveRecordingInfo').textContent=`Ses kaydı sürüyor · ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;},1000);$('directiveRecordStop').focus();
    }catch{stream?.getTracks().forEach(track=>track.stop());status('Mikrofona erişilemedi. İzin ayarlarını kontrol edebilir veya bir ses dosyası ekleyebilirsiniz.',true,'directiveFileStatus');}
    finally{recordingPending=false;$('directiveRecord').disabled=recorder?.state==='recording';}
  });
  function draftStore(mode,action){return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(new Error('Draft storage unavailable'));return;}
    const request=indexedDB.open('cripping-space-drafts',1);request.onupgradeneeded=()=>request.result.createObjectStore('drafts');request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{const db=request.result;let operation;try{const tx=db.transaction('drafts',mode);operation=action(tx.objectStore('drafts'));
      tx.oncomplete=()=>{db.close();resolve(operation.result);};tx.onerror=tx.onabort=()=>{db.close();reject(tx.error);};}catch(error){db.close();reject(error);}};});}
  $('directiveSave').addEventListener('click',async()=>{if(recorder?.state==='recording'||recordingPending){status('Taslağı kaydetmeden önce ses kaydını bitirin.',true);return;}
    savePending=true;$('directiveSave').disabled=true;try{await draftStore('readwrite',store=>store.put(snapshot(),'game-06-tr'));status('Taslağınız dosyalarınızla birlikte bu tarayıcıya kaydedildi. Bu cihazda geri döndüğünüzde kaldığınız yerden devam edebilirsiniz.');}
    catch{status('Taslak kaydedilemedi. Tarayıcı depolama alanı dolu veya kapalı olabilir. Yazılı yanıtlarınızı kopyalayarak saklayabilirsiniz.',true);}
    finally{savePending=false;$('directiveSave').disabled=false;}});
  draftStore('readonly',store=>store.get('game-06-tr')).then(data=>{
    data=QuestionMigration.migrate('06',data);
    if(!data||interacted||data.version!==2||!Array.isArray(data.first)||!Array.isArray(data.directives)||!Array.isArray(data.closing)||!Array.isArray(data.files))return;
    $('directiveName').value=typeof data.chosen==='string'?data.chosen:'';
    data.first.slice(0,c.firstQuestions.length).forEach((value,i)=>{$('directive-answer-'+i).value=typeof value==='string'?value:'';});
    data.closing.slice(0,c.closingQuestions.length).forEach((value,i)=>{$('directive-answer-'+(i+c.firstQuestions.length)).value=typeof value==='string'?value:'';});
    $('directiveFileContext').value=typeof data.fileContext==='string'?data.fileContext:'';
    $('directiveRules').replaceChildren();data.directives.slice(0,12).forEach(rule=>addRule(Array.isArray(rule)?rule:[]));
    if(!$('directiveRules').children.length)addRule();
    files=data.files.filter(file=>file instanceof Blob&&typeof file.name==='string');renderFiles();updateCount();
    status('Kaydettiğiniz taslak yüklendi. Göndermeden önce katılım izinlerinizi yeniden seçin.');
  }).catch(()=>{});
  $('directiveCopy').addEventListener('click',async()=>{const value=response();if(!value){status('Kopyalanacak yazılı bir yanıt veya yönerge henüz yok.');return;}
    try{await navigator.clipboard.writeText(`${c.title}\n${$('directiveName').value.trim()}\n\n${value}`);status('Yazılı yanıtlarınız ve yönergeleriniz kopyalandı.');}
    catch{status('Panoya kopyalanamadı. Yanıtlarınızı metin alanlarından seçip kopyalayabilirsiniz.',true);}});
  form.addEventListener('submit',async event=>{event.preventDefault();if(submissionBusy)return;
    if(savePending||recordingPending||recorder?.state==='recording'){status('Göndermeden önce devam eden kaydı bitirin.',true);return;}
    const data=snapshot(),reflection=response();
    if(!DirectiveCore.hasContribution(data)){status('Göndermeden önce bir yanıt, yönerge veya dosya ekleyin.',true);return;}
    if([...reflection].length>10000){status('Yazılı yanıtların toplamı 10.000 karakteri aşıyor. Bir bölümünü dosya olarak ekleyebilir veya ayrı bir katkı gönderebilirsiniz.',true);return;}
    const error=CollectionCore.validateFiles(files);if(error){status(error,true);return;}
    if(!submissionEndpoint){status('Şu anda çevrimiçi gönderim yapılamıyor. Taslağınızı kaydedebilirsiniz.',true);return;}
    if(!$('directiveConsent').checked){$('directiveConsent').reportValidity();return;}
    submissionBusy=true;status('Katkınız gönderiliyor…');
    const success=await sendSubmission({form,status:$('directiveStatus'),endpoint:submissionEndpoint,
      submission:{chosen:data.chosen.trim(),game:['06'],reflection,consentAcknowledged:true,considerThesisReproduction:$('directiveReproduce').checked},
      files:[...files],maxFiles:CollectionCore.maxFiles,limitKey:'uploadLimit'});
    submissionBusy=false;
    if(success){files=[];renderFiles();$('directiveRules').replaceChildren();addRule();updateCount();$('directiveFileStatus').textContent='';
      try{await draftStore('readwrite',store=>store.delete('game-06-tr'));}catch{status('Katkınız alındı. Bu tarayıcıdaki eski taslak silinemedi; tekrar açarsanız aynı katkıyı yeniden göndermeniz gerekmez.');}}
  });
  function sync(game){const visible=game?.id==='06'&&detail.classList.contains('show');article.hidden=!visible;if(!visible)stopRecording();}
  window.directiveGame={sync,element:article};
  $('directivePrevious').addEventListener('click',()=>openGame(GAMES[4]));
  $('directiveNext').addEventListener('click',()=>openGame(GAMES[6]));
  window.addEventListener('pagehide',()=>{stopRecording();previewUrls.forEach(url=>URL.revokeObjectURL(url));});
  updateCount();
})();
