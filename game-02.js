/* Turkish Game 02. Shares the existing upload endpoint and file rules. */
(() => {
  const c = SPOON_CONTENT;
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
  const questionMarkup = (questions, offset) => questions.map(([label, hint], i) => `<div class="collection-field"><label for="spoon-answer-${i+offset}">${escape(label)}</label><small id="spoon-hint-${i+offset}">${escape(hint)}</small><textarea id="spoon-answer-${i+offset}" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="spoon-hint-${i+offset}"></textarea></div>`).join('');
  const article = document.createElement('article');
  article.id = 'spoonGame'; article.className = 'collection-game spoon-game'; article.hidden = true;
  article.setAttribute('aria-labelledby','spoonTitle');
  article.innerHTML = `
    <header class="collection-hero"><a class="collection-back" href="#explore">← Tüm oyunlar</a>
      <div class="collection-hero-grid"><div><p class="collection-number">OYUN 02 / 08</p><h2 id="spoonTitle" tabindex="-1">${escape(c.title)}</h2><p class="collection-question">${escape(c.q)}</p></div></div>
    </header>
    <div class="collection-body">
      <div class="collection-intro">
        <div><h3>Bu oyun ne hakkında?</h3>${paragraphs(c.about)}
          <div class="spoon-theory"><h4>Kaşıklar neyi temsil ediyor?</h4><p>Kaşık Teorisi (<em>Spoon Theory</em>), özellikle kronik hastalık ve sakatlık deneyimlerinde gündelik aktiviteler için kullanılabilecek sınırlı ve değişken enerjiyi anlatan bir metafordur.</p><p>Bu oyunda her kaşık, kendi deneyiminize göre anlamlandırabileceğiniz bir enerji birimini temsil ediyor.</p><p><em>${escape(c.note)}</em></p></div>
          <h4>Neler dikkatinizi çekebilir?</h4>${paragraphs(c.more)}
        </div>
        <div><h3>Nasıl oynanır?</h3><ol class="collection-steps">${c.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
          <div class="collection-pace">${icon('clock')}<h4>Kendi ritminizde</h4><p>${escape(c.pace)}</p></div>
          <div class="spoon-example"><h4>Örnek kaşık fişi</h4><p>Bir market yolculuğu</p>
            <table aria-label="Örnek kaşık fişi"><tbody>
              <tr><td>Başlangıç enerjisi</td><td>8</td></tr><tr><td>Dışarı çıkmak için hazırlanmak</td><td>−2</td></tr>
              <tr><td>Otobüs beklemek</td><td>−1</td></tr><tr><td>Kalabalık market</td><td>−3</td></tr>
              <tr><td>Bir bankta dinlenmek</td><td>+2</td></tr><tr><td>Eve dönmek</td><td>−2</td></tr>
              </tbody><tfoot><tr><td>Kalan enerji</td><td>2 kaşık</td></tr></tfoot></table>
            <p class="example-note">Bu yalnızca hayalî bir örnektir. Herkesin enerji deneyimi farklıdır.</p>
          </div>
        </div>
      </div>
      <section class="collection-divider" aria-labelledby="spoonMethodsTitle"><h3 id="spoonMethodsTitle">Kendi yönteminizle katılın.</h3>
        <p>Katılmanın tek bir yolu yok. Aşağıdaki yöntemlerden birini veya birkaçını kullanabilirsiniz.</p>
        <div class="collection-methods">
          <button type="button" class="collection-method" data-open="spoonWrite">${icon('pen')}<span>01</span><strong>Burada yanıtlayın</strong><span>Kendi enerji fişinizi oluşturun.</span></button>
          <button type="button" class="collection-method" data-open="spoonDownload">${icon('download')}<span>02</span><strong>İndirin ve tamamlayın</strong><span>Kâğıt üzerinde veya dijital ortamda çalışın.</span></button>
          <button type="button" class="collection-method" data-open="spoonCreative">${icon('shapes')}<span>03</span><strong>Kendi ifade biçiminiz</strong><span>Görsel, işitsel veya yaratıcı katkılar paylaşın.</span></button>
        </div>
      </section>
      <form class="collection-form" id="spoonForm">
        <div class="collection-box">
          <div class="collection-pad"><label for="spoonName">Adınız veya seçtiğiniz rumuz</label><small>İsteğe bağlı</small>
            <input id="spoonName" maxlength="200" autocomplete="off" placeholder="Adınız veya rumuzunuz..." aria-describedby="spoonNameHint">
            <small id="spoonNameHint">Gerçek adınızı paylaşmanız gerekmez; bir rumuz kullanabilirsiniz.</small>
          </div>
          <details id="spoonWrite" open><summary>${icon('pen')}<span><small>01 / Katılım yöntemi</small>Burada yanıtlayın</span></summary>
            <div class="collection-pad"><p class="collection-hint">Aşağıdaki sorular kendi enerji deneyiminizi keşfetmenize yardımcı olabilir. Sorular isteğe bağlıdır.</p>
              ${questionMarkup(c.introQuestions,0)}
              <div class="spoon-receipt" aria-labelledby="spoonReceiptTitle">
                <h4 id="spoonReceiptTitle">${icon('receipt')} Kendi kaşık fişinizi oluşturun</h4>
                <p>Enerjinizi etkileyen anları fişinize ekleyin. Dilerseniz kaşık sayısı belirleyebilir veya yalnızca deneyiminizi tarif edebilirsiniz.</p>
                <div class="collection-field"><label for="spoonStarting">Başlangıç enerjiniz</label><input id="spoonStarting" maxlength="500" placeholder="Örn. 8 kaşık, düşük, değişken..."></div>
                <div id="spoonMoments"></div>
                <button type="button" class="collection-button collection-wide" id="spoonAdd">+ Fişinize başka bir an ekleyin</button>
                <div class="collection-field"><label for="spoonEnding">Deneyimin sonunda enerjiniz nasıldı?</label><textarea id="spoonEnding" maxlength="1500" placeholder="Sayılarla, sözcüklerle veya kendi yönteminizle tarif edebilirsiniz..."></textarea></div>
                <small class="spoon-caption">Fişinizin hesabının tutması gerekmiyor. Enerji her zaman öngörülebilir, ölçülebilir veya dengelenebilir değildir.</small>
              </div>
              <div class="collection-divider"><h4>Enerji fişiniz üzerine düşünün</h4>${questionMarkup(c.closingQuestions,c.introQuestions.length)}</div>
            </div>
          </details>
          <details id="spoonDownload"><summary>${icon('download')}<span><small>02 / Katılım yöntemi</small>İndirin ve kendi ritminizde tamamlayın</span></summary>
            <div class="collection-pad"><p>Yönergeleri veya kaşık fişi yanıt sayfasını indirin. Kâğıt üzerinde ya da dijital ortamda çalışabilir, tamamladığınız dosyayı veya sayfanın fotoğrafını aşağıdan ekleyebilirsiniz.</p>
              <div class="collection-downloads">
                <a class="collection-link" href="downloads/turkish/game-02-instructions.pdf" download="Sehrin-Kasik-Hesabi-Yonergeler.pdf">${icon('download')} Oyun yönergelerini indir (PDF)</a>
                <a class="collection-link" href="downloads/turkish/game-02-response-sheet.pdf" download="Sehrin-Kasik-Hesabi-Yanit-Sayfasi.pdf">${icon('download')} Kaşık fişi yanıt sayfasını indir (PDF)</a>
              </div>
            </div>
          </details>
          <details id="spoonCreative"><summary>${icon('shapes')}<span><small>03 / Katılım yöntemi</small>Kendi ifade biçiminizi kullanın</span></summary>
            <div class="collection-pad"><p>Fotoğraf, çizim, kolaj, ses, video veya size uygun başka bir ifade biçimi kullanabilirsiniz.</p>
              <button type="button" class="collection-button collection-wide" id="spoonJumpFiles">Katkınıza dosya ekleyin</button>
            </div>
          </details>
        </div>
        <section class="collection-box collection-pad" id="spoonAttachments" aria-labelledby="spoonFilesTitle">
          <h4 id="spoonFilesTitle" tabindex="-1">Katkınıza dosya ekleyin.</h4><p>Yalnızca dosya yükleyerek de katılabilirsiniz.</p>
          <small>İsteğe bağlı · Birden fazla dosya ekleyebilirsiniz.</small>
          <div class="collection-file-types">
            <button type="button" class="collection-button" data-file="image/*,.heic,.heif">${icon('photo')}Fotoğraf ekleyin</button>
            <button type="button" class="collection-button" data-file="image/*,.pdf">${icon('shapes')}Çizim veya kolaj ekleyin</button>
            <button type="button" class="collection-button" id="spoonRecord">${icon('mic')}Ses kaydı oluşturun</button>
            <button type="button" class="collection-button" data-file="audio/*,.webm,.opus,.flac">${icon('sound')}Ses dosyası ekleyin</button>
            <button type="button" class="collection-button" data-file="video/mp4,video/quicktime,video/webm,.m4v">${icon('video')}Video ekleyin</button>
            <button type="button" class="collection-button" data-file=".pdf,image/*,.doc,.docx,.txt">${icon('upload')}Doldurulmuş yanıt sayfası ekleyin</button>
          </div>
          <div class="collection-recording" id="spoonRecording" hidden><p id="spoonRecordingInfo" role="status">Ses kaydı sürüyor.</p><button type="button" id="spoonRecordStop" class="collection-button">Kaydı bitir ve ekle</button></div>
          <div class="collection-drop" id="spoonDrop">${icon('upload')}<p>Dosyalarınızı buraya sürükleyin</p><small>veya cihazınızdan seçin</small><button type="button" class="collection-button" id="spoonBrowse">Dosya seçin</button><small>Fotoğraf · PDF · Çizim · Ses · Video · Diğer</small></div>
          <input type="file" id="spoonFilePicker" multiple hidden><small>En fazla 5 dosya; her dosya en fazla 10 MB, toplam en fazla 20 MB.</small>
          <ul class="collection-files" id="spoonFiles" aria-label="Eklenen dosyalar"></ul><p id="spoonFileStatus" class="collection-status" role="status"></p>
          <p class="collection-hint">Paylaştığınız dosyalarda başkalarına ait kişisel bilgilerin veya izinsiz görüntülerin bulunmamasına dikkat edin.</p>
          <div class="collection-field"><label for="spoonFileContext">Eklediğiniz dosyalar hakkında paylaşmak istediğiniz bir şey var mı?</label>
            <small id="spoonContextHint">Dosyalarınızın hangi mekâna, yolculuğa veya enerji deneyimine ait olduğunu dilerseniz açıklayabilirsiniz.</small>
            <textarea id="spoonFileContext" maxlength="4000" placeholder="Dilerseniz buraya yazabilirsiniz..." aria-describedby="spoonContextHint"></textarea>
          </div>
        </section>
        <section class="collection-box collection-pad" aria-labelledby="spoonShareTitle"><h4 id="spoonShareTitle">Katkınızı paylaşın.</h4>
          <p>Katkınızın tamamlanmış olması gerekmiyor. Tek bir an, yarım kalmış bir enerji fişi, kısa bir ses kaydı veya bir düşünce de değerlidir.</p>
          <p><strong>Ne kadarını paylaşmak istediğinize siz karar verirsiniz.</strong></p>
          <div class="collection-divider"><h4>Katkılarınız ve araştırma</h4><p class="collection-hint">Yanıtlarınızı gönderdiğinizde, yanıtlarınız ve varsa eklediğiniz dosyalar araştırma ekibinin sciebo depolama alanına aktarılır.</p>
            <label class="collection-check"><input type="checkbox" id="spoonConsent" required><span>Katılımın gönüllü olduğunu ve katkılarımın araştırmada kullanılabilmesi için bilgilendirilmiş onamımın gerektiğini anlıyorum.</span></label>
            <label class="collection-check"><input type="checkbox" id="spoonReproduce"><span>Özgün katkılarımın tezde yayımlanmasına izin vermeyi değerlendirebilirim.</span></label>
          </div>
          <p class="collection-count" id="spoonCount"></p>
          <div class="collection-actions"><button type="button" class="collection-button" id="spoonSave">${icon('save')} Taslak olarak kaydet</button><button type="submit" class="collection-button collection-primary" id="spoonSubmit">Katkımı gönder</button></div>
          <button type="button" class="collection-button collection-wide" id="spoonCopy">Yazılı yanıtları ve kaşık fişini kopyala</button>
          <small>Taslak, dosyalarınızla birlikte yalnızca bu tarayıcıda saklanır. Kaydetmek araştırma ekibine göndermez.</small>
          <p id="spoonStatus" class="collection-status" role="status" aria-live="polite"></p>
        </section>
      </form>
      <div class="collection-end"><strong>Kendi ritminizde, kendi yöntemlerinizle.</strong><nav aria-label="Oyunlar arasında gezinme"><button type="button" id="spoonPrevious">← Önceki oyun</button><button type="button" id="spoonNext">Sonraki oyun →</button></nav></div>
    </div>`;
  document.querySelector('#explore > .container').append(article);
  const $ = id => document.getElementById(id);
  const form = $('spoonForm');
  let files = [], momentId = 0, recorder = null, stream = null, timer = null, recordingPending = false, interacted = false, submissionBusy = false, savePending = false;
  const previewUrls = [];
  function status(message,error=false,id='spoonStatus') { $(id).textContent=message;$(id).classList.toggle('collection-error',error); }
  function addMoment(data={},focus=false) {
    const index=$('spoonMoments').children.length;
    if(index>=20){status('Bir fişe en fazla 20 an ekleyebilirsiniz. Dilerseniz ikinci bir katkı gönderebilirsiniz.',true);return;}
    const unique=++momentId,fieldset=document.createElement('fieldset');
    fieldset.className='spoon-moment';
    fieldset.innerHTML=`<legend>An ${index+1}</legend>
      <div class="collection-field"><label for="spoonMoment-${unique}">Mekân, aktivite veya karşılaşma</label><input id="spoonMoment-${unique}" class="moment-description" maxlength="800" placeholder="O anda ne oluyordu?"></div>
      <div class="collection-field"><span class="collection-label">Enerjinizi nasıl etkiledi?</span>
        ${c.effects.map((effect,i)=>`<label class="spoon-effect"><input type="radio" name="spoon-effect-${unique}" value="${escape(effect)}" ${i===data.effectIndex?'checked':''}><span>${escape(effect)}</span></label>`).join('')}
      </div>
      <div class="collection-field"><label for="spoonAmount-${unique}">Kaşık sayısı veya enerji tarifi</label><small>İsteğe bağlı</small><input id="spoonAmount-${unique}" class="moment-spoons" maxlength="500" placeholder="Örn. −2, +1, çok yorucu, rahatlatıcı..."></div>`;
    fieldset.querySelector('.moment-description').value=typeof data.description==='string'?data.description:'';
    fieldset.querySelector('.moment-spoons').value=typeof data.spoons==='string'?data.spoons:'';
    $('spoonMoments').append(fieldset);$('spoonAdd').disabled=index+1>=20;
    if(focus)fieldset.querySelector('.moment-description').focus();
  }
  addMoment();
  function snapshot(){return {version:2,chosen:$('spoonName').value,answers:SpoonCore.fieldLabels.map((_,i)=>$('spoon-answer-'+i).value),
    startingEnergy:$('spoonStarting').value,moments:[...$('spoonMoments').children].map(el=>({
      description:el.querySelector('.moment-description').value,
      effect:el.querySelector('input[type=radio]:checked')?.value||'',
      effectIndex:[...el.querySelectorAll('input[type=radio]')].findIndex(input=>input.checked),
      spoons:el.querySelector('.moment-spoons').value})),
    endingEnergy:$('spoonEnding').value,fileContext:$('spoonFileContext').value,files};}
  const response=()=>SpoonCore.reflection(snapshot());
  function updateCount(){const count=[...response()].length;$('spoonCount').textContent=`Yazılı yanıtlar: ${count.toLocaleString('tr-TR')} / 10.000 karakter`;$('spoonCount').classList.toggle('collection-error',count>10000);}
  form.addEventListener('input',()=>{interacted=true;updateCount();});
  form.addEventListener('change',()=>{interacted=true;updateCount();});
  $('spoonAdd').addEventListener('click',()=>{interacted=true;addMoment({},true);updateCount();});
  article.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{const section=$(button.dataset.open);section.open=true;section.querySelector('summary').focus();section.scrollIntoView({block:'start',behavior:'smooth'});}));
  $('spoonJumpFiles').addEventListener('click',()=>{$('spoonFilesTitle').focus();$('spoonAttachments').scrollIntoView({block:'start'});});
  function renderFiles(){previewUrls.splice(0).forEach(url=>URL.revokeObjectURL(url));$('spoonFiles').replaceChildren();files.forEach((file,index)=>{
    const li=document.createElement('li'),label=document.createElement('span'),remove=document.createElement('button');
    label.className='collection-file-name';label.textContent=`${file.name} · ${(file.size/1024/1024).toLocaleString('tr-TR',{maximumFractionDigits:2})} MB`;
    remove.type='button';remove.className='collection-button';remove.textContent='Kaldır';remove.setAttribute('aria-label',`${file.name} dosyasını kaldır`);
    remove.addEventListener('click',()=>{interacted=true;files.splice(index,1);renderFiles();status('Dosya kaldırıldı.',false,'spoonFileStatus');$('spoonBrowse').focus();});
    li.append(label,remove);
    if(file.type.startsWith('audio/')){const audio=document.createElement('audio');audio.controls=true;audio.preload='metadata';audio.setAttribute('aria-label',`${file.name} ses kaydını dinle`);audio.src=URL.createObjectURL(file);previewUrls.push(audio.src);li.append(audio);}
    $('spoonFiles').append(li);
  });}
  function addFiles(incoming){if(submissionBusy)return;const additions=Array.from(incoming).filter(file=>!files.some(old=>old.name===file.name&&old.size===file.size&&old.lastModified===file.lastModified));
    const next=[...files,...additions],error=CollectionCore.validateFiles(next);
    if(error){status(error,true,'spoonFileStatus');return;}
    interacted=true;files=next;renderFiles();status(`${files.length} dosya eklendi.`,false,'spoonFileStatus');updateCount();}
  const accepted='image/*,audio/*,video/mp4,video/quicktime,video/webm,.m4v,.pdf,.txt,.doc,.docx,.heic,.heif';
  function pickFiles(accept=accepted){$('spoonFilePicker').accept=accept;$('spoonFilePicker').click();}
  article.querySelectorAll('[data-file]').forEach(button=>button.addEventListener('click',()=>pickFiles(button.dataset.file)));
  $('spoonBrowse').addEventListener('click',()=>pickFiles());
  $('spoonFilePicker').addEventListener('change',event=>{addFiles(event.target.files);event.target.value='';});
  for(const event of ['dragenter','dragover'])$('spoonDrop').addEventListener(event,e=>{e.preventDefault();$('spoonDrop').classList.add('is-dragging');});
  $('spoonDrop').addEventListener('dragleave',()=>{$('spoonDrop').classList.remove('is-dragging');});
  $('spoonDrop').addEventListener('drop',e=>{e.preventDefault();$('spoonDrop').classList.remove('is-dragging');addFiles(e.dataTransfer.files);});
  article.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  article.addEventListener('drop',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  function stopRecording(){if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(track=>track.stop());}
  $('spoonRecordStop').addEventListener('click',stopRecording);
  $('spoonRecord').addEventListener('click',async()=>{
    if(recordingPending||recorder?.state==='recording')return;
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){status('Bu tarayıcıda ses kaydı kullanılamıyor. Cihazınızda kaydettiğiniz bir ses dosyasını ekleyebilirsiniz.',true,'spoonFileStatus');return;}
    if(files.length>=5){status('Yeni bir kayıt eklemek için önce bir dosyayı kaldırın.',true,'spoonFileStatus');return;}
    recordingPending=true;$('spoonRecord').disabled=true;
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(article.hidden||submissionBusy){stream.getTracks().forEach(track=>track.stop());return;}
      const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(value=>MediaRecorder.isTypeSupported(value));
      recorder=new MediaRecorder(stream,type?{mimeType:type}:undefined);const chunks=[];let size=0;
      recorder.addEventListener('dataavailable',event=>{if(event.data.size){chunks.push(event.data);size+=event.data.size;if(size>=9*1024**2)stopRecording();}});
      recorder.addEventListener('stop',()=>{clearInterval(timer);stream?.getTracks().forEach(track=>track.stop());const mime=recorder.mimeType||chunks[0]?.type||'audio/webm';
        const extension=mime.includes('mp4')?'m4a':mime.includes('ogg')?'ogg':'webm';const blob=new Blob(chunks,{type:mime});
        if(blob.size)addFiles([new File([blob],`ses-kaydi-${Date.now()}.${extension}`,{type:mime})]);
        $('spoonRecording').hidden=true;$('spoonRecord').disabled=false;recorder=null;},{once:true});
      recorder.addEventListener('error',()=>{stopRecording();status('Ses kaydı tamamlanamadı. Cihazınızdan bir ses dosyası ekleyebilirsiniz.',true,'spoonFileStatus');});
      recorder.start(1000);$('spoonRecording').hidden=false;let seconds=0;$('spoonRecordingInfo').textContent='Ses kaydı sürüyor · 0:00';
      timer=setInterval(()=>{seconds++;$('spoonRecordingInfo').textContent=`Ses kaydı sürüyor · ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;},1000);$('spoonRecordStop').focus();
    }catch{stream?.getTracks().forEach(track=>track.stop());status('Mikrofona erişilemedi. İzin ayarlarını kontrol edebilir veya bir ses dosyası ekleyebilirsiniz.',true,'spoonFileStatus');}
    finally{recordingPending=false;$('spoonRecord').disabled=recorder?.state==='recording';}
  });
  function draftStore(mode,action){return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(new Error('Draft storage unavailable'));return;}
    const request=indexedDB.open('cripping-space-drafts',1);request.onupgradeneeded=()=>request.result.createObjectStore('drafts');request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{const db=request.result;let operation;try{const tx=db.transaction('drafts',mode);operation=action(tx.objectStore('drafts'));
      tx.oncomplete=()=>{db.close();resolve(operation.result);};tx.onerror=tx.onabort=()=>{db.close();reject(tx.error);};}catch(error){db.close();reject(error);}};});}
  $('spoonSave').addEventListener('click',async()=>{if(recorder?.state==='recording'||recordingPending){status('Taslağı kaydetmeden önce ses kaydını bitirin.',true);return;}
    savePending=true;$('spoonSave').disabled=true;try{await draftStore('readwrite',store=>store.put(snapshot(),'game-02-tr'));status('Taslağınız dosyalarınızla birlikte bu tarayıcıya kaydedildi. Bu cihazda geri döndüğünüzde kaldığınız yerden devam edebilirsiniz.');}
    catch{status('Taslak kaydedilemedi. Tarayıcı depolama alanı dolu veya kapalı olabilir. Yazılı yanıtlarınızı kopyalayarak saklayabilirsiniz.',true);}
    finally{savePending=false;$('spoonSave').disabled=false;}});
  draftStore('readonly',store=>store.get('game-02-tr')).then(data=>{
    data=QuestionMigration.migrate('02',data);
    if(!data||interacted||data.version!==2||!Array.isArray(data.answers)||!Array.isArray(data.moments)||!Array.isArray(data.files))return;
    $('spoonName').value=typeof data.chosen==='string'?data.chosen:'';
    data.answers.slice(0,SpoonCore.fieldLabels.length).forEach((value,i)=>{$('spoon-answer-'+i).value=typeof value==='string'?value:'';});
    $('spoonStarting').value=typeof data.startingEnergy==='string'?data.startingEnergy:'';
    $('spoonEnding').value=typeof data.endingEnergy==='string'?data.endingEnergy:'';
    $('spoonFileContext').value=typeof data.fileContext==='string'?data.fileContext:'';
    $('spoonMoments').replaceChildren();data.moments.slice(0,20).forEach(moment=>addMoment(moment&&typeof moment==='object'?moment:{}));
    if(!$('spoonMoments').children.length)addMoment();
    files=data.files.filter(file=>file instanceof Blob&&typeof file.name==='string');renderFiles();updateCount();
    status('Kaydettiğiniz taslak yüklendi. Göndermeden önce katılım izinlerinizi yeniden seçin.');
  }).catch(()=>{});
  $('spoonCopy').addEventListener('click',async()=>{const value=response();if(!value){status('Kopyalanacak yazılı bir yanıt veya kaşık fişi henüz yok.');return;}
    try{await navigator.clipboard.writeText(`${c.title}\n${$('spoonName').value.trim()}\n\n${value}`);status('Yazılı yanıtlarınız ve kaşık fişiniz kopyalandı.');}
    catch{status('Panoya kopyalanamadı. Yanıtlarınızı metin alanlarından seçip kopyalayabilirsiniz.',true);}});
  form.addEventListener('submit',async event=>{event.preventDefault();if(submissionBusy)return;
    if(savePending||recordingPending||recorder?.state==='recording'){status('Göndermeden önce devam eden kaydı bitirin.',true);return;}
    const data=snapshot(),reflection=response();
    if(!SpoonCore.hasContribution(data)){status('Göndermeden önce bir yanıt, kaşık fişi veya dosya ekleyin.',true);return;}
    if([...reflection].length>10000){status('Yazılı yanıtların toplamı 10.000 karakteri aşıyor. Bir bölümünü dosya olarak ekleyebilir veya ayrı bir katkı gönderebilirsiniz.',true);return;}
    const error=CollectionCore.validateFiles(files);if(error){status(error,true);return;}
    if(!submissionEndpoint){status('Şu anda çevrimiçi gönderim yapılamıyor. Taslağınızı kaydedebilirsiniz.',true);return;}
    if(!$('spoonConsent').checked){$('spoonConsent').reportValidity();return;}
    submissionBusy=true;status('Katkınız gönderiliyor…');
    const success=await sendSubmission({form,status:$('spoonStatus'),endpoint:submissionEndpoint,
      submission:{chosen:data.chosen.trim(),game:['02'],reflection,consentAcknowledged:true,considerThesisReproduction:$('spoonReproduce').checked},
      files:[...files],maxFiles:CollectionCore.maxFiles,limitKey:'uploadLimit'});
    submissionBusy=false;
    if(success){files=[];renderFiles();$('spoonMoments').replaceChildren();addMoment();updateCount();$('spoonFileStatus').textContent='';
      try{await draftStore('readwrite',store=>store.delete('game-02-tr'));}catch{status('Katkınız alındı. Bu tarayıcıdaki eski taslak silinemedi; tekrar açarsanız aynı katkıyı yeniden göndermeniz gerekmez.');}}
  });
  function sync(game){const visible=game?.id==='02'&&document.documentElement.lang==='tr'&&detail.classList.contains('show');article.hidden=!visible;if(!visible)stopRecording();}
  window.spoonGame={sync,element:article};
  $('spoonPrevious').addEventListener('click',()=>openGame(GAMES[0]));
  $('spoonNext').addEventListener('click',()=>openGame(GAMES[2]));
  window.addEventListener('pagehide',()=>{stopRecording();previewUrls.forEach(url=>URL.revokeObjectURL(url));});
  updateCount();
})();
