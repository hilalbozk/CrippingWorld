const DirectiveCore=(()=>{
  const firstLabels=["Hangi mekânı seçtiniz?", "Bu mekân sizden nasıl davranmanızı bekliyor?", "Bu mekânın hangi özelliğini veya kuralını değiştirmek isterdiniz?"];
  const directiveLabels=["Yeni mekân kuralınız nedir?", "Bu yönerge hangi deneyiminizden, ihtiyacınızdan veya arzunuzdan doğdu?", "Yönergeniz gerçekleşseydi mekân nasıl değişirdi?"];
  const closingLabels=["Yönergeniz bedenler veya davranışlar hakkındaki hangi varsayımları sorguluyor?", "İhtiyaçlarınız değiştiğinde yönergeniz de değişebilir mi?", "Bu yönerge başka insanların deneyimlerini nasıl etkileyebilirdi?", "Eklemek istediğiniz başka bir şey var mı?"];
  function reflection(data){
    const first=firstLabels.flatMap((label,i)=>data.first[i]?.trim()?[`${label}\n${data.first[i].trim()}`]:[]);
    const directives=data.directives.flatMap((answers,i)=>{
      const entries=directiveLabels.flatMap((label,j)=>answers[j]?.trim()?[`${label}\n${answers[j].trim()}`]:[]);
      return entries.length?[`Yönerge ${String(i+1).padStart(2,'0')}\n\n${entries.join('\n\n')}`]:[];
    });
    const closing=closingLabels.flatMap((label,i)=>data.closing[i]?.trim()?[`${label}\n${data.closing[i].trim()}`]:[]);
    const sections=[...first,...directives,...closing];
    if(data.fileContext?.trim())sections.push(`Eklediğim dosyalar hakkında\n${data.fileContext.trim()}`);
    return sections.join('\n\n────────────────────\n\n');
  }
  function hasContribution(data){return Boolean(data.files.length||reflection(data).trim());}
  return {firstLabels,directiveLabels,closingLabels,reflection,hasContribution};
})();
if(typeof module!=='undefined')module.exports=DirectiveCore;
