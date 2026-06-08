function processTransaction(
  amount: number,
  description: string | undefined,
  isCredit: boolean
): void |never {
  if (amount < 0) {
    throw new Error("Amount cannot be negative"); // never returns
  }

  const finalDescription = description ?? "No description provided";

  console.log(
    `Transaction Summary:
     Amount: ${amount}
     isCredit: ${isCredit}
     Description: ${finalDescription}`
  );
}

processTransaction(500, "Salary", true);