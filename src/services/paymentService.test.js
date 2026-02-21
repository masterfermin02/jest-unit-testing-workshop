// ─────────────────────────────────────────────
// WORKSHOP BLOCK 2 & 3 — Async + Manual Mocks
// ─────────────────────────────────────────────
// Key concepts:
//   • async/await in tests
//   • Manual mock objects (no jest.mock() needed)
//   • jest.fn() to spy on calls
//   • mockResolvedValue / mockRejectedValue
//   • rejects.toThrow() for async errors
//
// Reference: exercises/exercise-2-async.md
// ─────────────────────────────────────────────

const { processPayment, applyDiscount } = require('./paymentService');

// ── Manual gateway mock ───────────────────────
// Tip: use jest.fn() to create a fake function you can control
function makeGateway(overrides = {}) {
  return {
    charge: jest.fn().mockResolvedValue({ transactionId: 'txn_abc123' }),
    ...overrides,
  };
}

describe('processPayment()', () => {
  it('returns success with a transactionId on a valid payment', async () => {
    // TODO
  });

  it('calls gateway.charge with the correct arguments', async () => {
    // TODO
  });

  it('defaults currency to USD', async () => {
    // TODO
  });

  it('throws when amount is zero or negative', async () => {
    // TODO
  });

  it('throws when token is missing', async () => {
    // TODO
  });

  it('propagates gateway errors', async () => {
    // TODO
  });
});

describe('applyDiscount()', () => {
  it('applies 10% discount for SAVE10', () => {
    // TODO
  });

  it('applies 20% discount for SAVE20', () => {
    // TODO
  });

  it('applies 50% discount for HALFOFF', () => {
    // TODO
  });

  it('is case-insensitive', () => {
    // TODO
  });

  it('returns the original amount for an unknown code', () => {
    // TODO
  });

  it('returns the original amount when no code is provided', () => {
    // TODO
  });
});
