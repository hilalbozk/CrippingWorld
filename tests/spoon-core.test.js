const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../spoon-core.js');

const empty = () => ({ chosen: '', answers: Array(core.fieldLabels.length).fill(''), startingEnergy: '', moments: [{}], endingEnergy: '', fileContext: '', files: [] });

test('An empty form or optional name is not a contribution', () => {
  const data = empty();
  data.chosen = 'Bir katılımcı';
  assert.equal(core.reflection(data), '');
  assert.equal(core.hasContribution(data), false);
});

test('A file alone can be submitted without numerical energy values', () => {
  const data = empty();
  data.files = [{ name: 'fis.pdf', size: 100 }];
  assert.equal(core.hasContribution(data), true);
  assert.equal(core.reflection(data), '');
});

test('Written answers and multiple receipt moments retain their order and wording', () => {
  const data = empty();
  data.answers[0] = 'Bir market yolculuğu';
  data.answers[3] = 'Kalabalık';
  data.startingEnergy = '8 kaşık';
  data.moments = [
    { description: 'Otobüs beklemek', effect: 'Enerjimi aldı', spoons: '−1' },
    { description: 'Bir bankta dinlenmek', effect: 'Enerjimi geri kazanmama yardımcı oldu', spoons: '+2' }
  ];
  data.endingEnergy = '2 kaşık';
  const value = core.reflection(data);
  assert.ok(value.indexOf('Bir market yolculuğu') < value.indexOf('Kendi kaşık fişim'));
  assert.ok(value.indexOf('An 1') < value.indexOf('An 2'));
  assert.ok(value.indexOf('2 kaşık') < value.indexOf('Neler enerjinizi korumanıza veya yeniden toplamanıza yardımcı oldu'));
  assert.match(value, /Otobüs beklemek[\s\S]*−1/);
  assert.match(value, /Bir bankta dinlenmek[\s\S]*\+2/);
  assert.equal(core.hasContribution(data), true);
});

test('A qualitative receipt works without choosing spoon counts', () => {
  const data = empty();
  data.moments = [{ description: 'Gürültülü durak', effect: 'Karışık veya değişken bir etkisi oldu', spoons: '' }];
  assert.match(core.reflection(data), /Gürültülü durak/);
  assert.doesNotMatch(core.reflection(data), /Kaşık sayısı veya enerji tarifi/);
});
