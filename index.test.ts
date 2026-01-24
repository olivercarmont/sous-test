import { test, describe } from 'node:test';
import assert from 'node:assert';
import { scale, clampScale } from './index.js';

describe('scale function', () => {
  test('should map number from input range to output range', () => {
    assert.strictEqual(scale(5, 0, 10, 0, 100), 50);
    assert.strictEqual(scale(0, 0, 10, 0, 100), 0);
    assert.strictEqual(scale(10, 0, 10, 0, 100), 100);
  });

  test('should handle negative ranges', () => {
    assert.strictEqual(scale(-5, -10, 10, -100, 100), -50);
    assert.strictEqual(scale(5, -10, 10, -100, 100), 50);
  });

  test('should handle reversed output ranges', () => {
    assert.strictEqual(scale(0, 0, 10, 100, 0), 100);
    assert.strictEqual(scale(10, 0, 10, 100, 0), 0);
    assert.strictEqual(scale(5, 0, 10, 100, 0), 50);
  });

  test('should throw error when inMin equals inMax', () => {
    assert.throws(() => scale(5, 10, 10, 0, 100), /inMin cannot equal inMax/);
    assert.throws(() => scale(5, 0, 0, 0, 100), /inMin cannot equal inMax/);
  });

  test('should handle decimal values', () => {
    assert.strictEqual(scale(2.5, 0, 5, 0, 10), 5);
    assert.strictEqual(scale(1.5, 0, 3, 0, 6), 3);
  });
});

describe('clampScale function', () => {
  test('should scale and clamp within output range', () => {
    assert.strictEqual(clampScale(5, 0, 10, 0, 100), 50);
    assert.strictEqual(clampScale(15, 0, 10, 0, 100), 100);
    assert.strictEqual(clampScale(-5, 0, 10, 0, 100), 0);
  });

  test('should handle negative ranges with clamping', () => {
    assert.strictEqual(clampScale(-15, -10, 10, -100, 100), -100);
    assert.strictEqual(clampScale(15, -10, 10, -100, 100), 100);
    assert.strictEqual(clampScale(0, -10, 10, -100, 100), 0);
  });

  test('should handle reversed output ranges with clamping', () => {
    assert.strictEqual(clampScale(-5, 0, 10, 100, 0), 100);
    assert.strictEqual(clampScale(15, 0, 10, 100, 0), 0);
    assert.strictEqual(clampScale(5, 0, 10, 100, 0), 50);
  });

  test('should throw error when inMin equals inMax', () => {
    assert.throws(() => clampScale(5, 10, 10, 0, 100), /inMin cannot equal inMax/);
    assert.throws(() => clampScale(5, 0, 0, 0, 100), /inMin cannot equal inMax/);
  });

  test('should handle decimal values with clamping', () => {
    assert.strictEqual(clampScale(2.5, 0, 5, 0, 10), 5);
    assert.strictEqual(clampScale(6, 0, 5, 0, 10), 10);
    assert.strictEqual(clampScale(-1, 0, 5, 0, 10), 0);
  });
});