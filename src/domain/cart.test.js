// ─────────────────────────────────────────────
// WORKSHOP CAPSTONE — Domain Model Tests
// ─────────────────────────────────────────────
// Key concepts (all in one place):
//   • Testing a stateful class
//   • beforeEach for fresh instances
//   • Chained operations / state mutations
//   • Edge cases: zero qty, invalid codes, etc.
// ─────────────────────────────────────────────

const { Cart } = require('./cart');

// Sample products
const apple = { id: 'p1', name: 'Apple', price: 1.5 };
const banana = { id: 'p2', name: 'Banana', price: 0.75 };
const laptop = { id: 'p3', name: 'Laptop', price: 999.99 };

let cart;
beforeEach(() => {
  cart = new Cart();
});

// ── addItem() ────────────────────────────────
describe('addItem()', () => {
  it('adds a new item to the cart', () => {
    cart.addItem(apple, 2);
    expect(cart.isEmpty).toBe(false);
    expect(cart.itemCount).toBe(2);
  });

  it('increments quantity when adding an existing item', () => {
    cart.addItem(apple, 1);
    cart.addItem(apple, 3);
    expect(cart.itemCount).toBe(4);
  });

  it('defaults quantity to 1', () => {
    cart.addItem(apple);
    expect(cart.itemCount).toBe(1);
  });

  it('throws for an invalid product', () => {
    expect(() => cart.addItem(null)).toThrow('Invalid product');
    expect(() => cart.addItem({ name: 'No ID', price: 5 })).toThrow('Invalid product');
  });

  it('throws for a negative price', () => {
    expect(() => cart.addItem({ id: 'bad', name: 'Bad', price: -1 })).toThrow('price');
  });

  it('throws for a non-integer or zero quantity', () => {
    expect(() => cart.addItem(apple, 0)).toThrow('Quantity');
    expect(() => cart.addItem(apple, 1.5)).toThrow('Quantity');
  });
});

// ── removeItem() ─────────────────────────────
describe('removeItem()', () => {
  it('removes an existing item', () => {
    cart.addItem(apple);
    cart.removeItem('p1');
    expect(cart.isEmpty).toBe(true);
  });

  it('throws when the item is not in the cart', () => {
    expect(() => cart.removeItem('nonexistent')).toThrow('not found');
  });
});

// ── updateQuantity() ─────────────────────────
describe('updateQuantity()', () => {
  it('updates the quantity of an existing item', () => {
    cart.addItem(apple, 1);
    cart.updateQuantity('p1', 5);
    expect(cart.itemCount).toBe(5);
  });

  it('removes the item when quantity is set to 0', () => {
    cart.addItem(apple);
    cart.updateQuantity('p1', 0);
    expect(cart.isEmpty).toBe(true);
  });

  it('throws for a non-existent item', () => {
    expect(() => cart.updateQuantity('ghost', 2)).toThrow('not found');
  });
});

// ── subtotal & total ─────────────────────────
describe('subtotal', () => {
  it('calculates subtotal correctly for multiple items', () => {
    cart.addItem(apple, 2);    // 3.00
    cart.addItem(banana, 4);   // 3.00
    expect(cart.subtotal).toBe(6.00);
  });

  it('returns 0 for an empty cart', () => {
    expect(cart.subtotal).toBe(0);
  });
});

describe('total with discount', () => {
  beforeEach(() => {
    cart.addItem(laptop, 1); // 999.99
  });

  it('equals subtotal when no discount is applied', () => {
    expect(cart.total).toBe(cart.subtotal);
  });

  it('applies SAVE10 correctly (10% off)', () => {
    cart.applyDiscount('SAVE10');
    expect(cart.total).toBe(899.99);
  });

  it('applies HALFOFF correctly (50% off)', () => {
    cart.applyDiscount('HALFOFF');
    expect(cart.total).toBe(500.00);
  });
});

// ── applyDiscount() ──────────────────────────
describe('applyDiscount()', () => {
  it('throws for an unknown discount code', () => {
    expect(() => cart.applyDiscount('FAKECODE')).toThrow('not valid');
  });

  it('is case-insensitive', () => {
    cart.addItem(apple, 10); // 15.00
    cart.applyDiscount('save20');
    expect(cart.total).toBe(12.00);
  });
});
