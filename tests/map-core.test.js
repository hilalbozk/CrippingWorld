const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../map-core.js');

const empty = () => ({ chosen:'', answers:Array(core.fieldLabels.length).fill(''), symbols:[{}], fileContext:'', files:[] });

test('A name without map content is not a contribution', () => {
  const data=empty();data.chosen='Katılımcı';
  assert.equal(core.reflection(data),'');
  assert.equal(core.hasContribution(data),false);
});

test('A map file can be contributed without written answers', () => {
  const data=empty();data.files=[{name:'harita.png',size:100}];
  assert.equal(core.hasContribution(data),true);
});

test('Multiple personal symbols remain between map questions and reflections', () => {
  const data=empty();
  data.answers[0]='Evden durağa yol';
  data.symbols=[{mark:'≈',meaning:'Duyusal yoğunluk'},{mark:'○',meaning:'Dinlenebildiğim yer'}];
  data.answers[6]='Başka bir gün daha kısa gelebilir';
  const value=core.reflection(data);
  assert.ok(value.indexOf('Evden durağa yol')<value.indexOf('Harita sembollerim'));
  assert.ok(value.indexOf('Sembol 1')<value.indexOf('Sembol 2'));
  assert.ok(value.indexOf('Sembol 2')<value.indexOf('Haritanız geleneksel bir haritanın göstermediği neleri gösteriyor'));
  assert.match(value,/≈[\s\S]*Duyusal yoğunluk/);
  assert.equal(core.hasContribution(data),true);
});
