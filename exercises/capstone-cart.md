# Capstone — Shopping Cart Domain Tests

> **Goal:** Apply everything learned — pure logic, edge cases, state management, and readable test design — to a real-world domain model.

---

## Overview

The `Cart` class in `src/domain/cart.js` models a shopping cart with:
- Adding / removing / updating items
- Subtotal calculation
- Discount code application
- A derived `total` that reflects any active discount

You will complete the existing test suite and extend it with new scenarios.

---

## Setup

```bash
npm test -- --testPathPattern=cart.test
```

All existing tests should pass before you start adding new ones.

---

## Part A — Study the domain model

Read `src/domain/cart.js` carefully. Answer these before writing tests:

1. What is the difference between `subtotal` and `total`?
2. What happens when you call `addItem()` with an item already in the cart?
3. What does `updateQuantity('id', 0)` do?
4. Can you apply multiple discount codes? What happens?

---

## Part B — Fill in the missing tests

The stubs below use `// TODO` markers. Replace each with a real assertion.

### B1 — Multiple products, correct subtotal
```js
it('calculates subtotal for multiple different products', () => {
  // apple: $1.50 x 3 = $4.50
  // banana: $0.75 x 4 = $3.00
  // expected subtotal: $7.50
  // TODO
});
```

### B2 — Discount only affects total, not subtotal
```js
it('does not change the subtotal after a discount is applied', () => {
  // TODO: add an item, apply SAVE20, assert subtotal is unchanged
});
```

### B3 — itemCount reflects all quantities
```js
it('tracks the total item count across all products', () => {
  // apple x2, banana x3 → itemCount should be 5
  // TODO
});
```

### B4 — isEmpty transitions
```js
it('becomes non-empty after adding an item and empty again after removing it', () => {
  // TODO: start empty, add, check, remove, check
});
```

---

## Part C — Edge cases to cover

Write a test for each of the following scenarios. There are no stubs — write them from scratch.

| # | Scenario |
|---|---|
| 1 | Adding a product with a price of `0` (free item) should work |
| 2 | Applying a discount to an empty cart should not throw |
| 3 | Removing an item that was added multiple times removes it entirely |
| 4 | Updating qty to `0` removes the item, not `updateQuantity` with qty `-1` (which should throw) |
| 5 | Total is calculated correctly after adding, then removing, then adding again |

---

## Part D — Refactor the tests

Look at the current test file. Can you:
1. Extract common setup into a helper function `addTwoItems()` to reduce repetition?
2. Group tests by behaviour rather than by method name?
3. Write test descriptions that would make sense to a non-developer stakeholder?

---

## Part E — Coverage check

Run:

```bash
npm run test:coverage
```

Open `coverage/lcov-report/index.html` in a browser.

- Which lines of `cart.js` are **not** covered?
- Write tests to bring coverage to 100%.

---

## Grading checklist

- [ ] All existing tests still pass
- [ ] Part B stubs are replaced with working assertions
- [ ] At least 4 of the 5 Part C edge cases are covered
- [ ] Coverage for `src/domain/cart.js` is ≥ 90%
- [ ] Test descriptions read as clear English sentences

---

## Bonus challenges

- **Boundary testing:** What happens with `Number.MAX_SAFE_INTEGER` as a price?
- **Property-based thinking:** Can you identify any invariants that must always hold? (e.g., `total` is always ≤ `subtotal`)
- **Snapshot testing:** Use `toMatchSnapshot()` to capture the cart's item list after a sequence of operations.
