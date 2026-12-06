/* Shared validation and plain-text export for the first collection game. */
const CollectionCore = (() => {
  const maxFiles = 5, maxFileBytes = 10 * 1024 ** 2, maxTotalBytes = 20 * 1024 ** 2;
  const supported = /\.(pdf|jpg|jpeg|png|gif|webp|heic|heif|mp3|m4a|aac|wav|ogg|opus|webm|flac|mp4|mov|m4v|txt|doc|docx)$/i;
  function validateFiles(files) {
    if (files.length > maxFiles) return 'En fazla 5 dosya ekleyebilirsiniz.';
    if (files.some(file => !supported.test(file.name))) return 'Bu dosya biçimi desteklenmiyor. Görsel, PDF, ses, video, metin veya Word belgesi seçebilirsiniz.';
    if (files.some(file => !file.size || file.size > maxFileBytes)) return 'Her dosya boş olmayan ve en fazla 10 MB boyutunda bir dosya olmalıdır.';
    if (files.reduce((sum, file) => sum + file.size, 0) > maxTotalBytes) return 'Dosyaların toplam boyutu en fazla 20 MB olabilir.';
    return '';
  }
  function reflection(data, questions) {
    const pieces = data.pieces.map((answers, index) => {
      const entries = questions.flatMap(([label], i) => answers[i]?.trim() ? [`${label}\n${answers[i].trim()}`] : []);
      return entries.length ? `Koleksiyon parçası ${String(index + 1).padStart(2, '0')}\n\n${entries.join('\n\n')}` : '';
    }).filter(Boolean);
    if (data.fileContext.trim()) pieces.push(`Eklenen dosyalar hakkında\n${data.fileContext.trim()}`);
    return pieces.join('\n\n────────────────────\n\n');
  }
  function hasContribution(data) {
    return data.files.length > 0 || data.fileContext.trim() || data.pieces.some(piece => piece.some(answer => answer.trim()));
  }
  return { maxFiles, maxFileBytes, maxTotalBytes, validateFiles, reflection, hasContribution };
})();
if (typeof module !== 'undefined') module.exports = CollectionCore;
