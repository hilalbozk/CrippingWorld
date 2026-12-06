const CompanionCore=(()=>{
  const firstLabels=["Yoldaşınız kim veya ne?", "Bu yoldaşla nasıl bir ilişkiniz var?"];
  const momentLabels=["Nerede ve ne zaman birlikteydiniz?", "Mekân bu ilişkiyi nasıl etkiledi?", "Birlikte neleri yapabildiniz veya yapmakta zorlandınız?", "O anda bu ilişki size nasıl hissettirdi?"];
  const closingLabels=["Farklı mekânlarda neler değişti, neler aynı kaldı?", "Bu ilişkiyi sürdürmek için başka nelere veya kimlere ihtiyaç duyuyorsunuz?", "Mekânlar bu yoldaşlığa daha fazla alan açsaydı nasıl olurdu?", "Eklemek istediğiniz başka bir şey var mı?"];
  function reflection(data){
    const first=firstLabels.flatMap((label,i)=>data.first[i]?.trim()?[`${label}\n${data.first[i].trim()}`]:[]);
    const moments=data.moments.flatMap((answers,i)=>{
      const entries=momentLabels.flatMap((label,j)=>answers[j]?.trim()?[`${label}\n${answers[j].trim()}`]:[]);
      return entries.length?[`Mekânsal an ${String(i+1).padStart(2,'0')}\n\n${entries.join('\n\n')}`]:[];
    });
    const closing=closingLabels.flatMap((label,i)=>data.closing[i]?.trim()?[`${label}\n${data.closing[i].trim()}`]:[]);
    const sections=[...first,...moments,...closing];
    if(data.fileContext?.trim())sections.push(`Eklediğim dosyalar hakkında\n${data.fileContext.trim()}`);
    return sections.join('\n\n────────────────────\n\n');
  }
  function hasContribution(data){return Boolean(data.files.length||reflection(data).trim());}
  return {firstLabels,momentLabels,closingLabels,reflection,hasContribution};
})();
if(typeof module!=='undefined')module.exports=CompanionCore;
