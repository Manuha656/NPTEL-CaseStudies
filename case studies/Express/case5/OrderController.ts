import { JsonController, Get, Post, Param, Body } from "routing-controllers";
import { orders, Order } from "./data";

@JsonController("/orders")
export class OrderController {

  @Get("/")
  getAll() {
    return orders;
  }

  @Get("/:id")
  getOne(@Param("id") id: string) {
    const order = orders.find(o => o.id === id);
    if (!order) return { status: "error", error: "Order not found" };
    return { status: "success", data: order };
  }

  @Post("/")
  create(@Body() order: Omit<Order, "id" | "status">) {
    const newOrder: Order = {
      ...order,
      id: (orders.length + 1).toString(),
      status: "pending"
    };

    orders.push(newOrder);
    return { status: "success", data: newOrder };
  }
}
