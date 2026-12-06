const MapCore = (() => {
  const fieldLabels = [
    'Hangi mekânı veya yolu haritalandırmak istediniz?',
    'Bu mekânı ne zaman ve hangi koşullarda deneyimlediniz?',
    'Hangi mesafeler size olduğundan daha uzun veya daha kısa geldi?',
    'Nerelerde durdunuz, yavaşladınız veya yön değiştirdiniz?',
    'Haritanızda hangi yerler büyür, küçülür veya kaybolurdu?',
    'Haritanızda hangi karşılaşmalara ve ilişkilere yer verirdiniz?',
    'Haritanız geleneksel bir haritanın göstermediği neleri gösteriyor?',
    'Eklemek istediğiniz başka bir şey var mı?'
  ];
  function reflection(data) {
    const first = fieldLabels.slice(0,6).flatMap((label,i)=>data.answers[i]?.trim()?[`${label}\n${data.answers[i].trim()}`]:[]);
    const symbols = data.symbols.flatMap((symbol,i)=>{
      const lines = [symbol.mark?.trim() && `Sembolüm: ${symbol.mark.trim()}`,symbol.meaning?.trim() && `Benim için anlamı: ${symbol.meaning.trim()}`].filter(Boolean);
      return lines.length?[`Sembol ${i+1}\n${lines.join('\n')}`]:[];
    });
    const sections=[...first];
    if(symbols.length)sections.push(`Harita sembollerim\n${symbols.join('\n\n')}`);
    sections.push(...fieldLabels.slice(6).flatMap((label,i)=>data.answers[i+6]?.trim()?[`${label}\n${data.answers[i+6].trim()}`]:[]));
    if(data.fileContext?.trim())sections.push(`Eklediğim dosyalar hakkında\n${data.fileContext.trim()}`);
    return sections.join('\n\n────────────────────\n\n');
  }
  function hasContribution(data){return Boolean(data.files.length||reflection(data).trim());}
  return {fieldLabels,reflection,hasContribution};
})();
if(typeof module!=='undefined')module.exports=MapCore;
