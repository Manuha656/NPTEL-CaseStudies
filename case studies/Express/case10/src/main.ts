import "reflect-metadata";
import { Container } from "typedi";
import { AppointmentService } from "./appointments/AppointmentService";

const appointmentService = Container.get(AppointmentService);

appointmentService.bookAppointment("alice@example.com", "Monday 10am", 50);
