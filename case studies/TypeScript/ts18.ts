interface PaymentGateway {
  processPayment(amount: number): Promise<boolean>;
}

class PaymentProcessor {
  constructor(private gateway: PaymentGateway) {}

  async pay(amount: number): Promise<void> {
    const success = await this.gateway.processPayment(amount);
    if (success) {
      console.log("Payment successful!");
    } else {
      console.log("Payment failed.");
    }
  }
}

class BankTransferGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`Processing bank transfer of $${amount}...`);
    return true;
  }
}

class MockGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`Mock processing payment of $${amount}.`);
    return true;
  }
}

const successPayment = new PaymentProcessor(new BankTransferGateway());
successPayment.pay(500);

const failedPayment = new PaymentProcessor(new MockGateway());
failedPayment.pay(200);