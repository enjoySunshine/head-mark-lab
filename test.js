const test = require('node:test');
const assert = require('node:assert');
const { rhumbBearing } = require('./');

test('a heading between two marks is finite', () => {
  const heading = rhumbBearing([0, 0], [1, 1]);
  assert.equal(typeof heading, 'number');
  assert.ok(Number.isFinite(heading));
  assert.ok(Number.isFinite(rhumbBearing([0, 0], [1, 1], { final: true })));
});
