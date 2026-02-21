// ─────────────────────────────────────────────
// WORKSHOP CAPSTONE — Domain Model Tests
// ─────────────────────────────────────────────
// Key concepts (all in one place):
//   • Testing a stateful class
//   • beforeEach for fresh instances
//   • Chained operations / state mutations
//   • Edge cases: zero qty, invalid codes, etc.
//
// Reference: exercises/capstone-cart.md
// ─────────────────────────────────────────────

const { Cart } = require('./cart');

// Sample products — feel free to add more
const apple  = { id: 'p1', name: 'Apple',  price: 1.5 };
const banana = { id: 'p2', name: 'Banana', price: 0.75 };
const laptop = { id: 'p3', name: 'Laptop', price: 999.99 };

let cart;
beforeEach(() => {
  cart = new Cart(); // fresh cart for every test
});

// ── addItem() ────────────────────────────────
describe('addItem()', () => {
  it('adds a new item to the cart', () => {
    // TODO
  });

  it('increments quantity when adding an existing item', () => {
    // TODO
  });

  it('defaults quantity to 1', () => {
    // TODO
  });

  it('throws for an invalid product', () => {
    // TODO
  });

  it('throws for a negative price', () => {
    // TODO
  });

  it('throws for a non-integer or zero quantity', () => {
    // TODO
  });
});

// ── removeItem() ─────────────────────────────
describe('removeItem()', () => {
  it('removes an existing item', () => {
    // TODO
  });

  it('throws when the item is not in the cart', () => {
    // TODO
  });
});

// ── updateQuantity() ─────────────────────────
describe('updateQuantity()', () => {
  it('updates the quantity of an existing item', () => {
    // TODO
  });

  it('removes the item when quantity is set to 0', () => {
    // TODO
  });

  it('throws for a non-existent item', () => {
    // TODO
  });
});

// ── subtotal ─────────────────────────────────
describe('subtotal', () => {
  it('calculates subtotal correctly for multiple items', () => {
    // TODO
  });

  it('returns 0 for an empty cart', () => {
    // TODO
  });
});

// ── total with discount ───────────────────────
describe('total with discount', () => {
  beforeEach(() => {
    cart.addItem(laptop, 1);
  });

  it('equals subtotal when no discount is applied', () => {
    // TODO
  });

  it('applies SAVE10 correctly (10% off)', () => {
    // TODO
  });

  it('applies HALFOFF correctly (50% off)', () => {
    // TODO
  });
});

// ── applyDiscount() ──────────────────────────
describe('applyDiscount()', () => {
  it('throws for an unknown discount code', () => {
    // TODO
  });

  it('is case-insensitive', () => {
    // TODO
  });
});
