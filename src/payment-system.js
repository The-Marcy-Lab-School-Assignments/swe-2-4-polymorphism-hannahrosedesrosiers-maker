/* eslint-disable max-classes-per-file */

class Payment {
  constructor(amount, recipient) {
    this.amount = amount;
    this.recipient = recipient;
    this.status = 'pending';
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`;
  }

  process() {
    this.status = 'completed';
    return `Payment of $${this.amount} to ${this.recipient} completed`;
  }
}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, code) {
    super(amount, recipient);
    this.cardNumber = code;
  }

  getDetails() {
    return `${super.getDetails()} (Card: ****${this.cardNumber.slice(this.cardNumber.length - 4)})`;
  }

  process() {
    this.status = 'completed';
    return `${super.process()} via Credit Card ****${this.cardNumber.slice(this.cardNumber.length - 4)}`;
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }

  getDetails() {
    return `${super.getDetails()} (PayPal: ${this.email})`;
  }

  process() {
    this.status = 'completed';
    return `${super.process()} via PayPal (${this.email})`;
  }
}

const processPayments = (payments) => {
  return payments.reduce((acc, val) => {
    console.log(val.process());
    console.log(val.getDetails());
    return val.amount + acc;
  }, 0);
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
