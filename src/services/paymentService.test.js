// ─────────────────────────────────────────────
// WORKSHOP BLOCK 2 & 3 — Async + Manual Mocks
// ─────────────────────────────────────────────
// Key concepts:
//   • async/await in tests
//   • Manual mock objects (no jest.mock() needed)
//   • jest.fn() to spy on calls
//   • mockResolvedValue / mockRejectedValue
//   • rejects.toThrow() for async errors
// ─────────────────────────────────────────────

const { processPayment, applyDiscount } = require('./paymentService');

// ── Manual gateway mock ───────────────────────
function makeGateway(overrides = {}) {
  return {
    charge: jest.fn().mockResolvedValue({ transactionId: 'txn_abc123' }),
    ...overrides,
  };
}

describe('processPayment()', () => {
  it('returns success with a transactionId on a valid payment', async () => {
    const gateway = makeGateway();
    const result = await processPayment({ amount: 100, token: 'tok_123' }, gateway);

    expect(result).toEqual({ success: true, transactionId: 'txn_abc123' });
  });

  it('calls gateway.charge with the correct arguments', async () => {
    const gateway = makeGateway();
    await processPayment({ amount: 50, token: 'tok_xyz', currency: 'EUR' }, gateway);

    expect(gateway.charge).toHaveBeenCalledWith(50, 'tok_xyz', 'EUR');
  });

  it('defaults currency to USD', async () => {
    const gateway = makeGateway();
    await processPayment({ amount: 25, token: 'tok_abc' }, gateway);

    expect(gateway.charge).toHaveBeenCalledWith(25, 'tok_abc', 'USD');
  });

  it('throws when amount is zero or negative', async () => {
    const gateway = makeGateway();
    await expect(processPayment({ amount: 0, token: 'tok' }, gateway)).rejects.toThrow(
      'positive number'
    );
    await expect(processPayment({ amount: -10, token: 'tok' }, gateway)).rejects.toThrow(
      'positive number'
    );
  });

  it('throws when token is missing', async () => {
    const gateway = makeGateway();
    await expect(processPayment({ amount: 50 }, gateway)).rejects.toThrow('token');
  });

  it('propagates gateway errors', async () => {
    const gateway = makeGateway({
      charge: jest.fn().mockRejectedValue(new Error('Card declined')),
    });
    await expect(processPayment({ amount: 50, token: 'tok' }, gateway)).rejects.toThrow(
      'Card declined'
    );
  });
});

describe('applyDiscount()', () => {
  it('applies 10% discount for SAVE10', () => {
    expect(applyDiscount(100, 'SAVE10')).toBe(90);
  });

  it('applies 20% discount for SAVE20', () => {
    expect(applyDiscount(100, 'SAVE20')).toBe(80);
  });

  it('applies 50% discount for HALFOFF', () => {
    expect(applyDiscount(200, 'HALFOFF')).toBe(100);
  });

  it('is case-insensitive', () => {
    expect(applyDiscount(100, 'save10')).toBe(90);
  });

  it('returns the original amount for an unknown code', () => {
    expect(applyDiscount(100, 'INVALID')).toBe(100);
  });

  it('returns the original amount when no code is provided', () => {
    expect(applyDiscount(100)).toBe(100);
  });
});
