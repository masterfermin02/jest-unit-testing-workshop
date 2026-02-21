/**
 * Pure math utility functions.
 * These are ideal for learning unit testing fundamentals
 * because they have no side effects and no dependencies.
 */

/**
 * Returns the sum of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function sum(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both arguments must be numbers');
  }
  return a + b;
}

/**
 * Returns the sum of all numbers in an array.
 * @param {number[]} numbers
 * @returns {number}
 */
function sumArray(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError('Argument must be an array');
  }
  return numbers.reduce((acc, n) => acc + n, 0);
}

/**
 * Returns the average of all numbers in an array.
 * @param {number[]} numbers
 * @returns {number}
 */
function average(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('Argument must be a non-empty array');
  }
  return sumArray(numbers) / numbers.length;
}

module.exports = { sum, sumArray, average };
