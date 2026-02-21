# Jest Unit Testing Workshop — Outline & Slides

**Duration:** ~3 hours (including exercises)
**Level:** Beginner to Intermediate
**Prerequisites:** JavaScript fundamentals, Node.js installed

---

## Agenda

| Time | Block | Topic |
|---|---|---|
| 0:00 | Intro | Why test? The testing pyramid |
| 0:20 | Block 1 | Pure functions & Jest basics |
| 0:55 | Break | — |
| 1:05 | Block 2 | Async testing |
| 1:35 | Block 3 | Mocking & dependency isolation |
| 2:10 | Break | — |
| 2:20 | Capstone | Shopping cart domain tests |
| 2:50 | Wrap-up | Coverage, CI, and next steps |

---

## Slide 1 — Why Test?

> "A test is a machine that proves your assumptions."

**Without tests:**
- Fear of refactoring
- Bugs discovered in production
- No living documentation of intent

**With tests:**
- Confidence to change code
- Fast feedback loop
- Bugs caught before users see them

---

## Slide 2 — The Testing Pyramid

```
        /‾‾‾‾‾‾‾‾‾\
       /   E2E (few) \        ← Slow, brittle, expensive
      /‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\
     / Integration (some) \   ← Medium speed & cost
    /‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\
   /   Unit Tests (many)   \  ← Fast, cheap, precise
  /‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\
```

**Unit tests** are the foundation. They test a single function or class in isolation — no database, no network, no filesystem.

---

## Slide 3 — Anatomy of a Jest Test

```js
describe('sum()', () => {         // 1. Group related tests
  it('adds two numbers', () => {  // 2. One behaviour per test
    // Arrange
    const a = 2, b = 3;

    // Act
    const result = sum(a, b);

    // Assert
    expect(result).toBe(5);       // 3. One assertion focus
  });
});
```

**AAA Pattern:** Arrange → Act → Assert

---

## Slide 4 — Writing Good Test Names

| Bad | Good |
|---|---|
| `test('sum works')` | `it('returns the sum of two positive numbers')` |
| `test('error')` | `it('throws TypeError when arguments are not numbers')` |
| `test('async')` | `it('resolves with a transactionId on success')` |

Your test name should complete the sentence:
> "It **\_\_\_**."

---

## Slide 5 — Essential Matchers

```js
// Equality
expect(x).toBe(5)                    // strict ===
expect(obj).toEqual({ a: 1 })        // deep equality
expect(n).toBeCloseTo(3.14, 2)       // float precision

// Truthiness
expect(x).toBeTruthy()
expect(x).toBeFalsy()
expect(x).toBeNull()
expect(x).toBeUndefined()

// Errors
expect(() => fn()).toThrow()
expect(() => fn()).toThrow('message')
expect(() => fn()).toThrow(TypeError)

// Arrays & strings
expect(arr).toContain(item)
expect(str).toMatch(/regex/)
expect(arr).toHaveLength(3)

// Objects
expect(obj).toMatchObject({ key: 'value' })  // partial match
```

---

## Slide 6 — Async Testing

```js
// ✅ Always await async assertions
it('fetches user data', async () => {
  const user = await fetchUser(1);
  expect(user.name).toBe('Alice');
});

// ✅ Testing rejections
it('throws on not found', async () => {
  await expect(fetchUser(999)).rejects.toThrow('Not found');
});

// ✅ Shorthand with .resolves / .rejects
it('resolves with user', async () => {
  await expect(fetchUser(1)).resolves.toMatchObject({ id: 1 });
});
```

---

## Slide 7 — What is Mocking?

**Real dependency:**
- Sends actual email
- Hits real database
- Makes real HTTP request

**Mock dependency:**
- Returns controlled fake data instantly
- Never fails unexpectedly (unless you tell it to)
- Records all calls for assertions

> Mocking isolates the unit under test from the world.

---

## Slide 8 — jest.mock() in 3 Steps

```js
// Step 1: Tell Jest to mock the module (hoisted automatically)
jest.mock('../infra/emailClient');

// Step 2: Import the mock (Jest replaces it with jest.fn() stubs)
const { sendEmail } = require('../infra/emailClient');

// Step 3: Configure behaviour per test
sendEmail.mockResolvedValue({ messageId: 'mock-123' });

// Step 4: Assert it was called correctly
expect(sendEmail).toHaveBeenCalledWith(
  expect.objectContaining({ to: 'user@example.com' })
);
```

---

## Slide 9 — Mock Strategies Compared

| Strategy | How | When |
|---|---|---|
| **jest.mock()** | Replace entire module | Module with side effects |
| **Manual mock** | Pass fake as argument | Dependency injection |
| **jest.spyOn()** | Wrap real function | Need real + observation |
| **jest.fn()** | Standalone stub | Callbacks, handlers |

---

## Slide 10 — Test Isolation: beforeEach

```js
let cart;

beforeEach(() => {
  // Fresh state for every test — no pollution between tests
  cart = new Cart();
});

// Each test starts with an empty cart
it('is empty on creation', () => {
  expect(cart.isEmpty).toBe(true);
});
```

**Lifecycle hooks:**
- `beforeAll` / `afterAll` — run once per `describe` block
- `beforeEach` / `afterEach` — run before/after every test

---

## Slide 11 — Code Coverage

```bash
npm run test:coverage
```

Coverage reports show **which lines** were exercised by tests.

| Metric | Meaning |
|---|---|
| **Statements** | Lines executed |
| **Branches** | if/else paths taken |
| **Functions** | Functions called |
| **Lines** | Physical lines hit |

> 100% coverage ≠ bug-free. But < 80% coverage usually means untested behaviour.

---

## Slide 12 — TDD: Red → Green → Refactor

```
    ┌──────────────────────────────────────┐
    │  1. RED    Write a failing test      │
    │  2. GREEN  Write minimum code to pass│
    │  3. REFACTOR Clean up — tests pass   │
    └──────────────────────────────────────┘
            ↑______________________________↓
                    repeat
```

TDD forces you to think about the API **before** the implementation.

---

## Slide 13 — Next Steps

### To go deeper:
- **Integration tests** with real databases (e.g., `jest-mongodb`, `testcontainers`)
- **Snapshot testing** for UI components (`@testing-library/react`)
- **Property-based testing** with `fast-check`
- **Contract testing** with Pact

### CI/CD:
- Run `npm test` in GitHub Actions on every push
- Enforce coverage thresholds in `jest.config.js`
- Fail the build on regressions

---

## Resources

- [Jest Official Docs](https://jestjs.io/docs/getting-started)
- [Testing JavaScript — Kent C. Dodds](https://testingjavascript.com/)
- [JavaScript Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)
- [The Practical Test Pyramid — Martin Fowler](https://martinfowler.com/articles/practical-test-pyramid.html)
