const submissionEndpoint = document.querySelector('meta[name="submission-endpoint"]').content.trim();
const megabyte = 1024 ** 2;
const supportedFile = /\.(pdf|jpg|jpeg|png|gif|webp|heic|heif|mp3|m4a|aac|wav|ogg|opus|webm|flac|mp4|mov|m4v|txt|doc|docx)$/i;
const statusMessages = new Map();
let receiptToastTimer;

function showReceiptToast(message) {
  let toast = document.getElementById('submission-receipt-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'submission-receipt-toast';
    toast.className = 'submission-receipt-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    const text = document.createElement('span');
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.addEventListener('click', () => { toast.hidden = true; clearTimeout(receiptToastTimer); });
    toast.append(text, close);
    document.body.append(toast);
  }
  toast.firstElementChild.textContent = message;
  toast.lastElementChild.setAttribute('aria-label', siteLanguage.text('closeNotice', 'Close notification'));
  toast.hidden = false;
  clearTimeout(receiptToastTimer);
  receiptToastTimer = setTimeout(() => { toast.hidden = true; }, 10000);
}

function setStatus(status, key, english, ...args) {
  const render = () => {
    const values = args.map(arg => typeof arg === 'function' ? arg() : arg);
    status.textContent = siteLanguage.text(key, english, ...values);
  };
  statusMessages.set(status, render);
  render();
}

function encodeFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve({
      name: file.name,
      data: reader.result.slice(reader.result.indexOf(',') + 1)
    }));
    reader.addEventListener('error', () => reject(new Error('A file could not be read.')));
    reader.readAsDataURL(file);
  });
}

async function sendSubmission({ form, status, endpoint, submission, files, maxFiles, limitKey }) {
  if (files.length > maxFiles || files.some(file => !file.size || file.size > 10 * megabyte) ||
      files.reduce((total, file) => total + file.size, 0) > 20 * megabyte) {
    setStatus(status, 'fileEmpty', 'Choose nonempty files. {0}', () => siteLanguage.text(limitKey));
    return;
  }
  if (files.some(file => !supportedFile.test(file.name))) {
    setStatus(status, 'fileUnsupported', 'Choose a supported image, audio file, PDF, text file or Word document.');
    return;
  }

  form.setAttribute('aria-busy', 'true');
  const controls = Array.from(form.elements);
  controls.forEach(control => { control.disabled = true; });
  setStatus(status, 'sending', 'Sending your contribution…');

  try {
    submission.files = await Promise.all(files.map(encodeFile));
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      redirect: 'error',
      body: JSON.stringify(submission)
    });
    const result = await response.json();
    if (response.status !== 201 || typeof result.id !== 'string' || !/^[a-f0-9]{32}$/.test(result.id)) {
      throw new Error('The upload was not confirmed.');
    }
    form.reset();
    setStatus(status, 'received', 'Contribution received. Your receipt ID is {0}.', result.id);
    showReceiptToast(status.textContent);
    return true;
  } catch {
    setStatus(status, 'unconfirmed',
      'We could not confirm your submission. Your entries are still here. If the problem continues, contact the researcher.');
    return false;
  } finally {
    controls.forEach(control => { control.disabled = false; });
    form.removeAttribute('aria-busy');
  }
}
