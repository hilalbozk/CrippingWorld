const TransferCore=(()=>{
  const firstLabels=["Bu mekân sizin için neden anlamlı?", "Bu özellik sizin için neyi mümkün kılıyor?"];
  const transferLabels=["Kaynak mekân", "Mekândan bir parça", "Yeni mekân", "Neden özellikle bu mekânı seçtiniz?", "Taşıdığınız özellik yeni mekânda nasıl var olurdu?"];
  const closingLabels=["Bu aktarım gerçekleşseydi sizin için neler değişirdi?", "Bu yeni mekânda başka neler mümkün hâle gelebilirdi?", "Eklemek istediğiniz başka bir şey var mı?"];
  function reflection(data){
    const first=firstLabels.flatMap((label,i)=>data.first[i]?.trim()?[`${label}\n${data.first[i].trim()}`]:[]);
    const transfers=data.transfers.flatMap((answers,i)=>{
      const entries=transferLabels.flatMap((label,j)=>answers[j]?.trim()?[`${label}\n${answers[j].trim()}`]:[]);
      return entries.length?[`Mekânsal aktarım ${String(i+1).padStart(2,'0')}\n\n${entries.join('\n\n')}`]:[];
    });
    const closing=closingLabels.flatMap((label,i)=>data.closing[i]?.trim()?[`${label}\n${data.closing[i].trim()}`]:[]);
    const sections=[...first,...transfers,...closing];
    if(data.fileContext?.trim())sections.push(`Eklediğim dosyalar hakkında\n${data.fileContext.trim()}`);
    return sections.join('\n\n────────────────────\n\n');
  }
  function hasContribution(data){return Boolean(data.files.length||reflection(data).trim());}
  return {firstLabels,transferLabels,closingLabels,reflection,hasContribution};
})();
if(typeof module!=='undefined')module.exports=TransferCore;
