const { test } = require('node:test');
const assert = require('node:assert');

const { calculateTotal } = require('./app');

test('Calculate product total correctly', () => {
    assert.strictEqual(calculateTotal(100, 3), 300);
});

test('Calculate zero quantity correctly', () => {
    assert.strictEqual(calculateTotal(100, 0), 0);
});

test('Calculate decimal prices correctly', () => {
    assert.strictEqual(calculateTotal(2.5, 4), 10);
});
