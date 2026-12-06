/* Turkish Game 07. Shares the existing upload endpoint and file rules. */
(() => {
  const c = GameI18n.content(TRANSFER_CONTENT);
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
  const questionMarkup = (questions, offset) => questions.map(([label, hint], i) => `<div class="collection-field"><label for="transfer-answer-${i+offset}">${escape(label)}</label><small id="transfer-hint-${i+offset}">${escape(hint)}</small><textarea id="transfer-answer-${i+offset}" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="transfer-hint-${i+offset}"></textarea></div>`).join('');
  const article = document.createElement('article');
  article.id = 'transferGame'; article.className = 'collection-game transfer-game'; article.hidden = true;
  article.setAttribute('aria-labelledby','transferTitle');
  article.innerHTML = `
    <header class="collection-hero"><a class="collection-back" href="#explore">← Tüm oyunlar</a>
      <div class="collection-hero-grid"><div><p class="collection-number">OYUN 07 / 08</p><h2 id="transferTitle" tabindex="-1">${escape(c.title)}</h2><p class="collection-question">${escape(c.q)}</p></div></div>
    </header>
    <div class="collection-body">
      <div class="collection-intro">
        <div><h3>Bu oyun ne hakkında?</h3>${paragraphs(c.about)}
          <div class="transfer-note"><h4>Neler dikkatinizi çekebilir?</h4>${paragraphs(c.more)}<p><em>${escape(c.note)}</em></p></div>
        </div>
        <div><h3>Nasıl oynanır?</h3><ol class="collection-steps">${c.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
          <div class="collection-pace">${icon('clock')}<h4>Kendi ritminizde</h4><p>${escape(c.pace)}</p></div>
        </div>
      </div>
      <section class="transfer-examples collection-divider" aria-labelledby="transferExamplesTitle"><h3 id="transferExamplesTitle">Bir mekândan diğerine...</h3>
        <div><small>Hayalî bir örnek</small>${c.example.map((example,i)=>`<p${i===c.example.length-1?' class="transfer-example-result"':''}>${escape(example)}</p>`).join('')}<small>Bu yalnızca hayalî bir örnektir. Sizin taşımak istediğiniz şey bambaşka olabilir.</small></div>
      </section>
      <section class="collection-divider" aria-labelledby="transferMethodsTitle"><h3 id="transferMethodsTitle">Kendi yönteminizle katılın.</h3>
        <p>Katılmanın tek bir yolu yok. Aşağıdaki yöntemlerden birini veya birkaçını kullanabilirsiniz.</p>
        <div class="collection-methods">
          <button type="button" class="collection-method" data-open="transferWrite">${icon('pen')}<span>01</span><strong>Burada yanıtlayın</strong><span>Kendi mekânsal aktarımınızı oluşturun.</span></button>
          <button type="button" class="collection-method" data-open="transferDownload">${icon('download')}<span>02</span><strong>İndirin ve tamamlayın</strong><span>Kâğıt üzerinde veya dijital ortamda çalışın.</span></button>
          <button type="button" class="collection-method" data-open="transferCreative">${icon('shapes')}<span>03</span><strong>Kendi ifade biçiminiz</strong><span>Görsel, işitsel veya yaratıcı katkılar paylaşın.</span></button>
        </div>
      </section>
      <form class="collection-form" id="transferForm">
        <div class="collection-box">
          <div class="collection-pad"><label for="transferName">Adınız veya seçtiğiniz rumuz</label><small>İsteğe bağlı</small>
            <input id="transferName" maxlength="200" autocomplete="off" placeholder="Adınız veya rumuzunuz..." aria-describedby="transferNameHint">
            <small id="transferNameHint">Gerçek adınızı paylaşmanız gerekmez; bir rumuz kullanabilirsiniz.</small>
          </div>
          <details id="transferWrite" open><summary>${icon('pen')}<span><small>01 / Katılım yöntemi</small>Burada yanıtlayın</span></summary>
            <div class="collection-pad"><p class="collection-hint">Aşağıdaki sorular bir mekândan başka bir mekâna taşımak istediğiniz özellikleri keşfetmenize yardımcı olabilir. Sorular isteğe bağlıdır.</p>
              <h4>Sevdiğiniz bir mekânı düşünün.</h4>${questionMarkup(c.firstQuestions,0)}
              <div class="transfer-cards" aria-labelledby="transferCardsTitle">
                <h4 id="transferCardsTitle">${icon('shapes')} Mekânsal Aktarım Kartları</h4>
                <p>Şimdi seçtiğiniz mekândan bir parçayı başka bir yere taşıdığınızı hayal edin.</p>
                <div id="transferCards"></div>
                <button type="button" class="collection-button collection-wide" id="transferAdd">+ Başka bir mekânsal aktarım ekleyin</button>
                <small>Bir mekândan birden fazla özellik taşıyabilir veya aynı özelliği farklı mekânlarda hayal edebilirsiniz.</small>
              </div>
              <div class="collection-divider"><h4>Yeni mekânınız üzerine düşünün.</h4>${questionMarkup(c.closingQuestions,c.firstQuestions.length)}</div>
            </div>
          </details>
          <details id="transferDownload"><summary>${icon('download')}<span><small>02 / Katılım yöntemi</small>İndirin ve kendi ritminizde tamamlayın</span></summary>
            <div class="collection-pad"><p>Oyun yönergelerini veya yanıt sayfasını indirin. Kâğıt üzerinde ya da dijital ortamda çalışabilir, tamamladığınız dosyayı veya sayfanın fotoğrafını aşağıdan ekleyebilirsiniz.</p>
              <div class="collection-downloads">
                <a class="collection-link" href="downloads/turkish/game-07-instructions.pdf" download="Mekandan-Bir-Parca-Yonergeler.pdf">${icon('download')} Oyun yönergelerini indir (PDF)</a>
                <a class="collection-link" href="downloads/turkish/game-07-response-sheet.pdf" download="Mekandan-Bir-Parca-Yanit-Sayfasi.pdf">${icon('download')} Mekânsal aktarım yanıt sayfasını indir (PDF)</a>
              </div>
            </div>
          </details>
          <details id="transferCreative"><summary>${icon('shapes')}<span><small>03 / Katılım yöntemi</small>Kendi ifade biçiminizi kullanın</span></summary>
            <div class="collection-pad"><p>Mekânsal aktarımınızı çizim, kolaj, fotoğraf, ses, video veya size uygun başka bir ifade biçimiyle paylaşabilirsiniz.</p>
              <button type="button" class="collection-button collection-wide" id="transferJumpFiles">Katkınıza dosya ekleyin</button>
            </div>
          </details>
        </div>
        <section class="collection-box collection-pad" id="transferAttachments" aria-labelledby="transferFilesTitle">
          <h4 id="transferFilesTitle" tabindex="-1">Mekânsal parçalarınızı ekleyin.</h4><p>Yalnızca dosya yükleyerek de katılabilirsiniz.</p>
          <small>İsteğe bağlı · Birden fazla dosya ekleyebilirsiniz.</small>
          <div class="collection-file-types">
            <button type="button" class="collection-button" data-file="image/*,.heic,.heif">${icon('photo')}Fotoğraf ekleyin</button>
            <button type="button" class="collection-button" data-file="image/*,.pdf">${icon('shapes')}Çizim veya kolaj ekleyin</button>
            <button type="button" class="collection-button" id="transferRecord">${icon('mic')}Ses kaydı oluşturun</button>
            <button type="button" class="collection-button" data-file="audio/*,.webm,.opus,.flac">${icon('sound')}Ses dosyası ekleyin</button>
            <button type="button" class="collection-button" data-file="video/mp4,video/quicktime,video/webm,.m4v">${icon('video')}Video ekleyin</button>
            <button type="button" class="collection-button" data-file=".pdf,image/*,.doc,.docx,.txt">${icon('upload')}Doldurulmuş yanıt sayfası ekleyin</button>
          </div>
          <div class="collection-recording" id="transferRecording" hidden><p id="transferRecordingInfo" role="status">Ses kaydı sürüyor.</p><button type="button" id="transferRecordStop" class="collection-button">Kaydı bitir ve ekle</button></div>
          <div class="collection-drop" id="transferDrop">${icon('upload')}<p>Dosyalarınızı buraya sürükleyin</p><small>veya cihazınızdan seçin</small><button type="button" class="collection-button" id="transferBrowse">Dosya seçin</button><small>Fotoğraf · PDF · Çizim · Ses · Video · Diğer</small></div>
          <input type="file" id="transferFilePicker" multiple hidden><small>En fazla 5 dosya; her dosya en fazla 10 MB, toplam en fazla 20 MB.</small>
          <ul class="collection-files" id="transferFiles" aria-label="Eklenen dosyalar"></ul><p id="transferFileStatus" class="collection-status" role="status"></p>
          <p class="collection-hint">Paylaştığınız dosyalarda başkalarına ait kişisel bilgilerin veya izinsiz görüntü ve ses kayıtlarının bulunmamasına dikkat edin.</p>
          <div class="collection-field"><label for="transferFileContext">Eklediğiniz dosyalar hakkında paylaşmak istediğiniz bir şey var mı?</label>
            <small id="transferContextHint">Dosyalarınızın hangi mekâna ait olduğunu, neyi taşımak istediğinizi veya hayal ettiğiniz yeni mekânı dilerseniz açıklayabilirsiniz.</small>
            <textarea id="transferFileContext" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="transferContextHint"></textarea>
          </div>
        </section>
        <section class="collection-box collection-pad" aria-labelledby="transferShareTitle"><h4 id="transferShareTitle">Katkınızı paylaşın.</h4>
          <p>Katkınızın tamamlanmış veya uygulanabilir olması gerekmiyor. Tek bir mekânsal parça, bir his, yarım kalmış bir kolaj veya küçük bir hayal de değerlidir.</p>
          <p><strong>Ne kadarını paylaşmak istediğinize siz karar verirsiniz.</strong></p>
          <div class="collection-divider"><h4>Katkılarınız ve araştırma</h4><p class="collection-hint">Yanıtlarınızı gönderdiğinizde, yanıtlarınız ve varsa eklediğiniz dosyalar araştırma ekibinin sciebo depolama alanına aktarılır.</p>
            <label class="collection-check"><input type="checkbox" id="transferConsent" required><span>Katılımın gönüllü olduğunu ve katkılarımın araştırmada kullanılabilmesi için bilgilendirilmiş onamımın gerektiğini anlıyorum.</span></label>
            <label class="collection-check"><input type="checkbox" id="transferReproduce"><span>Özgün katkılarımın tezde yayımlanmasına izin vermeyi değerlendirebilirim.</span></label>
          </div>
          <p class="collection-count" id="transferCount"></p>
          <div class="collection-actions"><button type="button" class="collection-button" id="transferSave">${icon('save')} Taslak olarak kaydet</button><button type="submit" class="collection-button collection-primary" id="transferSubmit">Katkımı gönder</button></div>
          <button type="button" class="collection-button collection-wide" id="transferCopy">Prototipteki yanıtları ve aktarım kartlarını kopyala</button>
          <small>Taslak, dosyalarınızla birlikte yalnızca bu tarayıcıda saklanır. Kaydetmek araştırma ekibine göndermez.</small>
          <p id="transferStatus" class="collection-status" role="status" aria-live="polite"></p>
        </section>
      </form>
      <div class="collection-end"><strong>Kendi ritminizde, kendi yöntemlerinizle.</strong><nav aria-label="Oyunlar arasında gezinme"><button type="button" id="transferPrevious">← Önceki oyun</button><button type="button" id="transferNext">Sonraki oyun →</button></nav></div>
    </div>`;
  document.querySelector('#explore > .container').append(article);
  GameI18n.register(c.id, article);
  const $ = id => document.getElementById(id);
  const form = $('transferForm');
  let files = [], cardId = 0, recorder = null, stream = null, timer = null, recordingPending = false, interacted = false, submissionBusy = false, savePending = false;
  const previewUrls = [];
  function status(message,error=false,id='transferStatus') { $(id).textContent=message;$(id).classList.toggle('collection-error',error); }
  function renumberCards(){[...$('transferCards').children].forEach((el,i)=>{el.querySelector('legend span').textContent=`Mekânsal aktarım ${String(i+1).padStart(2,'0')}`;el.querySelector('.transfer-remove').setAttribute('aria-label',`Mekânsal aktarım ${i+1} kaldır`);});$('transferAdd').disabled=$('transferCards').children.length>=12;}
  function addCard(data=[],focus=false) {
    const index=$('transferCards').children.length;
    if(index>=12){status('En fazla 12 mekânsal aktarım ekleyebilirsiniz. Dilerseniz ikinci bir katkı gönderebilirsiniz.',true);return;}
    const unique=++cardId,fieldset=document.createElement('fieldset');
    fieldset.className='transfer-card';
    const field=(i,kind,step)=>{const [label,hint]=c.transferQuestions[i],id=`transfer-card-${unique}-${i}`;
      return `<div class="collection-field${step?' transfer-step '+step:''}">${step?`<small>${step==='source'?'NEREDEN?':step==='piece'?'NE TAŞINIYOR?':'NEREYE?'}</small>`:''}<label for="${id}">${escape(label)}</label>${step?'':`<small id="${id}-hint">${escape(hint)}</small>`}${kind==='input'?`<input id="${id}" maxlength="3000" placeholder="${escape(hint)}" ${step?'':`aria-describedby="${id}-hint"`}>`:`<textarea id="${id}" maxlength="3000" placeholder="${step?escape(hint):'Dilerseniz buraya yazabilirsiniz...'}" ${step?'':`aria-describedby="${id}-hint"`}></textarea>`}</div>`;};
    fieldset.innerHTML=`<legend><span>Mekânsal aktarım ${String(index+1).padStart(2,'0')}</span><button type="button" class="transfer-remove" aria-label="Mekânsal aktarım ${index+1} kaldır">Kaldır</button></legend>
      ${field(0,'input','source')}<div class="transfer-arrow" aria-hidden="true">↓</div>${field(1,'textarea','piece')}<div class="transfer-arrow" aria-hidden="true">↓</div>${field(2,'input','destination')}
      <div class="transfer-card-reflection">${[3,4].map(i=>field(i,'textarea','')).join('')}</div>`;
    fieldset.querySelectorAll('input,textarea').forEach((input,i)=>{input.value=typeof data[i]==='string'?data[i]:'';});
    fieldset.querySelector('.transfer-remove').addEventListener('click',()=>{interacted=true;fieldset.remove();if(!$('transferCards').children.length)addCard();renumberCards();updateCount();$('transferAdd').focus();});
    $('transferCards').append(fieldset);renumberCards();
    if(focus)fieldset.querySelector('input').focus();
  }
  addCard();
  function snapshot(){return {version:2,chosen:$('transferName').value,
    first:c.firstQuestions.map((_,i)=>$('transfer-answer-'+i).value),
    transfers:[...$('transferCards').children].map(el=>[...el.querySelectorAll('input,textarea')].map(input=>input.value)),
    closing:c.closingQuestions.map((_,i)=>$('transfer-answer-'+(i+c.firstQuestions.length)).value),
    fileContext:$('transferFileContext').value,files};}
  const response=()=>TransferCore.reflection(snapshot());
  function updateCount(){const count=[...response()].length;$('transferCount').textContent=`Yazılı yanıtlar: ${count.toLocaleString('tr-TR')} / 10.000 karakter`;$('transferCount').classList.toggle('collection-error',count>10000);}
  form.addEventListener('input',()=>{interacted=true;updateCount();});
  form.addEventListener('change',()=>{interacted=true;updateCount();});
  $('transferAdd').addEventListener('click',()=>{interacted=true;addCard([],true);updateCount();});
  article.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{const section=$(button.dataset.open);section.open=true;section.querySelector('summary').focus();section.scrollIntoView({block:'start',behavior:'smooth'});}));
  $('transferJumpFiles').addEventListener('click',()=>{$('transferFilesTitle').focus();$('transferAttachments').scrollIntoView({block:'start'});});
  function renderFiles(){previewUrls.splice(0).forEach(url=>URL.revokeObjectURL(url));$('transferFiles').replaceChildren();files.forEach((file,index)=>{
    const li=document.createElement('li'),label=document.createElement('span'),remove=document.createElement('button');
    label.className='collection-file-name';label.textContent=`${file.name} · ${(file.size/1024/1024).toLocaleString('tr-TR',{maximumFractionDigits:2})} MB`;
    remove.type='button';remove.className='collection-button';remove.textContent='Kaldır';remove.setAttribute('aria-label',`${file.name} dosyasını kaldır`);
    remove.addEventListener('click',()=>{interacted=true;files.splice(index,1);renderFiles();status('Dosya kaldırıldı.',false,'transferFileStatus');$('transferBrowse').focus();});
    li.append(label,remove);
    if(file.type.startsWith('audio/')){const audio=document.createElement('audio');audio.controls=true;audio.preload='metadata';audio.setAttribute('aria-label',`${file.name} ses kaydını dinle`);audio.src=URL.createObjectURL(file);previewUrls.push(audio.src);li.append(audio);}
    $('transferFiles').append(li);
  });}
  function addFiles(incoming){if(submissionBusy)return;const additions=Array.from(incoming).filter(file=>!files.some(old=>old.name===file.name&&old.size===file.size&&old.lastModified===file.lastModified));
    const next=[...files,...additions],error=CollectionCore.validateFiles(next);
    if(error){status(error,true,'transferFileStatus');return;}
    interacted=true;files=next;renderFiles();status(`${files.length} dosya eklendi.`,false,'transferFileStatus');updateCount();}
  const accepted='image/*,audio/*,video/mp4,video/quicktime,video/webm,.m4v,.pdf,.txt,.doc,.docx,.heic,.heif';
  function pickFiles(accept=accepted){$('transferFilePicker').accept=accept;$('transferFilePicker').click();}
  article.querySelectorAll('[data-file]').forEach(button=>button.addEventListener('click',()=>pickFiles(button.dataset.file)));
  $('transferBrowse').addEventListener('click',()=>pickFiles());
  $('transferFilePicker').addEventListener('change',event=>{addFiles(event.target.files);event.target.value='';});
  for(const event of ['dragenter','dragover'])$('transferDrop').addEventListener(event,e=>{e.preventDefault();$('transferDrop').classList.add('is-dragging');});
  $('transferDrop').addEventListener('dragleave',()=>{$('transferDrop').classList.remove('is-dragging');});
  $('transferDrop').addEventListener('drop',e=>{e.preventDefault();$('transferDrop').classList.remove('is-dragging');addFiles(e.dataTransfer.files);});
  article.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  article.addEventListener('drop',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  function stopRecording(){if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(track=>track.stop());}
  $('transferRecordStop').addEventListener('click',stopRecording);
  $('transferRecord').addEventListener('click',async()=>{
    if(recordingPending||recorder?.state==='recording')return;
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){status('Bu tarayıcıda ses kaydı kullanılamıyor. Cihazınızda kaydettiğiniz bir ses dosyasını ekleyebilirsiniz.',true,'transferFileStatus');return;}
    if(files.length>=5){status('Yeni bir kayıt eklemek için önce bir dosyayı kaldırın.',true,'transferFileStatus');return;}
    recordingPending=true;$('transferRecord').disabled=true;
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(article.hidden||submissionBusy){stream.getTracks().forEach(track=>track.stop());return;}
      const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(value=>MediaRecorder.isTypeSupported(value));
      recorder=new MediaRecorder(stream,type?{mimeType:type}:undefined);const chunks=[];let size=0;
      recorder.addEventListener('dataavailable',event=>{if(event.data.size){chunks.push(event.data);size+=event.data.size;if(size>=9*1024**2)stopRecording();}});
      recorder.addEventListener('stop',()=>{clearInterval(timer);stream?.getTracks().forEach(track=>track.stop());const mime=recorder.mimeType||chunks[0]?.type||'audio/webm';
        const extension=mime.includes('mp4')?'m4a':mime.includes('ogg')?'ogg':'webm';const blob=new Blob(chunks,{type:mime});
        if(blob.size)addFiles([new File([blob],`ses-kaydi-${Date.now()}.${extension}`,{type:mime})]);
        $('transferRecording').hidden=true;$('transferRecord').disabled=false;recorder=null;},{once:true});
      recorder.addEventListener('error',()=>{stopRecording();status('Ses kaydı tamamlanamadı. Cihazınızdan bir ses dosyası ekleyebilirsiniz.',true,'transferFileStatus');});
      recorder.start(1000);$('transferRecording').hidden=false;let seconds=0;$('transferRecordingInfo').textContent='Ses kaydı sürüyor · 0:00';
      timer=setInterval(()=>{seconds++;$('transferRecordingInfo').textContent=`Ses kaydı sürüyor · ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;},1000);$('transferRecordStop').focus();
    }catch{stream?.getTracks().forEach(track=>track.stop());status('Mikrofona erişilemedi. İzin ayarlarını kontrol edebilir veya bir ses dosyası ekleyebilirsiniz.',true,'transferFileStatus');}
    finally{recordingPending=false;$('transferRecord').disabled=recorder?.state==='recording';}
  });
  function draftStore(mode,action){return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(new Error('Draft storage unavailable'));return;}
    const request=indexedDB.open('cripping-space-drafts',1);request.onupgradeneeded=()=>request.result.createObjectStore('drafts');request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{const db=request.result;let operation;try{const tx=db.transaction('drafts',mode);operation=action(tx.objectStore('drafts'));
      tx.oncomplete=()=>{db.close();resolve(operation.result);};tx.onerror=tx.onabort=()=>{db.close();reject(tx.error);};}catch(error){db.close();reject(error);}};});}
  $('transferSave').addEventListener('click',async()=>{if(recorder?.state==='recording'||recordingPending){status('Taslağı kaydetmeden önce ses kaydını bitirin.',true);return;}
    savePending=true;$('transferSave').disabled=true;try{await draftStore('readwrite',store=>store.put(snapshot(),'game-07-tr'));status('Taslağınız dosyalarınızla birlikte bu tarayıcıya kaydedildi. Bu cihazda geri döndüğünüzde kaldığınız yerden devam edebilirsiniz.');}
    catch{status('Taslak kaydedilemedi. Tarayıcı depolama alanı dolu veya kapalı olabilir. Yazılı yanıtlarınızı kopyalayarak saklayabilirsiniz.',true);}
    finally{savePending=false;$('transferSave').disabled=false;}});
  draftStore('readonly',store=>store.get('game-07-tr')).then(data=>{
    data=QuestionMigration.migrate('07',data);
    if(!data||interacted||data.version!==2||!Array.isArray(data.first)||!Array.isArray(data.transfers)||!Array.isArray(data.closing)||!Array.isArray(data.files))return;
    $('transferName').value=typeof data.chosen==='string'?data.chosen:'';
    data.first.slice(0,c.firstQuestions.length).forEach((value,i)=>{$('transfer-answer-'+i).value=typeof value==='string'?value:'';});
    data.closing.slice(0,c.closingQuestions.length).forEach((value,i)=>{$('transfer-answer-'+(i+c.firstQuestions.length)).value=typeof value==='string'?value:'';});
    $('transferFileContext').value=typeof data.fileContext==='string'?data.fileContext:'';
    $('transferCards').replaceChildren();data.transfers.slice(0,12).forEach(rule=>addCard(Array.isArray(rule)?rule:[]));
    if(!$('transferCards').children.length)addCard();
    files=data.files.filter(file=>file instanceof Blob&&typeof file.name==='string');renderFiles();updateCount();
    status('Kaydettiğiniz taslak yüklendi. Göndermeden önce katılım izinlerinizi yeniden seçin.');
  }).catch(()=>{});
  $('transferCopy').addEventListener('click',async()=>{const value=response();if(!value){status('Kopyalanacak yazılı bir yanıt veya aktarım kartı henüz yok.');return;}
    try{await navigator.clipboard.writeText(`${c.title}\n${$('transferName').value.trim()}\n\n${value}`);status('Yazılı yanıtlarınız ve aktarım kartlarınız kopyalandı.');}
    catch{status('Panoya kopyalanamadı. Yanıtlarınızı metin alanlarından seçip kopyalayabilirsiniz.',true);}});
  form.addEventListener('submit',async event=>{event.preventDefault();if(submissionBusy)return;
    if(savePending||recordingPending||recorder?.state==='recording'){status('Göndermeden önce devam eden kaydı bitirin.',true);return;}
    const data=snapshot(),reflection=response();
    if(!TransferCore.hasContribution(data)){status('Göndermeden önce bir yanıt, aktarım kartı veya dosya ekleyin.',true);return;}
    if([...reflection].length>10000){status('Yazılı yanıtların toplamı 10.000 karakteri aşıyor. Bir bölümünü dosya olarak ekleyebilir veya ayrı bir katkı gönderebilirsiniz.',true);return;}
    const error=CollectionCore.validateFiles(files);if(error){status(error,true);return;}
    if(!submissionEndpoint){status('Şu anda çevrimiçi gönderim yapılamıyor. Taslağınızı kaydedebilirsiniz.',true);return;}
    if(!$('transferConsent').checked){$('transferConsent').reportValidity();return;}
    submissionBusy=true;status('Katkınız gönderiliyor…');
    const success=await sendSubmission({form,status:$('transferStatus'),endpoint:submissionEndpoint,
      submission:{chosen:data.chosen.trim(),game:['07'],reflection,consentAcknowledged:true,considerThesisReproduction:$('transferReproduce').checked},
      files:[...files],maxFiles:CollectionCore.maxFiles,limitKey:'uploadLimit'});
    submissionBusy=false;
    if(success){files=[];renderFiles();$('transferCards').replaceChildren();addCard();updateCount();$('transferFileStatus').textContent='';
      try{await draftStore('readwrite',store=>store.delete('game-07-tr'));}catch{status('Katkınız alındı. Bu tarayıcıdaki eski taslak silinemedi; tekrar açarsanız aynı katkıyı yeniden göndermeniz gerekmez.');}}
  });
  function sync(game){const visible=game?.id==='07'&&detail.classList.contains('show');article.hidden=!visible;if(!visible)stopRecording();}
  window.transferGame={sync,element:article};
  $('transferPrevious').addEventListener('click',()=>openGame(GAMES[5]));
  $('transferNext').addEventListener('click',()=>openGame(GAMES[7]));
  window.addEventListener('pagehide',()=>{stopRecording();previewUrls.forEach(url=>URL.revokeObjectURL(url));});
  updateCount();
})();
