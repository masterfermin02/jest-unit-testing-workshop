# Jest Unit Testing Workshop

A hands-on workshop for learning unit testing with [Jest](https://jestjs.io/). Covers pure functions, async code, mocking, and domain-level testing through progressive exercises and a capstone project.

---

## Prerequisites

- Node.js ≥ 18
- npm ≥ 9
- Basic JavaScript (functions, classes, Promises)

---

## Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/your-org/jest-unit-testing-workshop.git
cd jest-unit-testing-workshop

# 2. Install dependencies
npm install

# 3. Run all tests
npm test

# 4. Watch mode (re-runs on file save)
npm run test:watch

# 5. Coverage report
npm run test:coverage
```

---

## Repository Structure

```
jest-unit-testing-workshop/
│
├── README.md               ← You are here
├── package.json
├── jest.config.js
│
├── src/
│   ├── math/               ← Block 1: Pure functions
│   │   ├── sum.js
│   │   └── sum.test.js
│   │
│   ├── validation/         ← Block 1 (continued): Validation logic
│   │   ├── userValidator.js
│   │   └── userValidator.test.js
│   │
│   ├── services/           ← Block 2 & 3: Async + Mocking
│   │   ├── paymentService.js
│   │   ├── paymentService.test.js
│   │   ├── userService.js
│   │   └── userService.test.js
│   │
│   ├── domain/             ← Capstone: Domain model
│   │   ├── cart.js
│   │   └── cart.test.js
│   │
│   └── infra/
│       └── emailClient.js  ← Dependency to be mocked
│
├── exercises/
│   ├── exercise-1-pure-functions.md
│   ├── exercise-2-async.md
│   ├── exercise-3-mocking.md
│   └── capstone-cart.md
│
└── slides/
    └── workshop-outline.md
```

---

## Workshop Blocks

| Block | Topic | Files | Exercise |
|---|---|---|---|
| **1** | Pure functions & Jest basics | `src/math/`, `src/validation/` | `exercise-1-pure-functions.md` |
| **2** | Async testing | `src/services/paymentService.*` | `exercise-2-async.md` |
| **3** | Mocking with `jest.mock()` | `src/services/userService.*` | `exercise-3-mocking.md` |
| **Capstone** | Domain model testing | `src/domain/cart.*` | `capstone-cart.md` |

---

## npm Scripts

| Command | Description |
|---|---|
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests and generate coverage report |
| `npm run test:verbose` | Run tests with detailed output |

Run a single file:
```bash
npm test -- --testPathPattern=sum.test
npm test -- --testPathPattern=cart.test
```

---

## Key Concepts Covered

- **AAA pattern** — Arrange, Act, Assert
- **describe / it / expect** — structuring and writing tests
- **Matchers** — `toBe`, `toEqual`, `toThrow`, `toContain`, and more
- **Async tests** — `async/await`, `.resolves`, `.rejects`
- **Mocking** — `jest.mock()`, `jest.fn()`, `jest.spyOn()`
- **Test isolation** — `beforeEach`, `afterEach`, `clearAllMocks`
- **Code coverage** — statements, branches, functions, lines
- **TDD cycle** — Red → Green → Refactor

---

## Running Exercises

Each exercise file in `exercises/` is a guided markdown document. Open it alongside the corresponding source and test files:

```
exercises/exercise-1-pure-functions.md  →  src/math/sum.*
exercises/exercise-2-async.md           →  src/services/paymentService.*
exercises/exercise-3-mocking.md         →  src/services/userService.*
exercises/capstone-cart.md              →  src/domain/cart.*
```

---

## License

MIT
