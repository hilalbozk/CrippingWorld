const test=require('node:test');
const assert=require('node:assert/strict');
const core=require('../companion-core.js');

const empty=()=>({chosen:'',first:Array(4).fill(''),moments:[Array(5).fill(''),Array(5).fill('')],closing:Array(5).fill(''),fileContext:'',files:[]});

test('A name and empty spatial moments are not a contribution',()=>{
  const data=empty();data.chosen='Katılımcı';
  assert.equal(core.reflection(data),'');
  assert.equal(core.hasContribution(data),false);
});

test('A file-only companion contribution is valid',()=>{
  const data=empty();data.files=[{name:'yoldas.jpg',size:100}];
  assert.equal(core.hasContribution(data),true);
});

test('Multiple spatial moments remain ordered between introduction and reflection',()=>{
  const data=empty();data.first[0]='Baston';
  data.moments[0][0]='Ev';data.moments[1][0]='Otobüs';
  data.closing[0]='Kalabalıkta ilişki değişti';
  const value=core.reflection(data);
  assert.ok(value.indexOf('Baston')<value.indexOf('Mekânsal an 01'));
  assert.ok(value.indexOf('Mekânsal an 01')<value.indexOf('Mekânsal an 02'));
  assert.ok(value.indexOf('Mekânsal an 02')<value.indexOf('Farklı mekânlarda neler değişti'));
  assert.match(value,/Ev[\s\S]*Otobüs/);
});
