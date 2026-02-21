# Exercise 3 — Mocking with jest.mock()

> **Goal:** Use Jest's module mocking system to isolate a service from its real dependencies.

---

## Why mock?

Unit tests must be **fast**, **deterministic**, and **isolated**.

Real email clients, payment gateways, and databases are none of those things in a test environment. Mocking lets you:

- Replace slow/unreliable I/O with instant, predictable fakes
- Control what the dependency returns (success, failure, edge case)
- Assert that your code calls its dependencies correctly

---

## Setup

```bash
npm test -- --testPathPattern=userService.test
```

---

## Part A — How jest.mock() works

Look at the top of `src/services/userService.test.js`:

```js
jest.mock('../infra/emailClient');
const { sendEmail } = require('../infra/emailClient');
```

Calling `jest.mock(path)` before any `require()` tells Jest to:
1. **Intercept** the module at that path
2. **Auto-mock** every exported function as a `jest.fn()`
3. Ensure all imports of that module receive the mock version

The mock is hoisted to the top of the file automatically, so the order in source doesn't matter.

---

## Part B — Controlling mock behaviour

In `beforeEach` the test restores a default resolved value:

```js
sendEmail.mockResolvedValue({ messageId: 'mock-msg-001' });
```

This means every test starts with `sendEmail` pretending to succeed.

Individual tests can override this:

```js
sendEmail.mockRejectedValue(new Error('SMTP server unreachable'));
```

---

## Part C — Write new tests

Add these tests to `userService.test.js`:

### 1. Email content verification
```js
it('includes the user name in the welcome email body', async () => {
  await createUser({ name: 'Dana', email: 'dana@example.com' });
  const callArgs = sendEmail.mock.calls[0][0];
  expect(callArgs.body).toContain('Dana');
});
```

### 2. Simulate email provider failure
```js
it('propagates email errors back to the caller', async () => {
  sendEmail.mockRejectedValue(new Error('SMTP unavailable'));
  await expect(
    createUser({ name: 'Eve', email: 'eve@example.com' })
  ).rejects.toThrow('SMTP unavailable');
});
```

### 3. Auto-incrementing IDs
```js
it('assigns unique, auto-incrementing IDs to each user', async () => {
  const u1 = await createUser({ name: 'A', email: 'a@test.com' });
  const u2 = await createUser({ name: 'B', email: 'b@test.com' });
  expect(u2.id).toBe(u1.id + 1);
});
```

---

## Part D — Spy on a real implementation

Sometimes you want the real implementation to run *and* track calls.

```js
const emailClient = require('../infra/emailClient');
const spy = jest.spyOn(emailClient, 'sendEmail');

// Real sendEmail runs, but you can assert calls:
expect(spy).toHaveBeenCalled();

// Restore after test:
spy.mockRestore();
```

Experiment: replace `jest.mock()` with a `jest.spyOn()` approach. What changes?

---

## Part E — clearAllMocks vs resetAllMocks vs restoreAllMocks

| Method | What it does |
|---|---|
| `jest.clearAllMocks()` | Clears call history, instances, results |
| `jest.resetAllMocks()` | Also removes any mock implementation |
| `jest.restoreAllMocks()` | Restores original implementation (for spies) |

The test file uses `clearAllMocks()` in `beforeEach`. Why not `resetAllMocks()`?

---

## Mock assertion cheatsheet

```js
// Was it called at all?
expect(mock).toHaveBeenCalled();
expect(mock).not.toHaveBeenCalled();

// How many times?
expect(mock).toHaveBeenCalledTimes(2);

// With specific arguments?
expect(mock).toHaveBeenCalledWith({ to: 'user@example.com' });

// Partial argument matching
expect(mock).toHaveBeenCalledWith(expect.objectContaining({ subject: 'Welcome!' }));

// Inspect raw call data
const firstCallArgs = mock.mock.calls[0];
```

---

## Reflection

- What would happen if you removed `jest.clearAllMocks()` from `beforeEach`?
- Why is `_reset()` needed in this test file but not in `sum.test.js`?
- What is the difference between a **stub** (fixed return) and a **spy** (real implementation + observation)?
