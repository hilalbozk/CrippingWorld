/* Optional Turkish share controls; the existing contribution form remains the submission source. */
(() => {
  const form=document.getElementById('contributionForm');
  const upload=document.getElementById('uploads');
  const noGame=document.getElementById('noGame');
  const gameInputs=[...form.querySelectorAll('input[name="game"]')];
  const fileList=document.getElementById('shareFileList');
  const fileStatus=document.getElementById('shareFileStatus');
  const drop=document.getElementById('shareDrop');
  const recording=document.getElementById('shareRecording');
  const recordButton=document.getElementById('shareRecord');
  let files=[],recorder=null,stream=null,timer=null,recordingPending=false;
  const accepted='image/*,audio/*,.pdf,.txt,.doc,.docx,.heic,.heif';
  const status=(message,error=false)=>{fileStatus.textContent=message;fileStatus.style.color=error?'#a94343':'';};
  function syncInput(){const dt=new DataTransfer();files.forEach(file=>dt.items.add(file));upload.files=dt.files;updateFileNote();renderFiles();}
  function renderFiles(){fileList.replaceChildren();files.forEach((file,index)=>{const li=document.createElement('li'),text=document.createElement('span'),remove=document.createElement('button');text.textContent=`${file.name} · ${(file.size/1024/1024).toLocaleString('tr-TR',{maximumFractionDigits:2})} MB`;remove.type='button';remove.textContent='Kaldır';remove.setAttribute('aria-label',`${file.name} dosyasını kaldır`);remove.addEventListener('click',()=>{files.splice(index,1);syncInput();status('Dosya kaldırıldı.');});li.append(text,remove);fileList.append(li);});}
  function addFiles(incoming){const additions=[...incoming].filter(file=>!files.some(old=>old.name===file.name&&old.size===file.size&&old.lastModified===file.lastModified));const next=[...files,...additions];const error=CollectionCore.validateFiles(next);if(error){status(error,true);syncInput();return;}files=next;syncInput();status(files.length?`${files.length} dosya eklendi.`:'');}
  upload.addEventListener('change',()=>{if(document.documentElement.lang!=='tr')return;const incoming=[...upload.files];addFiles(incoming);});
  form.querySelectorAll('[data-share-file]').forEach(button=>button.addEventListener('click',()=>{upload.accept=button.dataset.shareFile;upload.click();}));
  document.getElementById('shareBrowse').addEventListener('click',()=>{upload.accept=accepted;upload.click();});
  for(const name of ['dragenter','dragover'])drop.addEventListener(name,event=>{event.preventDefault();drop.classList.add('is-dragging');});
  drop.addEventListener('dragleave',()=>drop.classList.remove('is-dragging'));
  drop.addEventListener('drop',event=>{event.preventDefault();drop.classList.remove('is-dragging');addFiles(event.dataTransfer.files);});
  function stopRecording(){if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(track=>track.stop());}
  document.getElementById('shareRecordStop').addEventListener('click',stopRecording);
  recordButton.addEventListener('click',async()=>{
    if(recordingPending||recorder?.state==='recording')return;
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){status('Bu tarayıcıda ses kaydı kullanılamıyor. Cihazınızda kaydettiğiniz bir ses dosyasını ekleyebilirsiniz.',true);return;}
    if(files.length>=5){status('Yeni bir kayıt eklemek için önce bir dosyayı kaldırın.',true);return;}
    recordingPending=true;recordButton.disabled=true;
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true});const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(value=>MediaRecorder.isTypeSupported(value));recorder=new MediaRecorder(stream,type?{mimeType:type}:undefined);const chunks=[];let size=0;
      recorder.addEventListener('dataavailable',event=>{if(event.data.size){chunks.push(event.data);size+=event.data.size;if(size>=9*1024**2)stopRecording();}});
      recorder.addEventListener('stop',()=>{clearInterval(timer);stream?.getTracks().forEach(track=>track.stop());const mime=recorder.mimeType||chunks[0]?.type||'audio/webm';const ext=mime.includes('mp4')?'m4a':mime.includes('ogg')?'ogg':'webm';const blob=new Blob(chunks,{type:mime});if(blob.size)addFiles([new File([blob],`ses-kaydi-${Date.now()}.${ext}`,{type:mime})]);recording.hidden=true;recordButton.disabled=false;recorder=null;},{once:true});
      recorder.addEventListener('error',()=>{stopRecording();status('Ses kaydı tamamlanamadı. Cihazınızdan bir ses dosyası ekleyebilirsiniz.',true);});
      recorder.start(1000);recording.hidden=false;let seconds=0;document.getElementById('shareRecordingInfo').textContent='Ses kaydı sürüyor · 0:00';timer=setInterval(()=>{seconds++;document.getElementById('shareRecordingInfo').textContent=`Ses kaydı sürüyor · ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;},1000);
    }catch{stream?.getTracks().forEach(track=>track.stop());status('Mikrofona erişilemedi. Ses dosyası ekleyebilirsiniz.',true);}
    finally{recordingPending=false;recordButton.disabled=recorder?.state==='recording';}
  });
  noGame.addEventListener('change',()=>{if(noGame.checked)gameInputs.forEach(input=>{input.checked=false;});});
  gameInputs.forEach(input=>input.addEventListener('change',()=>{if(input.checked)noGame.checked=false;}));
  document.addEventListener('site-language-change',()=>{if(document.documentElement.lang!=='tr')noGame.checked=false;});
  form.addEventListener('reset',()=>{setTimeout(()=>{files=[];syncInput();status('');},0);});
  const messages={
    tr:['Yazma','Paylaştığınız için teşekkür ederim.','Katkınız araştırmaya ulaştı.','Deneyimleriniz, düşünceleriniz ve hayalleriniz, gündelik mekânları başka türlü anlamaya ve hayal etmeye katkıda bulunuyor.','Dilerseniz başka bir oyunu keşfedebilir, farklı bir zamanda yeni bir katkı paylaşabilir veya burada durabilirsiniz.','Kendi ritminizde, kendi yöntemlerinizle.','Tüm oyunlara dön'],
    en:['Writing','Thank you for sharing.','Your contribution has reached the research team.','Your experiences, thoughts and imaginings help us understand and imagine everyday spaces differently.','You can explore another game, share something new another day, or stop here.','At your own pace, in your own way.','Back to all games'],
    de:['Schreiben','Danke fürs Teilen.','Dein Beitrag ist beim Forschungsteam angekommen.','Deine Erfahrungen, Gedanken und Vorstellungen helfen dabei, Alltagsräume anders zu verstehen und zu denken.','Du kannst ein weiteres Spiel erkunden, an einem anderen Tag etwas Neues teilen oder hier aufhören.','In deinem Tempo, auf deine Weise.','Zurück zu allen Spielen']
  };
  const ids=['shareThanksEyebrow','shareThanksTitle','shareThanksLead','shareThanksBody','shareThanksReturn','shareThanksPace','shareThanksGames'];
  function updateThanks(){const values=messages[document.documentElement.lang]||messages.en;ids.forEach((id,i)=>document.getElementById(id).textContent=values[i]);}
  document.addEventListener('site-language-change',updateThanks);updateThanks();
  window.shareEnhancement={
    unlinked:()=>document.documentElement.lang==='tr'&&noGame.checked,
    fileContext:()=>document.documentElement.lang==='tr'?document.getElementById('shareFileContext').value.trim():'',
    isRecording:()=>recordingPending||recorder?.state==='recording',
    showThanks:()=>{stopRecording();updateThanks();document.getElementById('shareContent').hidden=true;const thanks=document.getElementById('shareThanks');thanks.hidden=false;thanks.scrollIntoView({block:'start'});thanks.querySelector('.share-thanks').focus();}
  };
  window.addEventListener('pagehide',stopRecording);
})();
