const Cart = require('./cart');

test('should start with total 0', () => {
  const cart = new Cart();
  expect(cart.total()).toBe(0);
});
