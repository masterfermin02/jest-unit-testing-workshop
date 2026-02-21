# Exercise 2 — Async Testing

> **Goal:** Test asynchronous code using `async/await`, and understand how Jest handles Promises.

---

## Why async tests are different

When the code under test returns a Promise, your test must `await` it — or Jest will not wait for the assertion and may report a false positive (test passes even though it would have failed).

```js
// ❌ Wrong — Jest doesn't wait, test always passes
it('bad async test', () => {
  expect(fetchUser(1)).resolves.toEqual({ id: 1 }); // never awaited!
});

// ✅ Correct — always await or return the promise
it('good async test', async () => {
  await expect(fetchUser(1)).resolves.toEqual({ id: 1 });
});
```

---

## Setup

```bash
npm test -- --testPathPattern=paymentService.test
```

---

## Part A — Read the service

Open `src/services/paymentService.js` and understand:
- How `processPayment()` depends on `gateway` (injected)
- What it returns on success
- What it throws on validation failure

---

## Part B — Study the existing tests

Open `src/services/paymentService.test.js` and find examples of:
- `async/await` inside `it()` blocks
- `rejects.toThrow()` for asserting thrown async errors
- A **manual mock** object (`makeGateway()`) using `jest.fn()`

---

## Part C — Write new async tests

Add the following to `paymentService.test.js`:

### 1. Gateway is called exactly once per payment
```js
it('calls gateway.charge exactly once', async () => {
  const gateway = makeGateway();
  await processPayment({ amount: 75, token: 'tok_test' }, gateway);
  // assert call count
});
```

### 2. Gateway failure propagates
```js
it('throws a gateway timeout error', async () => {
  const gateway = makeGateway({
    charge: jest.fn().mockRejectedValue(new Error('Gateway timeout')),
  });
  // assert the error message
});
```

### 3. Test applyDiscount with floating point
```js
it('handles non-round discount amounts correctly', () => {
  expect(applyDiscount(10, 'SAVE10')).toBe(9);
  expect(applyDiscount(19.99, 'SAVE10')).toBe(17.99);
});
```

---

## Part D — mockResolvedValue vs mockReturnValue

| Method | Use it for |
|---|---|
| `mockReturnValue(x)` | Synchronous functions |
| `mockResolvedValue(x)` | Async functions (returns `Promise.resolve(x)`) |
| `mockRejectedValue(e)` | Async functions that should reject |

Experiment: change `mockResolvedValue` to `mockReturnValue` in one test. What happens?

---

## Part E — Dependency injection vs jest.mock()

This exercise used **manual dependency injection** (gateway passed as argument).

In the next exercise you will use `jest.mock()` to replace a whole module.

Discuss: when would you prefer each approach?

---

## Async matchers cheatsheet

```js
// Assert resolved value
await expect(promise).resolves.toEqual(expectedValue);

// Assert rejection
await expect(promise).rejects.toThrow('error message');
await expect(promise).rejects.toBeInstanceOf(TypeError);

// Same with async/await syntax
const result = await someAsyncFn();
expect(result).toEqual(expectedValue);
```

---

## Reflection

- What happens if you forget `await` before `expect(...).rejects.toThrow()`?
- Why is it safer to inject dependencies rather than import them directly?
- What advantage does `makeGateway()` have over a hardcoded mock object?
