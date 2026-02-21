/**
 * Shopping Cart — pure domain model.
 *
 * No external dependencies; all state lives in the Cart instance.
 * Perfect for testing complex business rules in isolation.
 */
class Cart {
  constructor() {
    /** @type {Map<string, { id: string, name: string, price: number, qty: number }>} */
    this.items = new Map();
    this.discountCode = null;
    this.DISCOUNT_RATES = { SAVE10: 0.1, SAVE20: 0.2, HALFOFF: 0.5 };
  }

  /**
   * Adds a product to the cart or increments its quantity.
   * @param {{ id: string, name: string, price: number }} product
   * @param {number} qty
   */
  addItem(product, qty = 1) {
    if (!product?.id || !product?.name) throw new Error('Invalid product');
    if (typeof product.price !== 'number' || product.price < 0) {
      throw new Error('Product price must be a non-negative number');
    }
    if (!Number.isInteger(qty) || qty < 1) throw new Error('Quantity must be a positive integer');

    if (this.items.has(product.id)) {
      this.items.get(product.id).qty += qty;
    } else {
      this.items.set(product.id, { ...product, qty });
    }
  }

  /**
   * Removes a product from the cart entirely.
   * @param {string} productId
   */
  removeItem(productId) {
    if (!this.items.has(productId)) throw new Error(`Item "${productId}" not found in cart`);
    this.items.delete(productId);
  }

  /**
   * Updates the quantity of an existing item.
   * Setting qty to 0 removes the item.
   * @param {string} productId
   * @param {number} qty
   */
  updateQuantity(productId, qty) {
    if (!this.items.has(productId)) throw new Error(`Item "${productId}" not found in cart`);
    if (!Number.isInteger(qty) || qty < 0) throw new Error('Quantity must be a non-negative integer');
    if (qty === 0) {
      this.items.delete(productId);
    } else {
      this.items.get(productId).qty = qty;
    }
  }

  /**
   * Applies a discount code.
   * @param {string} code
   */
  applyDiscount(code) {
    if (!this.DISCOUNT_RATES[code?.toUpperCase()]) {
      throw new Error(`Discount code "${code}" is not valid`);
    }
    this.discountCode = code.toUpperCase();
  }

  /** @returns {number} Subtotal before discounts */
  get subtotal() {
    let total = 0;
    for (const item of this.items.values()) {
      total += item.price * item.qty;
    }
    return parseFloat(total.toFixed(2));
  }

  /** @returns {number} Total after applying any discount */
  get total() {
    const rate = this.DISCOUNT_RATES[this.discountCode] ?? 0;
    return parseFloat((this.subtotal * (1 - rate)).toFixed(2));
  }

  /** @returns {number} */
  get itemCount() {
    let count = 0;
    for (const item of this.items.values()) count += item.qty;
    return count;
  }

  /** @returns {boolean} */
  get isEmpty() {
    return this.items.size === 0;
  }
}

module.exports = { Cart };
