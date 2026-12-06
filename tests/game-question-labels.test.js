const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const games=[
  ['02','SPOON_CONTENT','spoon-core.js',[['introQuestions','fieldLabels',0],['closingQuestions','fieldLabels',2]]],
  ['03','MAP_CONTENT','map-core.js',[['firstQuestions','fieldLabels',0],['closingQuestions','fieldLabels',6]]],
  ['04','WAIT_CONTENT','wait-core.js',[['firstQuestions','fieldLabels',0],['closingQuestions','fieldLabels',6]]],
  ['05','COMPANION_CONTENT','companion-core.js',[['firstQuestions','firstLabels',0],['momentQuestions','momentLabels',0],['closingQuestions','closingLabels',0]]],
  ['06','DIRECTIVE_CONTENT','directive-core.js',[['firstQuestions','firstLabels',0],['directiveQuestions','directiveLabels',0],['closingQuestions','closingLabels',0]]],
  ['07','TRANSFER_CONTENT','transfer-core.js',[['firstQuestions','firstLabels',0],['transferQuestions','transferLabels',0],['closingQuestions','closingLabels',0]]],
  ['08','CHANGING_CONTENT','changing-core.js',[['firstQuestions','firstLabels',0],['momentQuestions','momentLabels',0],['closingQuestions','closingLabels',0]]]
];

for(const [id,variable,coreFile,sections] of games){
  test(`Game ${id} questions match their copied answer labels`,()=>{
    const source=fs.readFileSync(require.resolve(`../game-${id}-content.js`),'utf8');
    const content=vm.runInNewContext(`${source};${variable}`);
    const core=require(`../${coreFile}`);
    for(const [section,labels,offset] of sections){
      assert.deepEqual(Array.from(content[section],row=>row[0]),Array.from(core[labels].slice(offset,offset+content[section].length)));
    }
  });
}
