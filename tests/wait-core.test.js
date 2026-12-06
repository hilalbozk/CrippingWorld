const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../wait-core.js');

const empty=()=>({chosen:'',answers:Array(core.fieldLabels.length).fill(''),traces:[{}],fileContext:'',files:[]});

test('An optional name alone is not a waiting contribution',()=>{
  const data=empty();data.chosen='Katılımcı';
  assert.equal(core.reflection(data),'');
  assert.equal(core.hasContribution(data),false);
});

test('A file alone can be contributed',()=>{
  const data=empty();data.files=[{name:'bekleyis.jpg',size:100}];
  assert.equal(core.hasContribution(data),true);
});

test('Multiple traces include optional category only when selected',()=>{
  const data=empty();data.answers[0]='Otobüs beklemek';
  data.traces=[{name:'Anons',category:'Duyusal izler',meaning:'Zaman uzadı'},{name:'Pencereye düşen ışık',category:'',meaning:''}];
  data.answers[6]='Yorgunluk';
  const value=core.reflection(data);
  assert.ok(value.indexOf('Otobüs beklemek')<value.indexOf('Bekleyişin izleri'));
  assert.ok(value.indexOf('Keşfedilen iz 1')<value.indexOf('Keşfedilen iz 2'));
  assert.ok(value.indexOf('Keşfedilen iz 2')<value.indexOf('Bu bekleyiş sona erdiğinde'));
  assert.match(value,/İz türü: Duyusal izler/);
  assert.equal((value.match(/İz türü:/g)||[]).length,1);
  assert.equal(core.hasContribution(data),true);
});
