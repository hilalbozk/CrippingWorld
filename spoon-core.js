const SpoonCore = (() => {
  const fieldLabels = [
    'Hangi mekânı veya yolculuğu seçtiniz?',
    'Başlangıçta kendinizi nasıl hissediyordunuz?',
    'En çok enerjinizi alan anlar hangileriydi?',
    'Neler enerjinizi korumanıza veya yeniden toplamanıza yardımcı oldu?',
    'Mekân farklı tasarlansaydı enerji fişiniz nasıl değişirdi?',
    'Eklemek istediğiniz başka bir şey var mı?'
  ];
  function reflection(data) {
    const intro = fieldLabels.slice(0, 2).flatMap((label, i) => data.answers[i]?.trim() ? [`${label}\n${data.answers[i].trim()}`] : []);
    const receipt = [];
    if (data.startingEnergy?.trim()) receipt.push(`Başlangıç enerjisi\n${data.startingEnergy.trim()}`);
    data.moments.forEach((moment, i) => {
      const lines = [moment.description?.trim() && `Mekân, aktivite veya karşılaşma: ${moment.description.trim()}`, moment.effect?.trim() && `Enerjiye etkisi: ${moment.effect.trim()}`, moment.spoons?.trim() && `Kaşık sayısı veya enerji tarifi: ${moment.spoons.trim()}`].filter(Boolean);
      if (lines.length) receipt.push(`An ${i + 1}\n${lines.join('\n')}`);
    });
    if (data.endingEnergy?.trim()) receipt.push(`Deneyimin sonunda enerji\n${data.endingEnergy.trim()}`);
    const sections = [...intro];
    if (receipt.length) sections.push(`Kendi kaşık fişim\n${receipt.join('\n\n')}`);
    sections.push(...fieldLabels.slice(2).flatMap((label, i) => data.answers[i + 2]?.trim() ? [`${label}\n${data.answers[i + 2].trim()}`] : []));
    if (data.fileContext?.trim()) sections.push(`Eklediğim dosyalar hakkında\n${data.fileContext.trim()}`);
    return sections.join('\n\n────────────────────\n\n');
  }
  function hasContribution(data) {
    return Boolean(data.files.length || reflection(data).trim());
  }
  return { fieldLabels, reflection, hasContribution };
})();
if (typeof module !== 'undefined') module.exports = SpoonCore;
