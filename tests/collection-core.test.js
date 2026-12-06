const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const core = require('../collection-core.js');
const content = vm.runInNewContext(fs.readFileSync(require.resolve('../game-01-content.js'), 'utf8') + ';COLLECTION_CONTENT');
const empty = () => ({ chosen:'', pieces:[Array(content.questions.length).fill('')], fileContext:'', files:[] });
test('Empty prompts and a name alone do not become a contribution', () => {
 const data=empty();data.chosen='A participant';
 assert.equal(Boolean(core.hasContribution(data)),false);
 assert.equal(core.reflection(data,content.questions),'');
});
test('File-only contributions are valid and need no answers', () => {
 const data=empty();data.files=[{name:'drawing.png',size:10}];
 assert.equal(Boolean(core.hasContribution(data)),true);
 assert.equal(core.validateFiles(data.files),'');
 assert.equal(core.reflection(data,content.questions),'');
});
test('Multiple collection pieces retain their question labels and Unicode', () => {
 const data=empty();data.pieces[0][0]='Sessiz bir köşe';data.pieces.push(Array(content.questions.length).fill(''));data.pieces[1][content.questions.length-1]='İkinci anı';data.fileContext='Fotoğraf açıklaması';
 const text=core.reflection(data,content.questions);
 assert.match(text,/Koleksiyon parçası 01\n\nNeyi fark ettiniz\?\nSessiz bir köşe/);
 assert.match(text,/Koleksiyon parçası 02/);assert.match(text,/Eklemek istediğiniz başka bir şey var mı\?/);
 assert.match(text,/Fotoğraf açıklaması/);assert.doesNotMatch(text,/Neden dikkatinizi çekti/);
});
test('Attachment restrictions include videos and reject empty, oversized and excessive files', () => {
 assert.equal(core.validateFiles([{name:'video.MP4',size:100}]),'');
 assert.equal(core.validateFiles([{name:'video.mov',size:100}]),'');
 for(const files of [[{name:'bad.exe',size:1}],[{name:'empty.pdf',size:0}],[{name:'large.pdf',size:core.maxFileBytes+1}],Array(6).fill({name:'image.png',size:1}),Array(3).fill({name:'image.png',size:core.maxFileBytes})]) assert.notEqual(core.validateFiles(files),'');
});
