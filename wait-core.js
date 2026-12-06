const WaitCore = (() => {
  const fieldLabels = [
    'Hangi bekleyişi seçtiniz?',
    'Nerede ve ne zaman bekliyordunuz?',
    'Beklerken bedeninizde veya zihninizde neler değişti?',
    'Zaman size nasıl hissettirdi?',
    'Bulunduğunuz mekân bekleyişinizi nasıl şekillendirdi?',
    'Beklerken zamanı kimin belirlediğini hissettiniz?',
    'Bu bekleyiş sona erdiğinde geriye ne kaldı?',
    'Mekân başka türlü olsaydı bekleyişiniz nasıl değişirdi?',
    'Eklemek istediğiniz başka bir şey var mı?'
  ];
  function reflection(data) {
    const first = fieldLabels.slice(0,6).flatMap((label,i)=>data.answers[i]?.trim()?[`${label}\n${data.answers[i].trim()}`]:[]);
    const traces = data.traces.flatMap((trace,i)=>{
      const lines=[trace.name?.trim()&&`İz: ${trace.name.trim()}`,trace.category?.trim()&&`İz türü: ${trace.category.trim()}`,trace.meaning?.trim()&&`Benim için anlamı: ${trace.meaning.trim()}`].filter(Boolean);
      return lines.length?[`Keşfedilen iz ${i+1}\n${lines.join('\n')}`]:[];
    });
    const sections=[...first];
    if(traces.length)sections.push(`Bekleyişin izleri\n${traces.join('\n\n')}`);
    sections.push(...fieldLabels.slice(6).flatMap((label,i)=>data.answers[i+6]?.trim()?[`${label}\n${data.answers[i+6].trim()}`]:[]));
    if(data.fileContext?.trim())sections.push(`Eklediğim dosyalar hakkında\n${data.fileContext.trim()}`);
    return sections.join('\n\n────────────────────\n\n');
  }
  function hasContribution(data){return Boolean(data.files.length||reflection(data).trim());}
  return {fieldLabels,reflection,hasContribution};
})();
if(typeof module!=='undefined')module.exports=WaitCore;
