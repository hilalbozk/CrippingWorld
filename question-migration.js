/* Preserve answers from drafts created before shorter game forms. */
const QuestionMigration = (() => {
  const plans = {
    '01': { pieces: [[0,2,3,4,5,8], {1:'Bu ayrıntıya bir isim verseydiniz, ne olurdu?',6:'Bu ayrıntıyı başka bir zamanda farklı deneyimleyebilir misiniz?',7:'Bu ayrıntı size mekân hakkında ne düşündürüyor?'}] },
    '02': { answers: [[0,2,3,4,7,8], {1:'Bu deneyim ne zaman gerçekleşti?',5:'Enerjinize göre planlarınızı değiştirdiniz mi?',6:'Aynı mekânın kaşık hesabı başka bir gün nasıl değişebilirdi?'}] },
    '03': { answers: [[0,2,3,4,5,6,8,9], {1:'Bu haritaya bir isim verseydiniz, ne olurdu?',7:'Haritanız başka bir gün nasıl değişebilirdi?'}] },
    '04': { answers: [[0,2,4,5,6,7,8,9,10], {1:'Bu bekleyişe bir isim verseydiniz, ne olurdu?',3:'Bu bekleyiş nasıl ortaya çıktı?'}] },
    '05': { first: [[0,2], {1:'Yoldaşınıza veya aranızdaki ilişkiye bir isim verseydiniz, ne olurdu?',3:'Bu ilişki zaman içinde nasıl şekillendi?'}], moments: [[0,2,3,4], {1:'O anda aranızda nasıl bir ilişki vardı?'}], closing: [[0,1,3,4], {2:'Bu ilişki başkaları tarafından nasıl görülüyor veya görülmüyor?'}] },
    '06': { first: [[0,1,3], {2:'Bu beklentiler sizin deneyiminizi nasıl şekillendiriyor?'}], directives: [[1,2,3], {0:'Yönergenizin adı ne olurdu?'}], closing: [[1,2,3,4], {0:'Bu yönergeyle birlikte neler mümkün hâle gelirdi?'}] },
    '07': { first: [[1,3], {0:'Hangi mekândan yola çıkmak istediniz?',2:'Bu mekândan hangi özelliği başka bir yere taşımak isterdiniz?'}], transfers: [[0,1,2,4,5], {3:'Taşımak istediğiniz parçaya bir isim verseydiniz, ne olurdu?'}], closing: [[0,2,4], {1:'Taşıdığınız özellik yeni mekânda aynı kalır mıydı?',3:'Bu deneyim size mekânların nasıl tasarlanabileceği hakkında ne düşündürüyor?'}] },
    '08': { first: [[0,2], {1:'Bu mekânla nasıl bir ilişkiniz var?',3:'Bu mekânda genellikle neler yaparsınız?'}], moments: [[0,1,2,3], {4:'Bu mekânla ilişkiniz o anda nasıldı?'}], closing: [[0,1,3,4], {2:'Bu deneyimler mekân hakkındaki düşüncelerinizi nasıl değiştirdi?'}] }
  };
  function remap(values, kept, removedLabels = {}) {
    const answers = kept.map(index => typeof values?.[index] === 'string' ? values[index] : '');
    const removed = Object.entries(removedLabels).flatMap(([position, label]) => {
      const index = Number(position);
      const value = values?.[index];
      return typeof value !== 'string' || !value.trim()
        ? [] : [`${label}\n${value.trim()}`];
    });
    return { answers, removed };
  }
  function preserveContext(context, removed) {
    const pieces = [typeof context === 'string' ? context.trim() : ''];
    if (removed.length) pieces.push(`Önceki taslaktan korunan yanıtlar\n\n${removed.join('\n\n')}`);
    return pieces.filter(Boolean).join('\n\n');
  }
  function migrate(id, data) {
    if (!data || data.version !== 1 || !plans[id]) return data;
    const result = { ...data, version: 2 };
    const removed = [];
    for (const [field, [kept, removedLabels]] of Object.entries(plans[id])) {
      if (!Array.isArray(data[field])) continue;
      if (field === 'answers') {
        const mapped = remap(data[field], kept, removedLabels);
        result[field] = mapped.answers;
        removed.push(...mapped.removed);
      } else {
        const rows = field === 'first' || field === 'closing' ? [data[field]] : data[field];
        const mapped = rows.map(row => remap(row, kept, removedLabels));
        result[field] = field === 'first' || field === 'closing' ? mapped[0].answers : mapped.map(item => item.answers);
        mapped.forEach((item, index) => removed.push(...item.removed.map(text =>
          rows.length > 1 ? `${field === 'pieces' ? 'Koleksiyon parçası' : 'An'} ${index + 1}\n${text}` : text)));
      }
    }
    result.fileContext = preserveContext(data.fileContext, removed);
    return result;
  }
  return { remap, preserveContext, migrate };
})();
if (typeof module !== 'undefined') module.exports = QuestionMigration;
