const { sum, sumArray, average } = require('./sum');

// ─────────────────────────────────────────────
// WORKSHOP BLOCK 1 — Pure Functions
// ─────────────────────────────────────────────
// Key concepts:
//   • describe() groups related tests
//   • it() / test() describes a single behaviour
//   • expect() + matchers assert outcomes
//   • Test happy path, edge cases, and error paths
//
// Reference: exercises/exercise-1-pure-functions.md
// ─────────────────────────────────────────────

describe('sum()', () => {
  it('returns the correct sum of two positive numbers', () => {
    // TODO
  });

  it('handles negative numbers', () => {
    // TODO
  });

  it('handles zero', () => {
    // TODO
  });

  it('throws TypeError when arguments are not numbers', () => {
    // TODO
  });
});

describe('sumArray()', () => {
  it('returns the sum of all numbers in an array', () => {
    // TODO
  });

  it('returns 0 for an empty array', () => {
    // TODO
  });

  it('throws TypeError when argument is not an array', () => {
    // TODO
  });
});

describe('average()', () => {
  it('returns the correct average', () => {
    // TODO
  });

  it('handles a single-element array', () => {
    // TODO
  });

  it('throws an error for an empty array', () => {
    // TODO
  });
});
