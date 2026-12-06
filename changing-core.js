const ChangingCore=(()=>{
  const firstLabels=["Hangi mekânı seçtiniz?", "Bu mekânda hangi iki anı karşılaştırmak istiyorsunuz?"];
  const momentLabels=["Bu an ne zaman ve hangi koşullarda yaşandı?", "Bedeniniz ve zihniniz o anda nasıl hissediyordu?", "Mekânı o anda nasıl deneyimlediniz?", "Neleri yapabildiniz veya yapmakta zorlandınız?"];
  const closingLabels=["İki an arasında neler değişti, neler aynı kaldı?", "Mekân her iki anda ihtiyaçlarınıza nasıl karşılık verdi?", "Bu mekân farklı ihtiyaçlara nasıl uyum sağlayabilirdi?", "Eklemek istediğiniz başka bir şey var mı?"];
  function reflection(data){
    const first=firstLabels.flatMap((label,i)=>data.first[i]?.trim()?[`${label}\n${data.first[i].trim()}`]:[]);
    const moments=data.moments.flatMap((answers,i)=>{
      const entries=momentLabels.flatMap((label,j)=>answers[j]?.trim()?[`${label}\n${answers[j].trim()}`]:[]);
      return entries.length?[`Mekân kesiti ${String(i+1).padStart(2,'0')}\n\n${entries.join('\n\n')}`]:[];
    });
    const closing=closingLabels.flatMap((label,i)=>data.closing[i]?.trim()?[`${label}\n${data.closing[i].trim()}`]:[]);
    const sections=[...first,...moments,...closing];
    if(data.fileContext?.trim())sections.push(`Eklediğim dosyalar hakkında\n${data.fileContext.trim()}`);
    return sections.join('\n\n────────────────────\n\n');
  }
  function hasContribution(data){return Boolean(data.files.length||reflection(data).trim());}
  return {firstLabels,momentLabels,closingLabels,reflection,hasContribution};
})();
if(typeof module!=='undefined')module.exports=ChangingCore;
