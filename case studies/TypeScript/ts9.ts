// 1. Primitive Alias
type CustomerID = string;

// 2. Object Alias for Customer
type Customers = {
  id: CustomerID;
  name: string;
  email?: string;
};
let customer: Customers = { id: "C123", name: "Alice" };

// 3. Function Type Alias for processOrder
type OrderStatus = "pending" | "shipped" | "returned";
type OrderCallback = (status: OrderStatus) => void;
const processOrder: OrderCallback = status => {
  console.log(`Order is now ${status}`);
};
processOrder("pending");

// 4. Wrap Customer in Container<T>
type Container<T> = { value: T; timestamp: Date };
let customerContainer: Container<Customers> = {
  value: customer,
  timestamp: new Date()
};
console.log(customerContainer);