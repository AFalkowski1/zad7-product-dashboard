const { test } = require('node:test');
const assert = require('node:assert');

test('price must be a number', () => {
  const price = Number('4000');
  assert.strictEqual(typeof price, 'number');
  assert.strictEqual(price, 4000);
});

test('new item has correct structure', () => {
  const item = { id: 1, name: 'Laptop', price: 4000 };
  assert.ok(item.id);
  assert.ok(item.name);
  assert.ok(item.price >= 0);
});

test('items list starts empty', () => {
  const items = [];
  assert.strictEqual(items.length, 0);
});

test('adding item increases list length', () => {
  const items = [];
  items.push({ id: 1, name: 'Test', price: 9.99 });
  assert.strictEqual(items.length, 1);
});

test('subtract function returns correct result', () => {
  const subtract = (a, b) => a - b;
  assert.strictEqual(subtract(10, 3), 7);
  assert.strictEqual(subtract(0, 5), -5);
});
