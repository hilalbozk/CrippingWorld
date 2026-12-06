const test=require('node:test');
const assert=require('node:assert/strict');
const core=require('../transfer-core.js');
const empty=()=>({chosen:'',first:Array(4).fill(''),transfers:[Array(6).fill('')],closing:Array(5).fill(''),fileContext:'',files:[]});
test('Name and empty transfer do not count as a contribution',()=>{const data=empty();data.chosen='Takma ad';assert.equal(core.reflection(data),'');assert.equal(core.hasContribution(data),false);});
test('A file-only transfer contribution is valid',()=>{const data=empty();data.files=[{name:'kolaj.jpg',size:100}];assert.equal(core.hasContribution(data),true);});
test('Source, piece and destination stay ordered across repeatable cards',()=>{const data=empty();data.first[0]='Ev';data.transfers[0][0]='Ev';data.transfers[0][1]='Dinlenme özgürlüğü';data.transfers[0][2]='İstasyon';data.transfers.push(['Bahçe','Sessizlik','Okul','','','']);data.closing[0]='Rahatlarım';const value=core.reflection(data);assert.ok(value.indexOf('Mekânsal aktarım 01')<value.indexOf('Dinlenme özgürlüğü'));assert.ok(value.indexOf('Dinlenme özgürlüğü')<value.indexOf('İstasyon'));assert.ok(value.indexOf('Mekânsal aktarım 02')<value.indexOf('Rahatlarım'));});
