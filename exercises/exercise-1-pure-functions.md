# Exercise 1 — Pure Functions

> **Goal:** Write your first Jest tests for functions that have no side effects and no external dependencies.

---

## What is a pure function?

A **pure function** always returns the same output for the same input and produces no side effects (no network calls, no database writes, no console output that matters to the test).

Pure functions are the easiest thing to test — no setup, no teardown, no mocking.

---

## Setup

```bash
npm install
npm test -- --testPathPattern=math
```

---

## Part A — Read the source

Open `src/math/sum.js` and read through `sum()`, `sumArray()`, and `average()`.

Questions to think about:
- What does each function return?
- What happens with bad input?
- Are there edge cases that aren't tested yet?

---

## Part B — Run existing tests

```bash
npm test -- --testPathPattern=sum.test
```

All tests should pass. Read through `src/math/sum.test.js` and notice:
- How `describe()` groups related tests
- How `it()` describes a single behaviour in plain English
- The pattern: **Arrange → Act → Assert**

---

## Part C — Write new tests

Add the following test cases to `sum.test.js`:

### 1. `sum()` with floating point numbers
```js
it('handles floating point numbers', () => {
  // Hint: use toBeCloseTo() instead of toBe() for floats
});
```

### 2. `sumArray()` with negative numbers
```js
it('correctly sums arrays containing negative numbers', () => {
  // Try: [-1, -2, 3] → should equal 0
});
```

### 3. `average()` with decimal result
```js
it('returns a decimal average', () => {
  // Try: [1, 2] → should equal 1.5
});
```

---

## Part D — Add a new function (TDD style)

1. Write a failing test first in `sum.test.js`:

```js
describe('clamp()', () => {
  it('returns the value when within range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });
  it('returns min when value is below range', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
  });
  it('returns max when value is above range', () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });
});
```

2. Run the tests — they should fail (RED).
3. Implement `clamp(value, min, max)` in `sum.js` and export it.
4. Run the tests again — they should pass (GREEN).

---

## Matchers cheatsheet

| Matcher | Use it when |
|---|---|
| `toBe(x)` | Primitive equality (`===`) |
| `toEqual(x)` | Deep object/array equality |
| `toBeCloseTo(x)` | Floating point comparisons |
| `toBeNull()` | Value is `null` |
| `toBeTruthy()` | Value is truthy |
| `toThrow()` | Function throws an error |

---

## Reflection

- Why is it easier to test pure functions?
- What would make these functions *harder* to test?
- How does the test description in `it()` act as living documentation?
