const { sum, sumArray, average } = require('./sum');

// ─────────────────────────────────────────────
// WORKSHOP BLOCK 1 — Pure Functions
// ─────────────────────────────────────────────
// Key concepts:
//   • describe() groups related tests
//   • it() / test() describes a single behaviour
//   • expect() + matchers assert outcomes
//   • Test happy path, edge cases, and error paths
// ─────────────────────────────────────────────

describe('sum()', () => {
  it('returns the correct sum of two positive numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('handles negative numbers', () => {
    expect(sum(-1, -4)).toBe(-5);
  });

  it('handles zero', () => {
    expect(sum(0, 7)).toBe(7);
  });

  it('throws TypeError when arguments are not numbers', () => {
    expect(() => sum('a', 1)).toThrow(TypeError);
    expect(() => sum(1, null)).toThrow(TypeError);
  });
});

describe('sumArray()', () => {
  it('returns the sum of all numbers in an array', () => {
    expect(sumArray([1, 2, 3, 4])).toBe(10);
  });

  it('returns 0 for an empty array', () => {
    expect(sumArray([])).toBe(0);
  });

  it('throws TypeError when argument is not an array', () => {
    expect(() => sumArray('not an array')).toThrow(TypeError);
  });
});

describe('average()', () => {
  it('returns the correct average', () => {
    expect(average([2, 4, 6])).toBe(4);
  });

  it('handles a single-element array', () => {
    expect(average([42])).toBe(42);
  });

  it('throws an error for an empty array', () => {
    expect(() => average([])).toThrow('non-empty array');
  });
});
