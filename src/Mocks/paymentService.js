class PaymentService {
  constructor(gateway) {
    this.gateway = gateway;
  }

  async charge(amount) {
    if (amount <= 0) throw new Error('Invalid amount');

    return this.gateway.charge(amount);
  }
}

module.exports = PaymentService;
