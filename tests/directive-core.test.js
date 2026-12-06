const test=require('node:test');
const assert=require('node:assert/strict');
const core=require('../directive-core.js');
const empty=()=>({chosen:'',first:Array(4).fill(''),directives:[Array(4).fill('')],closing:Array(5).fill(''),fileContext:'',files:[]});
test('Name and empty rule are not a contribution',()=>{const data=empty();data.chosen='Takma ad';assert.equal(core.reflection(data),'');assert.equal(core.hasContribution(data),false);});
test('A file-only directive contribution is valid',()=>{const data=empty();data.files=[{name:'yonerge.pdf',size:100}];assert.equal(core.hasContribution(data),true);});
test('Multiple directives retain order between initial and closing answers',()=>{const data=empty();data.first[0]='Park';data.directives[0][1]='Bank bana gelsin';data.directives.push(['','Meydan dinlenmeye izin versin','','']);data.closing[0]='Dinlenmek';const value=core.reflection(data);assert.ok(value.indexOf('Park')<value.indexOf('Yönerge 01'));assert.ok(value.indexOf('Yönerge 01')<value.indexOf('Yönerge 02'));assert.ok(value.indexOf('Yönerge 02')<value.indexOf('Dinlenmek'));});
