const test=require('node:test');
const assert=require('node:assert/strict');
const core=require('../changing-core.js');
const empty=()=>({chosen:'',first:Array(4).fill(''),moments:[Array(5).fill(''),Array(5).fill('')],closing:Array(5).fill(''),fileContext:'',files:[]});
test('Name alone and empty moments are not a contribution',()=>{const data=empty();data.chosen='Takma ad';assert.equal(core.reflection(data),'');assert.equal(core.hasContribution(data),false);});
test('A file-only changing-space contribution is valid',()=>{const data=empty();data.files=[{name:'mekan.jpg',size:100}];assert.equal(core.hasContribution(data),true);});
test('Two moments retain order and separate experiences',()=>{const data=empty();data.first[0]='Kütüphane';data.moments[0][2]='Aydınlık';data.moments[1][2]='Işık çok yoğun';data.closing[0]='İhtiyaçlarım değişti';const value=core.reflection(data);assert.ok(value.indexOf('Kütüphane')<value.indexOf('Mekân kesiti 01'));assert.ok(value.indexOf('Mekân kesiti 01')<value.indexOf('Mekân kesiti 02'));assert.ok(value.indexOf('Mekân kesiti 02')<value.indexOf('İhtiyaçlarım değişti'));});
