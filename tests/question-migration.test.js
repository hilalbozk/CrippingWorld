const test = require('node:test');
const assert = require('node:assert/strict');
const migration = require('../question-migration.js');

const plans = [
  ['01', 'pieces', [0,2,3,4,5,8], 9],
  ['02', 'answers', [0,2,3,4,7,8], 9],
  ['03', 'answers', [0,2,3,4,5,6,8,9], 10],
  ['04', 'answers', [0,2,4,5,6,7,8,9,10], 11],
  ['05', 'first', [0,2], 4],
  ['06', 'directives', [1,2,3], 4],
  ['07', 'transfers', [0,1,2,4,5], 6],
  ['08', 'closing', [0,1,3,4], 5]
];

for (const [id, field, kept, oldLength] of plans) {
  test(`Game ${id} moves saved answers into their new positions`, () => {
    const oldAnswers = Array.from({length: oldLength}, (_, i) => `answer ${i}`);
    const nested = ['pieces','directives','transfers'].includes(field);
    const data = {version: 1, [field]: nested ? [oldAnswers] : oldAnswers, fileContext: 'Existing note'};
    const result = migration.migrate(id, data);
    assert.equal(result.version, 2);
    assert.deepEqual(nested ? result[field][0] : result[field], kept.map(i => `answer ${i}`));
    assert.match(result.fileContext, /^Existing note/);
    for (let i=0; i<oldLength; i++) {
      if (!kept.includes(i)) assert.match(result.fileContext, new RegExp(`answer ${i}`));
    }
    assert.equal(migration.migrate(id, result), result);
  });
}

test('Multiple old cards retain removed answers with card context', () => {
  const data = {version:1, pieces:[Array(9).fill(''),Array(9).fill('')], fileContext:''};
  data.pieces[1][1] = 'Second piece name';
  const result = migration.migrate('01', data);
  assert.match(result.fileContext, /Koleksiyon parçası 2/);
  assert.match(result.fileContext, /Second piece name/);
});
