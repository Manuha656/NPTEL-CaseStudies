import "reflect-metadata";
import { Container } from "typedi";
import { AppointmentService } from "../appointments/AppointmentService";
import { StripeBillingService } from "../billing/StripeBillingService";
import { BillingService } from "../billing/BillingService";

class MockBilling implements BillingService {
  charges: string[] = [];

  async charge(patient: string, amount: number) {
    this.charges.push(`${patient}: $${amount}`);
  }
}

(async () => {
  const mock = new MockBilling();

  Container.set(StripeBillingService, mock);

  const service = Container.get(AppointmentService);
  const result = await service.bookAppointment("bob@example.com", "Tuesday 2pm", 75);

  console.log(result);
  console.log(mock.charges);

  Container.reset();
})();
