type Transaction = {
  id: number;
  type: "checkout" | "return" | "cancelled" | "priority";
};

const transactions: Transaction[] = [
  { id: 1, type: "checkout" },
  { id: 2, type: "cancelled" },
  { id: 3, type: "return" },
  { id: 4, type: "priority" },
  { id: 5, type: "checkout" }
];

const inventory: { [title: string]: number } = {
  "The Hobbit": 3,
  "1984": 5,
  "TypeScript Guide": 2
};

const visitors: string[] = ["Alice", "Bob", "Carol"];

const transactionCount = {
  checkout: 0,
  return: 0,
  priority: 0,
  cancelled: 0
};

for (let i = 0; i < transactions.length; i++) {
  transactionCount[transactions[i].type]++;
}

console.log("Transaction Count:", transactionCount);

let queue = [...transactions];

while (true) {
  const current = queue.shift();
  if (!current) break;

  if (current.type === "priority") {
    console.log("Priority transaction found:", current);
    break;
  }
}

let returnQueue: Transaction[] = [
  { id: 6, type: "return" },
  { id: 7, type: "return" }
];

do {
  const item = returnQueue.shift();
  console.log("Processing return:", item);
} while (returnQueue.length > 0);

for (let book in inventory) {
  inventory[book] = 0;
}

console.log("Inventory reset:", inventory);

for (let i = visitors.length - 1; i >= 0; i--) {
  console.log(visitors[i]);
}
