/**
 * Payment service — processes payments against an external gateway.
 *
 * The gateway is injected (dependency injection) so it can be
 * replaced with a mock in tests without jest.mock().
 */

/**
 * @typedef {{ charge: (amount: number, token: string) => Promise<{ transactionId: string }> }} Gateway
 */

/**
 * Processes a payment through the given gateway.
 * @param {{ amount: number, token: string, currency?: string }} payload
 * @param {Gateway} gateway
 * @returns {Promise<{ success: boolean, transactionId: string }>}
 */
async function processPayment({ amount, token, currency = 'USD' }, gateway) {
  if (!amount || amount <= 0) {
    throw new Error('Amount must be a positive number');
  }
  if (!token) {
    throw new Error('Payment token is required');
  }

  const result = await gateway.charge(amount, token, currency);
  return { success: true, transactionId: result.transactionId };
}

/**
 * Applies a discount code and returns the discounted amount.
 * @param {number} amount
 * @param {string} code
 * @returns {number}
 */
function applyDiscount(amount, code) {
  const discounts = {
    SAVE10: 0.1,
    SAVE20: 0.2,
    HALFOFF: 0.5,
  };
  const rate = discounts[code?.toUpperCase()];
  if (!rate) return amount;
  return parseFloat((amount * (1 - rate)).toFixed(2));
}

module.exports = { processPayment, applyDiscount };
